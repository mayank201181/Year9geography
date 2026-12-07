/* Scene 0: Cold open (no card).
   Room G3 establishing alert (4 Resource Security Myths) ->
   Ryan unveils his "Ultra-Eco Lunchbox" (local beef, 1 recycled bottle, desert-only scarcity, rainy SG zero stress) ->
   SHOWPIECE: Biome confessional with animated 3.7 Planet Earths counter + beef vs lentils carbon shock + FOOD MILES MYTH stamp ->
   Plate confessional: Wet DRC (>1,500 mm, economic scarcity) vs Arid Qatar (<80 mm, physical scarcity) ->
   Gauge confessional: Singapore 2,400 mm rain paradox (~735 km2) + NEWater myth struck out ->
   Ms Das sets the Room G3 mission -> FAULT LINE LIVE Episode 7 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('title', geo9Title(d.bg, 'Episode 7: The Four-Earth Lunchbox'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // 1. Establishing shot ('open')
  const cAlert = geo9Card(d.fg,
    '**RESOURCE SECURITY AUDIT — FOUR BIG MYTHS:**\n1.  “Local **beef** beats shipped plants on carbon!”   ✗\n2.  “Tossing a bottle in recycling = **circular economy**!”   ✗\n3.  “Only **deserts** suffer **water scarcity**!”   ✗\n4.  “Rainy **Singapore** has zero water stress — skip **NEWater**!”   ✗',
    { w: 716, size: 22, stroke: GEO9.bad, tab: 'ROOM G3 · ECO AUDIT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room G3 · Year 9 Geography · Singapore', { size: 22, fill: 'rgba(13,32,48,0.94)', stroke: GEO9.teal, sw: 3, color: '#FFFFFF' });

  // 2. Ryan's "Ultra-Eco" Lunchbox easel ('ryan1')
  const ryanG = ep7Panel(d.fg, 696, 376, 'RYAN’S “ULTRA-ECO” SHOWCASE LUNCHBOX', GEO9.gold);
  const rBoxes = [
    [-316, -110, 'LOCAL BEEF = ZERO MILES!', '“100% green because it’s local!” ✗', GEO9.bad],
    [14, -110, '1 RECYCLED BOTTLE', '“Boom — fully circular economy!” ✗', GEO9.bad],
    [-316, 26, 'DESERT-ONLY SCARCITY', '“Rainy countries never lack water!” ✗', GEO9.bad],
    [14, 26, 'SG RAIN + NEWATER MYTH', '“2,400 mm rain! Skip toilet water!” ✗', GEO9.bad],
  ];
  rBoxes.forEach(([x, y, h1, h2, col]) => {
    E('rect', { x, y, width: 302, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, ryanG);
    T(ryanG, x + 151, y + 46, h1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ryanG, x + 151, y + 84, h2, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  });

  // 3. SHOWPIECE: Biome confessional ('biome1') — 3.7 Planet Earths + Beef vs Lentils
  const biomeG = ep7Panel(d.fg, 696, 376, 'BIOME’S REALITY CHECK: 3.7 EARTHS & 60× BEEF!', GEO9.emerald);
  // Top row: 4 Earth globes (3 full + 0.7 partial)
  E('rect', { x: -316, y: -112, width: 632, height: 122, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, -300, -76, 'SINGAPORE FOOTPRINT: ~5.9 gha ÷ 1.6 gha =', { size: 16.5, weight: 800, fill: '#E2E8F0' });
  T(biomeG, 300, -76, '~3.7 EARTHS!', { size: 22, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  const globes = [-225, -135, -45, 45].map((gx, idx) => {
    const gl = ep7Globe(biomeG, 26, idx === 3 ? '#F59E0B' : '#38BDF8');
    tr(gl, gx, -24);
    return gl;
  });
  T(biomeG, 195, -20, 'We only have 1 Earth!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom row: Beef vs Lentils carbon bar
  E('rect', { x: -316, y: 24, width: 632, height: 130, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, -296, 56, '1 kg Local Beef:', { size: 16, weight: 800, fill: '#FCA5A5' });
  const bBeef = ep7Bar(biomeG, 355, 22, GEO9.bad); tr(bBeef, -148, 39);
  T(biomeG, 218, 56, '~60 kg CO₂e', { size: 16, weight: 800, fill: '#FCA5A5' });
  T(biomeG, -296, 94, '1 kg Lentils:', { size: 16, weight: 800, fill: '#56D69B' });
  const bLent = ep7Bar(biomeG, 355, 22, GEO9.good); tr(bLent, -148, 77);
  T(biomeG, 218, 94, '~1 kg CO₂e', { size: 16, weight: 800, fill: '#56D69B' });
  T(biomeG, 0, 134, 'Food miles = ONLY 6%–10% of global food emissions!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const mythStamp = geo9Stamp(d.fg, 'FOOD MILES MYTH!', '#EF4444');

  // 4. Plate confessional ('plate1') — DRC vs Qatar Scarcity
  const plateG = ep7Panel(d.fg, 696, 376, 'WATER SCARCITY ISN’T ONLY IN DESERTS!', GEO9.bad);
  // Left: DRC (Economic)
  E('rect', { x: -316, y: -110, width: 300, height: 256, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, plateG);
  T(plateG, -166, -74, 'DR CONGO (WET!)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const drcDrop = ep7Drop(plateG, 1.0, '#38BDF8'); tr(drcDrop, -166, -24);
  T(plateG, -166, 30, '>1,500 mm rain/year', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(plateG, -166, 62, 'Huge river basin — yet lacks', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(plateG, -166, 84, 'pipes, treatment & funding!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -294, y: 100, width: 256, height: 32, rx: 8, fill: 'rgba(245,183,49,0.22)' }, plateG);
  T(plateG, -166, 121, 'ECONOMIC SCARCITY', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: Qatar (Physical)
  E('rect', { x: 16, y: -110, width: 300, height: 256, rx: 14, fill: 'rgba(245,158,11,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, plateG);
  T(plateG, 166, -74, 'QATAR (ARID!)', { size: 19, weight: 800, anchor: 'middle', fill: '#F5B731' });
  const qSun = sun(plateG, 20); tr(qSun, 166, -24);
  T(plateG, 166, 30, '<80 mm rain/year', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(plateG, 166, 62, 'Extreme physical scarcity —', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(plateG, 166, 84, 'overcome via rich desalination!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 38, y: 100, width: 256, height: 32, rx: 8, fill: 'rgba(239,68,68,0.22)' }, plateG);
  T(plateG, 166, 121, 'PHYSICAL SCARCITY', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 5. Gauge confessional ('gauge1') — Singapore 2,400 mm Paradox + NEWater
  const gaugeG = ep7Panel(d.fg, 696, 376, 'SINGAPORE’S RAIN PARADOX & NEWATER FACT CHECK', GEO9.gold);
  E('rect', { x: -316, y: -110, width: 298, height: 256, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, -167, -74, 'SINGAPORE PARADOX', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gaugeG, -167, -34, '~2,400 mm rain/yr', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gaugeG, -167, 8, 'Yet UN = Water-Stressed!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gaugeG, -167, 46, '• Tiny ~735 km² catchment', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gaugeG, -167, 74, '• Dense ~6M population', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gaugeG, -167, 102, '• No natural lakes/aquifers', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 10, y: -110, width: 306, height: 256, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, 163, -74, 'NEWATER MYTH CHECK', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gaugeG, 163, -30, '“Straight from toilets?”', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const nwStrike = strike(gaugeG, 52, -36, 274, GEO9.bad);
  T(gaugeG, 163, 18, '✓  Ultra-clean 3-stage RO/UV', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(gaugeG, 163, 52, '✓  Powers wafer-fab plants', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gaugeG, 163, 86, '✓  Tops up reservoirs safely', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gaugeG, 163, 120, '(Cleaner than WHO standards!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Ms Das mission roadmap ('das1')
  const cDas = geo9Card(d.fg,
    '**ROOM G3 MISSION — RESOURCE SECURITY:**\n•  **Footprints & Circular Economy**: gha, overshoot, e-waste & loops\n•  **Food Miles & Singapore Food**: carbon vs distance & agri-tech\n•  **Water Scarcity & Virtual Water**: physical vs economic & River Nile\n•  **Singapore’s Four National Taps**: L-I-N-D, M-R-U & 130 L/day!',
    { w: 676, size: 20.5, stroke: GEO9.good, tab: 'EPISODE 7 MISSION', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('ryan1') - 0.05, { set: 'room', cast: { ryan: { x: 200, y: 455, s: 0.94, mood: 'smug' } } })
    .shot(at('biome1') - 0.05, { conf: 'biome', cast: { biome: { x: 245, y: 425, s: 0.98, mood: 'shock' } } })
    .shot(at('plate1') - 0.05, { conf: 'plate', cast: { plate: { x: 245, y: 425, s: 0.98, mood: 'annoyed' } } })
    .shot(at('gauge1') - 0.05, { conf: 'gauge', cast: { gauge: { x: 245, y: 425, s: 0.98, mood: 'deadpan' } } })
    .shot(at('das1') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 465, s: 0.92, mood: 'happy' }, ryan: { x: 1065, y: 475, s: 0.76, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ryan: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      ms_das: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      plate: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      biome: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      gauge: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('ryan', at('ryan1') + 0.08, 2.7);
  d.lower('biome', at('biome1') + 0.08, 2.7);
  d.lower('plate', at('plate1') + 0.08, 2.7);
  d.lower('gauge', at('gauge1') + 0.08, 2.7);
  d.lower('ms_das', at('das1') + 0.08, 2.7);
  d.shake(at('biome1') + 0.08, 7);

  d.pop(cAlert, at('open') + 0.08, end('open') + 0.15, 650, 290);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 515);
  d.pop(ryanG, at('ryan1') + 0.08, end('ryan1') + 0.15, 765, 355);
  d.pop(biomeG, at('biome1') + 0.06, end('biome1') + 0.15, 770, 355);
  d.pop(plateG, at('plate1') + 0.06, end('plate1') + 0.15, 770, 355);
  d.pop(gaugeG, at('gauge1') + 0.06, end('gauge1') + 0.15, 770, 355);
  d.pop(cDas, at('das1') + 0.08, end('das1') + 0.15, 635, 340);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    // Biome globes pop + carbon bars + stamp
    globes.forEach((gl, i) => op(gl, P(t, mid('biome1', 0.08 + i * 0.08), 0.25, pop)));
    bBeef.set(0.95 * P(t, mid('biome1', 0.36), 0.45, easeOut));
    bLent.set(0.06 * P(t, mid('biome1', 0.46), 0.4, easeOut));
    const stOn = t >= mid('biome1', 0.65) && t < end('biome1') + 0.15;
    op(mythStamp, stOn ? 1 : 0);
    if (stOn) { tr(mythStamp, 835, 446, 0.35); mythStamp.set(P(t, mid('biome1', 0.65), 0.3, linear)); }
    // Plate rotating sun
    qSun.upd(t);
    // Gauge NEWater strike
    nwStrike.set(P(t, mid('gauge1', 0.45), 0.35, easeOut));
  };
});
