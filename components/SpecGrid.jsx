'use client';

import { SPECS } from '../lib/content';
import Credit from './Credit';

export default function SpecGrid() {
  return (
    <section
      style={{
        position: 'relative',
        zIndex: 20,
        background: 'var(--ground)',
        padding: 'var(--s-6) var(--s-5)',
        borderTop: 'var(--hairline)',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ marginBottom: 'var(--s-6)' }}>
          <span className="label-micro" style={{ display: 'block', marginBottom: 'var(--s-1)' }}>
            Engineering Data
          </span>
          <h3 className="heading-statement">Architectural & Acoustic Specifications</h3>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--s-4)',
            marginBottom: 'var(--s-8)',
          }}
        >
          {SPECS.map((spec, i) => (
            <div
              key={i}
              style={{
                padding: 'var(--s-4)',
                border: 'var(--hairline)',
                borderRadius: 'var(--r)',
                background: 'rgba(12, 13, 15, 0.5)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--s-2)',
              }}
            >
              <span className="label-micro">{spec.label}</span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.6rem',
                  color: 'var(--ink)',
                }}
              >
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        {/* Footer Area */}
        <footer
          style={{
            paddingTop: 'var(--s-6)',
            borderTop: 'var(--hairline)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--s-4)',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                color: 'var(--ink)',
                display: 'block',
                marginBottom: 'var(--s-1)',
              }}
            >
              InnoSpace 3D
            </span>
            <p className="body-prose" style={{ fontSize: '12px', color: 'var(--ink-40)' }}>
              Cinematic scroll-driven architectural walkthrough demonstration.
            </p>
          </div>

          <div>
            <Credit />
          </div>
        </footer>
      </div>
    </section>
  );
}
