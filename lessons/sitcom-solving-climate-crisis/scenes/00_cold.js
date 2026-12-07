/* Scene 0: Cold open (no card).
   Room G3 establishing shot with 4 Climate Plan Blunders ->
   Ryan unveils his Mop-Only Climate Rescue Plan (sea walls = mitigation, trees = 37 Gt CO2, SG hydro dams, Paris fines) ->
   SHOWPIECE: Biome confessional with overflowing bathtub tap vs tiny mop + ADAPTATION stamp ->
   Plate confessional: Singapore ~735 km2 alternative-energy disadvantaged ->
   Gauge confessional: Paris Agreement NO legal fines + 2.5-2.7 C Ambition Gap ->
   Ms Das sets the Room G3 mission -> FAULT LINE LIVE Episode 6 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('title', geo9Title(d.bg, 'Episode 6: The Mop-Only Climate Plan'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // 1. Establishing shot ('open')
  const cAlert = geo9Card(d.fg,
    '**CLIMATE PLAN AUDIT — FOUR BIG BLUNDERS:**\n1.  Labelling concrete **sea walls** as **mitigation**   ✗\n2.  Claiming **trees alone** cancel **37 billion tonnes** of CO₂   ✗\n3.  Planning giant **hydro dams** in tiny **Singapore**   ✗\n4.  Claiming the **Paris Agreement** levies **legal fines**   ✗',
    { w: 710, size: 22.5, stroke: GEO9.bad, tab: 'ROOM G3 · CLIMATE AUDIT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room G3 · Year 9 Geography · Singapore', { size: 22, fill: 'rgba(13,32,48,0.94)', stroke: GEO9.teal, sw: 3, color: '#FFFFFF' });

  // 2. Ryan's Climate Rescue Plan easel ('ryan1')
  const ryanG = ep6Panel(d.fg, 696, 376, 'RYAN’S “ZERO-EFFORT” CLIMATE RESCUE PLAN', GEO9.gold);
  const rBoxes = [
    [-316, -110, 'SEA WALLS = “MITIGATION”', 'Just build taller walls! ✗', GEO9.bad],
    [14, -110, 'TREES OFFSET ALL 37 Gt CO₂', 'Keep burning fossil fuels?! ✗', GEO9.bad],
    [-316, 26, 'SINGAPORE HYDRO DAMS', 'Giant rivers + wind farms?! ✗', GEO9.bad],
    [14, 26, 'PARIS LEGAL FINES', 'Court fines for cheaters?! ✗', GEO9.bad],
  ];
  rBoxes.forEach(([x, y, h1, h2, col]) => {
    E('rect', { x, y, width: 302, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, ryanG);
    T(ryanG, x + 151, y + 48, h1, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ryanG, x + 151, y + 86, h2, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  });

  // 3. SHOWPIECE: Biome confessional ('biome1') — Overflowing bathtub tap vs tiny mop + ADAPTATION stamp
  const biomeG = ep6Panel(d.fg, 696, 376, 'BIOME’S BATHTUB EMERGENCY!', GEO9.emerald);
  // Left box: overflowing bathtub
  E('rect', { x: -316, y: -112, width: 320, height: 266, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, -156, -80, 'THE CLIMATE BATHTUB', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Tap + pouring stream
  E('rect', { x: -286, y: -56, width: 58, height: 18, rx: 5, fill: '#94A3B8', stroke: '#F8FAFC', 'stroke-width': 2 }, biomeG);
  E('rect', { x: -242, y: -44, width: 14, height: 18, rx: 3, fill: '#94A3B8' }, biomeG);
  const stream = E('rect', { x: -240, y: -26, width: 10, height: 84, fill: '#EF4444', opacity: 0.85 }, biomeG);
  T(biomeG, -124, -40, 'GHG Tap WIDE OPEN!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Tub + rising water
  E('path', { d: 'M-276,42 L-266,112 L-56,112 L-46,42 Z', fill: 'rgba(15,23,42,0.75)', stroke: '#CBD5E1', 'stroke-width': 3 }, biomeG);
  const tubWater = E('rect', { x: -264, y: 66, width: 206, height: 44, rx: 6, fill: 'rgba(56,189,248,0.65)' }, biomeG);
  T(biomeG, -156, 94, 'Rising Flood!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(biomeG, -156, 138, 'Mopping alone FAILS!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right box: Sea walls = Adaptation + Trees limit
  E('rect', { x: 20, y: -112, width: 296, height: 132, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, 168, -76, 'SEA WALLS = MITIGATION?', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const swStrike = strike(biomeG, 48, -82, 288, GEO9.bad);
  T(biomeG, 168, -32, '✓  ADAPTATION (copes!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(biomeG, 168, -4, 'Does NOT cut CO₂!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: 20, y: 34, width: 296, height: 120, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.emerald, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, 168, 68, 'TREES ALONE ≠ 37 Gt CO₂', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(biomeG, 168, 102, 'Not enough spare land on Earth —', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(biomeG, 168, 128, 'MUST cut fossil fuels too!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const adaptStamp = geo9Stamp(d.fg, 'ADAPTATION!', '#22C55E');

  // 4. Plate confessional ('plate1') — Singapore alternative-energy disadvantaged
  const plateG = ep6Panel(d.fg, 696, 376, 'SINGAPORE: ALT-ENERGY DISADVANTAGED!', GEO9.bad);
  E('rect', { x: -316, y: -110, width: 632, height: 74, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, plateG);
  T(plateG, 0, -76, 'Tiny island: only ~735 km²  ·  30% of land below 5 m', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(plateG, 0, -48, 'No space for giant wind farms or massive hydro reservoirs!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const sgNo = [
    [-212, 'GIANT RIVERS', 'No hydro dams'],
    [0, 'STRONG WINDS', 'Low avg wind'],
    [212, 'VOLCANIC HEAT', 'No geothermal'],
  ];
  const sgXs = sgNo.map(([cx, t1, t2]) => {
    E('rect', { x: cx - 96, y: -14, width: 192, height: 156, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, plateG);
    T(plateG, cx, 20, t1, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const xEl = cross(plateG, 24, '#EF4444'); tr(xEl, cx, 70);
    T(plateG, cx, 124, t2, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
    return xEl;
  });

  // 5. Gauge confessional ('gauge1') — Paris NO legal fines + Ambition Gap
  const gaugeG = ep6Panel(d.fg, 696, 376, 'PARIS AGREEMENT (2015) FACT CHECK', GEO9.gold);
  E('rect', { x: -316, y: -110, width: 294, height: 256, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, -169, -74, 'LEGAL FINES?', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const xFine = cross(gaugeG, 32, '#EF4444'); tr(xFine, -169, -12);
  T(gaugeG, -169, 54, 'NO legal fines!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gaugeG, -169, 90, 'NDC pledges are voluntary —', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gaugeG, -169, 116, 'relying on 5-yr peer pressure!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 8, y: -110, width: 308, height: 256, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: GEO9.gold, 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, 162, -74, 'THE AMBITION GAP', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bAim = ep6Bar(gaugeG, 250, 26, GEO9.good); tr(bAim, 37, -34);
  T(gaugeG, 45, -15, 'Paris Aim: 1.5 °C (<2 °C)', { size: 14.5, weight: 800, fill: '#0F172A' });
  const bNow = ep6Bar(gaugeG, 250, 26, GEO9.bad); tr(bNow, 37, 26);
  T(gaugeG, 45, 45, 'Pledges: ~2.5–2.7 °C!', { size: 14.5, weight: 800, fill: '#FFFFFF' });
  T(gaugeG, 162, 102, 'Still way off target —', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(gaugeG, 162, 128, 'needs faster action!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 6. Ms Das mission roadmap ('das1')
  const cDas = geo9Card(d.fg,
    '**REBUILDING RYAN’S PLAN — ROOM G3 MISSION:**\n•  **Mitigation**: Turn down the tap (clean power, EVs, CCS, sinks, CH₄)\n•  **Adaptation**: Coasts (hard + soft), farms, alerts & sponge cities\n•  **Global Cooperation**: Paris Agreement (2015), COP & NDCs\n•  **Singapore Green Plan 2030** & **Systemic vs Individual Action**!',
    { w: 660, size: 21, stroke: GEO9.good, tab: 'TWIN-TRACK MISSION', tabCol: '#0F766E', boldFill: '#56D69B' });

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
    // Biome bathtub rising water & strike
    const rise = P(t, mid('biome1', 0.15), 2.5, linear);
    attr(tubWater, 'y', lerp(78, 48, rise));
    attr(tubWater, 'height', lerp(32, 62, rise));
    stream.style.opacity = (0.7 + 0.25 * Math.sin(t * 14)).toFixed(3);
    swStrike.set(P(t, mid('biome1', 0.16), 0.35, easeOut));
    const stOn = t >= mid('biome1', 0.38) && t < end('biome1') + 0.15;
    op(adaptStamp, stOn ? 1 : 0);
    if (stOn) { tr(adaptStamp, 982, 246, 0.36); adaptStamp.set(P(t, mid('biome1', 0.38), 0.3, linear)); }
    // Plate X cascade
    sgXs.forEach((xEl, i) => op(xEl, P(t, mid('plate1', 0.20 + i * 0.16), 0.25, pop)));
    // Gauge bars & fine X
    op(xFine, P(t, mid('gauge1', 0.15), 0.25, pop));
    bAim.set(0.55 * P(t, mid('gauge1', 0.35), 0.5, easeOut));
    bNow.set(0.95 * P(t, mid('gauge1', 0.55), 0.6, easeOut));
  };
});
