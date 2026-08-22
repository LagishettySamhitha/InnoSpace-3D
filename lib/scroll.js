'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ACTS } from './content';

const ScrollContext = createContext(null);

export function easeOutSoft(x) {
  return 1 - Math.pow(1 - x, 3);
}

export function clamp(v, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function ScrollProvider({ children }) {
  const engine = useRef({
    lenis: null,
    y: 0,
    subs: new Set(),
    measurements: new Map(),
  });

  const [ready, setReady] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    engine.current.lenis = lenis;
    if (typeof window !== 'undefined') {
      window.__scroll = lenis;
    }

    let rafId;
    const loop = (time) => {
      lenis.raf(time);
      engine.current.y = lenis.scroll;
      for (const fn of engine.current.subs) {
        fn(engine.current);
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    setReady(true);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      engine.current.subs.clear();
      if (typeof window !== 'undefined' && window.__scroll === lenis) {
        delete window.__scroll;
      }
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ engine, ready }}>
      {children}
    </ScrollContext.Provider>
  );
}

export function useScroll() {
  return useContext(ScrollContext);
}

export function useScrollSub(callback) {
  const ctx = useContext(ScrollContext);
  const held = useRef(callback);
  held.current = callback;

  useEffect(() => {
    if (!ctx?.engine?.current) return;
    const engine = ctx.engine.current;
    const fn = (state) => held.current(state);
    engine.subs.add(fn);
    return () => {
      engine.subs.delete(fn);
    };
  }, [ctx]);
}

/**
 * Scroll smoothly to a specific timecode in seconds
 */
export function scrollToTimecode(targetTime, engineRef) {
  if (typeof window === 'undefined') return;
  const lenis = window.__scroll;
  if (!lenis) return;

  // Locate matching act segment
  const act = ACTS.find((a) => targetTime >= a.from && targetTime <= a.to) || ACTS[0];
  const el = document.getElementById(act.id);
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const actTop = rect.top + window.scrollY;
  const actTravel = Math.max(1, el.offsetHeight - window.innerHeight);
  const fraction = clamp((targetTime - act.from) / (act.to - act.from));
  const targetY = actTop + fraction * actTravel;

  lenis.scrollTo(targetY, { duration: 1.4 });
}
