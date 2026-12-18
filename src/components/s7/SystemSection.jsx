import AnimateOnScroll from '../ui/AnimateOnScroll';
import { PROGRAM7, COHORT7, WEEKS7 } from '../../data/season7';

// 시즌7 (2026-12-18 개정) — 21일 팀 챌린지 규칙과 흐름을 보여주는 자리.
// 규칙: 매일 최소 러닝 1km + 푸시업 10개 인증 · 21일 연속 · 하루라도 빠지면 챌린지 종료.
// 내부 용어(트라이아웃·디비전·DNF·클린 시트)는 쓰지 않는다 — 일상어만.
const RULES = [
  { icon: '👥', title: `${COHORT7.teamSize}명이 한 팀`, desc: 'BLUE · WHITE 두 진영으로 나뉘어 매주 팀 대결' },
  { icon: '✅', title: '매일 인증', desc: `프로그램은 하루 러닝 10분부터. 바쁜 날은 최소 러닝 ${PROGRAM7.minRunKm}km + 푸시업 ${PROGRAM7.minPushups}개만 해도 성공` },
  { icon: '🔥', title: '내가 쉬면 팀이 진다', desc: '팀 점수는 실시간 점수판에 바로 떠' },
  { icon: '⛔', title: '하루라도 빠지면 끝', desc: `${COHORT7.trialDays}일 연속, 하루도 안 빠진 사람만 완주` },
];

export default function SystemSection() {
  return (
    <section className="px-6 py-14 max-w-lg mx-auto">
      <AnimateOnScroll>
        <h2 className="font-kr text-3xl md:text-5xl font-black mb-4 text-text-primary leading-tight break-keep">
          하루 10분부터<br />
          조금씩 늘려 가<br />
          <span className="text-accent-green">{COHORT7.trialDays}일 연속이면 돼</span>
        </h2>
        <div className="text-text-secondary text-center text-[15px] mb-8 leading-relaxed break-keep space-y-3">
          <p>
            바쁘고 아픈 날도<br />
            러닝 {PROGRAM7.minRunKm}km + 푸시업 {PROGRAM7.minPushups}개만 하면 그날은 성공.
          </p>
          <p>
            어려운 건 운동이 아니라<br />
            하루도 안 빠지는 거야.
          </p>
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll>
        <div className="bg-bg-card rounded-3xl p-5 shadow-[0_12px_40px_rgba(0,0,0,0.15)]">
          <p className="text-card-ink-faint text-[11px] font-extrabold tracking-widest mb-3">규칙은 이게 전부야</p>
          <ul className="space-y-3">
            {RULES.map((r) => (
              <li key={r.title} className="flex items-start gap-3">
                <span className="text-lg leading-none mt-0.5">{r.icon}</span>
                <div>
                  <p className="text-card-ink font-bold text-[15px] leading-tight">{r.title}</p>
                  <p className="text-card-ink-muted text-[13px] mt-0.5 break-keep">{r.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll className="mt-8">
        <p className="text-text-muted text-xs font-bold tracking-widest mb-3">
          {COHORT7.trialDays}일, 3단계
        </p>
        <div className="space-y-2">
          {WEEKS7.map((w) => (
            <div
              key={w.label}
              className={`flex items-center gap-3 rounded-2xl p-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ${
                w.highlight ? 'bg-accent-green text-bg-primary' : 'bg-bg-card text-card-ink'
              }`}
            >
              <span
                className={`text-[11px] font-extrabold tracking-widest shrink-0 w-16 ${
                  w.highlight ? 'text-bg-primary/80' : 'text-card-ink-faint'
                }`}
              >
                {w.label}
              </span>
              <div className="flex-1 min-w-0">
                <p className={`font-bold text-base leading-tight ${w.highlight ? 'text-bg-primary' : 'text-card-ink'}`}>
                  {w.title}
                </p>
                <p className={`text-sm break-keep ${w.highlight ? 'text-bg-primary/80' : 'text-card-ink-muted'}`}>
                  {w.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </section>
  );
}
