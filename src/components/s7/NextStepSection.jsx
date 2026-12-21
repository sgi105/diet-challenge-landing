import AnimateOnScroll from '../ui/AnimateOnScroll';
import { COHORT7 } from '../../data/season7';

// 시즌7 (2026-12-18 개정) — 21일이 끝나면 무엇이 남는지. 완주 혜택만 짧게.
// 정식 시즌은 여기와 FAQ에만 1~2줄. 가격(490,000원)은 쓰지 않는다. 환급·페이백 표현 금지.
const ITEMS = [
  { label: COHORT7.testDate2.replace(/\(.*\)/, ''), title: '내 기록이 얼마나 올랐는지', desc: `${COHORT7.testDate1} 첫 테스트와 같은 종목으로 다시 측정 · 지난 기수 정O회는 5km 환산 8분 52초 단축` },
  { label: COHORT7.finalDate.replace(/\(.*\)/, ''), title: `${COHORT7.trialDays}일 연속 완주`, desc: '하루도 안 빠진 나, 그게 제일 큰 결과야' },
];

export default function NextStepSection() {
  return (
    <section className="px-6 py-14 max-w-lg mx-auto">
      <AnimateOnScroll>
        <h2 className="font-kr text-3xl md:text-5xl font-black text-center mb-8 text-text-primary leading-tight break-keep">
          {COHORT7.trialDays}일 끝나면<br />
          <span className="text-accent-green">뭐가 남아?</span>
        </h2>
      </AnimateOnScroll>

      <AnimateOnScroll>
        <div className="space-y-2">
          {ITEMS.map((it) => (
            <div key={it.label} className="flex items-center gap-3 rounded-2xl p-4 bg-bg-card text-card-ink shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
              <span className="text-[11px] font-extrabold tracking-widest shrink-0 w-12 text-card-ink-faint">{it.label}</span>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-base leading-tight text-card-ink break-keep">{it.title}</p>
                <p className="text-sm text-card-ink-muted break-keep">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll className="mt-6">
        <div className="bg-white/[0.06] border border-white/15 rounded-[20px] p-4">
          <p className="text-accent-green text-[11px] font-black tracking-widest mb-2">완주 혜택</p>
          <p className="text-text-primary text-[15px] font-black leading-snug break-keep">
            완주한 사람에게만 정식 시즌 합류 자격
          </p>
          <p className="text-text-secondary text-[13px] font-semibold leading-relaxed mt-1 break-keep">
            {COHORT7.trialDays}일 완주만 하고 끝내도 돼. 자동 결제 없어.
          </p>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
