/* Scene 0: Cold open (no card).
   Room G3 establishing shot with 4 Climate Blunders alert ->
   Ryan unveils his Climate Myth-Buster booth (Orchard Road rain selfie, ozone hole heater, volcano heater, floating sea-ice cup) ->
   SHOWPIECE: Biome separates Ozone Hole (CFCs -> UV) from Greenhouse Effect (GHGs -> IR) + NOT THE OZONE HOLE! stamp ->
   Plate shows Pinatubo SO2 cooling aerosols & Archimedes ice-cube cup staying level ->
   Gauge flips positive feedback from "GOOD NEWS" to SELF-AMPLIFYING warning ->
   Ms Das sets Room G3 mission -> FAULT LINE LIVE Episode 5 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('title', geo9Title(d.bg, 'Episode 5: The Ozone Hole Heater'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // 1. Establishing shot: Room G3 alert + location chip
  const cAlert = geo9Card(d.fg,
    '**CLIMATE BOOTH AUDIT — FOUR CLASSIC MYTHS:**\n1.  One cool **Orchard Road** storm = global warming paused   ✗\n2.  The **ozone hole** heats Earth like a giant sunlamp   ✗\n3.  **Volcanoes** drive warming & floating **sea ice** floods cities   ✗\n4.  **Positive feedback** means good news for the Arctic   ✗',
    { w: 710, size: 22, stroke: GEO9.bad, tab: 'ROOM G3 · SHOWCASE ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room G3 · Year 9 Geography · Singapore', { size: 22, fill: 'rgba(13,32,48,0.94)', stroke: GEO9.teal, sw: 3, color: '#FFFFFF' });

  // 2. Ryan's Climate Myth-Buster booth ('ryan1')
  const ryanG = ep5Panel(d.fg, 696, 376, 'RYAN’S “CLIMATE MYTH-BUSTER” BOOTH', GEO9.gold);
  // 2x2 grid of Ryan's blunders
  const bBox = (x, y, col, t1, t2, t3) => {
    E('rect', { x, y, width: 302, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, ryanG);
    T(ryanG, x + 151, y + 32, t1, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ryanG, x + 151, y + 64, t2, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(ryanG, x + 151, y + 94, t3, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  };
  bBox(-316, -110, GEO9.bad, 'ORCHARD ROAD STORM', '“Cool rainy morning!”', '✗ Confuses weather & climate');
  bBox(14, -110, GEO9.bad, 'OZONE HOLE HEATER', '“Hole lets Sun heat pour in!”', '✗ Wrong layer, wrong rays');
  bBox(-316, 22, GEO9.bad, 'VOLCANO & SEA-ICE CUP', '“Lava warms & sea ice overflows!”', '✗ Both scientifically backwards');
  bBox(14, 22, GEO9.bad, 'POSITIVE FEEDBACK', '“Positive = good news, right?”', '✗ Means self-amplifying!');

  // 3. SHOWPIECE: Biome confessional ('biome1') — Weather vs 30-yr climate & Ozone != Greenhouse
  const biomeG = ep5Panel(d.fg, 696, 376, 'BIOME’S EMERGENCY FACT CHECK', GEO9.emerald);
  // Top strip: Weather vs Climate
  E('rect', { x: -316, y: -112, width: 632, height: 70, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, 0, -82, 'WEATHER = hours–days (one storm)   vs   CLIMATE = 30+ year average!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(biomeG, 0, -56, 'One cool storm NEVER disproves a multi-decade global trend!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Bottom split: Ozone Hole vs Enhanced Greenhouse
  E('rect', { x: -316, y: -26, width: 300, height: 180, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: GEO9.violet, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, -166, 6, 'OZONE HOLE (STRATOSPHERE)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const uvBeam = ep5WaveBeam(biomeG, -166, 26, -166, 102, { color: '#C084FC', amp: 5, cycles: 5, width: 4 });
  T(biomeG, -166, 128, 'CFCs → lets in UV light', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 16, y: -26, width: 300, height: 180, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, 166, 6, 'CLIMATE CHANGE (TROPOSPHERE)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const irBeam = ep5WaveBeam(biomeG, 120, 102, 166, 36, { color: '#FF6B6B', amp: 7, cycles: 3, width: 4 });
  const irBack = ep5WaveBeam(biomeG, 166, 36, 212, 102, { color: '#FF6B6B', amp: 7, cycles: 3, width: 4 });
  T(biomeG, 166, 128, 'GHGs trap outgoing IR heat!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const notOzoneStamp = geo9Stamp(d.fg, 'NOT THE OZONE HOLE!', '#EF4444');

  // 4. Plate confessional ('plate1') — Volcanic cooling + Floating sea ice cup
  const plateG = ep5Panel(d.fg, 696, 376, 'PLATE BUSTS VOLCANO & SEA-ICE MYTHS', GEO9.bad);
  // Left: Volcano cooling
  E('rect', { x: -316, y: -110, width: 302, height: 262, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, plateG);
  T(plateG, -165, -78, 'BIG VOLCANOES COOL EARTH!', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('path', { d: 'M-225,52 L-180,-12 L-150,-12 L-105,52 Z', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2.5 }, plateG);
  const ashCloud = E('ellipse', { cx: -165, cy: -40, rx: 78, ry: 20, fill: '#94A3B8', opacity: 0.78 }, plateG);
  T(plateG, -165, -35, 'SO₂ Sulphate Aerosols', { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(plateG, -165, 86, 'Reflect sunlight → ~0.5 °C COOLER', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(plateG, -165, 114, 'for 1–3 yrs (volcanoes <1% CO₂!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Floating sea ice glass
  E('rect', { x: 14, y: -110, width: 302, height: 262, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: GEO9.teal, 'stroke-width': 2.5 }, plateG);
  T(plateG, 165, -78, 'FLOATING SEA ICE MELTS...', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const glass = ep5IceGlass(plateG, 0.92); tr(glass, 165, 10);
  T(plateG, 165, 92, 'Waterline stays LEVEL!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(plateG, 165, 118, 'Already displaces its own mass!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Gauge confessional ('gauge1') — Positive feedback != Good news
  const gaugeG = ep5Panel(d.fg, 696, 376, 'POSITIVE FEEDBACK = SELF-AMPLIFYING!', GEO9.gold);
  E('rect', { x: -316, y: -108, width: 632, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, 0, -72, '✗  “Positive feedback = good news for the Arctic!”', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const fbStrike = strike(gaugeG, -255, -78, 255, GEO9.bad);
  T(gaugeG, 0, -38, '✓  In science, POSITIVE means SELF-AMPLIFYING spiral!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const spin = ep5SpinRing(gaugeG, 62, '#FF6B6B', 4); tr(spin, -170, 62);
  T(gaugeG, -170, 58, 'WARMER', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gaugeG, -170, 78, 'FASTER!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -64, y: -2, width: 380, height: 132, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, 126, 32, 'TWO CLIMATE AMPLIFIERS:', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gaugeG, 126, 68, '1. Ice–albedo melt → dark ocean warms faster', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gaugeG, 126, 102, '2. Permafrost thaw → releases CH₄ & CO₂!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Ms Das mission roadmap ('das1')
  const cDas = geo9Card(d.fg,
    '**ROOM G3 CLIMATE INVESTIGATION:**\n•  **Greenhouse Physics**: **SW-In, LW-Trap** & natural vs enhanced\n•  **Causes**: **M-S-V** (natural) vs **F-A-D** (human) + CO₂ math\n•  **Evidence**: **800,000-yr ice cores**, sea-level rise & **T-E-A** graphs\n•  **Impacts**: feedback loops & **climate injustice** (4 case studies)!',
    { w: 660, size: 21.5, stroke: GEO9.good, tab: 'ROOM G3 PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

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
  d.shake(at('biome1') + 0.08, 6);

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
    uvBeam.upd(t); irBeam.upd(t); irBack.upd(t);
    const stOn = t >= mid('biome1', 0.55) && t < end('biome1') + 0.15;
    op(notOzoneStamp, stOn ? 1 : 0);
    if (stOn) { tr(notOzoneStamp, 770, 560, 0.36); notOzoneStamp.set(P(t, mid('biome1', 0.55), 0.3, linear)); }
    glass.set(P(t, mid('plate1', 0.45), 1.8, ease));
    tr(ashCloud, Math.sin(t * 2.5) * 4, 0);
    fbStrike.set(P(t, mid('gauge1', 0.25), 0.35, easeOut));
    spin.upd(t);
  };
});
