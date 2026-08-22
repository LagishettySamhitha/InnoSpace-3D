'use client';

import { useState, useEffect, useRef } from 'react';
import { useScrollSub, clamp } from '../lib/scroll';
import { ACTS, FILM_DURATION } from '../lib/content';
import LightingController from './LightingController';

export default function Hud({ activeLighting, onLightingChange }) {
  const [timecodeStr, setTimecodeStr] = useState('00:00:00');
  const [currentAct, setCurrentAct] = useState(ACTS[0]);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const progressBarRef = useRef(null);
  const audioCtxRef = useRef(null);
  const synthNodesRef = useRef(null);

  // Web Audio architectural soundscape synthesizer (pure generative ambient drone)
  const toggleSoundscape = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;

    if (isAudioPlaying) {
      if (synthNodesRef.current) {
        synthNodesRef.current.gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
        setTimeout(() => {
          synthNodesRef.current.osc1.stop();
          synthNodesRef.current.osc2.stop();
          synthNodesRef.current = null;
        }, 550);
      }
      setIsAudioPlaying(false);
    } else {
      if (ctx.state === 'suspended') ctx.resume();

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(108, ctx.currentTime); // Deep warm ambient fundamental

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(216, ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, ctx.currentTime);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 1.2);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();

      synthNodesRef.current = { osc1, osc2, gain };
      setIsAudioPlaying(true);
    }
  };

  useScrollSub((engine) => {
    const scrollY = engine.y;
    const vh = window.innerHeight;

    let time = 0;
    let actMatch = ACTS[0];

    for (let i = 0; i < ACTS.length; i++) {
      const act = ACTS[i];
      const el = document.getElementById(act.id);
      if (!el) continue;

      const actTop = el.offsetTop;
      const actHeight = el.offsetHeight;
      const actTravel = Math.max(1, actHeight - vh);

      if (scrollY >= actTop && scrollY <= actTop + actTravel) {
        const progress = clamp((scrollY - actTop) / actTravel);
        time = act.from + progress * (act.to - act.from);
        actMatch = act;
        break;
      } else if (scrollY < actTop && i === 0) {
        time = act.from;
        actMatch = act;
        break;
      } else if (scrollY > actTop + actTravel && i === ACTS.length - 1) {
        time = act.to;
        actMatch = act;
        break;
      } else if (scrollY > actTop + actTravel && i < ACTS.length - 1) {
        const nextEl = document.getElementById(ACTS[i + 1].id);
        if (nextEl && scrollY < nextEl.offsetTop) {
          time = act.to;
          actMatch = act;
          break;
        }
      }
    }

    setCurrentAct(actMatch);

    // Format timecode: 00:SS:FF
    const seconds = Math.floor(time);
    const frames = Math.floor((time - seconds) * 30);
    const formatted = `00:${String(seconds).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
    setTimecodeStr(formatted);

    // Update progress bar
    if (progressBarRef.current) {
      const maxScroll = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - vh;
      const overallProgress = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
      progressBarRef.current.style.width = `${overallProgress}%`;
    }
  });

  return (
    <>
      <div ref={progressBarRef} className="hud-progress-line" />

      <header className="hud-bar">
        <div className="hud-brand hud-interactive">
          <h1 className="hud-title">InnoSpace 3D</h1>
          <span className="label-micro" style={{ color: 'var(--ink-40)' }}>
            // {currentAct.act} · {currentAct.title}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-4)' }}>
          <div className="hud-interactive">
            <LightingController activeMode={activeLighting} onModeChange={onLightingChange} />
          </div>

          <div
            className="hud-interactive"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--s-3)',
              background: 'rgba(12, 13, 15, 0.75)',
              padding: 'var(--s-2) var(--s-3)',
              border: 'var(--hairline)',
              borderRadius: 'var(--r)',
            }}
          >
            <button
              onClick={toggleSoundscape}
              aria-label="Toggle ambient architectural soundscape"
              style={{
                background: 'transparent',
                border: 'none',
                color: isAudioPlaying ? 'var(--accent)' : 'var(--ink-40)',
                fontFamily: 'var(--font-ui)',
                fontSize: '11px',
                letterSpacing: 'var(--tr-label)',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'color var(--d-react) var(--ease-out-soft)',
              }}
            >
              Soundscape: {isAudioPlaying ? 'Active' : 'Muted'}
            </button>

            <span style={{ color: 'var(--ink-15)' }}>|</span>

            <span
              style={{
                fontFamily: 'monospace',
                fontSize: '12px',
                letterSpacing: '0.05em',
                color: 'var(--ink-70)',
              }}
            >
              {timecodeStr}
            </span>
          </div>
        </div>
      </header>
    </>
  );
}
