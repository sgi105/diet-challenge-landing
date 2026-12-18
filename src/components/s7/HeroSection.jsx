import Button from '../ui/Button';
import { COHORT7, PROGRAM7, CTA_LABEL7 } from '../../data/season7';
import { HERO_MEDIA } from '../../data/season5v2';
import { useSeason7Status, COPY7 } from '../../hooks/useSeason7Status';
import { useApplicantCount } from '../../hooks/useApplicantCount';
import { spotsInfo } from '../../lib/spots';
import { useSectionViews } from '../../hooks/useSectionViews';

// 시즌7 히어로 (2026-12-18 개정) — 21일 팀 챌린지.
// 메인 카피(사용자 확정, 그대로): "혼자 하면 3일, 팀으로 하면 21일 연속."
// 보조: "6명이 한 팀, 21일 연속 하루도 안 빠지기" · 서브(사용자 문장 그대로): "억지로 버티는 운동은 끝났습니다. …"
// 줄 순서: 작게 조건(혼자 하면 3일,) → 중간(팀으로 하면) → 크게 결과(21일 연속).
// 하프·90일·28일·1만원 프레임과 A/B(B안 = 90일 몸)는 뺐다. 영상 밑 km 캡션도 하프 프레임이라 뺐다.
// 몸 다리 문장(12/18 Rafa 결정): 광고 몸 앵글에서 들어온 사람이 첫 줄에서 바로 이어지게, 제목 위에 작은 줄 하나만 얹는다.
// 후보 3개 — 기본은 1번. 시안 비교용으로 ?hb=1|2|3 (0 = 없음)으로 바꿔 볼 수 있다.
export const BRIDGE_LINES = [
  '',
  '인생 최고의 몸, 혼자선 안 됐다면',
  '몸 만들기, 매번 3일 만에 끝났다면',
  '매일 뛰면 몸은 따라와',
];
const BRIDGE_DEFAULT = 1;
function bridgeLine() {
  if (typeof window === 'undefined') return BRIDGE_LINES[BRIDGE_DEFAULT];
  const q = new URLSearchParams(window.location.search).get('hb');
  const n = q === null ? BRIDGE_DEFAULT : Number(q);
  return BRIDGE_LINES[n] ?? BRIDGE_LINES[BRIDGE_DEFAULT];
}

const USP = {
  line1: '혼자 하면 3일,',
  line2: '팀으로 하면',
  line3: `${COHORT7.trialDays}일 연속`,
};

// 세로 영상 한 칸 — 소리 없이 자동 반복. src가 없으면 자리 표시.
// 비율 4:5(1080×1350): 폰에서 칸 폭이 166px라 9:16은 가는 띠로 보이고, 1:1은 전신이 안 들어간다.
// 촬영은 9:16으로 하고 사람을 가운데 둔 채 위아래만 잘라 뽑는다.
function MediaSlot({ src, poster, label, accent, caption }) {
  // 라벨은 영상 왼쪽 위 작은 딱지. AFTER만 라임 — 크기가 작아 지원 버튼과 헷갈리지 않는다.
  const badge = label && (
    <span
      className={`absolute top-2 left-2 z-10 text-[10px] font-black tracking-[0.14em] px-2 py-0.5 rounded-full ${
        accent ? 'bg-accent-green text-bg-primary' : 'bg-black/55 text-white backdrop-blur-sm'
      }`}
    >
      {label}
    </span>
  );
  if (!src) {
    return (
      <div className="aspect-[4/5] rounded-2xl border-2 border-dashed border-white/25 bg-white/5 flex items-center justify-center">
        <span className="text-text-muted text-[11px] font-bold">세로 영상</span>
      </div>
    );
  }
  return (
    <div className="relative">
      {badge}
      <video
        src={src}
        poster={poster || undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="aspect-[4/5] w-full rounded-2xl object-cover bg-bg-deep shadow-[0_12px_32px_rgba(0,0,0,0.25)]"
      />
      {caption && (
        <p className={`mt-2 text-[13px] font-black break-keep ${accent ? 'text-accent-green' : 'text-text-secondary'}`}>
          {caption}
        </p>
      )}
    </div>
  );
}

export default function HeroSection({ onCTA }) {
  const bridge = bridgeLine();
  useSectionViews();
  const status = useSeason7Status();
  const copy = COPY7[status];
  const isClosed = status === 'closed';
  const isOfficial = status === 'official';

  const liveCount = useApplicantCount(isOfficial, COHORT7.cohortCode);
  const spots = isOfficial ? spotsInfo(liveCount) : null;
  // 버튼 보조문구: 남은 자리는 마감 임박(9자리 이하)일 때만 — 넉넉할 때 숫자를 보이면
  // 급할 이유가 없다는 신호가 된다. 그 외엔 단계별 문구(마감 시각).
  const ctaSub = spots?.low ? `정원 ${COHORT7.totalSpots}명 중 ${spots.remaining}자리 남음` : copy.ctaSub;

  // 모집 중엔 가격을 박은 버튼("19,000원으로 시작하기"). 오픈 전/마감 문구는 COPY7 그대로.
  const ctaLabel = isOfficial ? CTA_LABEL7 : copy.cta.hero;

  // overflow: clip — hidden 이면 안쪽 큰 배경 원(600px) 때문에 스크롤 이동(scrollIntoView 등)에 히어로가 옆으로 밀려
  // 버튼·보너스 카드 왼쪽이 잘려 보인다(가인 2026-10-22 스샷). clip 은 스크롤 자체가 안 생긴다. hidden 은 구형 브라우저용 대비.
  return (
    <section id="hero" className="relative overflow-hidden [overflow:clip]">
      <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none bg-accent-green/10" />

      <div className="relative px-6 pt-7 pb-14">
        <div className="relative z-10 text-center max-w-lg mx-auto">
          {/* 마감 상태만 도장으로 — 모집 중/오픈 전은 상단 띠가 이미 말해준다 */}
          {isClosed && (
            <div className="flex justify-center mb-5">
              <div className="inline-block transform -rotate-2 border-[3px] border-dashed border-accent-orange rounded-2xl bg-accent-orange/10 px-6 py-3">
                <div className="font-display text-[26px] leading-none tracking-[0.08em] text-accent-orange text-center">CLOSED</div>
                <div className="text-text-primary text-[11px] font-extrabold text-center mt-1.5 tracking-[0.12em]">이번 기수 마감</div>
              </div>
            </div>
          )}

          {bridge && (
            <p className="inline-block font-kr text-[13px] md:text-base font-extrabold text-bg-primary bg-accent-green rounded-full px-3.5 py-1.5 mb-3 break-keep animate-fade-up">
              {bridge}
            </p>
          )}
          <h1 className="break-keep animate-fade-up">
            <span className="block font-kr text-[19px] md:text-2xl font-black text-text-secondary leading-snug">
              {USP.line1}
            </span>
            <span className="block font-sans font-normal text-[31px] md:text-5xl text-text-primary leading-[1.2] mt-2">
              {USP.line2}
            </span>
            <span
              className="block font-sans font-normal text-[52px] md:text-8xl text-accent-green leading-[1.05] mt-1"
              style={{ textShadow: '0 0 32px rgba(200,255,77,0.45)' }}
            >
              {USP.line3}
            </span>
          </h1>

          {/* 영상 두 칸 — 왼쪽 비포 · 오른쪽 애프터 (각각 러닝 + 몸) */}
          <div className="grid grid-cols-2 gap-2.5 mt-6 animate-fade-up" style={{ animationDelay: '0.14s' }}>
            {HERO_MEDIA.map((m, i) => (
              <MediaSlot key={i} {...m} />
            ))}
          </div>

          {/* 보조 문구 + 사용자 서브 문장(그대로) */}
          <p className="text-left text-text-primary text-[24px] font-black leading-tight break-keep mt-7">
            <span className="text-accent-green">{COHORT7.teamSize}명이 한 팀,</span><br />
            {COHORT7.trialDays}일 연속 하루도 안 빠지기
          </p>
          <p className="text-left text-text-secondary text-[15px] font-semibold leading-relaxed break-keep mt-3">
            억지로 버티는 운동은 끝났어.<br />
            {COHORT7.teamSize}명이 한 팀으로 놀다 보면, 어느새 몸이 좋아지고 살이 빠져 있어.
          </p>
          <p className="text-left text-text-muted text-[13px] font-bold break-keep mt-3">
            하루 10분부터 시작 · {COHORT7.startDate} - {COHORT7.finalDate}
          </p>

          {isClosed && (
            <p className="text-text-secondary text-[13px] font-semibold leading-relaxed mt-4">
              다음 기수 열리면 <span className="text-text-primary font-extrabold">제일 먼저 문자</span>로 알려줄게.
            </p>
          )}

          <div className="mt-4">
            <Button
              onClick={onCTA}
              className="w-full animate-pulse-glow shadow-[0_12px_40px_rgba(200,255,77,0.4)] flex flex-col items-center justify-center leading-tight"
            >
              <span className="block">{ctaLabel}</span>
              <span className="block text-[11px] font-bold opacity-80 mt-1 tracking-wide">{ctaSub}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
