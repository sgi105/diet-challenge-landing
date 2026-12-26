// 링크 미리보기(카톡·인스타·페북에 링크 붙였을 때 뜨는 카드) — 단일 출처.
//
// 여기 값이 자동으로 세 군데에 들어간다:
//   ① index.html 의 제목·설명 메타 태그 (vite.config.js 의 linkPreviewPlugin 이 빌드 때 채움)
//   ② 미리보기 이미지 /api/og (api/og.js 가 요청 때 이 값으로 그림)
//   ③ 이미지 주소의 ?v= 버전 — 아래 값이 바뀌면 주소가 바뀌어서 카톡·메타가 새 이미지로 인식
// 기수가 바뀌면 season 데이터만 바꾸면 따라온다. 데이터에 없는 값(firstMinutes)만 여기서 직접 고친다.
//
// 디자인 SOT: design-references/og6/og6.html ② (가인 2026-10-25)
import { COHORT7 as COHORT, PROGRAM7 } from './season7.js';
import { FREE7 } from './offer7.js';

// 2026-12-18 개정: 시즌7 = 21일 팀 챌린지 · 19,000원 · 6명 한 팀.
const days = COHORT.trialDays;
const fee = PROGRAM7.feeLabel;

export const LINK_PREVIEW = {
  title: `혼자 하면 3일, 팀으로 하면 ${days}일 연속 · 시즌7 ${fee}`,
  description: `${COHORT.teamSize}명이 한 팀 · ${days}일 연속 하루도 안 빠지기 · 참가비 ${fee} · 정원 ${COHORT.totalSpots}명 · ${COHORT.startDate} 시작`,
  // 검색엔진용 설명(조금 길게)
  metaDescription: `혼자 하면 3일, 팀으로 하면 ${days}일 연속. ${COHORT.teamSize}명이 한 팀으로 ${days}일 동안 매일 러닝 + 푸시업. 참가비 ${fee} · 정원 ${COHORT.totalSpots}명 · ${COHORT.startDate} 시작 · ${COHORT.deadlineLabel} 마감.`,
  image: {
    tag: `${days}D · TEAM CHALLENGE`,
    kickerAccent: '혼자 하면 3일,',
    kicker: ' 팀으로 하면',
    headline: `${days}일 연속`,
    sub: `${COHORT.teamSize}명이 한 팀, ${days}일 연속 하루도 안 빠지기`,
    chips: [`참가비 ${fee}`, `${COHORT.teamSize}명 한 팀`, `${COHORT.startDate} 시작`],
    photo: '/s5v2/after.jpg',
  },
};

export const SITE_URL = 'https://challenge.samuraihabits.com';

// 내용이 바뀌면 바뀌는 짧은 버전 문자열 — 이미지 주소에 붙여 캐시를 깬다.
export function previewVersion() {
  const s = JSON.stringify(LINK_PREVIEW);
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export const PREVIEW_IMAGE_URL = `${SITE_URL}/api/og?v=${previewVersion()}`;

// /diet — 식단 없이 100일 애슬릿 프로그램 상담 랜딩 전용 미리보기 (가인 2026-11-17).
// diet.html 이 빌드 때 이 값으로 채워지고, 이미지는 /api/og?p=diet 가 그린다. 가격은 쓰지 않는다.
export const DIET_PREVIEW = {
  title: '식단 없이 100일, 다이어트 고민 평생 끝',
  description: '다이어트에 1,000만원 쓰고도 또 고민 중이라면. 널 애슬릿으로 만들어줄게 · 1:1 상담 신청',
  metaDescription: '식단 없이 100일 안에 다이어트 고민 평생 끝내줄게. 앞으로 다이어트에 한 푼도 안 쓰게. 성공 관성 · 팀 · 대회로 애슬릿이 되는 100일 프로그램 1:1 상담 신청.',
  path: '/diet',
  image: {
    tag: '100D ATHLETE',
    kickerAccent: '식단 없이',
    kicker: ' 100일 안에',
    headline: '다이어트 고민 끝',
    sub: '널 애슬릿으로 만들어줄게',
    chips: ['식단 X', '매일 운동', '팀 · 대회'],
    photo: '/founder/bodyprofile2.png',
  },
};

export function dietPreviewVersion() {
  const s = JSON.stringify(DIET_PREVIEW);
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export const DIET_PREVIEW_IMAGE_URL = `${SITE_URL}/api/og?p=diet&v=${dietPreviewVersion()}`;

// /free — 무료 챌린지(보증금) 전용 미리보기 (12/26 Rafa: 1556 「참가비 19,000원으로 바뀌었다」 문의 뒤 /free 미리보기 분리).
// free.html 이 빌드 때 이 값으로 채워지고, 이미지는 /api/og?p=free 가 그린다. 문구는 광고 제목 「21일 무료 챌린지, 완주하면 보증금 전액 환급」과 같게.
export const FREE_PREVIEW = {
  title: `${FREE7.title} · 완주하면 보증금 전액 환급`,
  description: `${COHORT.teamSize}명이 한 팀 · ${COHORT.trialDays}일 연속 · 보증금 ${FREE7.feeLabel}, 완주하면 전액 환급 · 정원 ${COHORT.totalSpots}명 · ${COHORT.startDate} 시작`,
  metaDescription: `${COHORT.teamSize}명이 한 팀으로 ${COHORT.trialDays}일 동안 매일 러닝 + 푸시업. 보증금 ${FREE7.feeLabel}, ${COHORT.trialDays}일 완주하면 전액 환급 · 정원 ${COHORT.totalSpots}명 · ${COHORT.startDate} 시작 · ${COHORT.deadlineLabel} 마감.`,
  path: '/free',
  image: {
    tag: `${COHORT.trialDays}D · TEAM CHALLENGE`,
    kickerAccent: `${COHORT.trialDays}일 무료 챌린지,`,
    kicker: ' 완주하면',
    headline: '전액 환급',
    sub: `${COHORT.teamSize}명이 한 팀, ${COHORT.trialDays}일 연속 하루도 안 빠지기`,
    chips: [`보증금 ${FREE7.depositLabel}`, `${COHORT.teamSize}명 한 팀`, `${COHORT.startDate} 시작`],
    photo: '/s5v2/after.jpg',
  },
};

export function freePreviewVersion() {
  const s = JSON.stringify(FREE_PREVIEW);
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export const FREE_PREVIEW_IMAGE_URL = `${SITE_URL}/api/og?p=free&v=${freePreviewVersion()}`;
