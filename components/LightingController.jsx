'use client';

import { LIGHTING_MODES } from '../lib/content';

export default function LightingController({ activeMode, onModeChange }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--s-1)',
        background: 'rgba(12, 13, 15, 0.75)',
        padding: 'var(--s-1)',
        border: 'var(--hairline)',
        borderRadius: 'var(--r)',
      }}
    >
      <span
        className="label-micro"
        style={{
          padding: '0 var(--s-2)',
          color: 'var(--ink-40)',
          display: 'none',
        }}
      >
        Luminance
      </span>
      {LIGHTING_MODES.map((mode) => {
        const isCurrent = activeMode.id === mode.id;
        return (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode)}
            style={{
              background: isCurrent ? 'var(--ink)' : 'transparent',
              color: isCurrent ? 'var(--ground)' : 'var(--ink-70)',
              border: 'none',
              borderRadius: 'var(--r)',
              padding: 'var(--s-1) var(--s-3)',
              fontFamily: 'var(--font-ui)',
              fontSize: '11px',
              letterSpacing: 'var(--tr-label)',
              textTransform: 'uppercase',
              fontWeight: isCurrent ? 600 : 400,
              cursor: 'pointer',
              transition: 'background var(--d-react) var(--ease-out-soft), color var(--d-react) var(--ease-out-soft)',
            }}
          >
            {mode.name}
          </button>
        );
      })}
    </div>
  );
}
