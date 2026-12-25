import { useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { metaTrack } from './lib/metaPixel';
import HeroSection from './components/sections/HeroSection';
import PainPointSection from './components/sections/PainPointSection';
import Season0ResultsSection from './components/sections/Season0ResultsSection';
import StartingPointsSection from './components/sections/StartingPointsSection';
import FounderSection from './components/sections/FounderSection';
import InstagramSection from './components/sections/InstagramSection';
import SystemSection from './components/sections/SystemSection';
import MoneyMechanicSection from './components/sections/MoneyMechanicSection';
import TestimonialSection from './components/sections/TestimonialSection';
import PricingSection from './components/sections/PricingSection';
import LiveApplicantsSection from './components/sections/LiveApplicantsSection';
import BenefitsSection from './components/sections/BenefitsSection';
import ReferralBonusSection from './components/sections/ReferralBonusSection';
import UrgencySection from './components/sections/UrgencySection';
import FAQSection from './components/sections/FAQSection';
import FinalCTASection from './components/sections/FinalCTASection';
import StickyCTA from './components/layout/StickyCTA';
import Footer from './components/layout/Footer';
import Button from './components/ui/Button';
import SuccessPage from './pages/SuccessPage';
import FailPage from './pages/FailPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import RuntripPage from './pages/RuntripPage';
import RefundPage from './pages/RefundPage';
import ApplyPage from './pages/ApplyPage';
import UnsubscribePage from './pages/UnsubscribePage';
import ApplyDonePage from './pages/ApplyDonePage';
import PayPage from './pages/PayPage';
import ApplyPaidPage from './pages/ApplyPaidPage';
import { useCohortStatus, COPY, COPY_REFERRAL } from './hooks/useCohortStatus';
import LandingPagePreseason from './LandingPagePreseason';
import LandingPageS2 from './LandingPageS2';
import LandingPageS4 from './LandingPageS4';
import LandingPageS5 from './LandingPageS5';
import LandingPageS5v2 from './LandingPageS5v2';
import LandingPageS6 from './LandingPageS6';
import LandingPageS7 from './LandingPageS7';
import JoinPage7 from './pages/s7/JoinPage';
import JoinSuccessPage7 from './pages/s7/JoinSuccessPage';
import JoinFailPage7 from './pages/s7/JoinFailPage';
import ContinuePage7 from './pages/s7/ContinuePage';
import HalfPayPage from './pages/half/HalfPayPage';
import HalfPaySuccessPage from './pages/half/HalfPaySuccessPage';
import StatsPage from './pages/StatsPage';
import NotifyPage from './pages/NotifyPage';
import DietPage from './pages/diet/DietPage';
import DietStatsPage from './pages/diet/DietStatsPage';

export const DM_URL = 'https://ig.me/m/bali_tarzan';
export const APPLY_PATH = '/apply';
export const REFERRAL_APPLY_PATH = '/apply?type=referral';

function LandingPage({ variant = 'main' }) {
  const navigate = useNavigate();
  const status = useCohortStatus(variant);
  const isClosed = status === 'closed';
  const isReferral = variant === 'referral';
  const copy = (isReferral ? COPY_REFERRAL : COPY)[status];
  useEffect(() => {
    if (!isReferral) return;
    const prev = document.title;
    document.title = '초대 전용 · 시즌 1 추천인 전형';
    return () => { document.title = prev; };
  }, [isReferral]);

  const handleCTA = () => {
    navigate(isReferral ? REFERRAL_APPLY_PATH : APPLY_PATH);
  };

  const scrollToCTA = (e) => {
    e.preventDefault();
    if (isClosed) {
      handleCTA();
      return;
    }
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  const bannerTone = (isReferral || isClosed)
    ? 'bg-accent-orange text-bg-primary'
    : 'bg-accent-green text-bg-primary';

  return (
    <div className="min-h-screen">
      <a
        href={isClosed ? (isReferral ? REFERRAL_APPLY_PATH : APPLY_PATH) : '#hero'}
        onClick={scrollToCTA}
        className={`fixed top-0 left-0 right-0 z-50 ${bannerTone} text-center text-[11px] sm:text-sm font-extrabold py-2.5 px-3 block hover:brightness-105 transition-all tracking-tight leading-tight font-kr whitespace-nowrap overflow-hidden text-ellipsis`}
      >
        {copy.banner}
      </a>
      <div className="pt-12">
        <HeroSection onCTA={handleCTA} variant={variant} />
        <PainPointSection variant={variant} />
        <StartingPointsSection />
        <Season0ResultsSection />
        {!isClosed && (
          <section className="px-6 pt-2 pb-10 max-w-lg mx-auto text-center">
            <p className="text-text-secondary text-sm mb-4">
              혼자선 맨날 실패한 러닝.<br />
              <span className="text-accent-green font-bold">30명 중 30명 전원 성공한 미친 결과</span>
            </p>
            <Button onClick={handleCTA} className="w-full max-w-xs">지원하기 →</Button>
          </section>
        )}
        <TestimonialSection />
        <FounderSection />
        {!isClosed && !isReferral && <BenefitsSection onCTA={handleCTA} />}
        {isReferral && !isClosed && <ReferralBonusSection onCTA={handleCTA} />}
        {!isReferral && !isClosed && <LiveApplicantsSection />}
        <SystemSection />
        <MoneyMechanicSection />
        {!isClosed && (
          <section className="px-6 pt-2 pb-10 max-w-lg mx-auto text-center">
            <p className="text-text-secondary text-sm mb-4">
              30명이 다 받아간 환급금.<br />
              <span className="text-accent-green font-bold">시즌1도 합류해</span>
            </p>
            <Button onClick={handleCTA} className="w-full max-w-xs">지원하기 →</Button>
          </section>
        )}
        <PricingSection onCTA={handleCTA} variant={variant} />
        <InstagramSection />
        {!isClosed && <UrgencySection variant={variant} />}
        <FAQSection />
        <FinalCTASection onCTA={handleCTA} variant={variant} />
        <Footer />
        <StickyCTA onCTA={handleCTA} variant={variant} />
      </div>
    </div>
  );
}

// 메타 픽셀 PageView — SPA라 라우트 바뀔 때마다 직접 보낸다.
function MetaPageView() {
  const { pathname } = useLocation();
  useEffect(() => {
    metaTrack('PageView');
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
    <MetaPageView />
    <Routes>
      {/* 메인 = 260921_team_run_season5 모집 랜딩 v2(하프마라톤 목적지 프레임, 2026-09-19 교체).
          v1은 /s5 에 비교용으로 남겨둠. 지난 기수 랜딩은 아카이브 URL로만. */}
      {/* 메인 = 261130_team_run_season7 (90일의 첫 28일 1만원 체험 · 모집 전엔 오픈 알림 모드, 2026-10-27).
          시즌6 랜딩은 /s6 아카이브. 결제는 /s7/join(랜딩에 공개 링크). */}
      <Route path="/" element={<LandingPageS7 />} />
      <Route path="/runtrip" element={<RuntripPage />} />
      {/* 식단 없이 100일 애슬릿 프로그램 1:1 상담 (2026-11-17) — 가격 비공개. 링크 미리보기는 diet.html */}
      <Route path="/diet" element={<DietPage />} />
      <Route path="/diet/stats" element={<DietStatsPage />} />
      <Route path="/s7" element={<LandingPageS7 />} />
      <Route path="/s7/join" element={<JoinPage7 />} />
      <Route path="/s7/join/success" element={<JoinSuccessPage7 />} />
      <Route path="/s7/join/fail" element={<JoinFailPage7 />} />
      {/* 12/23 무료 챌린지(참가비 0원 + 보증금 30,000원, 완주 시 전액 환급) 테스트 — 광고 B 전용 주소 */}
      <Route path="/free" element={<LandingPageS7 />} />
      <Route path="/free/join" element={<JoinPage7 />} />
      <Route path="/free/join/success" element={<JoinSuccessPage7 product="s7_free" />} />
      <Route path="/free/join/fail" element={<JoinFailPage7 />} />
      {/* 12/25 가격 테스트: 보증금 30,000원 */}
      <Route path="/free3" element={<LandingPageS7 />} />
      <Route path="/free3/join" element={<JoinPage7 />} />
      <Route path="/free3/join/success" element={<JoinSuccessPage7 product="s7_free30" />} />
      <Route path="/free3/join/fail" element={<JoinFailPage7 />} />
      <Route path="/s7/continue" element={<ContinuePage7 />} />
      <Route path="/half/pay" element={<HalfPayPage />} />
      <Route path="/half/pay/success" element={<HalfPaySuccessPage />} />
      <Route path="/s7/continue/success" element={<JoinSuccessPage7 product="s7_continue" />} />
      <Route path="/s7/continue/fail" element={<JoinFailPage7 />} />
      <Route path="/s6" element={<LandingPageS6 />} />
      <Route path="/s5" element={<LandingPageS5 />} />
      {/* v2 직접 주소 — / 와 같은 페이지 */}
      <Route path="/s5v2" element={<LandingPageS5v2 />} />
      <Route path="/s4" element={<LandingPageS4 />} />
      <Route path="/preseason" element={<LandingPagePreseason />} />
      <Route path="/s2" element={<LandingPageS2 />} />
      {/* 운영용 퍼널 대시보드 — 푸터에 링크하지 않는 비공개 주소 */}
      <Route path="/stats" element={<StatsPage />} />
      <Route path="/s1" element={<LandingPage />} />
      <Route path="/s1/referral" element={<LandingPage variant="referral" />} />
      <Route path="/referral" element={<LandingPage variant="referral" />} />
      <Route path="/apply" element={<ApplyPage />} />
      <Route path="/apply/done" element={<ApplyDonePage />} />
      <Route path="/apply/paid" element={<ApplyPaidPage />} />
      {/* 마감 뒤 — 다음 기수 오픈 알림 신청(전화번호 하나) */}
      <Route path="/notify" element={<NotifyPage />} />
      {/* 알림 문자 수신 해제 — 문자 맨 아래 링크 */}
      <Route path="/off" element={<UnsubscribePage />} />
      <Route path="/success" element={<SuccessPage />} />
      <Route path="/fail" element={<FailPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/refund" element={<RefundPage />} />
      <Route path="/pay" element={<PayPage />} />
    </Routes>
    </>
  );
}
