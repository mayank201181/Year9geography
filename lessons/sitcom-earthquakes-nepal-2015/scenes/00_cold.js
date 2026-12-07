/* Scene 0: Cold open (no card).
   Room G3 establishing shot with 4 Earthquake Blunders alert ->
   Ryan unveils cardboard Quake Predictor 3000 + rigid brick tower ->
   SHOWPIECE: Plate stamps IMPOSSIBLE! on crystal ball & flips focus/epicentre right-side-up ->
   Gauge blasts Ryan's linear M5.8 vs M7.8 chart into 100x waves / 1,000x energy ->
   Biome re-tags Everest avalanche SECONDARY & snaps Ryan's rigid tower vs flexing aseismic tower ->
   Ms Das sets Room G3 roadmap -> FAULT LINE LIVE Episode 2 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('title', geo9Title(d.bg, 'Episode 2: The Earthquake Crystal Ball'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // 1. Establishing shot ('open')
  const cAlert = geo9Card(d.fg,
    '**HAZARD SHOWCASE AUDIT — FOUR BLUNDERS:**\n1.  Cardboard crystal ball **predicting Tuesday’s quake**   ✗\n2.  Putting the **epicentre** underground instead of the **focus**   ✗\n3.  Claiming **M7.8** is barely stronger than **M5.8**   ✗\n4.  Calling **Everest avalanches** primary + building a rigid tower   ✗',
    { w: 710, size: 22, stroke: GEO9.bad, tab: 'ROOM G3 · HAZARD ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room G3 · Year 9 Geography · Singapore', { size: 22, fill: 'rgba(13,32,48,0.94)', stroke: GEO9.teal, sw: 3, color: '#FFFFFF' });

  // 2. Ryan's booth ('ryan1')
  const ryanG = ep2Panel(d.fg, 700, 384, 'RYAN’S “QUAKE PREDICTOR 3000” BOOTH', GEO9.gold);
  // Left: glowing cardboard crystal ball
  E('rect', { x: -318, y: -112, width: 300, height: 266, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: GEO9.violet, 'stroke-width': 2.5 }, ryanG);
  const orbGlow = E('circle', { cx: -168, cy: -18, r: 72, fill: glow('#A78BFA') }, ryanG);
  E('circle', { cx: -168, cy: -18, r: 52, fill: ball('#C4B5FD', '#6D28D9'), stroke: '#F8FAFC', 'stroke-width': 3 }, ryanG);
  E('path', { d: 'M-208,34 L-128,34 L-118,54 L-218,54 Z', fill: '#B45309', stroke: '#F5B731', 'stroke-width': 2.5 }, ryanG);
  T(ryanG, -168, -22, 'TUE 3 PM', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ryanG, -168, 2, 'QUAKE?!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ryanG, -168, 92, '“Exact Forecast!” ✗', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ryanG, -168, 122, 'Epicentre underground?! ✗', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Right: rigid tower + tiny linear chart
  E('rect', { x: 18, y: -112, width: 300, height: 266, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: GEO9.bad, 'stroke-width': 2.5 }, ryanG);
  const ryanRigid = ep2Building(ryanG, 'rigid'); tr(ryanRigid, 168, -2, 0.85);
  T(ryanG, 168, -82, 'GLUE-STIFF BRICK TOWER', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ryanG, 168, 92, '“Never bends!” ✗', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ryanG, 168, 122, '“M7.8 ≈ M5.8” ✗', { size: 16, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // 3. SHOWPIECE: Plate confessional ('plate1') — Crystal ball crossed out + Focus vs Epicentre flipped
  const plateG = ep2Panel(d.fg, 700, 384, 'PLATE’S EARTHQUAKE REALITY CHECK', GEO9.bad);
  // Left: Crystal ball X'd out
  E('rect', { x: -318, y: -112, width: 280, height: 266, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, plateG);
  T(plateG, -178, -80, 'EXACT PREDICTION', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: -178, cy: 2, r: 46, fill: ball('#A78BFA', '#4C1D95'), stroke: '#CBD5E1', 'stroke-width': 2.5 }, plateG);
  const xOrb = cross(plateG, 36, '#FF3B3B'); tr(xOrb, -178, 2);
  T(plateG, -178, 90, 'Date / time / size', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(plateG, -178, 120, 'SCIENTIFICALLY IMPOSSIBLE!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right: Focus underground vs Epicentre surface
  E('rect', { x: -18, y: -112, width: 336, height: 266, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: GEO9.teal, 'stroke-width': 2.5 }, plateG);
  T(plateG, 150, -80, 'FOCUS vs EPICENTRE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Ground surface & underground rock
  E('rect', { x: 4, y: -8, width: 292, height: 118, rx: 6, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, plateG);
  E('line', { x1: 4, y1: -8, x2: 296, y2: -8, stroke: '#56D69B', 'stroke-width': 4 }, plateG);
  E('line', { x1: 88, y1: 106, x2: 208, y2: -8, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, plateG);
  E('line', { x1: 148, y1: -8, x2: 148, y2: 52, stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, plateG);
  const pRings = ep2QuakeRings(plateG, '#FF6B6B', 42); tr(pRings, 148, 52);
  E('polygon', { points: '148,-22 140,-8 156,-8', fill: '#38BDF8' }, plateG);
  T(plateG, 148, -32, 'EPICENTRE (Surface)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(plateG, 224, 58, 'FOCUS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(plateG, 224, 78, '(Underground)', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(plateG, 150, 136, 'F = Fault below · E = Earth’s surface', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const impStamp = geo9Stamp(d.fg, 'IMPOSSIBLE!', '#EF4444');

  // 4. Gauge confessional ('gauge1') — Logarithmic explosion M5.8 -> M7.8
  const gaugeG = ep2Panel(d.fg, 700, 384, 'MOMENT MAGNITUDE IS LOGARITHMIC!', GEO9.gold);
  // M5.8 baseline bar
  E('rect', { x: -270, y: 60, width: 120, height: 34, rx: 6, fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, -210, 122, 'M5.8', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gaugeG, -210, 48, '1× baseline', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // M7.8 bar skyrocketing
  const bar78 = E('rect', { x: -90, y: 60, width: 130, height: 34, rx: 6, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, -25, 122, 'M7.8 (+2.0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Callout cards on right
  const logCall = G(gaugeG);
  E('rect', { x: 84, y: -96, width: 230, height: 92, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, logCall);
  T(logCall, 199, -54, '100×', { size: 36, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(logCall, 199, -22, 'Larger wave amplitude', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 84, y: 14, width: 230, height: 92, rx: 14, fill: 'rgba(239,68,68,0.20)', stroke: '#EF4444', 'stroke-width': 2.5 }, logCall);
  T(logCall, 199, 56, '1,000×', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(logCall, 199, 88, 'More energy released!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Biome confessional ('biome1') — Everest avalanche SECONDARY + Rigid vs Flexing towers
  const biomeG = ep2Panel(d.fg, 700, 384, 'AVALANCHES = SECONDARY · BUILDINGS MUST FLEX!', GEO9.emerald);
  // Top banner: Everest re-tag
  E('rect', { x: -316, y: -112, width: 632, height: 76, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, -155, -66, 'Everest Avalanche:', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(biomeG, 10, -66, 'PRIMARY', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const avStrike = strike(biomeG, -38, -73, 58, '#EF4444');
  T(biomeG, 185, -66, '→  SECONDARY ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Bottom split: rigid snaps vs aseismic flexes
  E('rect', { x: -316, y: -22, width: 304, height: 178, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2 }, biomeG);
  const bRigid = ep2Building(biomeG, 'rigid'); tr(bRigid, -164, 52, 0.78);
  T(biomeG, -164, 134, 'Rigid = SNAPS ✗', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 12, y: -22, width: 304, height: 178, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: GEO9.good, 'stroke-width': 2 }, biomeG);
  const bFlex = ep2Building(biomeG, 'aseismic'); tr(bFlex, 164, 52, 0.78);
  T(biomeG, 164, 134, 'Aseismic = FLEXES ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 6. Ms Das roadmap ('das1')
  const cDas = geo9Card(d.fg,
    '**ROOM G3 EARTHQUAKE MISSION:**\n•  **Stick-Slip Faults**, **Focus vs Epicentre** & **P / S / Surface Waves**\n•  **Logarithmic Moment Magnitude** vs **Modified Mercalli (I–XII)**\n•  **Nepal 2015 (Gorkha)**: Causes, Primary/Secondary & Responses\n•  **The 3 Ps**: **Predict** (limited), **Protect** & **Prepare**!',
    { w: 670, size: 21.5, stroke: GEO9.good, tab: 'ROOM G3 PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('ryan1') - 0.05, { set: 'room', cast: { ryan: { x: 200, y: 455, s: 0.94, mood: 'smug' } } })
    .shot(at('plate1') - 0.05, { conf: 'plate', cast: { plate: { x: 245, y: 425, s: 0.98, mood: 'shock' } } })
    .shot(at('gauge1') - 0.05, { conf: 'gauge', cast: { gauge: { x: 245, y: 425, s: 0.98, mood: 'deadpan' } } })
    .shot(at('biome1') - 0.05, { conf: 'biome', cast: { biome: { x: 245, y: 425, s: 0.98, mood: 'annoyed' } } })
    .shot(at('das1') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 465, s: 0.92, mood: 'happy' }, ryan: { x: 1065, y: 475, s: 0.76, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ryan: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      ms_das: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      plate: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      biome: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      gauge: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('ryan', at('ryan1') + 0.08, 2.7);
  d.lower('plate', at('plate1') + 0.08, 2.7);
  d.lower('gauge', at('gauge1') + 0.08, 2.7);
  d.lower('biome', at('biome1') + 0.08, 2.7);
  d.lower('ms_das', at('das1') + 0.08, 2.7);
  d.shake(at('plate1') + 0.08, 7);

  d.pop(cAlert, at('open') + 0.08, end('open') + 0.15, 650, 290);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 515);
  d.pop(ryanG, at('ryan1') + 0.08, end('ryan1') + 0.15, 765, 355);
  d.pop(plateG, at('plate1') + 0.06, end('plate1') + 0.15, 770, 355);
  d.pop(gaugeG, at('gauge1') + 0.06, end('gauge1') + 0.15, 770, 355);
  d.pop(biomeG, at('biome1') + 0.06, end('biome1') + 0.15, 770, 355);
  d.pop(cDas, at('das1') + 0.08, end('das1') + 0.15, 635, 340);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    tr(orbGlow, -168, -18, 0.9 + 0.15 * Math.sin(t * 4));
    pRings.upd(t);
    // Plate showpiece X & IMPOSSIBLE stamp
    const xP = P(t, mid('plate1', 0.16), 0.25, pop);
    op(xOrb, xP);
    const stOn = t >= mid('plate1', 0.28) && t < end('plate1') + 0.15;
    op(impStamp, stOn ? 1 : 0);
    if (stOn) { tr(impStamp, 610, 230, 0.40); impStamp.set(P(t, mid('plate1', 0.28), 0.30, linear)); }
    // Gauge bar rocket
    const gp = P(t, mid('gauge1', 0.22), 0.65, easeOut);
    const bh = lerp(34, 192, gp);
    attr(bar78, 'y', 94 - bh); attr(bar78, 'height', bh);
    op(logCall, P(t, mid('gauge1', 0.48), 0.35, pop));
    // Biome strike + shaking buildings
    avStrike.set(P(t, mid('biome1', 0.20), 0.32, easeOut));
    const shAmt = P(t, mid('biome1', 0.45), 0.4, easeOut);
    bRigid.upd(t, shAmt);
    bFlex.upd(t, shAmt);
  };
});
