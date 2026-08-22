'use client';

import { useState } from 'react';
import { HOTSPOTS } from '../lib/content';

export default function HotspotPlate() {
  const [activeHotspot, setActiveHotspot] = useState(HOTSPOTS[0]);

  return (
    <section
      style={{
        position: 'relative',
        zIndex: 20,
        background: 'var(--ground)',
        padding: 'var(--s-6) var(--s-5)',
        borderTop: 'var(--hairline)',
        borderBottom: 'var(--hairline)',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ marginBottom: 'var(--s-5)' }}>
          <span className="label-micro" style={{ display: 'block', marginBottom: 'var(--s-1)' }}>
            Spatial Inspection
          </span>
          <h3 className="heading-statement">Structural Anatomy & Precision Junctions</h3>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            borderRadius: 'var(--r-plate)',
            overflow: 'hidden',
            border: 'var(--hairline)',
            background: 'var(--ground)',
          }}
        >
          <img
            src="/stills/hotspot_plate.jpg"
            alt="InnoSpace Luminaire Staircase Detail"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />

          {/* Hotspot Markers */}
          {HOTSPOTS.map((hs) => {
            const isActive = activeHotspot?.id === hs.id;
            return (
              <button
                key={hs.id}
                onClick={() => setActiveHotspot(hs)}
                onMouseEnter={() => setActiveHotspot(hs)}
                aria-label={hs.label}
                style={{
                  position: 'absolute',
                  left: `${hs.x}%`,
                  top: `${hs.y}%`,
                  transform: 'translate(-50%, -50%)',
                  width: '28px',
                  height: '28px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 5,
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    border: '1px solid var(--accent)',
                    opacity: isActive ? 0.9 : 0.4,
                    transform: isActive ? 'scale(1.2)' : 'scale(1)',
                    transition: 'transform var(--d-react) var(--ease-out-soft), opacity var(--d-react) var(--ease-out-soft)',
                  }}
                />
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: isActive ? 'var(--accent)' : 'var(--ink)',
                    transition: 'background var(--d-react) var(--ease-out-soft)',
                  }}
                />
              </button>
            );
          })}

          {/* Active Hotspot Detail Card */}
          {activeHotspot && (
            <div
              style={{
                position: 'absolute',
                bottom: 'var(--s-4)',
                left: 'var(--s-4)',
                maxWidth: '380px',
                background: 'rgba(12, 13, 15, 0.88)',
                border: 'var(--hairline)',
                borderRadius: 'var(--r)',
                padding: 'var(--s-4)',
                zIndex: 10,
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--s-2)',
              }}
            >
              <span className="label-micro" style={{ color: 'var(--accent)' }}>
                Target Coordinate // {activeHotspot.x}% × {activeHotspot.y}%
              </span>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--ink)' }}>
                {activeHotspot.label}
              </h4>
              <p className="body-prose" style={{ fontSize: '13px' }}>
                {activeHotspot.detail}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
