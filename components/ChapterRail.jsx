'use client';

import { useState } from 'react';
import { useScrollSub, scrollToTimecode, clamp } from '../lib/scroll';
import { ACTS } from '../lib/content';

export default function ChapterRail() {
  const [activeActId, setActiveActId] = useState(ACTS[0].id);

  useScrollSub((engine) => {
    const scrollY = engine.y;
    const vh = window.innerHeight;

    for (let i = 0; i < ACTS.length; i++) {
      const act = ACTS[i];
      const el = document.getElementById(act.id);
      if (!el) continue;

      const actTop = el.offsetTop;
      const actHeight = el.offsetHeight;

      if (scrollY >= actTop - vh * 0.3 && scrollY < actTop + actHeight - vh * 0.3) {
        setActiveActId(act.id);
        break;
      }
    }
  });

  const handleActClick = (act) => {
    scrollToTimecode(act.from + 0.1);
  };

  return (
    <nav className="chapter-rail" aria-label="Walkthrough Chapters">
      {ACTS.map((act) => {
        const isActive = activeActId === act.id;
        return (
          <button
            key={act.id}
            onClick={() => handleActClick(act)}
            className={`rail-dot-btn ${isActive ? 'active' : ''}`}
            aria-label={`Jump to Act ${act.act}: ${act.title}`}
          >
            <span className="rail-label">
              Act {act.act} · {act.title}
            </span>
            <span className="rail-dot" />
          </button>
        );
      })}
    </nav>
  );
}
