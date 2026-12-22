import { useEffect } from 'react';
import { logEvent, once } from '../lib/eventLog';

// 12/22 Rafa "제대로 볼 수 있게 세팅" — 섹션 이름과 별개로
//   ① 스크롤 깊이(페이지 전체 길이 대비 10·25·50·75·90·100%)
//   ② 화면을 켜 두고 머문 시간(5·10·20·30·60·120·300초, 탭이 가려진 동안은 안 셈)
// 을 세션당 한 번씩 landing_events에 남긴다. event = scroll_depth / time_on_page, 값 = placement.
const DEPTHS = [10, 25, 50, 75, 90, 100];
const TIMES = [5, 10, 20, 30, 60, 120, 300];

export function useEngagement(scope = 'landing') {
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const doc = document.documentElement;
      const h = Math.max(doc.scrollHeight, 1);
      const pct = ((window.scrollY + window.innerHeight) / h) * 100;
      for (const d of DEPTHS) {
        if (pct >= d - 0.5 && once(`${scope}_depth_${d}`)) logEvent('scroll_depth', { placement: String(d) });
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    window.addEventListener('scroll', onScroll, { passive: true });

    let seen = 0;
    let last = Date.now();
    const tick = setInterval(() => {
      const now = Date.now();
      if (document.visibilityState === 'visible') seen += (now - last) / 1000;
      last = now;
      for (const t of TIMES) {
        if (seen >= t && once(`${scope}_time_${t}`)) logEvent('time_on_page', { placement: String(t) });
      }
      if (seen >= TIMES[TIMES.length - 1]) clearInterval(tick);
    }, 1000);

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
      clearInterval(tick);
    };
  }, [scope]);
}
