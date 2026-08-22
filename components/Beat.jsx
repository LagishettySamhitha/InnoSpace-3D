'use client';

import { useRef, useLayoutEffect } from 'react';
import { useScrollSub, clamp, easeOutSoft } from '../lib/scroll';

export default function Beat({ beat, act, prevBeat, nextBeat }) {
  const elRef = useRef(null);
  const cardRef = useRef(null);

  // Author in timecode, calculate vertical percentage inside act
  const pos = ((beat.t - act.from) / (act.to - act.from)) * 100;

  // Measure and update during scroll loop
  useScrollSub((engine) => {
    const el = elRef.current;
    const card = cardRef.current;
    if (!el || !card) return;

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const elementCenter = rect.top + rect.height / 2;
    const viewportCenter = vh / 2;

    // Calculate adaptive fade window from timecode neighbor distance
    const prevDelta = prevBeat ? beat.t - prevBeat.t : 4.0;
    const nextDelta = nextBeat ? nextBeat.t - beat.t : 4.0;
    const nearest = Math.min(prevDelta, nextDelta);
    const actDuration = act.to - act.from;
    const halfFraction = nearest / 2 / actDuration;

    const parentEl = el.closest('.act-segment');
    const travel = parentEl ? Math.max(1, parentEl.offsetHeight - vh) : vh * 3;
    const win = clamp(halfFraction * travel, vh * 0.18, vh * 0.5);

    const d = (elementCenter - viewportCenter) / win;
    const rawOpacity = clamp(1 - Math.abs(d));
    const opacity = easeOutSoft(rawOpacity);

    card.style.opacity = opacity.toFixed(3);
    card.style.transform = `translate3d(0, ${(d * 28).toFixed(1)}px, 0)`;
    card.style.filter = opacity > 0.985 ? 'none' : `blur(${((1 - opacity) * 4).toFixed(1)}px)`;
    el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
  });

  const alignClass =
    beat.align === 'left' ? 'align-left' : beat.align === 'right' ? 'align-right' : 'align-statement';

  return (
    <div
      ref={elRef}
      className={`beat-wrapper ${alignClass} beat`}
      style={{
        top: `calc(50vh + (${pos} / 100) * (100% - 100vh))`,
        transform: 'translateY(-50%)',
      }}
    >
      <div ref={cardRef} className="beat-card">
        <div className="beat-scrim" />
        <span className="label-micro" style={{ display: 'block', marginBottom: 'var(--s-2)' }}>
          {beat.label}
        </span>
        <h2
          className={beat.align === 'statement' ? 'heading-display' : 'heading-statement'}
          style={{ marginBottom: 'var(--s-2)' }}
        >
          {beat.head}
        </h2>
        <p className="body-prose">{beat.body}</p>
      </div>
    </div>
  );
}
