import { COHORT7, PROGRAM7, REFUND7 } from './season7';
// 시즌7 노폰 순서 시안(?np=1) 데이터 — 2026-12-21 Rafa 인터뷰 답 그대로.

// ── 4 받는 것 (Pricing compact에서 씀) ──
export const INCLUDES_NP = [
  { icon: '👥', short: '팀 6명 배정', sub: '혼자 버티지 않게', title: '실력 비슷한 팀 6명 배정', desc: '혼자 버티지 않게' },
  { icon: '🏃', short: '맞춤 운동표', sub: '고민 없이 바로 나가게', title: '내 실력에 맞춘 운동표', desc: `${COHORT7.testDate1} 테스트 기록을 보고 페이스와 시간을 정해 줘서, 뭘 할지 고민 없이 바로 나갈 수 있게` },
  { icon: '🏁', short: '라이브 러닝 배틀', sub: '내가 뛴 게 팀 승리로 보이게', title: '매주 수·일 아침 7시 라이브 러닝 컴피티션 + 매일 팀 점수판', desc: '내가 한 게 팀 승리로 보이게' },
  { icon: '💪', short: '실력 테스트 2번', sub: '좋아진 걸 숫자로 보게', title: `실력 테스트 2번 (${COHORT7.testDate1}, ${COHORT7.testDate2})`, desc: '좋아지는 걸 숫자로 보게' },
  { icon: '📖', short: '러닝 팁 21가지', sub: '덜 힘들게, 더 오래 뛰게', title: '400일 연속 러닝하면서 가장 유용했던 러닝 팁 21가지', desc: '덜 힘들게, 더 오래 뛸 수 있게' },
  { icon: '💬', short: '코치 1:1 답장', sub: '막힌 채로 다음 날 안 맞게', title: '코치와 매일 소통 + 개인 메시지 하루 안에 답', desc: '막힌 채로 다음 날을 맞지 않게' },
];

// ── 5 투자 뒤: 결제 후 흐름 (Rafa 12/21) ──
export const AFTER_PAY_NP = [
  { when: '결제 직후', what: '참가 확정 문자' },
  // 12/21 Rafa: 요일까지 쓰고, 무엇을 하는지 동사로(「링크 전달」, 「첫 미션 인증」)
  { when: COHORT7.appLinkDate, what: '전용 앱 다운로드 링크 전달' },
  { when: COHORT7.startDate, what: '앱 가입 · 팀 공개 · 첫 미션 인증' },
];

// ── 6 FAQ: 실제로 받은 질문 3개 먼저(Rafa 12/21), 그다음 꼭 필요한 것만 ──
export const FAQ_NP = [
  { question: '러닝 아예 처음인데 할 수 있어?', answer: `하루 ${PROGRAM7.minRunKm}km는 걷다 뛰다 해도 돼. 푸시업 ${PROGRAM7.minPushups}개가 힘들면 무릎 대고 해도 돼. 궁금한 건 확정 문자 받은 번호로 편하게 물어봐.` },
  { question: '아프거나 다쳐서 못 하게 되면?', answer: `다쳐서 못 뛰는 날은 코치한테 진단서를 보내면 그날은 패스야. 다쳐서 결국 ${COHORT7.trialDays}일 완주를 못 하면 다음 챌린지에 무료로 참여할 수 있어.` },
  { question: '러닝머신에서 뛰어도 돼?', answer: '응, 러닝머신도 인정돼. 다만 수·일 아침 7시 라이브 러닝은 GPS로 기록돼서 밖에서 뛰어야 해.' },
  { question: '수·일 아침 라이브 러닝 못 나가면?', answer: '라이브에 못 나온 날은 따로 인증해도 성공. 근데 라이브에 안 나오면 팀이 불리해져.' },
  { question: '하루라도 빠지면 어떻게 돼?', answer: `그 자리에서 탈락이야. 대신 첫 3일을 넘긴 뒤에 빠졌으면, 보증금을 다시 안 내고 다음 기수(약 4주 뒤 시작)에 한 번 더 도전할 수 있어. 처음 낸 보증금이 그대로 넘어가고, 다음 기수를 완주하면 그때 계좌이체로 전부 돌려줘. 첫 3일 안에 빠지면 재도전 없이 탈락이라, 3일은 무조건 해야 돼. 다쳐서 진단서를 낸 날은 예외고, 바쁜 날은 러닝 ${PROGRAM7.minRunKm}km + 푸시업 ${PROGRAM7.minPushups}개만 해도 성공이야.` },
  { question: `${COHORT7.trialDays}일 끝나면 자동으로 결제돼?`, answer: `아니. 참가비 ${PROGRAM7.feeLabel} 한 번이 끝이야. 완주한 사람에게만 정식 시즌 합류 자격이 생기고, 원하는 사람만 따로 신청하면 돼.` },
  { question: '환불 돼?', answer: `${REFUND7.fullUntil}에 말해주면 전액 환불해줄게. 시작 후 ${REFUND7.proRataDays}일 안에 말해주면, 그날까지 매일 미션을 다 했을 때는 전액, 빠진 날이 있으면 남은 일수만큼 일할로 돌려줘. ${REFUND7.proRataDays}일이 지나면 환불은 어려워. 자세한 건 환불정책 페이지에 있어.` },
];


// /free(무료 챌린지 · 보증금 3만 원) FAQ — 앞 5개는 같고, 결제·환불 답만 바꾼다(12/23).
export const FAQ_NP_FREE = [
  ...FAQ_NP.slice(0, 5),
  { question: '진짜 무료야?', answer: `참가비는 0원이야. 대신 보증금 20,000원을 걸고, ${COHORT7.trialDays}일 하루도 안 빠지고 완주하면 1/18(월)부터 결제를 취소하는 방식으로 20,000원 전부 돌려줘. 하루라도 빠지면 이번 기수 환급은 없어. 대신 첫 3일만 연속으로 성공하면, 그 뒤에 빠져도 보증금을 다시 안 내고 다음 기수에 한 번 더 도전할 수 있어.` },
  { question: `${COHORT7.trialDays}일 끝나면 자동으로 결제돼?`, answer: '아니. 보증금 한 번이 끝이야. 완주한 사람에게만 정식 시즌 합류 자격이 생기고, 원하는 사람만 따로 신청하면 돼.' },
  { question: '시작 전에 취소할 수 있어?', answer: `${REFUND7.fullUntil}에 말해주면 전액 돌려줘. 자세한 건 환불정책 페이지에 있어.` },
  { question: '나이 제한 있어?', answer: '이번 챌린지는 연령대별로 모집해서 만 39세 이하만 참여할 수 있어. 비슷한 또래끼리 팀을 짜기 위해서야.' },
];

// 12/25 가격 테스트 /free3 (보증금 30,000원)
export const FAQ_NP_FREE30 = FAQ_NP_FREE.map((f) => ({ ...f, answer: f.answer.replaceAll('20,000원', '30,000원') }));

