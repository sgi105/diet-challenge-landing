import AnimateOnScroll from '../ui/AnimateOnScroll';
import { COHORT7 } from '../../data/season7';

// 시즌7 계단 섹션(12/19 Rafa 요청): 「21일 버티면 → 100일 간다 → 몸이 좋아질 수밖에 없어」 논리를 한 장면으로.
// 숫자 근거: 21일 챌린지 + 정식 시즌 3개월(약 90일) ≈ 110일 → 「100일」. 정식 시즌 가격은 쓰지 않는다.
// 문구 확정: 3칸 「몸이 좋아질 수밖에 없어」(Rafa 12/19 OK). 보장성 표현(「만들어진다」)은 쓰지 않음.
const STEPS = [
  { tag: '이번 챌린지', big: `첫 ${COHORT7.trialDays}일`, small: '매일 하는 게 당연해져', h: 'h-[128px]' },
  { tag: '완주한 사람만', big: '100일', small: '완주한 팀이랑 계속 가', h: 'h-[176px]' },
  { tag: '그다음', big: '몸이', small: <>좋아질<br />수밖에 없어</>, h: 'h-[224px]', hi: true },
];

export default function StairSection() {
  return (
    <section data-track="stair" className="px-6 py-14 max-w-lg mx-auto">
      <AnimateOnScroll>
        <h2 className="font-kr text-3xl md:text-5xl font-black text-center mb-8 text-text-primary leading-tight break-keep">
          {COHORT7.trialDays}일만 버티면,<br />
          <span className="text-accent-green">100일 간다</span>
        </h2>
      </AnimateOnScroll>

      <AnimateOnScroll>
        <div className="flex items-end gap-2" role="img" aria-label="첫 21일 매일 하는 게 당연해져, 100일 완주한 팀이랑 계속 가, 그다음 몸이 좋아질 수밖에 없어">
          {STEPS.map((s, i) => (
            <div key={s.tag} className="flex-1 min-w-0 flex flex-col items-stretch">
              <span className={`self-start text-[10px] font-black tracking-wide rounded-full px-2 py-0.5 mb-1.5 whitespace-nowrap ${s.hi ? 'bg-accent-green text-bg-primary' : 'bg-white/10 text-text-secondary'}`}>{s.tag}</span>
              <div className={`${s.h} rounded-t-2xl rounded-b-md p-3 flex flex-col justify-end ${s.hi ? 'bg-accent-green text-bg-primary shadow-[0_0_32px_rgba(200,255,77,0.35)]' : 'bg-bg-card text-card-ink'}`}>
                <p className={`font-kr font-black leading-none ${s.hi ? 'text-[34px]' : 'text-[26px]'}`}>{s.big}</p>
                <p className={`text-[13px] font-extrabold leading-snug mt-2 break-keep ${s.hi ? 'text-bg-primary' : 'text-card-ink-muted'}`}>{s.small}</p>
              </div>
              {i < STEPS.length - 1 && <span className="sr-only">다음</span>}
            </div>
          ))}
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll className="mt-6">
        <p className="text-center text-text-secondary text-[15px] font-semibold leading-relaxed break-keep">
          어려운 건 100일이 아니라 첫 {COHORT7.trialDays}일이야.<br />
          그래서 첫 {COHORT7.trialDays}일을 <span className="text-text-primary font-extrabold">{COHORT7.teamSize}명이 같이</span> 버텨.
        </p>
      </AnimateOnScroll>
    </section>
  );
}
