'use client';

import { useRef, useEffect } from 'react';
import { useScrollSub, clamp, easeOutSoft } from '../lib/scroll';
import { GALLERY_CARDS } from '../lib/content';

export default function HorizontalInterlude({ onFocusChange }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardsRef = useRef([]);

  useScrollSub((engine) => {
    const sec = sectionRef.current;
    const track = trackRef.current;
    if (!sec || !track) return;

    const rect = sec.getBoundingClientRect();
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const scrollY = engine.y;
    const secTop = sec.offsetTop;
    const secHeight = sec.offsetHeight;
    const travel = Math.max(1, secHeight - vh);

    if (scrollY >= secTop && scrollY <= secTop + travel) {
      const progress = clamp((scrollY - secTop) / travel);
      const trackTravel = track.scrollWidth - vw;
      const xOffset = progress * trackTravel;

      track.style.transform = `translate3d(${-xOffset}px, 0, 0)`;

      // Notify parent to dim/blur background video during interlude
      if (onFocusChange) {
        const focus = 1 - Math.sin(progress * Math.PI) * 0.85;
        onFocusChange(focus);
      }

      // Parallax and opacity per card
      cardsRef.current.forEach((card) => {
        if (!card) return;
        const img = card.querySelector('img');
        const cardCenter = card.offsetLeft - xOffset + card.offsetWidth / 2;
        const n = (cardCenter - vw / 2) / vw;

        if (img) {
          img.style.transform = `translate3d(${(n * -34).toFixed(1)}px, 0, 0) scale(1.14)`;
        }
        const cardOpacity = 0.34 + easeOutSoft(clamp(1.35 - Math.abs(n) * 1.1)) * 0.66;
        card.style.opacity = cardOpacity.toFixed(3);
      });
    } else if (scrollY < secTop) {
      track.style.transform = 'translate3d(0, 0, 0)';
    }
  });

  return (
    <section
      ref={sectionRef}
      id="interlude-gallery"
      style={{
        position: 'relative',
        height: '120vh',
        zIndex: 20,
        background: 'var(--ground)',
        borderTop: 'var(--hairline)',
        borderBottom: 'var(--hairline)',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div style={{ padding: '0 var(--s-6)', marginBottom: 'var(--s-4)' }}>
          <span className="label-micro" style={{ display: 'block', marginBottom: 'var(--s-1)' }}>
            Spatial Catalog
          </span>
          <h3 className="heading-statement">Architectural Materiality & Finishes</h3>
        </div>

        <div
          ref={trackRef}
          style={{
            display: 'flex',
            gap: 'var(--s-6)',
            padding: '0 var(--s-6)',
            width: 'max-content',
            willChange: 'transform',
          }}
        >
          {GALLERY_CARDS.map((card, idx) => (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              style={{
                width: 'clamp(320px, 32vw, 480px)',
                flexShrink: 0,
                background: 'rgba(12, 13, 15, 0.7)',
                border: 'var(--hairline)',
                borderRadius: 'var(--r)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  height: '240px',
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'var(--ground)',
                }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform var(--d-react) var(--ease-out-soft)',
                  }}
                />
                <span
                  className="label-micro"
                  style={{
                    position: 'absolute',
                    top: 'var(--s-3)',
                    right: 'var(--s-3)',
                    background: 'rgba(12, 13, 15, 0.85)',
                    padding: 'var(--s-1) var(--s-2)',
                    border: 'var(--hairline)',
                    color: 'var(--accent)',
                  }}
                >
                  {card.stat}
                </span>
              </div>
              <div style={{ padding: 'var(--s-4)', display: 'flex', flexDirection: 'column', gap: 'var(--s-2)' }}>
                <span className="label-micro">{card.category}</span>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--ink)' }}>
                  {card.title}
                </h4>
                <p className="body-prose" style={{ fontSize: '13px' }}>
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
