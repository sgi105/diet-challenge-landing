// 토스페이먼츠 결제 승인 — /s7/join 결제의 정본.
// 1) 금액을 서버 상수(PROGRAM7.fee)와 대조 → 2) 토스 결제 승인 API 호출 → 3) (env 있으면) toss_orders 에 기록.
//
// env (Vercel):
//   TOSS_SECRET_KEY            주문서형 연동 시크릿 키. 없으면 토스 문서의 공개 테스트 시크릿 키(테스트 결제만 가능).
//   SUPABASE_URL               기록용 — 없으면 기록은 건너뛴다(테스트 단계).
//   SUPABASE_SERVICE_ROLE_KEY  기록용 서버 키
//   META_CAPI_INTERNAL_SECRET  메타 전환(Purchase) 서버 전송용 — Supabase meta-capi 함수의 INTERNAL_CAPI_SECRET 과 같은 값.
//                              실결제(라이브 키)·결제완료(DONE)일 때만 보낸다. 같은 시크릿으로 toss-paid-notify(텔레그램 알림)도 호출. event_id = toss-<orderId> (결제 완료 화면 픽셀과 같은 값 → 메타가 한 건으로 합침)
// 실결제 전환 체크리스트: TOSS_SECRET_KEY/VITE_TOSS_CLIENT_KEY 를 라이브 키로 · toss_orders 마이그레이션 적용 · 위 Supabase env 설정.
import { PROGRAM7, COHORT7, CONTINUE7 } from '../src/data/season7.js';
import { FREE7, FREE7_30 } from '../src/data/offer7.js';

// 판매 상품 — 금액·주문 코호트는 서버가 정한다(클라이언트 값 무시).
const PRODUCTS = {
  s7_fee: { amount: PROGRAM7.fee, cohort: COHORT7.cohortCode, capacity: COHORT7.totalSpots, label: '시즌7 21일 팀 챌린지' },
  // 12/23 무료 챌린지(보증금 30,000원) — 같은 기수·같은 정원. 확정 문자는 DB 트리거가 금액(30000)으로 구분.
  s7_free: { amount: FREE7.fee, cohort: COHORT7.cohortCode, capacity: COHORT7.totalSpots, label: '시즌7 21일 무료 챌린지(보증금)' },
  s7_free30: { amount: FREE7_30.fee, cohort: COHORT7.cohortCode, capacity: COHORT7.totalSpots, label: '시즌7 21일 무료 챌린지(보증금 3만 가격테스트)' },
  s7_continue: { amount: CONTINUE7.fee, cohort: CONTINUE7.orderCohort, capacity: null, label: '시즌7 90일 이어하기' },
};

// 토스 API 키 접근 정책(기본: 대한민국 IP만 허용) 때문에 서울 리전에서만 실행한다. 다른 리전(예: 싱가포르)에서 호출하면 승인 거절됨 (2026-11-11 확인).
export const config = { runtime: 'edge', regions: ['icn1'] };

const DOCS_TEST_SECRET_KEY = 'test_gsk_docs_OaPz8L5KdmQXkzRz3y47BMw6';

function json(status, body) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

// 메타 Conversions API 로 Purchase 1건(서버 전송). 실패해도 결제 흐름은 막지 않는다.
async function sendMetaPurchase({ productId, orderId, amount, phone, fbp, fbc, clientIp, clientUa, sourceUrl }) {
  const url = process.env.SUPABASE_URL;
  const secret = process.env.META_CAPI_INTERNAL_SECRET;
  if (!url || !secret) return 'skipped';
  try {
    const res = await fetch(`${url}/functions/v1/meta-capi`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-internal-secret': secret },
      body: JSON.stringify({
        event_name: 'Purchase',
        event_id: `toss-${orderId}`,
        event_source_url: sourceUrl,
        phone, phone_country: 'KR',
        fbp, fbc,
        client_ip: clientIp, client_ua: clientUa,
        custom_data: { currency: 'KRW', value: amount, content_name: productId },
      }),
    });
    if (!res.ok) console.error('meta purchase failed', res.status, (await res.text()).slice(0, 300));
    return res.ok ? 'ok' : 'failed';
  } catch (e) {
    console.error('meta purchase error', String(e));
    return 'failed';
  }
}

// 이번 기수 결제 인원(DB count_applicants_public — 랜딩 남은 자리와 같은 기준). 실패하면 null.
async function paidCount(cohortCode) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  try {
    const res = await fetch(`${url}/rest/v1/rpc/count_applicants_public`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_cohort: cohortCode }),
    });
    if (!res.ok) return null;
    const n = Number(await res.json());
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

// 텔레그램 결제 알림(Supabase toss-paid-notify). 실패해도 결제 흐름은 막지 않는다.
async function notifyTelegram(payload) {
  const url = process.env.SUPABASE_URL;
  const secret = process.env.META_CAPI_INTERNAL_SECRET;
  if (!url || !secret) return 'skipped';
  try {
    const res = await fetch(`${url}/functions/v1/toss-paid-notify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-internal-secret': secret },
      body: JSON.stringify(payload),
    });
    return res.ok ? 'ok' : 'failed';
  } catch {
    return 'failed';
  }
}

async function record(row) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return 'skipped';
  const res = await fetch(`${url}/rest/v1/toss_orders`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
    body: JSON.stringify(row),
  });
  if (!res.ok) console.error('toss_orders insert failed', res.status, (await res.text()).slice(0, 300));
  return res.ok ? 'ok' : 'failed';
}

export default async function handler(req) {
  if (req.method !== 'POST') return json(405, { ok: false, message: 'POST only' });
  let body;
  try { body = await req.json(); } catch { return json(400, { ok: false, message: 'bad json' }); }
  const { paymentKey, orderId, amount, name, phone, gender, age, fbp, fbc, sourceUrl } = body || {};
  // 12/21 Rafa: 결제 페이지에서 성별·나이도 받는다(toss_orders.gender 'M'|'F', age smallint).
  const genderV = gender === 'M' || gender === 'F' ? gender : null;
  const ageN = Number.parseInt(age, 10);
  const ageV = Number.isFinite(ageN) && ageN >= 10 && ageN <= 99 ? ageN : null;
  const productId = Object.prototype.hasOwnProperty.call(PRODUCTS, body?.product) ? body.product : 's7_fee';
  const P = PRODUCTS[productId];
  const cohortCode = P.cohort;
  if (!paymentKey || !orderId) return json(400, { ok: false, message: '결제 정보 누락' });
  if (Number(amount) !== P.amount) return json(400, { ok: false, message: '결제 금액이 상품 금액과 달라' });

  const secret = process.env.TOSS_SECRET_KEY || DOCS_TEST_SECRET_KEY;

  // 정원 체크(실결제만) — 승인 전에 막으면 고객 카드는 청구되지 않는다(인증만 된 결제는 자동 소멸).
  if (!secret.startsWith('test_') && P.capacity) {
    const n = await paidCount(cohortCode);
    if (n !== null && n >= P.capacity) {
      return json(409, { ok: false, code: 'SOLD_OUT', message: `정원(${P.capacity}명)이 마감됐어. 결제는 진행되지 않았어.` });
    }
  }
  const res = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
    method: 'POST',
    headers: { Authorization: `Basic ${btoa(`${secret}:`)}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ paymentKey, orderId, amount: P.amount }),
  });
  const pay = await res.json().catch(() => ({}));
  if (!res.ok) return json(res.status, { ok: false, code: pay.code, message: pay.message || '결제 승인 실패' });

  const recorded = await record({
    order_id: orderId,
    payment_key: paymentKey,
    cohort_code: cohortCode,
    amount: pay.totalAmount,
    status: pay.status,
    method: pay.method,
    name: String(name || '').slice(0, 50),
    phone: String(phone || '').replace(/\D/g, '').slice(0, 11),
    gender: genderV,
    age: ageV,
    is_test: secret.startsWith('test_'),
    approved_at: pay.approvedAt,
    raw: pay,
  });

  // 실결제(라이브)이고 결제 완료(DONE)인 건만 메타에 구매로 보낸다. 테스트 키·가상계좌 입금 대기는 제외.
  const meta = (!secret.startsWith('test_') && pay.status === 'DONE')
    ? await sendMetaPurchase({
        productId,
        orderId: pay.orderId,
        amount: pay.totalAmount,
        phone: String(phone || '').replace(/\D/g, '').slice(0, 11),
        fbp: typeof fbp === 'string' ? fbp.slice(0, 200) : undefined,
        fbc: typeof fbc === 'string' ? fbc.slice(0, 500) : undefined,
        clientIp: (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || undefined,
        clientUa: req.headers.get('user-agent') || undefined,
        sourceUrl: typeof sourceUrl === 'string' ? sourceUrl.slice(0, 1000) : undefined,
      })
    : 'skipped';

  // 실결제만 텔레그램 알림(결제 완료 또는 가상계좌 입금 대기). 테스트 키 결제는 알리지 않는다.
  let notified = 'skipped';
  if (!secret.startsWith('test_') && (pay.status === 'DONE' || pay.status === 'WAITING_FOR_DEPOSIT')) {
    notified = await notifyTelegram({
      product: productId, productLabel: P.label,
      kind: pay.status === 'DONE' ? 'paid' : 'waiting',
      name: String(name || '').slice(0, 50),
      phone: String(phone || '').replace(/\D/g, '').slice(0, 11),
      amount: pay.totalAmount,
      method: pay.method,
      provider: pay.easyPay?.provider || pay.card?.issuerCode || '',
      approvedAt: pay.approvedAt || pay.requestedAt,
      orderId: pay.orderId,
      paidCount: P.capacity ? await paidCount(cohortCode) : null,
      capacity: P.capacity,
      meta,
    });
  }

  return json(200, {
    ok: true,
    meta,
    notified,
    orderId: pay.orderId,
    status: pay.status,
    method: pay.method,
    totalAmount: pay.totalAmount,
    approvedAt: pay.approvedAt,
    receiptUrl: pay.receipt?.url || null,
    // 가상계좌: 승인 시점엔 WAITING_FOR_DEPOSIT(입금 대기). 입금돼야 DONE.
    virtualAccount: pay.virtualAccount ? { bankCode: pay.virtualAccount.bankCode, accountNumber: pay.virtualAccount.accountNumber, dueDate: pay.virtualAccount.dueDate, customerName: pay.virtualAccount.customerName } : null,
    recorded,
  });
}
