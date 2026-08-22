# InnoSpace-3D

An ultra-luxurious, scroll-scrubbed cinematic architectural walkthrough experience built with **Next.js App Router**, **Lenis smooth scrolling**, and **vanilla CSS design tokens**, adhering to the GWD house design system.

---

## Features

- **Frame-by-Frame Scroll-Scrubbed Video**: Native `<video>` element seeked precisely against scroll position with an independent 0.085 lerp easing loop and coalesced seeks.
- **4-Rung Fallback Ladder**:
  1. *Blob URL Streaming* with progressive byte tracking and mobile master selection.
  2. *Direct Range Requests* if blob decoding is memory-constrained.
  3. *Automatic Decoder Reload & Re-Seek* on stuck watchdog.
  4. *62-Frame WebP Still Ladder Scrubber* ensuring zero black or frozen frames under any device conditions.
- **Dynamic Adaptive Fade Windows**: Dynamic opacity calculation preventing text overlap across all viewport heights.
- **Pinned 1:1 Horizontal Parallax Interlude**: Sideways architectural material and spatial catalog rail with inner parallax card translation.
- **Interactive Hotspot Inspection Plate**: Measured coordinate markers on architectural highlights with responsive detail drawers.
- **Interactive Luminaire Mood Controller**: Live ambient lighting presets (*Daylight Clean 4000K*, *Golden Hour 2700K*, *Midnight Luminaire 2200K*).
- **Film HUD & Chapter Navigation**: Live timecode clock (`00:SS:FF`), act indicators, generative Web Audio ambient soundscape synthesizer, and interactive chapter jump rail.
- **Strict GWD House System Compliance**: Fibonacci spacing, tracking discipline, dual motion bands, and zero banned design patterns.

---

## Project Structure

```
innospace-3d/
├── app/
│   ├── layout.js              # GWD metadata and self-hosted typography
│   ├── page.js                # Main cinematic experience entry point
│   └── globals.css            # GWD design tokens, Fibonacci scale, reset
├── lib/
│   ├── content.js             # Single source of truth for acts, beats, and specs
│   └── scroll.js              # Lenis scroll provider & zero-render subscriber loop
├── components/
│   ├── Preloader.jsx          # Progressive byte streaming loader
│   ├── VideoStage.jsx         # 4-rung fallback video engine
│   ├── Hud.jsx                # Film HUD with live clock & soundscape
│   ├── ChapterRail.jsx        # Right-anchored chapter jump navigation
│   ├── Beat.jsx               # Timecode-anchored beat overlay
│   ├── HorizontalInterlude.jsx# Pinned 1:1 horizontal catalog rail
│   ├── HotspotPlate.jsx       # Interactive architectural inspection plate
│   ├── LightingController.jsx # Architectural mood & luminaire controller
│   ├── SpecGrid.jsx           # Architectural & acoustic specification grid
│   └── Credit.jsx             # "Developed by GWD Global" attribution
├── public/
│   ├── video/
│   │   ├── scrub.mp4          # Desktop master (1600x900, H.264, GOP 4)
│   │   └── scrub-mobile.mp4   # Mobile master (960x540, H.264, GOP 4)
│   └── stills/
│       ├── poster.jpg         # Hero poster still
│       ├── gallery_*.jpg      # Architectural highlight stills
│       └── ladder/f*.webp     # 62 harvested WebP fallback frames
└── scripts/
    ├── audit-design.mjs       # GWD house design system audit gate
    ├── verify-video.mjs       # Puppeteer video playback verification
    └── verify-overlap.mjs     # Automated text overlap sweep
```

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the walkthrough.

### 3. Build for Production
```bash
npm run build
npm run start
```

---

## Verification & Audit Gates

```bash
# Run GWD Design System audit (enforces 0 blocklist hits)
npm run audit

# Run automated desktop video playback verification
npm run verify:video

# Run automated mobile video playback verification
npm run verify:video:mobile

# Run overlap sweep verification
node scripts/verify-overlap.mjs
```

---

## License & Attribution

Developed by **GWD Global** as part of the `rp-3d-immersive` cinematic scroll builder system.
