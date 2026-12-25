// 시즌7 오퍼 두 가지 (2026-12-23 Rafa: 「3만 원 전액 환급 챌린지」 테스트)
//   fee  = 기존 랜딩(/, /s7) · 참가비 19,000원(일회성)
//   free = /free · 「21일 무료 챌린지」 참가비 0원 + 보증금 30,000원, 21일 완주하면 전액 환급.
//          표현은 시즌6(25일 무료 체험 + 보증금 1만 원, "해내면 전액 환급") 랜딩을 토대로 했다.
//          ⚠ 10/28 결정 「토스 결제에선 보증금·환급 표현 금지(PG 정책)」와 충돌 → B는 Rafa가 12/23 예외로 진행.
//            결제창 상품명에는 '보증금' 대신 중립 표현을 쓴다.
// 두 오퍼는 같은 기수(cohortCode)·같은 정원 30명을 나눠 쓴다. 주문은 금액(19,000 / 30,000)으로 구분.
import { COHORT7, PROGRAM7, REFUND7, CTA_LABEL7 } from './season7.js';

export const FEE7 = {
  key: 'fee',
  product: 's7_fee',
  fee: PROGRAM7.fee,
  feeLabel: PROGRAM7.feeLabel,
  goodName: PROGRAM7.feeGoodName,
  ctaLabel: CTA_LABEL7,
  base: '/s7/join',
  refundLine: `시작 전 전액 · ${REFUND7.proRataDays}일까지 미션 완수 시 전액 · 그 뒤 불가`,
  refundSummary: REFUND7.summary,
};

export const FREE7 = {
  key: 'free',
  product: 's7_free',
  fee: 20000,   // 12/24 Rafa: 보증금 3만 → 2만 원
  feeLabel: '20,000원',
  depositLabel: '2만 원',
  goodName: '21일 팀 챌린지 (시즌7 · 완주 환급)',   // 결제창 상품명 — '보증금' 단어는 피함
  title: '21일 무료 챌린지',
  ctaLabel: '무료로 시작하기',
  base: '/free/join',
  refundDate: '1/18(월)',   // 완주(1/17) 다음 날부터 결제 취소로 돌려줌
  refundLine: '시작 전 전액 · 21일 완주하면 전액 환급',
  refundSummary: `${COHORT7.startDate.replace(/\(.*\)/, '')} 시작 전 전액 환불 · ${COHORT7.trialDays}일 완주하면 20,000원 전액 환급(1/18부터 결제 취소) · 하루라도 빠지면 이번 기수 환급 없음(첫 3일 성공 후 빠지면 보증금 그대로 다음 기수 재도전 1번)`,
};

// 12/25 Rafa 「나눠서 돌려보자」: 같은 광고로 보증금 3만 원 vs 2만 원 가격 테스트. /free3 = 3만 원, /free = 2만 원
export const FREE7_30 = {
  ...FREE7,
  product: 's7_free30',
  fee: 30000,
  feeLabel: '30,000원',
  depositLabel: '3만 원',
  base: '/free3/join',
  refundSummary: FREE7.refundSummary.replace('20,000원', '30,000원'),
};

export function offerForPath(pathname = '') {
  if (pathname.startsWith('/free3')) return FREE7_30;
  return pathname.startsWith('/free') ? FREE7 : FEE7;
}
