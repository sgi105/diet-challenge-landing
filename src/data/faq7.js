// 261130_team_run_season7 FAQ (2026-12-18 개정) — 21일 팀 챌린지 · 참가비 19,000원(일회성) · 6명 한 팀.
// 하루 최소 인증 = 러닝 1km + 푸시업 10개 · 21일 연속(하루라도 빠지면 챌린지 종료).
// 보증금·환급·페이백 표현은 쓰지 않는다(PG 정책). 정식 시즌 가격은 쓰지 않는다. 날짜·숫자는 season7.js 에서 가져온다.
import { COHORT7, PROGRAM7, REFUND7 } from './season7';

const D = COHORT7.trialDays; // 21일

export const faqItems = [
  {
    question: '하루에 얼마나 해야 해?',
    answer: `매일 프로그램은 러닝 10분부터 시작해서 매주 5분씩 늘어나(1주차 10분 → 3주차 20분, 푸시업은 따로). 최소 기준은 러닝 ${PROGRAM7.minRunKm}km + 푸시업 ${PROGRAM7.minPushups}개야. 이것만 앱에 인증하면 그날은 성공. 더 하고 싶은 날은 더 하면 되고, 아프거나 야근한 날도 이 기준만 채우면 돼.`,
  },
  {
    question: '하루라도 빠지면 어떻게 돼?',
    answer: `${D}일 연속이 규칙이라 하루라도 인증을 못 하면 그 자리에서 챌린지가 끝나. 그래서 최소 기준을 누구나 할 수 있게 낮게 잡았어. 내가 빠지면 팀 점수에도 바로 티가 나.`,
  },
  {
    question: '팀은 어떻게 짜?',
    answer: `${COHORT7.teamSize}명이 한 팀이고, 전체가 BLUE · WHITE 두 진영으로 나뉘어 매주 팀 대결을 해. 팀은 ${COHORT7.startDate} 앱에서 공개할게. 팀 점수는 앱 점수판에 실시간으로 떠.`,
  },
  {
    question: '실력 테스트는 뭐야?',
    answer: `${COHORT7.testDate1}에 푸시업 최대 개수와 12분 달리기 거리를 재. ${COHORT7.testDate2}에 같은 걸 다시 재서 내 기록이 얼마나 올랐는지 확인해. 각자 동네에서 하고 기록을 올리면 돼.`,
  },
  {
    question: '러닝 초보인데 할 수 있어?',
    answer: `하루 ${PROGRAM7.minRunKm}km는 걷다 뛰다 해도 돼. 푸시업 ${PROGRAM7.minPushups}개가 힘들면 무릎 대고 해도 돼. 호흡법이나 페이스가 궁금하면 확정 문자 받은 번호로 물어봐. 코치가 답해줄게.`,
  },
  {
    question: '헬스장 가야 해?',
    answer: '아니. 러닝이랑 푸시업만 해. 집이든 공원이든 바닥만 있으면 돼.',
  },
  {
    question: `${D}일 끝나면 자동으로 결제돼?`,
    answer: `아니. 참가비 ${PROGRAM7.feeLabel} 한 번이 끝이야. ${D}일 완주만 하고 끝내도 돼. 완주한 사람에게만 정식 시즌 합류 자격이 생기고, 원하는 사람만 따로 신청하면 돼.`,
  },
  {
    question: '신청하면 바로 참가할 수 있어?',
    answer: `응. 참가비 ${PROGRAM7.feeLabel} 결제하면 그 자리에서 시즌7 참가가 확정돼. 정원 ${COHORT7.totalSpots}명이라 차면 그때 마감되고, 아니면 ${COHORT7.deadlineLabel}에 마감이야.`,
  },
  {
    question: '일정이 어떻게 돼?',
    answer: `${COHORT7.deadlineLabel} 모집 마감 → ${COHORT7.appLinkDate} 앱 다운로드 링크 → ${COHORT7.startDate} 앱 가입 · 팀 공개 · 1일차 → ${COHORT7.testDate1} 첫 실력 테스트 → ${COHORT7.testDate2} 다시 측정 → ${COHORT7.finalDate} ${D}일 완주.`,
  },
  {
    question: '해외에서도 할 수 있어?',
    answer: '지금은 국내 거주자만 받고 있어. 한국 휴대폰 번호로 신청해줘.',
  },
  {
    question: '환불 돼?',
    answer: `${REFUND7.fullUntil}에 말해주면 전액 환불해줄게. 시작 후 ${REFUND7.proRataDays}일 안에 말해주면, 그날까지 매일 미션을 다 했을 때는 전액, 빠진 날이 있으면 남은 일수만큼 일할로 돌려줘. ${REFUND7.proRataDays}일이 지나면 환불은 어려워. 자세한 건 환불정책 페이지에 있어.`,
  },
  {
    question: '100% 온라인이면 어떻게 같이 해?',
    // 따옴표 안 = 참가자가 가인에게 직접 한 말(가인 2026-10-22 확인).
    answer: '앱에 매일 인증을 올리면 팀원들이 댓글로 응원해. 궁금한 건 코치한테 바로 물어봐. "만나지 않았는데도 함께하는 느낌이 들어서 좋았다"는 게 직전 기수 후기야.',
  },
];
