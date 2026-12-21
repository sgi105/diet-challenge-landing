import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { track } from '@vercel/analytics';
import Footer from '../../components/layout/Footer';
import { COHORT7, PROGRAM7, REFUND7 } from '../../data/season7';
import { INCLUDES_NP, AFTER_PAY_NP } from '../../data/s7np';
import { createWidgets, newOrderId, TOSS_IS_TEST } from '../../lib/tossPayments';
import { countApplicantsPublic } from '../../lib/applyApi';

// 시즌7 참가비 결제 페이지 (/s7/join) — 랜딩에 공개 링크로 연결(가인 2026-10-27).
// 실제 상품 페이지다: 여기서 결제하면 시즌7 참가가 확정된다(모집 오픈 전 사전 참가 확정).
// 카드사 심사 요건: 상품명·가격·제공 기간·환불정책(결제 버튼 바로 위)·약관 동의·비회원 결제·사업자 정보(푸터).
// 결제 승인은 서버(api/toss-confirm)에서 한다 — 금액은 서버가 다시 대조한다.
function normalizePhone(v) {
  return String(v || '').replace(/\D/g, '').slice(0, 11);
}

export default function JoinPage() {
  const [widgets, setWidgets] = useState(null);
  const [ready, setReady] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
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
    document.title = `시즌7 ${COHORT7.trialDays}일 팀 챌린지 참가 · ${PROGRAM7.feeLabel}`;
    track('s7_join_view');
    let alive = true;
    (async () => {
      try {
        const w = await createWidgets();
        if (!alive) return;
        await w.setAmount({ currency: 'KRW', value: PROGRAM7.fee });
        if (!rendered.current) {
          rendered.current = true;
          await Promise.all([
            w.renderPaymentMethods({ selector: '#toss-payment-methods', variantKey: 'DEFAULT' }),
            w.renderAgreement({ selector: '#toss-agreement', variantKey: 'AGREEMENT' }),
          ]);
        }
        if (alive) { setWidgets(w); setReady(true); }
      } catch (e) {
        if (alive) setError(`결제창을 불러오지 못했어. 새로고침해 줘. (${e?.message || e})`);
      }
    })();
    return () => { alive = false; };
  }, []);

  const phoneDigits = normalizePhone(phone);
  const canPay = !soldOut && ready && name.trim().length >= 2 && /^01\d{8,9}$/.test(phoneDigits) && agreeRefund && !paying;

  const onPay = async () => {
    if (!canPay) return;
    setError('');
    setPaying(true);
    const orderId = newOrderId(COHORT7.cohortCode);
    try {
      sessionStorage.setItem(`s7_order_${orderId}`, JSON.stringify({ name: name.trim(), phone: phoneDigits }));
    } catch { /* ignore */ }
    track('s7_join_pay_click');
    try {
      const origin = window.location.origin;
      const q = `name=${encodeURIComponent(name.trim())}&phone=${phoneDigits}`;
      await widgets.requestPayment({
        orderId,
        orderName: PROGRAM7.feeGoodName,
        customerName: name.trim(),
        customerMobilePhone: phoneDigits,
        successUrl: `${origin}/s7/join/success?${q}`,
        failUrl: `${origin}/s7/join/fail`,
      });
    } catch (e) {
      // 구매자가 결제창을 닫은 경우 등 — 에러 코드는 SDK 문서 참고
      setError(e?.message || '결제가 취소됐어.');
      setPaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      <header className="px-5 py-4 flex items-center justify-between border-b border-white/10 max-w-lg mx-auto">
        <Link to="/" className="text-text-muted text-sm hover:text-accent-green font-semibold">← 시즌7 소개</Link>
        {TOSS_IS_TEST && <span className="text-[10px] font-black text-accent-orange border border-accent-orange rounded-full px-2 py-0.5">테스트 결제</span>}
      </header>

      <main className="px-6 py-8 max-w-lg mx-auto">
        {/* 토스 계약 전(테스트 키)엔 실제 결제가 안 된다 — 실서비스 도메인에서 결제한 사람이 참가 확정으로 착각하지 않게 안내.
            실결제 키(VITE_TOSS_CLIENT_KEY=live_...)로 바꾸면 자동으로 사라진다. */}
        {TOSS_IS_TEST && typeof window !== 'undefined' && window.location.hostname === 'challenge.samuraihabits.com' && (
          <div className="rounded-2xl border-2 border-accent-orange bg-accent-orange/10 p-4 mb-6 text-sm">
            <p className="text-text-primary font-black">지금은 결제 시스템 준비 중이야</p>
            <p className="text-text-secondary mt-1 break-keep">이 페이지 결제는 테스트라 실제로 결제되지 않고 참가도 확정되지 않아. 결제가 열리면 <Link to="/notify" className="underline">오픈 알림</Link>으로 제일 먼저 알려줄게.</p>
          </div>
        )}
        {/* 12/21 Rafa "결제 페이지가 너무 이상, 심플하게" → 랜딩과 같은 말로 4덩어리: 상품·가격 / 포함 / 결제 후 흐름 / 입력·결제.
            카드사 심사 요건(상품명·가격·제공 기간·환불정책·약관 동의·사업자 정보)은 그대로 둔다. */}
        <p className="text-accent-green text-[12px] font-black tracking-widest">TARZAN 시즌7</p>
        <h1 className="font-kr text-[28px] font-black text-text-primary leading-tight mt-2 break-keep">{COHORT7.trialDays}일 팀 챌린지 참가</h1>

        {/* 상품 · 가격 */}
        <section className="bg-bg-card rounded-[20px] p-5 mt-5 shadow-[0_12px_40px_rgba(0,0,0,0.15)]">
          <p className="text-card-ink-muted text-[13px] font-bold">{PROGRAM7.feeGoodName}</p>
          <p className="font-kr text-[34px] font-black text-bg-primary leading-none mt-1.5">{PROGRAM7.fee.toLocaleString()}원</p>
          <p className="text-card-ink-muted text-[13px] font-semibold mt-1.5">한 번 내면 끝 · 자동 결제 없음</p>
          <dl className="text-[14px] mt-4 pt-3 border-t border-black/10 space-y-2">
            <div className="flex justify-between gap-3"><dt className="text-card-ink-muted shrink-0">기간</dt><dd className="text-card-ink font-bold text-right">{COHORT7.startDate} - {COHORT7.finalDate}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-card-ink-muted shrink-0">방식</dt><dd className="text-card-ink font-bold text-right">100% 온라인 (전용 앱)</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-card-ink-muted shrink-0">규칙</dt><dd className="text-card-ink font-bold text-right break-keep">21일 매일 인증</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-card-ink-muted shrink-0">정원</dt><dd className="text-card-ink font-bold text-right">{COHORT7.totalSpots}명 선착순</dd></div>
          </dl>
        </section>

        {/* 포함된 것 — 랜딩 「21일 챌린지에 포함되어 있는 것」과 같은 목록 */}
        <section className="mt-6">
          <p className="text-text-secondary text-[12px] font-black tracking-widest mb-2">포함된 것</p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
            {INCLUDES_NP.map((it) => (
              <li key={it.short} className="text-text-primary text-[14px] font-bold flex items-center gap-1.5"><span>{it.icon}</span>{it.short}</li>
            ))}
          </ul>
        </section>

        {/* 결제 후 흐름 */}
        <section className="mt-6">
          <p className="text-text-secondary text-[12px] font-black tracking-widest mb-2">결제하면</p>
          <ol className="space-y-1.5">
            {AFTER_PAY_NP.map((s, k) => (
              <li key={s.what} className="flex items-center gap-2.5 text-[14px]">
                <span className="w-5 h-5 rounded-full bg-accent-green text-bg-primary text-[11px] font-black flex items-center justify-center shrink-0">{k + 1}</span>
                <span className="text-text-secondary font-semibold w-16 shrink-0">{s.when}</span>
                <span className="text-text-primary font-bold">{s.what}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 참가자 정보 */}
        <section className="mt-8 space-y-3">
          <p className="text-text-secondary text-[12px] font-black tracking-widest">참가자 정보</p>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" autoComplete="name"
            className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-text-primary placeholder:text-text-muted outline-none focus:border-accent-green" />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="휴대폰 번호 (010...)" inputMode="numeric" autoComplete="tel"
            className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-text-primary placeholder:text-text-muted outline-none focus:border-accent-green" />
          <p className="text-text-secondary text-[12px]">확정 문자와 앱 링크를 이 번호로 보낼게. 국내 번호만 돼.</p>
        </section>

        {/* 결제수단 · 토스 약관 */}
        <section className="mt-8 rounded-[20px] bg-white overflow-hidden">
          <div id="toss-payment-methods" />
          <div id="toss-agreement" />
        </section>

        {/* 환불정책 — 결제 버튼 바로 위에 명확히 표시(전자상거래법 제17조 제6항) */}
        <section className="mt-6 rounded-2xl border border-white/15 p-4 text-sm">
          <p className="text-text-primary font-black mb-2">환불 기준</p>
          <ul className="space-y-1 text-text-secondary">
            <li>· {REFUND7.fullUntil}: 전액 환불</li>
            <li>· 시작일({COHORT7.startDate})부터 {REFUND7.proRataDays}일 이내: 남은 일수만큼 일할 환불</li>
            <li>· 시작일부터 {REFUND7.proRataDays}일이 지난 뒤: 환불 불가</li>
          </ul>
          <label className="flex items-start gap-2 mt-3 cursor-pointer">
            <input type="checkbox" checked={agreeRefund} onChange={(e) => setAgreeRefund(e.target.checked)} className="mt-1 accent-[#c8ff4d]" />
            <span className="text-text-secondary text-[13px]">
              위 환불 기준과 <Link to="/terms" className="underline">이용약관</Link> · <Link to="/refund" className="underline">환불정책</Link> · <Link to="/privacy" className="underline">개인정보처리방침</Link>을 확인했고 동의해.
            </span>
          </label>
        </section>

        {error && <p className="text-accent-orange text-sm font-bold mt-4">{error}</p>}
        {soldOut && <p className="text-accent-orange text-sm font-bold mt-4 text-center break-keep">정원 {COHORT7.totalSpots}명이 모두 찼어. 다음 기수는 <Link to="/notify" className="underline">오픈 알림</Link>으로 먼저 알려줄게.</p>}

        <button
          onClick={onPay}
          disabled={!canPay}
          className={`w-full mt-5 rounded-2xl py-4 font-extrabold text-lg transition-all ${canPay ? 'bg-accent-green text-bg-primary shadow-[0_12px_40px_rgba(200,255,77,0.4)] hover:brightness-110' : 'bg-white/15 text-text-muted cursor-not-allowed'}`}
        >
          {soldOut ? '정원 마감' : paying ? '결제창 여는 중…' : `${PROGRAM7.fee.toLocaleString()}원 결제하고 참가 확정`}
        </button>
        {!ready && !error && <p className="text-text-muted text-xs text-center mt-2">결제수단 불러오는 중…</p>}
      </main>

      <Footer />
    </div>
  );
}
