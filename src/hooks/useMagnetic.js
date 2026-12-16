import { useEffect } from 'react';

/* Visual only: nudges the element toward a nearby mouse pointer.
   Skipped on touch screens and when reduced motion is requested. */
export function useMagnetic(ref, { pad = 60, pull = 0.3, limit = 12 } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return undefined;

    let raf = 0;
    let last = null;
    let mx = 0;
    let my = 0;
    const clamp = (v) => Math.max(-limit, Math.min(limit, v));
    const set = (x, y) => {
      mx = x;
      my = y;
      el.style.setProperty('--mx', `${x.toFixed(1)}px`);
      el.style.setProperty('--my', `${y.toFixed(1)}px`);
    };

    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      const dx = last.clientX - (r.left + r.width / 2 - mx);
      const dy = last.clientY - (r.top + r.height / 2 - my);
      const near = Math.abs(dx) < r.width / 2 + pad && Math.abs(dy) < r.height / 2 + pad;
      if (near) {
        el.classList.add('is-magnet');
        set(clamp(dx * pull), clamp(dy * pull));
      } else if (el.classList.contains('is-magnet')) {
        el.classList.remove('is-magnet');
        set(0, 0);
      }
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      last = e;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [ref, pad, pull, limit]);
}
