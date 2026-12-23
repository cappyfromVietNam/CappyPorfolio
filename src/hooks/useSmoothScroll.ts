import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Enables smooth wheel scrolling and smooth anchor navigation via Lenis.
 * Always active so Windows systems with reduced animation effects still get
 * smooth scrolling explicitly requested for this site.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      event.preventDefault();

      if (href === '#top') {
        lenis.scrollTo(0, { duration: 1.15 });
        return;
      }

      const sectionEl = document.querySelector<HTMLElement>(href);
      if (sectionEl) {
        lenis.scrollTo(sectionEl, { offset: -72, duration: 1.15 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
