/* Scene 0: Cold open (no card).
   Room G3 establishing shot with 4 Tectonic Blunders alert ->
   Ryan unveils his papier-mache diorama (liquid lava mantle, continental crust sinking, volcanoes on Everest & San Andreas) ->
   SHOWPIECE: Plate blasts the fake volcano off Mount Everest (NO VOLCANOES! stamp) & tags San Andreas QUAKES ONLY! ->
   Biome flips fake lava mantle into warm-toffee solid rock & tips the density balance (3.0 oceanic vs 2.7 continental) ->
   Gauge transforms scattered pins into the Pacific Ring of Fire + Hawaii hotspot ->
   Ms Das sets the Room G3 mission -> FAULT LINE LIVE Episode 1 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('title', geo9Title(d.bg, 'Episode 1: The Volcano on Mount Everest'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // 1. Establishing shot: Room G3 alert + location chip
  const cAlert = geo9Card(d.fg,
    '**DIORAMA AUDIT — FOUR TECTONIC BLUNDERS:**\n1.  Plates floating like boats on a **liquid lava mantle**   ✗\n2.  Thick **continental crust** sinking under oceanic crust   ✗\n3.  Volcanoes on **Mount Everest** AND **San Andreas Fault**   ✗\n4.  Earthquakes & volcanoes scattered randomly on Earth   ✗',
    { w: 710, size: 22.5, stroke: GEO9.bad, tab: 'ROOM G3 · DIORAMA ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room G3 · Year 9 Geography · Singapore', { size: 22, fill: 'rgba(13,32,48,0.94)', stroke: GEO9.teal, sw: 3, color: '#FFFFFF' });

  // 2. Ryan's glowing diorama easel ('ryan1')
  const ryanG = ep1Panel(d.fg, 696, 376, 'RYAN’S “SHOWCASE” TECTONIC DIORAMA', GEO9.gold);
  // Fake liquid lava layer at bottom
  E('rect', { x: -316, y: 74, width: 632, height: 82, rx: 12, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 2.5 }, ryanG);
  T(ryanG, 0, 110, '✗  “100% LIQUID LAVA MANTLE”', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ryanG, 0, 140, '(Plates floating like boats?!)', { size: 17, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  // Left box: Fake Everest Volcano
  E('rect', { x: -316, y: -112, width: 302, height: 170, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.bad, 'stroke-width': 2.5 }, ryanG);
  const fakeEverest = ep1Volcano(ryanG, 'composite', 0.56); tr(fakeEverest, -165, 4);
  T(ryanG, -165, -86, 'MOUNT EVEREST', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ryanG, -165, 44, 'Erupting volcano?! ✗', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Right box: Fake San Andreas + Sinking Continental
  E('rect', { x: 14, y: -112, width: 302, height: 80, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.bad, 'stroke-width': 2.5 }, ryanG);
  T(ryanG, 165, -78, 'SAN ANDREAS FAULT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ryanG, 165, -48, 'Volcano chain painted on?! ✗', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: 14, y: -22, width: 302, height: 80, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.bad, 'stroke-width': 2.5 }, ryanG);
  T(ryanG, 165, 12, 'THICK CONTINENTAL', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ryanG, 165, 40, '“Sinks first because heavier” ✗', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. SHOWPIECE: Plate confessional ('plate1') — Everest volcano crossed out & San Andreas = QUAKES ONLY
  const plateG = ep1Panel(d.fg, 696, 376, 'PLATE’S MARGIN EMERGENCY', GEO9.bad);
  // Left: Himalayas Collision
  E('rect', { x: -318, y: -112, width: 304, height: 266, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, plateG);
  T(plateG, -166, -78, 'HIMALAYAS (COLLISION)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Fold mountain peak
  E('path', { d: 'M-270,58 L-214,-16 L-166,-44 L-116,-10 L-62,58 Z', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, plateG);
  E('path', { d: 'M-192,-28 L-166,-44 L-142,-26 L-166,-18 Z', fill: '#F8FAFC' }, plateG);
  // Fake lava cone on Everest that gets X'd out
  const fakeCone = G(plateG);
  E('polygon', { points: '-178,-44 -166,-68 -154,-44', fill: '#EF4444' }, fakeCone);
  const xEverest = cross(plateG, 22, '#FF3B3B'); tr(xEverest, -166, -54);
  T(plateG, -166, 96, '2 Continental Plates', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(plateG, -166, 126, 'NO active volcanoes!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right: San Andreas Conservative
  E('rect', { x: 14, y: -112, width: 304, height: 266, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: GEO9.gold, 'stroke-width': 2.5 }, plateG);
  T(plateG, 166, -78, 'SAN ANDREAS (CONSERVATIVE)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 56, y: -56, width: 98, height: 112, rx: 8, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 2 }, plateG);
  E('rect', { x: 176, y: -56, width: 98, height: 112, rx: 8, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, plateG);
  arrow(plateG, 105, 36, 105, -36, { color: '#38BDF8', width: 5, head: 12 });
  arrow(plateG, 225, -36, 225, 36, { color: '#FFE45C', width: 5, head: 12 });
  const saRings = ep1QuakeRings(plateG, '#FF6B6B', 42); tr(saRings, 165, 0);
  T(plateG, 166, 96, 'Plates slide sideways', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(plateG, 166, 126, 'QUAKES ONLY — NO lava!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const noVolcStamp = geo9Stamp(d.fg, 'NO VOLCANOES!', '#EF4444');

  // 4. Biome confessional ('biome1') — Solid toffee mantle + density beats thickness
  const biomeG = ep1Panel(d.fg, 696, 376, 'BIOME BUSTS TWO MANTLE & CRUST MYTHS', GEO9.emerald);
  // Top row: Mantle myth busted
  E('rect', { x: -316, y: -112, width: 632, height: 102, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, 0, -76, '✗  “Mantle = completely liquid lava”', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const mStrike = strike(biomeG, -225, -83, 225, GEO9.bad);
  T(biomeG, 0, -34, '✓  Mostly SOLID silicate rock — creeps like warm toffee!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Bottom row: Density scale
  E('rect', { x: -316, y: 8, width: 632, height: 146, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: GEO9.teal, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, 0, 38, 'DENSITY DECIDES WHAT SINKS (NOT THICKNESS!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left thin oceanic bar (sinks) vs Right thick continental bar (floats)
  const ocBar = G(biomeG);
  E('rect', { x: -275, y: 66, width: 225, height: 26, rx: 6, fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, ocBar);
  T(ocBar, -162, 85, 'Oceanic · 3.0 g/cm³', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ocBar, -162, 118, 'Thin (5–10 km) → SINKS ↓', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  const coBar = G(biomeG);
  E('rect', { x: 48, y: 54, width: 225, height: 52, rx: 8, fill: '#B45309', stroke: '#F5B731', 'stroke-width': 2.5 }, coBar);
  T(coBar, 160, 86, 'Continental · 2.7 g/cm³', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(coBar, 160, 128, 'Thick (30–70 km) → FLOATS ↑', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Gauge confessional ('gauge1') — Random pins -> Pacific Ring of Fire + Hawaii hotspot
  const gaugeG = ep1Panel(d.fg, 696, 376, 'NOT RANDOM — LINEAR BELTS + HOTSPOTS!', GEO9.gold);
  E('rect', { x: -306, y: -112, width: 612, height: 220, rx: 14, fill: '#0B2942', stroke: '#38BDF8', 'stroke-width': 2 }, gaugeG);
  // Stylized Pacific Ring of Fire horseshoe
  const ringArc = E('path', { d: 'M-155,82 C-185,12 -175,-62 -118,-92 C-42,-112 72,-106 132,-78 C184,-42 192,28 164,84', fill: 'none', stroke: '#EF4444', 'stroke-width': 8, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, gaugeG);
  const beltDots = [[-162, 56], [-174, -4], [-145, -64], [-68, -94], [48, -94], [136, -68], [176, -8], [168, 56]].map(([x, y]) =>
    E('circle', { cx: x, cy: y, r: 7, fill: '#FFE45C', stroke: '#EF4444', 'stroke-width': 2.5 }, gaugeG));
  const hawDot = G(gaugeG); tr(hawDot, 6, -4);
  E('circle', { r: 22, fill: glow('#F5B731') }, hawDot);
  E('circle', { r: 8, fill: '#FFE45C', stroke: '#EF4444', 'stroke-width': 2.5 }, hawDot);
  T(hawDot, 0, 28, 'Hawaii Hotspot', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gaugeG, 0, -60, 'PACIFIC RING OF FIRE', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gaugeG, 0, 138, 'Clustered along plate margins — plus intra-plate hotspot anomalies!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Ms Das mission roadmap ('das1')
  const cDas = geo9Card(d.fg,
    '**REBUILDING EARTH — ROOM G3 MISSION:**\n•  **4 Layers** (I-O-M-C) & **Oceanic vs Continental Crust**\n•  **3 Plate Engines**: Convection, Ridge Push & **Slab Pull**\n•  **All 4 Plate Margins**: Constructive, Conservative, Destructive, Collision\n•  **Global Maps (T-E-A)**, **Pacific Ring of Fire** & **Hawaii Hotspot**!',
    { w: 660, size: 21.5, stroke: GEO9.good, tab: 'ROOM G3 PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('ryan1') - 0.05, { set: 'room', cast: { ryan: { x: 200, y: 455, s: 0.94, mood: 'smug' } } })
    .shot(at('plate1') - 0.05, { conf: 'plate', cast: { plate: { x: 245, y: 425, s: 0.98, mood: 'shock' } } })
    .shot(at('biome1') - 0.05, { conf: 'biome', cast: { biome: { x: 245, y: 425, s: 0.98, mood: 'annoyed' } } })
    .shot(at('gauge1') - 0.05, { conf: 'gauge', cast: { gauge: { x: 245, y: 425, s: 0.98, mood: 'deadpan' } } })
    .shot(at('das1') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 465, s: 0.92, mood: 'happy' }, ryan: { x: 1065, y: 475, s: 0.76, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ryan: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      ms_das: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      plate: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      biome: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      gauge: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('ryan', at('ryan1') + 0.08, 2.7);
  d.lower('plate', at('plate1') + 0.08, 2.7);
  d.lower('biome', at('biome1') + 0.08, 2.7);
  d.lower('gauge', at('gauge1') + 0.08, 2.7);
  d.lower('ms_das', at('das1') + 0.08, 2.7);
  d.shake(at('plate1') + 0.08, 7);

  d.pop(cAlert, at('open') + 0.08, end('open') + 0.15, 650, 290);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 515);
  d.pop(ryanG, at('ryan1') + 0.08, end('ryan1') + 0.15, 765, 355);
  d.pop(plateG, at('plate1') + 0.06, end('plate1') + 0.15, 770, 355);
  d.pop(biomeG, at('biome1') + 0.06, end('biome1') + 0.15, 770, 355);
  d.pop(gaugeG, at('gauge1') + 0.06, end('gauge1') + 0.15, 770, 355);
  d.pop(cDas, at('das1') + 0.08, end('das1') + 0.15, 635, 340);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    fakeEverest.erupt(t);
    saRings.upd(t);
    // Plate showpiece cross-out & stamp
    const xP = P(t, mid('plate1', 0.28), 0.25, pop);
    op(xEverest, xP);
    op(fakeCone, 1 - 0.65 * clamp(xP));
    const stOn = t >= mid('plate1', 0.56) && t < end('plate1') + 0.15;
    op(noVolcStamp, stOn ? 1 : 0);
    if (stOn) { tr(noVolcStamp, 990, 225, 0.42); noVolcStamp.set(P(t, mid('plate1', 0.56), 0.32, linear)); }
    // Biome strike & buoyancy shift
    mStrike.set(P(t, mid('biome1', 0.25), 0.35, easeOut));
    const tip = P(t, mid('biome1', 0.55), 0.6, ease);
    tr(ocBar, 0, lerp(0, 14, tip));
    tr(coBar, 0, lerp(0, -10, tip));
    // Gauge Ring of Fire progressive draw
    ringArc.setAttribute('stroke-dashoffset', (1 - P(t, mid('gauge1', 0.18), 0.7, easeOut)).toFixed(4));
    beltDots.forEach((dot, i) => op(dot, P(t, mid('gauge1', 0.24 + i * 0.05), 0.2, pop)));
    op(hawDot, P(t, mid('gauge1', 0.68), 0.3, pop));
  };
});
