import AnimateOnScroll from '../ui/AnimateOnScroll';
import { COHORT7 } from '../../data/season7';

// 대상 선별 (2026-12-18, No-Phone 점검 + landing-copy-voice 2·3).
// '이런 사람' / '오지 마'를 같은 축(혼자 vs 같이, 매일 각오)으로 거울처럼 짝지어 쓴다.
const PAIRS = [
  {
    yes: '혼자선 3일 만에 그만두지만, 누가 같이 하면 끝까지 하는 사람',
    no: '혼자서도 매일 운동 잘 하는 사람은 신청하지 마. 이건 혼자선 안 되는 사람을 위한 거야.',
  },
  {
    yes: `${COHORT7.trialDays}일 동안 하루도 안 빠지고 매일 10분은 낼 각오가 된 사람`,
    no: '하루쯤 빠져도 된다고 생각하면 신청하지 마. 하루라도 빠지면 끝이야.',
  },
];

export default function WhoSection() {
  return (
    <section className="px-6 py-14 max-w-lg mx-auto">
      <AnimateOnScroll>
        <h2 className="font-kr text-3xl md:text-5xl font-black mb-8 text-center text-text-primary leading-tight break-keep">
          이런 사람만<br />
          <span className="text-accent-green">신청해</span>
        </h2>
      </AnimateOnScroll>
      <AnimateOnScroll>
        <div className="bg-bg-card rounded-3xl p-5 shadow-[0_12px_40px_rgba(0,0,0,0.15)] space-y-5">
          {PAIRS.map((p) => (
            <div key={p.yes} className="space-y-2">
              <p className="flex items-start gap-2.5 text-card-ink font-bold text-[15px] leading-snug break-keep">
                <span className="leading-none mt-0.5">✅</span>
                <span>{p.yes}</span>
              </p>
              <p className="flex items-start gap-2.5 text-card-ink-muted text-sm leading-snug break-keep">
                <span className="leading-none mt-0.5">⛔</span>
                <span>{p.no}</span>
              </p>
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </section>
  );
}
