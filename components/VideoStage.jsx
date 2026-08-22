'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useScrollSub, clamp, lerp } from '../lib/scroll';
import { FILM_DURATION, ACTS } from '../lib/content';

const LADDER_COUNT = 62;
const EPS = 0.0009;

export default function VideoStage({ onProgress, onLoaded, lightingFilter, stageFocus = 1 }) {
  const videoRef = useRef(null);
  const stillRef = useRef(null);
  const stageRef = useRef(null);

  const [mode, setMode] = useState('video'); // 'video' | 'stills'

  const state = useRef({
    targetTime: 0,
    currentTime: 0,
    busy: false,
    applied: 0,
    pending: null,
    misses: 0,
    timer: null,
    mode: 'blob',
    stillMode: false,
    stillIndex: 1,
    url: '/video/scrub.mp4',
    objectUrl: null,
  });

  const engageStillMode = useCallback(() => {
    if (state.current.stillMode) return;
    state.current.stillMode = true;
    setMode('stills');
    if (stageRef.current) stageRef.current.dataset.mode = 'stills';
    console.warn('[VideoStage] Escalated to Rung 4: WebP Still Ladder Scrubber');
  }, []);

  const paintStill = useCallback((t) => {
    // 2.5 fps: index = clamp(1 + Math.round(t * 2.5), 1, LADDER_COUNT)
    const idx = clamp(Math.round(t * 2.5) + 1, 1, LADDER_COUNT);
    if (idx === state.current.stillIndex) return;
    state.current.stillIndex = idx;
    if (stillRef.current) {
      stillRef.current.src = `/stills/ladder/f${String(idx).padStart(4, '0')}.webp`;
    }
  }, []);

  const applySeek = useCallback((t) => {
    const s = state.current;
    if (s.stillMode) {
      paintStill(t);
      return;
    }

    const v = videoRef.current;
    if (!v || v.readyState < 1) {
      s.pending = t;
      return;
    }
    if (v.seeking || s.busy) {
      s.pending = t;
      return;
    }

    s.busy = true;
    s.applied = t;
    clearTimeout(s.timer);
    s.timer = setTimeout(() => {
      // Stuck watchdog
      s.busy = false;
      s.misses = (s.misses || 0) + 1;
      const vid = videoRef.current;
      if (s.misses === 1) {
        applySeek(t + EPS);
      } else if (s.misses === 2 && vid) {
        vid.load();
        applySeek(t);
      } else if (s.misses === 3 && s.mode === 'blob' && vid) {
        vid.src = s.url;
        vid.load();
        applySeek(t);
        s.mode = 'direct';
      } else {
        engageStillMode();
        paintStill(t);
      }
    }, 320);

    try {
      v.currentTime = t;
    } catch {
      // Ignore rapid seek exceptions
    }
  }, [engageStillMode, paintStill]);

  const settleSeek = useCallback(() => {
    const s = state.current;
    clearTimeout(s.timer);
    s.busy = false;
    s.misses = 0;
    if (s.pending != null) {
      const nextT = s.pending;
      s.pending = null;
      applySeek(nextT);
    }
  }, [applySeek]);

  // Load video via Blob streaming with fallback ladder
  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 820px)').matches;
    const videoUrl = isMobile ? '/video/scrub-mobile.mp4' : '/video/scrub.mp4';
    state.current.url = videoUrl;

    const v = videoRef.current;
    if (!v) return;

    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;

    let aborted = false;

    async function load() {
      try {
        const response = await fetch(videoUrl);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const contentLength = response.headers.get('content-length');
        const total = contentLength ? parseInt(contentLength, 10) : 0;

        if (!response.body || !total) {
          const blob = await response.blob();
          if (aborted) return;
          const objUrl = URL.createObjectURL(blob);
          state.current.objectUrl = objUrl;
          v.src = objUrl;
          onProgress?.(100);
          onLoaded?.();
          return;
        }

        const reader = response.body.getReader();
        let received = 0;
        const chunks = [];

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.length;
          const pct = Math.min(99, (received / total) * 100);
          onProgress?.(pct);
        }

        if (aborted) return;
        const blob = new Blob(chunks, { type: 'video/mp4' });
        const objUrl = URL.createObjectURL(blob);
        state.current.objectUrl = objUrl;
        state.current.mode = 'blob';
        v.src = objUrl;
        onProgress?.(100);
        onLoaded?.();
      } catch (err) {
        console.warn('[VideoStage] Blob fetch failed, falling back to Direct range requests:', err);
        if (aborted) return;
        state.current.mode = 'direct';
        v.src = videoUrl;
        onProgress?.(100);
        onLoaded?.();
      }
    }

    load();

    const handleSeeked = () => settleSeek();
    const handleError = () => {
      if (state.current.mode === 'blob') {
        state.current.mode = 'direct';
        v.src = videoUrl;
        v.load();
      } else {
        engageStillMode();
      }
    };

    v.addEventListener('seeked', handleSeeked);
    v.addEventListener('error', handleError);
    v.addEventListener('stalled', handleError);

    // Decoder priming on loadedmetadata
    const handleLoadedMetadata = async () => {
      v.currentTime = 0.001;
      try {
        await v.play();
        v.pause();
      } catch {
        // Safe to ignore in Low Power Mode
      }
    };
    v.addEventListener('loadedmetadata', handleLoadedMetadata);

    // Visibility / pageshow recovery
    const onVisibilityChange = () => {
      if (!document.hidden) applySeek(state.current.applied + EPS);
    };
    const onPageShow = (e) => {
      if (e.persisted) {
        v.load();
        applySeek(state.current.applied ?? 0);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pageshow', onPageShow);

    return () => {
      aborted = true;
      v.removeEventListener('seeked', handleSeeked);
      v.removeEventListener('error', handleError);
      v.removeEventListener('stalled', handleError);
      v.removeEventListener('loadedmetadata', handleLoadedMetadata);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pageshow', onPageShow);
      if (state.current.objectUrl) {
        URL.revokeObjectURL(state.current.objectUrl);
      }
    };
  }, [onProgress, onLoaded, settleSeek, applySeek, engageStillMode]);

  // Independent Lerp Loop (eases currentTime at 0.085)
  useEffect(() => {
    let rafId;
    const lerpLoop = () => {
      const s = state.current;
      const delta = s.targetTime - s.currentTime;

      if (Math.abs(delta) > 0.0005) {
        s.currentTime = lerp(s.currentTime, s.targetTime, 0.085);
        if (Math.abs(s.targetTime - s.currentTime) < 0.001) {
          s.currentTime = s.targetTime;
        }
        if (Math.abs(s.currentTime - (s.applied ?? 0)) > 1 / 90) {
          applySeek(s.currentTime);
        }
      }
      rafId = requestAnimationFrame(lerpLoop);
    };

    rafId = requestAnimationFrame(lerpLoop);
    return () => cancelAnimationFrame(rafId);
  }, [applySeek]);

  // Scroll Subscriber: Map scroll to film timecode across segments
  useScrollSub((engine) => {
    const scrollY = engine.y;
    const vh = window.innerHeight;

    // Determine position across all acts
    let totalTargetTime = 0;

    for (let i = 0; i < ACTS.length; i++) {
      const act = ACTS[i];
      const el = document.getElementById(act.id);
      if (!el) continue;

      const actTop = el.offsetTop;
      const actHeight = el.offsetHeight;
      const actTravel = Math.max(1, actHeight - vh);

      if (scrollY >= actTop && scrollY <= actTop + actTravel) {
        const progress = clamp((scrollY - actTop) / actTravel);
        totalTargetTime = lerp(act.from, act.to, progress);
        break;
      } else if (scrollY < actTop && i === 0) {
        totalTargetTime = act.from;
        break;
      } else if (scrollY > actTop + actTravel && i === ACTS.length - 1) {
        totalTargetTime = act.to;
        break;
      } else if (scrollY > actTop + actTravel && i < ACTS.length - 1) {
        // Between acts: hold end of outgoing act
        const nextEl = document.getElementById(ACTS[i + 1].id);
        if (nextEl && scrollY < nextEl.offsetTop) {
          totalTargetTime = act.to;
          break;
        }
      }
    }

    state.current.targetTime = clamp(totalTargetTime, 0, FILM_DURATION);
  });

  const blurAmount = (1 - stageFocus) * 12;
  const brightness = 0.5 + stageFocus * 0.5;

  return (
    <div
      ref={stageRef}
      data-mode={mode}
      className="stage-container"
      style={{
        filter: `${lightingFilter || ''} blur(${blurAmount}px) brightness(${brightness})`,
        opacity: stageFocus > 0.05 ? 1 : 0,
      }}
    >
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        poster="/stills/poster.jpg"
        className="stage-video"
      />
      <img
        ref={stillRef}
        src="/stills/ladder/f0001.webp"
        className="stage-still"
        alt="InnoSpace 3D Walkthrough Still"
        aria-hidden="true"
        decoding="async"
      />
    </div>
  );
}
