import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { logEvent, once } from './lib/eventLog';
import { metaTrack } from './lib/metaPixel';
import { useEngagement } from './hooks/useEngagement';
import { useOffer7 } from './hooks/useOffer7';
import HeroSection from './components/s7/HeroSection';
import PainPointSection from './components/s7/PainPointSection';
import TogetherSection from './components/s7/TogetherSection';
import SystemSection from './components/s7/SystemSection';
import PricingSection from './components/s7/PricingSection';
import NextStepSection from './components/s7/NextStepSection';
import StairSection from './components/s7/StairSection';
import { NpStory, NpTogetherProof, OutcomeSection, WhyDailySection, RoadmapSection, NpBodyProof, NpBonus, NpWhyToday } from './components/s7/NoPhoneCompact';
import { FAQ_NP, FAQ_NP_FREE, FAQ_NP_FREE30 } from './data/s7np';
// 노폰 오퍼 7섹션 순서 = 기본(2026-12-21 Rafa 승인 "바꾸자"). 옛 구성은 ?np=0 으로 비교용.
const NP = typeof window === 'undefined' || new URLSearchParams(window.location.search).get('np') !== '0';
import PaceResultSection from './components/s5/PaceResultSection';
import FounderSection from './components/s7/FounderSection';
import JoinLink from './components/s7/JoinLink';
import UrgencySection from './components/s7/UrgencySection';
import FAQSection from './components/s7/FAQSection';
import WhoSection from './components/s7/WhoSection';
import FinalCTASection from './components/s7/FinalCTASection';
import StickyCTA from './components/s7/StickyCTA';
import TestimonialSection from './components/sections/TestimonialSection';
import Footer from './components/layout/Footer';
import Button from './components/ui/Button';
import { useSeason7Status, COPY7, applyPathForStatus7 } from './hooks/useSeason7Status';
import { useApplicantCount } from './hooks/useApplicantCount';
import { spotsInfo } from './lib/spots';
import { COHORT7, TESTIMONIAL_IDS7, TESTIMONIAL_EXCERPTS7 } from './data/season7';

// 261130_team_run_season7 랜딩 — LandingPageS6 fork (시즌6 파일은 그대로 두고 /s6 에 아카이브).
// 2026-12-18 개정: 21일 팀 챌린지(12/23 수 ~ 1/12 화) · 참가비 19,000원(일회성) · 6명 한 팀.
//   하프·90일·28일·1만원 프레임은 걷어냈다. 레벨 맞춤 프로그램 섹션(LevelsSection)도 뺐다(지금 상품에 없음).
//   모집 오픈 전(upcoming)엔 메인 버튼 = 오픈 알림 신청(/notify), 결제는 공개 링크(/s7/join)로 미리 받는다.
//   보증금·환급·몰수 표현은 쓰지 않는다(PG 정책). 얼리버드 보너스 없음.
// 흐름은 v2와 같다: 목적지 → 공감·증거 → 후기 → 같이 하면 → 28일 프로그램 → 기록 → 오퍼 → 다음 단계 → 신뢰 → 마감
export default function LandingPageS7() {
  const navigate = useNavigate();
  const status = useSeason7Status();
  const isClosed = status === 'closed';
  const isUpcoming = status === 'upcoming';
  const acceptingApps = status === 'official';
  const copy = COPY7[status];
  // 모집 중엔 모든 버튼을 "19,000원으로 시작하기"로 통일. 오픈 전/마감은 공용 문구.
  const offer = useOffer7();   // /free = 무료 챌린지(보증금 3만 원) 오퍼
  const pricingFirst = offer.key === 'free'; // B만 가격 섹션을 첫 화면 바로 아래로
  const ctaLabel = acceptingApps ? offer.ctaLabel : null;
  const count = useApplicantCount(acceptingApps, COHORT7.cohortCode);

  useEffect(() => {
    if (once('page_view')) logEvent('page_view');
  }, []);
  useEngagement('s7');
  useEffect(() => {
    if (offer.key === 'free') document.title = `${offer.title} · 타잔런클럽 시즌7 · 완주하면 보증금 전액 환급`;
  }, [offer]);

  const spots = acceptingApps ? spotsInfo(count) : null;
  // 남은 자리는 마감 임박(9자리 이하)일 때만 띠에 노출. 넉넉하면 '선착순 30명' 그대로.
  const bannerText = spots?.low
    ? copy.banner.replace(`정원 ${COHORT7.totalSpots}명`, `🔥 ${spots.remaining}자리 남음`)
    : copy.banner;

  const handleCTA = (placement = 'unknown') => {
    track('landing_cta_click', { placement, status, variant: offer.key === 'free' ? offer.product : 's7' });
    logEvent('cta_click', { placement });
    metaTrack('ViewContent', { content_name: `cta_${placement}` });
    navigate(acceptingApps ? offer.base : applyPathForStatus7(status));
  };

  const scrollToCTA = (e) => {
    e.preventDefault();
    track('landing_banner_click', { status, variant: 's7' });
    logEvent('cta_click', { placement: 'banner' });
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  const bannerTone = (isClosed || isUpcoming)
    ? 'bg-accent-orange text-bg-primary'
    : 'bg-accent-green text-bg-primary';

  return (
    <div className="min-h-screen v2-no-pill v2-heads">
      <a
        href="#hero"
        onClick={scrollToCTA}
        className={`fixed top-0 left-0 right-0 z-50 ${bannerTone} text-center text-[11px] sm:text-sm font-extrabold py-2.5 px-3 block hover:brightness-105 transition-all tracking-tight leading-tight font-kr whitespace-nowrap overflow-hidden text-ellipsis`}
      >
        {bannerText}
      </a>
      <div className="pt-12">
        <HeroSection onCTA={() => handleCTA('hero')} />

        {NP ? (
          <>
            {/* B(/free): 가격·포함 내용·규칙을 첫 화면 바로 아래로 (Rafa 12/23 「랜딩 수정 TOP 3」 2번: 광고 방문 91%가 후기 전에 나가고 가격이 11장째였음) */}
            {pricingFirst && <PricingSection compact onCTA={() => handleCTA('pricing')} />}
            {/* 1 이야기 */}
            <NpStory />
            {/* 2 결과 + 3 로드맵 */}
            <OutcomeSection />
            <WhyDailySection />
            <RoadmapSection />
            {/* 1단계(팀 6명)가 실제로 어떤지 앱 화면 — 옛 구성에서 다시 가져옴(Rafa 12/21) */}
            <TogetherSection />
            {/* 증거: 완주율 그래프 + 리얼 후기 — 옛 구성에서 다시 가져옴(Rafa 12/21) */}
            <NpTogetherProof />
            <TestimonialSection pinnedIds={TESTIMONIAL_IDS7} excerpts={TESTIMONIAL_EXCERPTS7} />
            {/* 21일 → 100일 → 몸 + 몸 증거 */}
            <StairSection />
            <NpBodyProof />
            {/* 4 받는 것 + 5 투자는? */}
            {!pricingFirst && <PricingSection compact onCTA={() => handleCTA('pricing')} />}
            {/* 6 보너스 · 거르기 · FAQ */}
            <NpBonus />
            <FAQSection items={offer.key === 'free' ? (offer.fee === 30000 ? FAQ_NP_FREE30 : FAQ_NP_FREE) : FAQ_NP} />
            {/* 7 왜 오늘 */}
            {!isClosed && <NpWhyToday onCTA={() => handleCTA('final')} label={ctaLabel ?? copy.cta.hero} />}
          </>
        ) : (
          <>
          {/* 공감 → 원인은 '혼자' → 혼자 25% vs 함께 96% */}
          <PainPointSection />

          {/* 후기 → "같이 하면" 제목 바로 위 (가인 2026-09-19) */}
          <TestimonialSection pinnedIds={TESTIMONIAL_IDS7} excerpts={TESTIMONIAL_EXCERPTS7} />

          {/* 같이 하면 결국 하게 돼 — 팀 배정 · 응원 · 책임감 · 팀 우승 (앱 화면) */}
          <TogetherSection />

          {/* 21일 팀 챌린지 — 규칙 4개 · 21일 흐름 */}
          <SystemSection />

          {/* 21일 → 100일 → 몸 계단 (Rafa 12/21 운영 승인) */}
          <StairSection />

          {/* 기록 — (게임 섹션은 뺐다: 팀 대항전·상금은 공감 섹션 "팀 우승" 항목이 담당) */}
          {/* 21일 뒤 결과(지난 기수 기록) */}
          <PaceResultSection heading={<>지난 기수 5km 기록,<br /><span className="text-accent-green">21일 만에 이만큼</span></>} sub="Day 1과 Day 21에 같은 1km 테스트를 전력으로 뛰고, 5km 기록으로 환산했어." />

          {!isClosed && (
            <section className="px-6 pt-2 pb-10 max-w-lg mx-auto text-center">
              <Button onClick={() => handleCTA('mid_testimonial')} className="w-full max-w-xs">{ctaLabel ?? copy.cta.hero} →</Button>
            </section>
          )}

          {/* 오퍼 — 21일 팀 챌린지 19,000원(일회성) */}
          {/* 대상 선별 — 오는 사람 / 오지 마 짝(No-Phone 점검표 · landing-copy-voice 2·3) */}
          <WhoSection />

          <PricingSection onCTA={() => handleCTA('pricing')} />

          {/* 21일 끝나면 — 기록 경신 · 완주 혜택(정식 시즌 자격 1~2줄, 가격 없음) */}
          <NextStepSection />


          <FounderSection />
          {!isClosed && <UrgencySection hideCountdown />}
          <FAQSection />
          <FinalCTASection onCTA={() => handleCTA('final')} />
          </>
        )}
        {/* 결제 페이지(/s7/join) 공개 링크 — 맨 밑에 한 번만, 눈에 덜 띄게(가인 2026-10-28). 알림 모드에서만. */}
        {isUpcoming && <JoinLink placement="bottom" subtle />}
        <Footer />
        <StickyCTA onCTA={() => handleCTA('sticky')} label={ctaLabel ?? undefined} />
      </div>
    </div>
  );
}
