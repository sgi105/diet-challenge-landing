import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { track } from '@vercel/analytics';
import { logEvent, once } from '../../lib/eventLog';
import { useOffer7 } from '../../hooks/useOffer7';
import Footer from '../../components/layout/Footer';
import { COHORT7, PROGRAM7 } from '../../data/season7';
import { AFTER_PAY_NP } from '../../data/s7np';
import { createWidgets, newOrderId, TOSS_IS_TEST } from '../../lib/tossPayments';
import { countApplicantsPublic } from '../../lib/applyApi';

// 시즌7 참가비 결제 페이지 (/s7/join) — 랜딩에 공개 링크로 연결(가인 2026-10-27).
// 실제 상품 페이지다: 여기서 결제하면 시즌7 참가가 확정된다(모집 오픈 전 사전 참가 확정).
// 카드사 심사 요건: 상품명·가격·제공 기간·환불정책(결제 버튼 바로 위)·약관 동의·비회원 결제·사업자 정보(푸터).
// 결제 승인은 서버(api/toss-confirm)에서 한다 — 금액은 서버가 다시 대조한다.
// 지원 가능 나이(만 나이, 양 끝 포함) — 예전 지원서(activeCohort ageMin/ageMax, 2026-10-26 결정: 2030 또래 크루)와 같은 기준.
// 12/21 Rafa "만 40세 이상은 안 받으려고, 이유는 예전 지원서에" → 문구도 지원서 그대로.
const AGE_MIN = 19;
const AGE_MAX = 39;
function ageError(n) {
  if (!Number.isFinite(n)) return '';
  if (n < AGE_MIN) return `만 ${AGE_MIN}세부터 참여할 수 있어.`;
  if (n > AGE_MAX) return `챌린지는 연령대별로 모집을 하고 있어서 이번에는 만 ${AGE_MAX}세까지 참여할 수 있어.`;
  return '';
}

function normalizePhone(v) {
  return String(v || '').replace(/\D/g, '').slice(0, 11);
}

function Question({ title, sub }) {
  return (
    <div className="mb-5">
      <h1 className="font-kr text-[26px] font-black text-text-primary leading-tight break-keep">{title}</h1>
      {sub && <p className="text-text-secondary text-[14px] mt-2 break-keep">{sub}</p>}
    </div>
  );
}

// ?preview=pay — 결제 마지막 단계를 예시 값으로 바로 연다(검토용, 결제 버튼은 막힘). 12/21 Rafa 「마지막 페이지 바로 보이게 링크」
const PREVIEW_PAY = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('preview') === 'pay';

export default function JoinPage() {
  const offer = useOffer7();   // /free/join = 무료 챌린지(보증금 30,000원), /s7/join = 19,000원
  const isFree = offer.key === 'free';
  const [widgets, setWidgets] = useState(null);
  const [ready, setReady] = useState(false);
  const [name, setName] = useState(PREVIEW_PAY ? '홍길동' : '');
  const [phone, setPhone] = useState(PREVIEW_PAY ? '01012345678' : '');
  const [gender, setGender] = useState(PREVIEW_PAY ? 'M' : '');
  const [age, setAge] = useState(PREVIEW_PAY ? '30' : '');
  const [step, setStep] = useState(PREVIEW_PAY ? 4 : 0);
  const inputRef = useRef(null);
  const [agreeRefund, setAgreeRefund] = useState(false);
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);
  const rendered = useRef(false);
  // 정원 마감 여부(결제 완료 인원 기준). 서버(api/toss-confirm)도 한 번 더 막는다.
  const [soldOut, setSoldOut] = useState(false);
  useEffect(() => {
    countApplicantsPublic(COHORT7.cohortCode).then((n) => setSoldOut(n >= COHORT7.totalSpots), () => {});
  }, []);

  useEffect(() => {
    document.title = isFree ? `${offer.title} 참가 · 보증금 ${offer.feeLabel}` : `시즌7 ${COHORT7.trialDays}일 팀 챌린지 참가 · ${PROGRAM7.feeLabel}`;
    track('s7_join_view');
    // 12/22 결제 페이지 단계별 기록(우리 DB landing_events). 어디서 빠지는지 보려고.
    if (once('s7_join_open')) logEvent('apply_open');
    let alive = true;
    (async () => {
      try {
        const w = await createWidgets();
        if (!alive) return;
        await w.setAmount({ currency: 'KRW', value: offer.fee });
        if (!rendered.current) {
          rendered.current = true;
          await Promise.all([
            w.renderPaymentMethods({ selector: '#toss-payment-methods', variantKey: 'S7JOIN' }),
            w.renderAgreement({ selector: '#toss-agreement', variantKey: 'AGREEMENT' }),
          ]);
        }
        if (alive) { setWidgets(w); setReady(true); if (once('s7_widget_ready')) logEvent('pay_widget_ready'); }
      } catch (e) {
        if (alive) setError(`결제창을 불러오지 못했어. 새로고침해 줘. (${e?.message || e})`);
        logEvent('pay_widget_error', { placement: String(e?.code || e?.message || e).slice(0, 80) });
      }
    })();
    return () => { alive = false; };
  }, []);

  const phoneDigits = normalizePhone(phone);
  const ageNum = Number.parseInt(age, 10);
  const nameOk = name.trim().length >= 2;
  const phoneOk = /^01\d{8,9}$/.test(phoneDigits);
  const genderOk = gender === 'M' || gender === 'F';
  const ageOk = Number.isFinite(ageNum) && ageNum >= AGE_MIN && ageNum <= AGE_MAX;
  const ageMsg = age.length >= 2 ? ageError(ageNum) : '';
  const canPay = !PREVIEW_PAY && !soldOut && ready && nameOk && phoneOk && genderOk && ageOk && agreeRefund && !paying;

  // 12/21 Rafa "스크롤 너무 많다, 한 번에 하나만 입력" → 이름 → 번호 → 성별 → 나이 → 결제, 한 화면에 질문 하나.
  const STEPS = ['name', 'phone', 'gender', 'age', 'pay'];
  const cur = STEPS[step];
  const go = (n) => {
    setStep(n);
    track('s7_join_step', { step: STEPS[n] });
    logEvent('apply_step', { step_key: STEPS[n], step_index: n });
    window.scrollTo(0, 0);
  };
  useEffect(() => {
    if (cur === 'name' || cur === 'phone' || cur === 'age') inputRef.current?.focus();
  }, [cur]);

  const onPay = async () => {
    if (!canPay) return;
    setError('');
    setPaying(true);
    const orderId = newOrderId(COHORT7.cohortCode);
    try {
      sessionStorage.setItem(`s7_order_${orderId}`, JSON.stringify({ name: name.trim(), phone: phoneDigits, gender, age: ageNum }));
    } catch { /* ignore */ }
    track('s7_join_pay_click');
    logEvent('pay_click');
    try {
      const origin = window.location.origin;
      const q = `name=${encodeURIComponent(name.trim())}&phone=${phoneDigits}&gender=${gender}&age=${ageNum}`;
      await widgets.requestPayment({
        orderId,
        orderName: offer.goodName,
        customerName: name.trim(),
        customerMobilePhone: phoneDigits,
        successUrl: `${origin}${offer.base}/success?${q}`,
        failUrl: `${origin}${offer.base}/fail`,
      });
    } catch (e) {
      // 구매자가 결제창을 닫은 경우 등 — 에러 코드는 SDK 문서 참고
      setError(e?.message || '결제가 취소됐어.');
      logEvent('pay_cancel', { placement: String(e?.code || e?.message || 'unknown').slice(0, 80) });
      setPaying(false);
    }
  };

  const inputCls = 'w-full rounded-2xl bg-white/10 border border-white/20 px-5 py-4 text-[20px] font-bold text-text-primary placeholder:text-text-muted outline-none focus:border-accent-green';
  const nextCls = (ok) => `w-full mt-4 rounded-2xl py-4 font-extrabold text-lg transition-all ${ok ? 'bg-accent-green text-bg-primary hover:brightness-110' : 'bg-white/15 text-text-muted cursor-not-allowed'}`;
  const phoneLabel = phoneDigits.length === 11 ? `${phoneDigits.slice(0, 3)}-${phoneDigits.slice(3, 7)}-${phoneDigits.slice(7)}` : phoneDigits;

  return (
    <div className="min-h-screen bg-bg-primary">
      <header className="px-5 py-4 flex items-center justify-between border-b border-white/10 max-w-lg mx-auto">
        {step === 0
          ? <Link to="/" className="text-text-muted text-sm hover:text-accent-green font-semibold">← 시즌7 소개</Link>
          : <button type="button" onClick={() => go(step - 1)} className="text-text-muted text-sm hover:text-accent-green font-semibold">← 이전</button>}
        {TOSS_IS_TEST && <span className="text-[10px] font-black text-accent-orange border border-accent-orange rounded-full px-2 py-0.5">테스트 결제</span>}
      </header>

      <main className="px-6 pt-5 pb-10 max-w-lg mx-auto">
        {/* 토스 계약 전(테스트 키)엔 실제 결제가 안 된다 — 실서비스 도메인에서 결제한 사람이 참가 확정으로 착각하지 않게 안내.
            실결제 키(VITE_TOSS_CLIENT_KEY=live_...)로 바꾸면 자동으로 사라진다. */}
        {TOSS_IS_TEST && typeof window !== 'undefined' && window.location.hostname === 'challenge.samuraihabits.com' && (
          <div className="rounded-2xl border-2 border-accent-orange bg-accent-orange/10 p-4 mb-6 text-sm">
            <p className="text-text-primary font-black">지금은 결제 시스템 준비 중이야</p>
            <p className="text-text-secondary mt-1 break-keep">이 페이지 결제는 테스트라 실제로 결제되지 않고 참가도 확정되지 않아. 결제가 열리면 <Link to="/notify" className="underline">오픈 알림</Link>으로 제일 먼저 알려줄게.</p>
          </div>
        )}

        {/* 진행 막대 + 상품 한 줄 (상품명·가격·기간은 모든 단계에서 보인다) */}
        <div className="flex gap-1.5" aria-label={`${step + 1}/${STEPS.length} 단계`}>
          {STEPS.map((k, i) => <span key={k} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-accent-green' : 'bg-white/15'}`} />)}
        </div>
        {cur !== 'pay' && <p className="text-text-secondary text-[13px] font-bold mt-3">{isFree ? `${offer.title} · 보증금 ${offer.feeLabel}` : `${PROGRAM7.feeGoodName} · ${PROGRAM7.fee.toLocaleString()}원`} · {COHORT7.startDate} 시작</p>}

        {soldOut && <p className="text-accent-orange text-sm font-bold mt-4 break-keep">정원 {COHORT7.totalSpots}명이 모두 찼어. 다음 기수는 <Link to="/notify" className="underline">오픈 알림</Link>으로 먼저 알려줄게.</p>}

        <div className="mt-8">
          {cur === 'name' && (
            <form onSubmit={(e) => { e.preventDefault(); if (nameOk) go(1); }}>
              <Question title="이름이 뭐야?" />
              <input ref={inputRef} value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" autoComplete="name" enterKeyHint="next" className={inputCls} />
              <button type="submit" disabled={!nameOk} className={nextCls(nameOk)}>다음</button>
            </form>
          )}
          {cur === 'phone' && (
            <form onSubmit={(e) => { e.preventDefault(); if (phoneOk) go(2); }}>
              <Question title="휴대폰 번호는?" sub="확정 문자와 앱 링크를 이 번호로 보낼게. 국내 번호만 돼." />
              <input ref={inputRef} type="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))} placeholder="01012345678" inputMode="numeric" pattern="[0-9]*" maxLength={11} autoComplete="tel" enterKeyHint="next" className={inputCls} />
              <button type="submit" disabled={!phoneOk} className={nextCls(phoneOk)}>다음</button>
            </form>
          )}
          {cur === 'gender' && (
            <div>
              <Question title="성별은?" />
              <div className="grid grid-cols-2 gap-3">
                {[['M', '남자'], ['F', '여자']].map(([v, label]) => (
                  <button key={v} type="button" onClick={() => { setGender(v); go(3); }}
                    className={`rounded-2xl py-5 text-[20px] font-black border-2 transition-all ${gender === v ? 'bg-accent-green text-bg-primary border-accent-green' : 'bg-white/10 text-text-primary border-white/20 hover:border-accent-green'}`}>{label}</button>
                ))}
              </div>
            </div>
          )}
          {cur === 'age' && (
            <form onSubmit={(e) => { e.preventDefault(); if (ageOk) go(4); }}>
              <Question title="나이는? (만 나이)" />
              <div className="relative">
                <input ref={inputRef} value={age} onChange={(e) => setAge(e.target.value.replace(/\D/g, '').slice(0, 2))} placeholder="예: 32" inputMode="numeric" pattern="[0-9]*" maxLength={2} enterKeyHint="next" className={`${inputCls} pr-14`} />
                <span className="absolute right-5 top-1/2 -translate-y-1/2 text-text-secondary text-[18px] font-bold">살</span>
              </div>
              {ageMsg && <p className="text-accent-orange text-[14px] font-bold mt-3 break-keep">{ageMsg}</p>}
              <button type="submit" disabled={!ageOk} className={nextCls(ageOk)}>다음</button>
            </form>
          )}
        </div>

        {/* 결제 단계 — 토스 위젯은 처음부터 그려 두고(숨김 상태로 접어 둠) 이 단계에서 펼친다. */}
        <div className={cur === 'pay' ? '' : 'h-0 overflow-hidden'} aria-hidden={cur !== 'pay'}>
          {/* 12/21 Rafa "마지막 페이지 어수선" → 상품·가격 한 카드 + 결제수단 + 환불 한 덩어리 + 버튼만. 결제 후 흐름은 결제 완료 화면에. */}
          <Question title="결제하면 참가 확정" />
          <section className="bg-bg-card rounded-[20px] px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-card-ink font-black text-[15px]">{isFree ? `${offer.title} (시즌7)` : PROGRAM7.feeGoodName}</p>
                <p className="text-card-ink-muted text-[13px] font-semibold mt-0.5">{COHORT7.startDate} - {COHORT7.finalDate}</p>
              </div>
              <div className="text-right shrink-0">
                {isFree && <p className="text-card-ink-muted text-[11px] font-bold leading-none">참가비 0원 · 보증금</p>}
                <p className="font-kr text-[22px] font-black text-bg-primary">{offer.fee.toLocaleString()}원</p>
              </div>
            </div>
            {/* 12/21 Rafa 승인: 랜딩에서 가져온 설명 한 줄 + 보장 문구(가이드 RAS Checkout: 설명 1~2문장·보장은 잘 보이게) */}
            <p className="text-card-ink text-[14px] font-bold mt-3 pt-3 border-t border-black/10 break-keep">{isFree ? `${COHORT7.trialDays}일 완주하면 ${offer.feeLabel} 전액 환급 (${offer.refundDate}부터)` : '혼자 하면 3일, 팀으로 하면 21일 연속'}</p>
            {/* 12/22 Rafa: 환불은 설명 줄 바로 밑 한 줄로(시작 전 전액 · 7일까지 미션 완수 시 전액 · 그 뒤 불가). 아래 따로 있던 환불 줄은 뺌. 「미션 완수 시」는 빼면 무조건 전액으로 읽혀서 남김. */}
            <p className="text-card-ink-muted text-[12px] min-[380px]:text-[13px] font-semibold mt-1 whitespace-nowrap tracking-tight"><b className="text-card-ink">{isFree ? '규칙' : '환불'}</b> · {isFree ? '시작 전 취소 시 전액 · 하루라도 빠지면 환급 없음' : offer.refundLine}</p>
            {isFree && <p className="text-card-ink-muted text-[12px] min-[380px]:text-[13px] font-semibold mt-0.5 break-keep">첫 3일만 성공하면 이후 빠져도 보증금 그대로 다음 기수 재도전 1번</p>}
          </section>
          <p className="text-text-secondary text-[13px] mt-2.5 px-1 break-keep">
            {name.trim()} · {phoneLabel} <button type="button" onClick={() => go(0)} className="ml-1 underline">수정</button>
          </p>

          {/* 결제수단 · 토스 약관 */}
          <section className="mt-4 rounded-[20px] bg-white overflow-hidden">
            <div id="toss-payment-methods" />
            <div id="toss-agreement" />
          </section>

          {/* 결제 후 흐름 1·2·3 — 버튼 누르기 전에 「결제하면 뭐가 되지?」를 없애려고 버튼 위에(12/21 Rafa). 환불 줄은 법상 버튼 바로 위라 그 위에 둔다. */}
          <ol className="mt-4 space-y-1.5 px-1">
            {AFTER_PAY_NP.map((s, k) => (
              <li key={s.what} className="flex items-center gap-2.5 text-[13px]">
                <span className="w-5 h-5 rounded-full bg-accent-green text-bg-primary text-[11px] font-black flex items-center justify-center shrink-0">{k + 1}</span>
                <span className="text-text-secondary font-semibold w-16 shrink-0">{s.when}</span>
                <span className="text-text-primary font-bold">{s.what}</span>
              </li>
            ))}
          </ol>

          {/* 12/22 결제 테스트에서 발견: 약관 링크를 같은 탭으로 열면 돌아왔을 때 입력이 다 지워짐 → 새 탭으로. */}
          {/* 환불정책 — 결제 버튼 바로 위에 명확히 표시(전자상거래법 제17조 제6항). 박스 없이 작은 글씨로. */}
          <div className="mt-5 px-1 text-[13px] text-text-secondary">
            <label className="flex items-start gap-2 mt-2.5 cursor-pointer">
              <input type="checkbox" checked={agreeRefund} onChange={(e) => setAgreeRefund(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[#c8ff4d] shrink-0" />
              <span className="break-keep">환불 기준과 <a href="/terms" target="_blank" rel="noopener" className="underline">이용약관</a> · <a href="/refund" target="_blank" rel="noopener" className="underline">환불정책</a> · <a href="/privacy" target="_blank" rel="noopener" className="underline">개인정보처리방침</a>에 동의해.</span>
            </label>
          </div>

          {error && <p className="text-accent-orange text-sm font-bold mt-4">{error}</p>}

          <button
            onClick={onPay}
            disabled={!canPay}
            className={`w-full mt-5 rounded-2xl py-4 font-extrabold text-lg transition-all ${canPay ? 'bg-accent-green text-bg-primary shadow-[0_12px_40px_rgba(200,255,77,0.4)] hover:brightness-110' : 'bg-white/15 text-text-muted cursor-not-allowed'}`}
          >
            {soldOut ? '정원 마감' : paying ? '결제창 여는 중…' : (isFree ? `보증금 ${offer.fee.toLocaleString()}원 걸고 참가 확정` : `${PROGRAM7.fee.toLocaleString()}원 결제하고 참가 확정`)}
          </button>
          {PREVIEW_PAY && <p className="text-accent-orange text-xs font-bold text-center mt-2">검토용 미리보기 화면이라 결제 버튼이 막혀 있어.</p>}
          {!ready && !error && <p className="text-text-muted text-xs text-center mt-2">결제수단 불러오는 중…</p>}
        </div>
        {cur !== 'pay' && error && <p className="text-accent-orange text-sm font-bold mt-4">{error}</p>}
      </main>

      <Footer />
    </div>
  );
}
