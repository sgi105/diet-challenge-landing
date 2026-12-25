import AnimateOnScroll from '../ui/AnimateOnScroll';
import Button from '../ui/Button';
import { COHORT7, PROGRAM7 } from '../../data/season7';
import { useApplicantCount } from '../../hooks/useApplicantCount';
import { CompareChart, ShakeClip } from './PainPointSection';

// 노폰 오퍼 7섹션 순서 시안(?np=1) — 2026-12-21 Rafa 인터뷰 답을 그대로 옮김(landing-copy-voice 8: 사용자 문장 그대로).
// 원문 구조: 1 이야기 → 2 결과 + "이렇게 해낼 거야" → 3 로드맵 → 4 받는 것 → 5 투자는? → 6 보너스·FAQ → 7 왜 오늘
//   [no-phone-offer-document.txt Section 1~7]. 증거는 진짜만: 앱 mission_logs 체중 기록으로 확인한 숫자만 쓴다.

const H2 = 'font-kr text-3xl md:text-5xl font-black text-text-primary leading-tight break-keep';

// ── 1 이야기 (Rafa 12/21 문장 그대로) ──
const BEAT = 'text-text-primary text-[17px] font-bold leading-snug break-keep';
const BEAT_SUB = 'text-text-secondary text-[15px] leading-relaxed mt-1.5 break-keep';
function StoryBeat({ tag, hot, last, children }) {
  return (
    <AnimateOnScroll className={last ? '' : 'pb-7'}>
      <span className={`absolute -left-6 mt-1 w-4 h-4 rounded-full ring-4 ring-bg-primary ${hot ? 'bg-accent-green' : 'bg-white'}`} />
      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[12px] font-black mb-2 ${hot ? 'bg-accent-green text-bg-primary' : 'bg-white/15 text-white'}`}>{tag}</span>
      {children}
    </AnimateOnScroll>
  );
}
const RUN_START = new Date('2025-11-17');
export function NpStory() {
  const days = Math.floor((new Date() - RUN_START) / 86400000) + 1;
  return (
    <section data-track="story" className="px-6 py-14 max-w-lg mx-auto">
      <AnimateOnScroll>
        <h2 className={H2}>나도 13년 동안<br />몸 못 만들었어.</h2>
        <ShakeClip />
      </AnimateOnScroll>
      {/* 12/21 Rafa "스토리 가독성이 떨어진다" → 회색 문단 카드 대신 단계별 타임라인(라벨 · 굵은 한 줄 · 보조 설명). 문장은 Rafa 원문 그대로 나눔. */}
      <div className="mt-8 relative pl-6">
        <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-white/25" />
        <StoryBeat tag="13년">
          <p className={BEAT}>13년 동안 운동을 꾸준히 못 했어.</p>
          <p className={BEAT_SUB}>"이번엔 진짜!!!" 하고 바로 작심삼일.</p>
        </StoryBeat>
        <StoryBeat tag="2025년" hot>
          <p className={BEAT}>그런데 2025년, 팀원들이랑 하이록스를 같이 나가기로 하고 준비를 시작한 날, <span className="text-accent-green">모든 게 바뀌었어.</span></p>
          <p className={BEAT_SUB}>운동을 혼자 하는 게 아니라 팀원들이랑 같이 하고, 대회 출전을 준비하니까 너무 재밌고 열심히 하게 되더라.</p>
        </StoryBeat>
        <StoryBeat tag="그때">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-bg-card rounded-2xl p-3"><p className="font-kr text-[28px] font-black text-bg-primary leading-none">180일</p><p className="text-card-ink text-[13px] font-bold mt-1">연속으로 운동</p></div>
            <div className="bg-bg-card rounded-2xl p-3"><p className="font-kr text-[28px] font-black text-bg-primary leading-none">1등</p><p className="text-card-ink text-[13px] font-bold mt-1">하이록스 버피 테스트</p></div>
          </div>
          <div className="flex gap-2 overflow-x-auto mt-2 pb-1" style={{ scrollbarWidth: 'none' }}>
            {[
              { src: '/founder/hyrox.jpg', label: 'HYROX' },
              { src: '/founder/hyrox_rank.png', label: '버피 1등' },
              { src: '/founder/marathon.png', label: '100K 울트라' },
            ].map((img) => (
              <div key={img.label} className="shrink-0 w-32 rounded-2xl overflow-hidden relative">
                <img src={img.src} alt={img.label} className="w-full aspect-square object-cover object-top" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <p className="absolute bottom-1.5 left-2 text-white text-[12px] font-semibold">{img.label}</p>
              </div>
            ))}
          </div>
        </StoryBeat>
        <StoryBeat tag="지금">
          <p className={BEAT}>지금은 매일 아침 러닝과 푸시업으로 하루를 시작해.</p>
          <p className={BEAT_SUB}>뛰고 땀 흘리는 와중에 기분이 다운되는 건 물리적으로 불가하거든? 아무리 힘든 날도 운동하고 나면 졸라 파이팅 넘치게 하루를 뿌실 준비가 되는 거지.</p>
        </StoryBeat>
        <StoryBeat tag="제일 좋은 건?" hot last>
          <p className={BEAT}>내가 먹고 싶은 대로 먹어도 365일 내내 복근이 있어.</p>
          <p className={BEAT_SUB}>어디 가나 몸 좋다고 칭찬받고, 사람들이 날 리스펙해(여자애들도 나에게 훨씬 더 친절하게 대해주고 ㅋㅋ)</p>
          {/* 12/21 Rafa: 복근 사진 + 푸시업하는데 대만 여자애들이 사진 찍자고 온 장면(B-roll 해변_푸시업 후 포징 / 여자_푸시업하는데 사진2) */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            {[
              { src: '/founder/abs-beach.jpg', label: '365일 복근', pos: 'object-[50%_30%]' },
              { src: '/founder/pushup-friends.jpg', label: '푸시업하는데 사진 찍자고 옴', pos: 'object-[50%_40%]' },
            ].map((img) => (
              <div key={img.src} className="rounded-2xl overflow-hidden relative">
                <img src={img.src} alt={img.label} className={`w-full aspect-[4/5] object-cover ${img.pos}`} loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <p className="absolute bottom-1.5 left-2 right-2 text-white text-[12px] font-semibold break-keep">{img.label}</p>
              </div>
            ))}
          </div>
          <p className={BEAT + ' mt-3'}>내가 운동을 <span className="text-accent-green">{days}일 연속</span>했는데 뭘 못해?</p>
          <p className={BEAT_SUB}>뭐든지 할 수 있다는 자신감이 생겼어.</p>
        </StoryBeat>
      </div>
      <AnimateOnScroll className="mt-6">
        <div className="bg-accent-green rounded-[20px] p-5">
          <p className="text-bg-primary text-[15px] font-bold break-keep">결국 결정적으로 도움이 된 건 두 가지였어.</p>
          <p className="text-bg-primary text-[18px] font-black mt-2.5 break-keep">① 사람들이랑 같이 준비했다는 거</p>
          <p className="text-bg-primary text-[18px] font-black mt-1 break-keep">② 하루도 안 빠지고 매일 한다는 마인드</p>
        </div>
      </AnimateOnScroll>
    </section>
  );
}

// ── 2 결과 ──
export function OutcomeSection() {
  return (
    <section data-track="outcome" className="px-6 pt-14 pb-4 max-w-lg mx-auto text-center">
      <AnimateOnScroll>
        <p className="text-accent-green text-[12px] font-black tracking-widest mb-3">
          우리 목표 · {COHORT7.startDate} - {COHORT7.finalDate}
        </p>
        <h2 className={H2}>
          하루도 안 빠지고<br />
          <span className="text-accent-green">{COHORT7.trialDays}일 연속 운동하기</span>
        </h2>
        <p className="text-text-secondary text-[15px] font-semibold leading-relaxed mt-4 break-keep">
          계속 못 하다가, {COHORT7.trialDays}일 연속으로 운동했다는 그 사실.<br />그게 이번 목표야.
        </p>
      </AnimateOnScroll>
    </section>
  );
}

// ── 증거: 같이 하면 결국 하게 돼 (옛 구성 공감 섹션의 그래프를 다시 씀, Rafa 12/21 "비주얼 다시 넣자") ──
export function NpTogetherProof() {
  return (
    <section data-track="completion_graph" className="px-6 pt-4 pb-10 max-w-lg mx-auto text-center">
      <AnimateOnScroll>
        <p className="font-sans font-normal text-[40px] leading-[1.1] text-text-primary">같이 하면,</p>
        <p className="font-sans font-normal text-[40px] leading-[1.1] text-accent-green mt-1">결국 하게 돼.</p>
      </AnimateOnScroll>
      <AnimateOnScroll className="mt-6">
        <CompareChart />
      </AnimateOnScroll>
    </section>
  );
}

// ── 2-1 왜 매일이야 (Rafa 12/21 설명 그대로) — 「하루라도 빠지면 끝」을 벌칙이 아니라 이 챌린지가 되는 이유로 보여준다. ──
// 12/21 Rafa "질문이 너무 작고 예시가 너무 많다, 너무 길다" → 질문을 큰 제목으로, 핑계 3개 · 대처 2개만.
// 12/21 Rafa: 제목 「주 3회 운동이 목표면 / 매일 운동이 목표면」, 같은 상황끼리 1:1 짝. 문장은 Rafa 원문.
const PAIRS = [
  ['비 오는 날', '오늘 비 오니까 내일 하자', '비 안 맞고 뛸 수 있는 데는 어디지?'],
  ['컨디션 안 좋은 날', '컨디션 안 좋으니까 내일 하자', '오늘은 페이스를 낮춰서 뛰어야겠다'],
  ['저녁 약속 있는 날', '친구랑 약속 있으니까 내일 하자', '오늘 아침에 뛰고 나가야겠다'],
];
export function WhyDailySection() {
  return (
    <section data-track="why_daily" className="px-6 pt-6 pb-10 max-w-lg mx-auto">
      <AnimateOnScroll>
        <h2 className={H2 + ' text-center'}>왜 하루도<br />안 빠져야 해?</h2>
        <p className="text-text-primary text-[17px] font-bold leading-snug mt-4 text-center break-keep">
          매일 하면 <span className="text-accent-green">할까 말까</span> 고민을 안 하게 돼.
        </p>
      </AnimateOnScroll>
      <AnimateOnScroll className="mt-6">
        <div className="grid grid-cols-2 gap-2 mb-2">
          <p className="text-text-secondary text-[13px] font-black text-center">주 3회 운동이 목표면</p>
          <p className="text-accent-green text-[13px] font-black text-center">매일 운동이 목표면</p>
        </div>
        <div className="space-y-2">
          {PAIRS.map(([when, excuse, how]) => (
            <div key={when}>
              <p className="text-text-primary text-[12px] font-bold mb-1">{when}</p>
              <div className="grid grid-cols-2 gap-2">
                <p className="bg-white/[0.08] border border-white/15 rounded-2xl p-3 text-text-secondary text-[14px] font-semibold leading-snug line-through decoration-white/50 break-keep">“{excuse}”</p>
                <p className="bg-bg-card rounded-2xl p-3 text-bg-primary text-[14px] font-bold leading-snug break-keep">“{how}”</p>
              </div>
            </div>
          ))}
        </div>
      </AnimateOnScroll>
      <AnimateOnScroll className="mt-6">
        <p className="text-center text-text-primary text-[18px] font-black leading-snug break-keep">
          하루도 빠지면 안 된다는,<br /><span className="text-accent-green">배수의 진을 치고 해야 된다.</span>
        </p>
        <p className="text-center text-text-secondary text-[15px] font-semibold mt-2 break-keep">안 그러면 예전이랑 똑같이 작심삼일의 반복이다.</p>
      </AnimateOnScroll>
    </section>
  );
}

// ── 3 로드맵 (Rafa 12/21 확정: 1 팀+라이브 게임 · 2 피지컬 레벨업 · 3 21일 완주) ──
// 12/21 Rafa "글이 많고 비주얼이 없다" → 단계마다 그림 하나(팀 6명 · 기록 전후 · 21칸) + 글은 Rafa 문장만 짧게.
//   5km 기록 섹션(PaceResultSection)은 "별로 안 중요" → 빼고, 실제 기록 1건(정ㅇ회)을 2단계 그림으로 씀.
// 12/21 Rafa: 1단계 = 「팀 6명」 + 「매주 펼쳐지는 팀 경쟁」, WHITE 팀 vs BLUE 팀 도식. (진영 대결은 season7.js 규칙: 12/31부터 매주)
function TeamSide({ name, white }) {
  return (
    <div className={`flex-1 rounded-2xl p-2.5 text-center ${white ? 'bg-white border-2 border-bg-primary/15' : 'bg-bg-primary'}`}>
      <p className={`font-display text-[20px] leading-none ${white ? 'text-bg-primary' : 'text-white'}`}>{name}</p>
      <div className="grid grid-cols-3 gap-1 mt-2 w-fit mx-auto">
        {Array.from({ length: 6 }, (_, k) => (
          <span key={k} className={`w-5 h-5 rounded-full ${white ? 'bg-bg-primary/15' : 'bg-white/35'}`} />
        ))}
      </div>
      <p className={`text-[11px] font-bold mt-1.5 ${white ? 'text-card-ink-muted' : 'text-white/85'}`}>6명씩 여러 팀</p>
    </div>
  );
}
function TeamViz() {
  return (
    <div className="mt-3">
      <div className="flex items-center gap-2">
        <TeamSide name="WHITE" white />
        <span className="font-display text-[22px] text-bg-primary shrink-0">VS</span>
        <TeamSide name="BLUE" />
      </div>
    </div>
  );
}
function LevelViz() {
  return (
    <div className="mt-3 rounded-xl bg-bg-primary/[0.06] px-3 py-2.5">
      <p className="text-card-ink-muted text-[12px] font-bold">지난 기수 정ㅇ회 · 5km 환산</p>
      <p className="flex items-baseline gap-2 mt-0.5 tabular-nums">
        <span className="font-display text-[24px] text-card-ink-muted">32:29</span>
        <span className="text-accent-green font-black">→</span>
        <span className="font-display text-[34px] text-bg-primary leading-none">23:37</span>
        <span className="ml-auto rounded-full bg-accent-green text-bg-primary text-[12px] font-black px-2 py-0.5">−8분 52초</span>
      </p>
    </div>
  );
}
function StreakViz() {
  return (
    <div className="mt-3 grid grid-cols-7 gap-1.5 max-w-[220px]">
      {Array.from({ length: COHORT7.trialDays }, (_, k) => (
        <span key={k} className="aspect-square rounded-md bg-bg-primary text-accent-green text-[12px] font-black flex items-center justify-center">{k === COHORT7.trialDays - 1 ? '🏁' : '✓'}</span>
      ))}
    </div>
  );
}
const PHASES = [
  {
    label: '1단계', title: '팀 6명, 매주 펼쳐지는 팀 경쟁', viz: <TeamViz />,
    desc: <><b className="text-card-ink">수·일 오전 7시마다 펼쳐지는 라이브 러닝 배틀.</b> 나 혼자 안 하면 민폐. 정말 하기 싫은 날에도 팀에게 쪽팔리지 않게 운동하러 나가는 나를 발견할 거야.</>,
  },
  {
    label: '2단계', title: '숫자로 보이는 내 피지컬 레벨업', viz: <LevelViz />,
    desc: <>21일 뒤, 내 피지컬이 좋아진 걸 숫자로 증명해 봐.</>,
  },
  {
    label: '3단계', title: `${COHORT7.trialDays}일 연속 완주`, viz: <StreakViz />,
    desc: <>100일까지 가는 운동 습관의 시작. 여기까지 왔으면 몸이 좋아질 수밖에 없다.</>, highlight: true,
  },
];
const RULES = [
  ['🏃', '바쁜 날', `러닝 ${PROGRAM7.minRunKm}km + 푸시업 ${PROGRAM7.minPushups}개면 성공`],
  ['🩹', '다친 날', '진단서 내면 패스'],
  ['🔁', '3일 넘기고 탈락', '보증금 그대로 다음 기수 재도전'],
];
export function RoadmapSection() {
  return (
    <section data-track="roadmap" className="px-6 pt-4 pb-14 max-w-lg mx-auto">
      <AnimateOnScroll>
        <p className="text-text-primary text-lg font-black mb-3 text-center break-keep">이렇게 해낼 거야</p>
        <div className="space-y-2">
          {PHASES.map((w) => (
            <div key={w.label} className={`rounded-2xl p-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ${w.highlight ? 'bg-accent-green text-bg-primary' : 'bg-bg-card text-card-ink'}`}>
              <p className={`text-[12px] font-extrabold tracking-widest ${w.highlight ? 'text-bg-primary/80' : 'text-card-ink-muted'}`}>{w.label}</p>
              <p className={`font-black text-[17px] leading-tight mt-1 break-keep ${w.highlight ? 'text-bg-primary' : 'text-card-ink'}`}>{w.title}</p>
              {w.viz}
              <p className={`text-sm leading-relaxed mt-2.5 break-keep ${w.highlight ? 'text-bg-primary/85' : 'text-card-ink-muted'}`}>{w.desc}</p>
            </div>
          ))}
        </div>
      </AnimateOnScroll>
      <AnimateOnScroll className="mt-4">
        <div className="bg-white/[0.06] border border-white/15 rounded-[20px] p-4">
          <p className="text-accent-green text-[12px] font-black tracking-widest mb-1.5">규칙은 하나</p>
          <p className="text-text-primary text-[18px] font-black leading-snug break-keep">{COHORT7.trialDays}일 연속. 하루라도 빠지면 끝.</p>
          <ul className="mt-3 space-y-2">
            {RULES.map(([ic, k, v]) => (
              <li key={k} className="flex items-center gap-2.5 text-[13px] break-keep">
                <span className="w-8 h-8 shrink-0 rounded-full bg-white/10 flex items-center justify-center text-[15px]">{ic}</span>
                <span className="text-text-secondary font-bold w-[92px] shrink-0">{k}</span>
                <span className="text-text-primary font-bold">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </AnimateOnScroll>
    </section>
  );
}

// ── 몸 증거 (계단 아래). 앱 체중 기록(mission_logs, 저울 사진 포함)으로 확인한 숫자. 12/21 조회: 5회 이상 기록 93명 중 10kg 이상 1명.
//   20대 남성 = 동의 미확인이라 이름·나이·사진 없이(Rafa 12/21 "얼굴이랑 이름만 안 나오면"). 한ㅇ진 = 동의 받음(Rafa 12/21).
//   한ㅇ진 수치는 보수적으로(처음 3개 기록 중간값 74.1 → 앞뒤 확인한 최저 67.9).
export function NpBodyProof() {
  const items = [
    { who: '20대 남성 멤버', cut: '−18.9kg', detail: '101.0kg → 82.0kg · 64일' },
    { who: '한ㅇ진 (여)', cut: '−6.2kg', detail: '74.1kg → 67.9kg · 75일' },
  ];
  return (
    <section data-track="body_proof" className="px-6 pb-10 max-w-lg mx-auto">
      {/* 12/21 Rafa "몸 좋아지는 사진 추가" → 지금 몸 사진 2장. BEFORE는 맨 위 영상에 이미 있어서 안 넣음(Rafa 12/21) */}
      <AnimateOnScroll>
        {/* 12/21 Rafa: 「몸이 좋아질 수밖에 없어」 사진은 발리 사진 한 장만 */}
        <div className="relative rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.25)] mb-5">
          {/* 12/23 Rafa: B-roll 「몸_풀밭에서 푸시업하고 포징」 30.3~36.3초, 소리 없는 반복 영상 */}
          <video src="/founder/body-grass.mp4" poster="/founder/body-grass.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="발리타잔 풀밭에서 푸시업 후 포징" className="w-full aspect-[4/5] object-cover" />
          <span className="absolute top-3 left-3 rounded-full px-3 py-1 text-[12px] font-black bg-accent-green text-bg-primary">몸이 좋아질 수밖에 없어</span>
        </div>
      </AnimateOnScroll>
      <AnimateOnScroll>
        <p className="text-text-secondary text-[13px] font-bold tracking-widest mb-2">지난 멤버 앱 체중 기록</p>
        <div className="grid grid-cols-2 gap-2">
          {items.map((it) => (
            <div key={it.who} className="bg-bg-card rounded-2xl p-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
              <p className="text-card-ink-muted text-[12px] font-bold">{it.who}</p>
              <p className="font-kr text-[26px] font-black text-bg-primary leading-none mt-1.5 tabular-nums">{it.cut}</p>
              <p className="text-card-ink-muted text-[12px] font-semibold mt-1.5 tabular-nums">{it.detail}</p>
            </div>
          ))}
        </div>
        <p className="text-text-secondary text-[12px] font-medium mt-2 break-keep">매일 저울 사진으로 인증한 앱 기록. 개인차가 있어.</p>
      </AnimateOnScroll>
    </section>
  );
}

// ── 6 보너스: 러닝폼 1:1 피드백 결제 선착순 10명 (Rafa 12/21). 남은 자리 = 10 − 결제 인원(실데이터). ──
const FORM_SPOTS = 10;
export function NpBonus() {
  const count = useApplicantCount(true, COHORT7.cohortCode);
  const left = count == null ? null : Math.max(0, FORM_SPOTS - count);
  return (
    <section data-track="bonus" className="px-6 pb-14 max-w-lg mx-auto">
      <AnimateOnScroll>
        <p className="text-accent-orange text-[12px] font-black tracking-widest mb-2 text-center">결제 선착순 {FORM_SPOTS}명 보너스</p>
        <div className="flex items-center gap-3.5 bg-bg-card rounded-3xl p-4 shadow-[0_12px_40px_rgba(0,0,0,0.15)]">
          <div className="relative shrink-0 overflow-hidden rounded-xl bg-bg-deep w-20 h-20">
            <video src="/s6/run-slow.mp4?v=1" poster="/s6/run-slow.jpg?v=1" autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover object-[22%_40%]" />
          </div>
          <div className="min-w-0">
            <p className="text-card-ink font-black text-[15px] leading-tight break-keep">1:1 러닝폼 영상 피드백</p>
            <p className="text-card-ink-muted text-[13px] mt-1 leading-snug break-keep">내 러닝 영상 찍어서 보내면 코치가 직접 봐줄게</p>
            {left != null && (
              <p className="text-accent-orange text-[12px] font-black mt-1.5">{left > 0 ? `남은 자리 ${left}/${FORM_SPOTS}` : '선착순 마감'}</p>
            )}
          </div>
        </div>
        <div className="mt-3 bg-white/[0.06] border border-white/15 rounded-[20px] p-4">
          <p className="text-accent-green text-[12px] font-black tracking-widest mb-1.5">완주하면</p>
          <p className="text-text-primary text-[14px] font-bold leading-snug break-keep">
            정식 시즌 합류 자격. 시즌 끝까지 가면 우승 상품 총 100만 원.
          </p>
          <p className="text-text-secondary text-[12px] font-semibold mt-1 break-keep">{COHORT7.trialDays}일만 하고 끝내도 돼. 자동 결제 없어.</p>
        </div>
      </AnimateOnScroll>
    </section>
  );
}

// ── 7 왜 오늘 (Rafa 12/21 문장 그대로) ──
export function NpWhyToday({ onCTA, label }) {
  return (
    <section data-track="final" className="px-6 py-14 max-w-lg mx-auto text-center">
      <AnimateOnScroll>
        <p className="text-accent-orange text-[12px] font-black tracking-widest mb-3">
          {COHORT7.deadlineLabel} 마감 · 정원 {COHORT7.totalSpots}명
        </p>
        <h2 className={H2}>
          두 번째로 시작하기<br />좋을 때는<br /><span className="text-accent-green">바로 오늘</span>
        </h2>
        <p className="text-text-secondary text-[15px] font-semibold leading-relaxed mt-5 break-keep">
          쉽게 미루는 사람은 절대로 시작하지 못한다.<br />
          가장 시작하기 좋을 때는 10년 전이었고,<br />
          두 번째로 시작하기 좋을 때는 바로 오늘이다.<br />
          <b className="text-text-primary">바로 시작하자.</b>
        </p>
        <p className="text-text-secondary text-[12px] font-semibold mt-4 break-keep">
          {COHORT7.startDate} 다 같이 시작해서 {COHORT7.finalDate}에 끝나. 2027년이 오기 전에 이미 시작해 있는 거야. 이번에 놓치면 다음 기수는 다음 달.
        </p>
      </AnimateOnScroll>
      <AnimateOnScroll className="mt-7">
        <Button onClick={onCTA} className="w-full">{label} →</Button>
      </AnimateOnScroll>
    </section>
  );
}
