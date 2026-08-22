/**
 * content.js
 * Single source of truth for InnoSpace 3D copy, timing, hotspot data, and specs.
 * Authored in timecode (seconds), strictly following GWD anti-slop guidelines.
 */

export const FILM_DURATION = 24.93;

export const ACTS = [
  { id: 'act-1', act: 'I', title: 'Arrival & Reception Gallery', from: 0.0, to: 5.0, vh: 280 },
  { id: 'act-2', act: 'II', title: 'The Luminaire Staircase', from: 5.0, to: 11.2, vh: 340 },
  { id: 'act-3', act: 'III', title: 'The Executive Foyer', from: 11.2, to: 16.5, vh: 300 },
  { id: 'act-4', act: 'IV', title: 'The Atrium & Courtyard', from: 16.5, to: 24.93, vh: 420 },
];

export const BEATS = [
  {
    id: 'b-entry',
    t: 0.6,
    act: 'act-1',
    label: 'Threshold',
    head: 'Tactile stillness.',
    body: 'Honed Calacatta marble surfaces meet recessed shadow reveals. A quiet welcome composed in stone and light.',
    align: 'left',
  },
  {
    id: 'b-linear',
    t: 2.8,
    act: 'act-1',
    label: 'Linearity',
    head: 'Measured progression.',
    body: 'Flush millwork and architectural baseboard reveals frame the procession into the central volume.',
    align: 'right',
  },
  {
    id: 'b-stairs-1',
    t: 5.8,
    act: 'act-2',
    label: 'Ascension',
    head: 'Weightless cantilever.',
    body: 'Floating marble treads framed with integrated 2700K luminaires carve a path through the double-height volume.',
    align: 'left',
  },
  {
    id: 'b-stairs-2',
    t: 8.6,
    act: 'act-2',
    label: 'Luminescence',
    head: 'Concealed amber coves.',
    body: 'Precision optic LED ribbons wash the marble risers in continuous warm grazing light.',
    align: 'right',
  },
  {
    id: 'b-foyer-1',
    t: 12.0,
    act: 'act-3',
    label: 'Transit',
    head: 'Acoustic timber portals.',
    body: 'Full-height European oak fluting envelops the elevator vestibule with sound-absorbing warmth.',
    align: 'left',
  },
  {
    id: 'b-foyer-2',
    t: 14.4,
    act: 'act-3',
    label: 'Curation',
    head: 'Integrated digital canvas.',
    body: 'Flush 4K digital art installations bring kinetic vitality to the transition corridor.',
    align: 'right',
  },
  {
    id: 'b-lounge-1',
    t: 17.5,
    act: 'act-4',
    label: 'Sanctuary',
    head: 'Sculptural repose.',
    body: 'Deep navy velvet armchairs and low walnut tables define the conversational core of the lounge.',
    align: 'left',
  },
  {
    id: 'b-lounge-2',
    t: 21.0,
    act: 'act-4',
    label: 'Biophilia',
    head: 'Interior canopy.',
    body: 'A living mature olive tree catches warm floor uplighting beside sheer floor-to-ceiling drapery.',
    align: 'right',
  },
  {
    id: 'b-closing',
    t: 23.8,
    act: 'act-4',
    label: 'Perspective',
    head: 'Courtyard horizon.',
    body: 'Expansive glass fenestration merges the lounge interior with the private sunlit terrace.',
    align: 'statement',
  },
];

export const GALLERY_CARDS = [
  {
    title: 'Calacatta Michelangelo',
    category: 'Materiality',
    image: '/stills/gallery_entry.jpg',
    stat: 'Zero Porosity',
    description: 'Precision-cut Italian marble blocks with subtle grey and amber veining.',
  },
  {
    title: 'Illuminated Risers',
    category: 'Lighting Design',
    image: '/stills/gallery_staircase.jpg',
    stat: '2700K 98 CRI',
    description: 'Low-voltage concealed driver modules provide glare-free spatial guidance.',
  },
  {
    title: 'White Oak Fluting',
    category: 'Acoustics',
    image: '/stills/gallery_foyer.jpg',
    stat: '0.85 NRC Rating',
    description: 'Quarter-sawn natural oak slats backed by recycled acoustic micro-felt.',
  },
  {
    title: 'Executive Repose',
    category: 'Furnishing',
    image: '/stills/gallery_lounge.jpg',
    stat: 'Velvet Bouclé',
    description: 'Custom armchairs in deep navy velvet paired with spun brass and solid walnut tables.',
  },
  {
    title: 'Courtyard Glazing',
    category: 'Envelope',
    image: '/stills/gallery_courtyard.jpg',
    stat: 'Triple Insulated',
    description: 'Floor-to-ceiling sliding acoustic glass panels connecting the lounge with open sky.',
  },
];

export const HOTSPOTS = [
  {
    id: 'hs-1',
    x: 62.5,
    y: 46.0,
    label: 'Cantilevered Tread',
    detail: 'Solid 40mm Calacatta marble slab with concealed steel subframe support.',
  },
  {
    id: 'hs-2',
    x: 69.0,
    y: 34.0,
    label: 'Linear Optic Cove',
    detail: 'Diffused 2700K LED ribbon delivering uniform 420 lux along the stair contour.',
  },
  {
    id: 'hs-3',
    x: 36.0,
    y: 68.0,
    label: 'Shadow Reveal Baseboard',
    detail: '12mm architectural anodized aluminium reglet creating a floating floor junction.',
  },
  {
    id: 'hs-4',
    x: 18.0,
    y: 38.0,
    label: 'Mineral Lime Plaster',
    detail: 'Hand-troweled breathable natural lime plaster providing subtle matte depth.',
  },
];

export const SPECS = [
  { label: 'Total Usable Area', value: '3,450 sq ft' },
  { label: 'Ceiling Clearance', value: '3.40 m' },
  { label: 'Luminaire Color Temp', value: '2700K Warm Amber' },
  { label: 'Acoustic Sound Rating', value: 'STC 54 / NRC 0.85' },
  { label: 'Air Exchange Standard', value: 'MERV 16 Clean Air' },
  { label: 'Acoustic Fenestration', value: 'Low-E Triple Glazing' },
];

export const LIGHTING_MODES = [
  { id: 'day', name: 'Daylight Clean', temp: '4000K', filter: 'brightness(1.02) contrast(1.01)' },
  { id: 'golden', name: 'Golden Hour (Default)', temp: '2700K', filter: 'brightness(1.0) contrast(1.04) sepia(0.08)' },
  { id: 'midnight', name: 'Midnight Luminaire', temp: '2200K', filter: 'brightness(0.88) contrast(1.12) hue-rotate(-8deg)' },
];
