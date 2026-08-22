'use client';

import { useState, useCallback } from 'react';
import { ScrollProvider } from '../lib/scroll';
import { ACTS, BEATS, LIGHTING_MODES } from '../lib/content';
import Preloader from '../components/Preloader';
import VideoStage from '../components/VideoStage';
import Hud from '../components/Hud';
import ChapterRail from '../components/ChapterRail';
import Beat from '../components/Beat';
import HorizontalInterlude from '../components/HorizontalInterlude';
import HotspotPlate from '../components/HotspotPlate';
import SpecGrid from '../components/SpecGrid';

export default function Home() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeLighting, setActiveLighting] = useState(LIGHTING_MODES[1]); // Default golden hour
  const [stageFocus, setStageFocus] = useState(1);

  const handleProgress = useCallback((pct) => {
    setLoadProgress(pct);
  }, []);

  const handleLoaded = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleBegin = useCallback(() => {
    // Dismiss preloader and prime audio/video
  }, []);

  return (
    <ScrollProvider>
      <main style={{ minHeight: '100vh', position: 'relative' }}>
        {/* Preloader */}
        <Preloader
          progress={loadProgress}
          loaded={isLoaded}
          onBegin={handleBegin}
        />

        {/* HUD and Chapter Navigation */}
        <Hud
          activeLighting={activeLighting}
          onLightingChange={setActiveLighting}
        />
        <ChapterRail />

        {/* Unified Video Stage */}
        <VideoStage
          onProgress={handleProgress}
          onLoaded={handleLoaded}
          lightingFilter={activeLighting.filter}
          stageFocus={stageFocus}
        />

        {/* Film Grain Texture */}
        <div className="film-grain" />

        {/* Act I: Arrival & Reception Gallery */}
        <section id="act-1" className="act-segment" style={{ height: `${ACTS[0].vh}vh` }}>
          {BEATS.filter((b) => b.act === 'act-1').map((beat, idx, arr) => (
            <Beat
              key={beat.id}
              beat={beat}
              act={ACTS[0]}
              prevBeat={arr[idx - 1]}
              nextBeat={arr[idx + 1]}
            />
          ))}
        </section>

        {/* Act II: The Luminaire Staircase */}
        <section id="act-2" className="act-segment" style={{ height: `${ACTS[1].vh}vh` }}>
          {BEATS.filter((b) => b.act === 'act-2').map((beat, idx, arr) => (
            <Beat
              key={beat.id}
              beat={beat}
              act={ACTS[1]}
              prevBeat={arr[idx - 1]}
              nextBeat={arr[idx + 1]}
            />
          ))}
        </section>

        {/* Horizontal Interlude: Materiality & Spatial Catalog */}
        <HorizontalInterlude onFocusChange={setStageFocus} />

        {/* Act III: The Executive Foyer */}
        <section id="act-3" className="act-segment" style={{ height: `${ACTS[2].vh}vh` }}>
          {BEATS.filter((b) => b.act === 'act-3').map((beat, idx, arr) => (
            <Beat
              key={beat.id}
              beat={beat}
              act={ACTS[2]}
              prevBeat={arr[idx - 1]}
              nextBeat={arr[idx + 1]}
            />
          ))}
        </section>

        {/* Act IV: The Atrium & Courtyard */}
        <section id="act-4" className="act-segment" style={{ height: `${ACTS[3].vh}vh` }}>
          {BEATS.filter((b) => b.act === 'act-4').map((beat, idx, arr) => (
            <Beat
              key={beat.id}
              beat={beat}
              act={ACTS[3]}
              prevBeat={arr[idx - 1]}
              nextBeat={arr[idx + 1]}
            />
          ))}
        </section>

        {/* Interactive Hotspot Inspection Plate */}
        <HotspotPlate />

        {/* Specifications & GWD Credit */}
        <SpecGrid />
      </main>
    </ScrollProvider>
  );
}
