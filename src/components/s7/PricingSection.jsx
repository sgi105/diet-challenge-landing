import AnimateOnScroll from '../ui/AnimateOnScroll';
import Button from '../ui/Button';
import { useSeason7Status, COPY7 } from '../../hooks/useSeason7Status';
import { COHORT7, PROGRAM7, REFUND7 } from '../../data/season7';
import { INCLUDES_NP, AFTER_PAY_NP } from '../../data/s7np';
import { useOffer7 } from '../../hooks/useOffer7';

// 시즌7 오퍼 (2026-12-18 개정) — 21일 팀 챌린지 · 참가비 19,000원(일회성).
// 보증금·환급·페이백 표현은 쓰지 않는다(PG 정책). 정식 시즌 가격은 쓰지 않는다.
// 무엇을 받는지(포함 내역) + 환불 기준 한 줄을 여기서 밝힌다 — 결제 페이지(/s7/join)와 같은 내용.
// 받게 되는 것마다 '~할 수 있게' 혜택 한 줄(No-Phone 점검표 C11).
const INCLUDES = [
  { icon: '👥', title: `${COHORT7.teamSize}명 한 팀 배정`, desc: `${COHORT7.startDate} 앱에서 팀 공개 · 혼자 버티지 않게` },
  { icon: '🏃', title: '매일 할 운동이 정해져 있어', desc: '러닝 10분 → 15분 → 20분 · 뭘 할지 고민 없이 바로 나갈 수 있게' },
  { icon: '📊', title: '매주 팀 대결 · 실시간 점수판', desc: '앱에 인증하면 팀 점수가 바로 올라가 · 내가 한 게 팀 승리로 보이게' },
  { icon: '💪', title: '실력 테스트 2번', desc: `${COHORT7.testDate1} · ${COHORT7.testDate2} 푸시업 + 12분 달리기 · 강해진 걸 숫자로 보게` },
  { icon: '💬', title: '코치와 매일 소통 + 개인 메시지', desc: '질문하면 그날 안에 코치가 답해줘 · 막힌 채로 다음 날을 맞지 않게' },
];

// compact: 노폰 순서 시안(?np=1) — 4 받는 것("이렇게 받게 돼") → 5 "투자는?" 순으로 보여준다.
export default function PricingSection({ onCTA, compact = false }) {
  const status = useSeason7Status();
  const copy = COPY7[status];
  const offer = useOffer7();
  const isFree = offer.key === 'free';

  return (
    <section data-track="pricing" className="px-6 py-14 max-w-lg mx-auto text-center">
      {compact ? (
        <AnimateOnScroll>
          <h2 className="font-kr text-3xl md:text-5xl font-black text-text-primary leading-tight break-keep">21일 챌린지에<br />포함되어 있는 것</h2>
        </AnimateOnScroll>
      ) : (
        <AnimateOnScroll>
        <h2 className="font-sans font-normal text-[34px] leading-[1.2] text-text-primary break-keep">
          {COHORT7.trialDays}일 팀 챌린지<br />
          <span className="text-accent-green">{PROGRAM7.feeLabel}으로 시작해</span>
        </h2>
        <p className="text-text-secondary text-[15px] font-bold mt-2.5 break-keep">
          한 번 내면 끝. 하루 약 {Math.round(PROGRAM7.fee / COHORT7.trialDays / 100) * 100}원으로 21일 동안 매일 운동하는 사람이 돼
        </p>
      </AnimateOnScroll>
      )}

      <AnimateOnScroll animation="animate-scale-in">
        <div className="bg-bg-card rounded-[20px] p-5 mt-6 text-left shadow-[0_12px_40px_rgba(0,0,0,0.15)]">
          <div className="flex items-baseline justify-between border-b border-black/10 pb-3 mb-3">
            <p className="text-card-ink font-black text-[15px]">시즌7 · {COHORT7.startDate} - {COHORT7.finalDate}</p>
            {!compact && <p className="text-card-ink font-black text-[22px]">{PROGRAM7.fee.toLocaleString()}원</p>}
          </div>
          {/* 12/21 Rafa "너무 안 읽힌다" → compact는 2열 타일(아이콘 크게 · 제목 짧게) */}
          {compact ? (
          <ul className="grid grid-cols-2 gap-2">
            {INCLUDES_NP.map((it) => (
              <li key={it.short} className="rounded-2xl bg-bg-primary/[0.06] p-3">
                <span className="text-[26px] leading-none">{it.icon}</span>
                <p className="text-card-ink font-black text-[15px] leading-tight mt-2 break-keep">{it.short}</p>
                <p className="text-card-ink-muted text-[12px] font-semibold mt-1 leading-snug break-keep">{it.sub}</p>
              </li>
            ))}
          </ul>
          ) : (
          <ul className="space-y-2.5">
            {INCLUDES.map((it) => (
              <li key={it.title} className="flex items-start gap-2.5">
                <span className="text-lg leading-none mt-0.5">{it.icon}</span>
                <div>
                  <p className="text-card-ink font-bold text-sm leading-tight">{it.title}</p>
                  <p className="text-card-ink-muted text-xs mt-0.5">{it.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          )}
          {/* 결과에 묶인 약속(No-Phone 20, 예시 DSFI '될 때까지 계속'형). 돈을 돌려주는 형식은 PG 정책 때문에 쓰지 않는다. */}
          <div className="mt-4 rounded-xl bg-accent-green/15 border border-accent-green/50 px-3.5 py-3">
            <p className="text-card-ink font-black text-sm leading-snug break-keep">약속 하나</p>
            <p className="text-card-ink-muted text-xs font-semibold mt-1 leading-relaxed break-keep">
              {COHORT7.trialDays}일 하루도 안 빠졌는데 {COHORT7.testDate2} 기록이 {COHORT7.testDate1}보다 안 올랐으면, 다음 21일 챌린지는 무료로 한 번 더.
            </p>
          </div>
        </div>
      </AnimateOnScroll>

      {compact && isFree && (
        <AnimateOnScroll className="mt-8">
          {/* /free 오퍼 — 시즌6 「참가비 0원 + 보증금, 해내면 전액 환급 / 포기하면 못 돌려받음」 두 칸 구조를 토대로 */}
          <p className="text-text-secondary text-[15px] font-bold">투자는?</p>
          <p className="font-kr text-[40px] font-black text-accent-green leading-none mt-2">참가비 0원</p>
          <p className="text-text-primary text-[17px] font-black mt-3 break-keep">대신 보증금 {offer.feeLabel}을 걸어.</p>
          <p className="text-text-secondary text-[14px] font-bold mt-1 break-keep">돈이 걸려야 끝까지 해. 해내면 그대로 돌려받으니까 사실상 무료야.</p>
          <div className="grid grid-cols-2 gap-2.5 mt-5 text-left">
            <div className="rounded-[18px] bg-accent-green text-bg-primary p-4">
              <p className="text-[12px] font-black opacity-80">{COHORT7.trialDays}일 완주하면</p>
              <p className="font-kr text-[22px] font-black leading-tight mt-1">전액 환급</p>
              <p className="text-[12px] font-bold mt-1 break-keep">{offer.feeLabel} 그대로 · {offer.refundDate}부터</p>
            </div>
            <div className="rounded-[18px] bg-white/[0.08] border border-white/20 p-4">
              <p className="text-text-secondary text-[12px] font-black">하루라도 빠지면</p>
              <p className="font-kr text-[22px] font-black leading-tight mt-1 text-text-primary">환급 없음</p>
              <p className="text-text-muted text-[12px] font-bold mt-1 break-keep">보증금은 돌려받지 못해</p>
            </div>
          </div>
          {/* Rafa 12/23: 「하루라도 빠지면 보증금 못 받음」 바로 옆에 첫 3일 재도전 규칙 */}
          <p className="text-accent-green text-[13px] font-black mt-3 break-keep">단, 첫 3일만 성공하면 이후 빠져도 보증금 그대로 다음 기수 재도전 1번</p>
          <p className="text-text-muted text-[12px] font-semibold mt-1.5 break-keep">한 번 내면 끝 · 자동 결제 없음 · 시작 전엔 전액 환불</p>
          <div className="mt-5 text-left bg-white/[0.06] border border-white/15 rounded-[20px] p-4">
            <p className="text-accent-green text-[11px] font-black tracking-widest mb-2.5">결제하면 이렇게 돼</p>
            <ol className="space-y-2">
              {AFTER_PAY_NP.map((s, i) => (
                <li key={i} className="flex gap-3 text-[13px] break-keep">
                  <span className="shrink-0 w-16 text-text-muted font-bold">{s.when}</span>
                  <span className="text-text-primary font-semibold">{s.what}</span>
                </li>
              ))}
              <li className="flex gap-3 text-[13px] break-keep">
                <span className="shrink-0 w-16 text-text-muted font-bold">{offer.refundDate}</span>
                <span className="text-text-primary font-semibold">완주한 사람 보증금 전액 환급</span>
              </li>
            </ol>
            <p className="text-text-muted text-[12px] font-semibold mt-3 break-keep">질문은 확정 문자가 나간 번호로 자유롭게 해줘.</p>
          </div>
        </AnimateOnScroll>
      )}

      {compact && !isFree && (
        <AnimateOnScroll className="mt-8">
          <p className="text-text-secondary text-[15px] font-bold">투자는?</p>
          <p className="font-kr text-[40px] font-black text-accent-green leading-none mt-2">{PROGRAM7.feeLabel}</p>
          <p className="text-text-primary text-[15px] font-bold mt-3 break-keep">헬스장 1일권 가격이야. 헬스장 하루 값으로 {COHORT7.trialDays}일.</p>
          <p className="text-text-muted text-[12px] font-semibold mt-1 break-keep">한 번 내면 끝 · 자동 결제 없음</p>
          <div className="mt-5 text-left bg-white/[0.06] border border-white/15 rounded-[20px] p-4">
            <p className="text-accent-green text-[11px] font-black tracking-widest mb-2.5">결제하면 이렇게 돼</p>
            <ol className="space-y-2">
              {AFTER_PAY_NP.map((s, i) => (
                <li key={i} className="flex gap-3 text-[13px] break-keep">
                  <span className="shrink-0 w-16 text-text-muted font-bold">{s.when}</span>
                  <span className="text-text-primary font-semibold">{s.what}</span>
                </li>
              ))}
            </ol>
            <p className="text-text-muted text-[12px] font-semibold mt-3 break-keep">질문은 확정 문자가 나간 번호로 자유롭게 해줘.</p>
          </div>
        </AnimateOnScroll>
      )}

      <AnimateOnScroll>
        <Button
          onClick={onCTA}
          className="w-full mt-6 shadow-[0_12px_40px_rgba(200,255,77,0.4)] flex flex-col items-center justify-center leading-tight"
        >
          <span className="block">{status === 'official' ? offer.ctaLabel : copy.cta.pricing}</span>
          <span className="block text-[11px] font-bold opacity-80 mt-1 tracking-wide">{copy.ctaSub}</span>
        </Button>
        <p className="text-text-muted text-xs font-semibold mt-4 break-keep">
          {isFree ? offer.refundSummary : <>일회성 결제 · 자동 결제 없음 · {REFUND7.summary}</>}
        </p>
      </AnimateOnScroll>
    </section>
  );
}
