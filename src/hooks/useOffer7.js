import { useLocation } from 'react-router-dom';
import { offerForPath } from '../data/offer7';

// 지금 주소가 /free 로 시작하면 무료 챌린지(보증금) 오퍼, 아니면 기존 19,000원 오퍼.
export function useOffer7() {
  const { pathname } = useLocation();
  return offerForPath(pathname);
}
