import { useEffect, useRef } from 'react';

const OUTER_SIZE = 560;
const OUTER_HALF = OUTER_SIZE / 2;
const INNER_SIZE = 180;
const INNER_HALF = INNER_SIZE / 2;
const OUTER_LERP = 0.14;
const INNER_LERP = 0.28;

/**
 * GPU-accelerated two-layer warm lantern cursor spotlight.
 * Uses pointer events so it works reliably on Windows hybrid/touch laptops
 * while ignoring pure touch interactions.
 */
export function CursorSpotlight() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outerEl = outerRef.current;
    const innerEl = innerRef.current;
    if (!outerEl || !innerEl || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let targetX = -9999;
    let targetY = -9999;
    let outerX = -9999;
    let outerY = -9999;
    let innerX = -9999;
    let innerY = -9999;
    let visible = false;
    let rafId = 0;

    const applyTransforms = () => {
      outerEl.style.transform = `translate3d(${outerX - OUTER_HALF}px, ${outerY - OUTER_HALF}px, 0)`;
      innerEl.style.transform = `translate3d(${innerX - INNER_HALF}px, ${innerY - INNER_HALF}px, 0)`;
    };

    const render = () => {
      outerX += (targetX - outerX) * OUTER_LERP;
      outerY += (targetY - outerY) * OUTER_LERP;
      innerX += (targetX - innerX) * INNER_LERP;
      innerY += (targetY - innerY) * INNER_LERP;
      applyTransforms();

      const outerDist = Math.abs(targetX - outerX) + Math.abs(targetY - outerY);
      const innerDist = Math.abs(targetX - innerX) + Math.abs(targetY - innerY);
      if (outerDist > 0.2 || innerDist > 0.2) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      targetX = event.clientX;
      targetY = event.clientY;
      document.documentElement.style.setProperty('--cursor-x', `${targetX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${targetY}px`);

      if (!visible) {
        outerX = targetX;
        outerY = targetY;
        innerX = targetX;
        innerY = targetY;
        visible = true;
        outerEl.style.opacity = '1';
        innerEl.style.opacity = '1';
        applyTransforms();
      }

      if (prefersReduced) {
        outerX = targetX;
        outerY = targetY;
        innerX = targetX;
        innerY = targetY;
        applyTransforms();
        return;
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const handleLeave = () => {
      visible = false;
      outerEl.style.opacity = '0';
      innerEl.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div
        ref={outerRef}
        className="absolute left-0 top-0 rounded-full will-change-transform"
        style={{
          width: `${OUTER_SIZE}px`,
          height: `${OUTER_SIZE}px`,
          opacity: 0,
          mixBlendMode: 'screen',
          transform: 'translate3d(-9999px, -9999px, 0)',
          transition: 'opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          background:
            'radial-gradient(circle, rgba(227, 154, 75, 0.22) 0%, rgba(227, 154, 75, 0.10) 28%, rgba(70, 196, 126, 0.04) 52%, transparent 72%)',
        }}
      />
      <div
        ref={innerRef}
        className="absolute left-0 top-0 rounded-full will-change-transform"
        style={{
          width: `${INNER_SIZE}px`,
          height: `${INNER_SIZE}px`,
          opacity: 0,
          mixBlendMode: 'screen',
          transform: 'translate3d(-9999px, -9999px, 0)',
          transition: 'opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)',
          background:
            'radial-gradient(circle, rgba(242, 236, 225, 0.12) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
