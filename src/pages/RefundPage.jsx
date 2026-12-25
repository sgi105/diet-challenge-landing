import { Link } from 'react-router-dom';
import { COHORT7, PROGRAM7, REFUND7, CONTINUE7 } from '../data/season7';
import { FREE7, FREE7_30 } from '../data/offer7';

// 12/18: 옛 '90일 하프 이어하기 490,000원'(상품 2)은 공개 페이지에서 숨긴다(Rafa 승인, 허브 경유).
// 정식 시즌 환불 기준은 1/13 결제 오픈 전에 새로 써서 다시 켠다.
const SHOW_CONTINUE7 = false;

// 환불정책 — 시즌7부터 참가비(1만원 · 환급 없음) 기준 (가인 2026-10-27 추천안).
//   OT 전 전액 · 시작 후 7일 이내 남은 일수 일할 · 7일 경과 후 환불 불가.
//   전자상거래법 제17조: 가분적 용역은 제공이 개시되지 않은 부분 철회 가능 → 시작 후 7일 이내 일할 환불로 반영.
//   철회 제한 사실은 결제 페이지·상품 페이지·이 페이지에 모두 표시한다(제17조 제6항).
// 금액·날짜는 season7.js 에서 끌어온다. 시즌6 이전(보증금) 결제분은 결제 당시 정책 적용 — 맨 아래 부칙.
export default function RefundPage() {
  const total = COHORT7.durationDays;
  return (
    <div className="bg-bg-primary min-h-screen px-6 py-12 max-w-lg mx-auto">
      <Link to="/" className="text-accent-green text-sm mb-8 inline-block">&larr; 돌아가기</Link>
      <h1 className="text-2xl font-extrabold mb-8">환불정책</h1>
      <div className="space-y-6 text-text-secondary text-sm leading-relaxed">
        <section>
          <h2 className="text-text-primary font-bold text-base mb-2">1. 적용 상품</h2>
          <p>① 상품 1: {PROGRAM7.feeGoodName}({COHORT7.startDate} - {COHORT7.finalDate}, {total}일) · 참가비 {PROGRAM7.fee.toLocaleString()}원</p>
          {SHOW_CONTINUE7 && <p className="mt-1">② 상품 2: {CONTINUE7.name} · {CONTINUE7.startDate} - {CONTINUE7.endDate}({CONTINUE7.durationDays}일) · 참가비 {CONTINUE7.fee.toLocaleString()}원. {total}일 체험을 마친 분 중 원하는 분만 {CONTINUE7.saleWindow}에 따로 결제해.</p>}
          <p className="mt-1">참가비는 서비스 이용 대금이고, 미션 성공 여부에 따라 반환되는 금액이 아니야.</p>
        </section>

        <section>
          <h2 className="text-text-primary font-bold text-base mb-2">2. 환불 기준 — 상품 1 ({total}일 챌린지 · {PROGRAM7.fee.toLocaleString()}원)</h2>
          <div className="bg-bg-card rounded-xl p-4 mt-2 space-y-2">
            <p className="text-card-ink font-semibold">① {REFUND7.fullUntil} 요청: 전액 환불</p>
            <p className="text-card-ink font-semibold">② 시작일({COHORT7.startDate})부터 {REFUND7.proRataDays}일 이내 요청: 요청일까지 매일 미션(인증)을 다 했으면 전액 환불, 빠진 날이 있으면 남은 일수만큼 일할 환불</p>
            <p className="text-card-ink-muted text-xs pl-4">환불액 = 참가비 × (남은 일수 ÷ {total}일), 10원 단위 버림. 요청한 날은 이용한 날로 봐.</p>
            <p className="text-card-ink font-semibold">③ 시작일부터 {REFUND7.proRataDays}일이 지난 뒤: 환불 불가</p>
          </div>
        </section>

        {/* 12/23 무료 챌린지(/free) — 참가비 0원 + 보증금 30,000원 */}
        <section>
          <h2 className="text-text-primary font-bold text-base mb-2">2-1. 21일 무료 챌린지 (보증금 {FREE7.feeLabel} 또는 {FREE7_30.feeLabel}, 결제한 금액) 기준</h2>
          <div className="bg-bg-card rounded-xl p-4 space-y-2 text-sm">
            <p className="text-card-ink font-semibold">① {REFUND7.fullUntil} 요청: 전액 환불</p>
            <p className="text-card-ink font-semibold">② {COHORT7.trialDays}일 완주({COHORT7.finalDate}): {FREE7.refundDate}부터 결제 취소로 낸 보증금 전액 환급</p>
            <p className="text-card-ink font-semibold">③ 시작 후 하루라도 인증을 빠뜨려 탈락하거나 중간에 그만두면: 보증금 환급 없음</p>
            <p className="text-card-ink-muted text-xs">다쳐서 진단서를 낸 날은 빠진 날로 보지 않아.</p>
          </div>
        </section>

        {SHOW_CONTINUE7 && (
        <section>
          <h2 className="text-text-primary font-bold text-base mb-2">3. 환불 기준 — 상품 2 (이어하기 · {CONTINUE7.fee.toLocaleString()}원)</h2>
          <div className="bg-bg-card rounded-xl p-4 mt-2 space-y-2">
            <p className="text-card-ink font-semibold">① 시작일({CONTINUE7.startDate}) 전 요청: 전액 환불</p>
            <p className="text-card-ink font-semibold">② 시작일부터 {CONTINUE7.proRataDays}일 이내 요청: 남은 일수만큼 일할 환불</p>
            <p className="text-card-ink-muted text-xs pl-4">환불액 = 참가비 × (남은 일수 ÷ {CONTINUE7.durationDays}일)</p>
            <p className="text-card-ink font-semibold">③ 그 이후 요청: 남은 일수 금액에서 위약금 {Math.round(CONTINUE7.penaltyRate * 100)}%를 뺀 금액 환불</p>
            <p className="text-card-ink-muted text-xs pl-4">환불액 = 참가비 × (남은 일수 ÷ {CONTINUE7.durationDays}일) × {Math.round((1 - CONTINUE7.penaltyRate) * 100)}%</p>
            <p className="text-card-ink-muted text-xs pl-4">이어하기는 1개월이 넘는 계속거래로, 이용 기간 중 언제든 해지를 요청할 수 있어.</p>
          </div>
          <p className="mt-3 font-semibold text-text-primary">요청일별 환불액 (예시)</p>
          <div className="bg-bg-card rounded-xl p-4 mt-2 space-y-1">
            {CONTINUE7.table.map((r) => (
              <p key={r.when} className="text-card-ink text-xs flex justify-between gap-3"><span>{r.when}</span><span className="font-semibold text-right">{r.amount}</span></p>
            ))}
          </div>
          <p className="text-text-muted text-xs mt-2">요청한 날은 이용한 날로 봐. 10원 단위는 버려.</p>
        </section>
        )}

        <section>
          <h2 className="text-text-primary font-bold text-base mb-2">{SHOW_CONTINUE7 ? 4 : 3}. 예외</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>회사의 귀책 사유로 서비스를 제공하지 못한 경우: 전액 또는 제공하지 못한 기간만큼 환불</li>
            <li>서비스 내용이 표시·광고와 다르거나 계약 내용과 다르게 이행된 경우: 관련 법령에 따라 환불</li>
          </ul>
        </section>

        <section>
          <h2 className="text-text-primary font-bold text-base mb-2">{SHOW_CONTINUE7 ? 5 : 4}. 자동 결제</h2>
          <p>{total}일 챌린지가 끝나도 자동으로 결제되지 않아. 정식 시즌은 원하는 사람만 따로 결제해.</p>
        </section>

        <section>
          <h2 className="text-text-primary font-bold text-base mb-2">{SHOW_CONTINUE7 ? 6 : 5}. 환불 신청 방법</h2>
          <p>이메일: justinshin3610@gmail.com · 전화: 010-4240-3121 · 인스타그램 DM @bali_tarzan</p>
          <p className="mt-2">환불은 요청일로부터 영업일 기준 3일 이내에 결제 취소로 처리해.</p>
        </section>

        <section>
          <h2 className="text-text-primary font-bold text-base mb-2">부칙</h2>
          <p>본 정책은 2026년 10월 27일부터 시행해.{SHOW_CONTINUE7 && ' 상품 2 환불 기준은 2026년 10월 28일에 추가하고 2026년 11월 11일에 개정했어.'} 시즌6 이전에 결제된 건은 결제 당시 안내된 환불정책을 적용해.</p>
        </section>

        <p className="text-text-muted pt-4">시행일: 2026년 10월 27일 · 개정일: 2026년 11월 11일</p>
      </div>
    </div>
  );
}
