'use client';

import { useState } from 'react';

export default function Preloader({ progress, loaded, onBegin }) {
  const [dismissed, setDismissed] = useState(false);

  const handleBegin = () => {
    setDismissed(true);
    if (onBegin) onBegin();
  };

  if (dismissed) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'var(--ground)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--s-5)',
      }}
    >
      <div style={{ maxWidth: '420px', width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--s-4)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span className="label-micro">InnoSpace 3D</span>
          <span className="label-micro" style={{ color: 'var(--accent)' }}>
            {Math.round(progress)}%
          </span>
        </div>

        <div
          style={{
            width: '100%',
            height: '2px',
            background: 'var(--ink-15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${progress}%`,
              background: 'var(--accent)',
              transition: 'width 180ms ease-out',
            }}
          />
        </div>

        <p className="body-prose" style={{ fontSize: '13px', color: 'var(--ink-40)' }}>
          Buffering architectural master assets for zero-latency scroll navigation.
        </p>

        {loaded && (
          <button
            data-begin
            onClick={handleBegin}
            style={{
              marginTop: 'var(--s-3)',
              padding: 'var(--s-3) var(--s-5)',
              background: 'var(--ink)',
              color: 'var(--ground)',
              border: 'none',
              borderRadius: 'var(--r)',
              fontFamily: 'var(--font-ui)',
              fontSize: 'var(--t-label)',
              letterSpacing: 'var(--tr-label)',
              textTransform: 'uppercase',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'opacity var(--d-react) var(--ease-out-soft), transform var(--d-react) var(--ease-out-soft)',
            }}
          >
            Begin Experience
          </button>
        )}
      </div>
    </div>
  );
}
