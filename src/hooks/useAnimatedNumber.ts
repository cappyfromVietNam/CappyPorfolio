import { useEffect, useRef, useState } from 'react';

/**
 * Smoothly interpolates numeric display values with ease-out cubic easing.
 * Skips animation when prefers-reduced-motion is enabled.
 */
export function useAnimatedNumber(target: number, duration = 260): number {
  const [display, setDisplay] = useState(target);
  const fromRef = useRef(target);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || fromRef.current === target) {
      fromRef.current = target;
      setDisplay(target);
      return;
    }

    const startValue = fromRef.current;
    const delta = target - startValue;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(startValue + delta * eased);
      fromRef.current = next;
      setDisplay(next);

      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        fromRef.current = target;
        setDisplay(target);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [target, duration]);

  return display;
}

