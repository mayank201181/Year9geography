/* Scene 5: Protect, prepare & the 3 Ps.
   The 3 Ps overview (Predict, Protect, Prepare) ->
   Hazard maps & exclusion zones (10-20 km radius around Merapi 2010) ->
   SHOWPIECE Sabo dams & diversion walls: slows lahars & slow lava, NEVER stops 100+ km/h pyroclastic flows! ->
   Roof design showdown: flat buckling roof vs steep-pitched reinforced roof shedding ash ->
   Prepare: 4-tier alert scale, drills, ash masks & livestock shelters -> 350,000+ evacuated safely at Merapi 2010! */
scene('protect', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. The 3 Ps Framework ('threeps') */
  const p3P = geo9Steps(d.fg, 'HAZARD MANAGEMENT — THE 3 Ps', [
    ['1. PREDICT', 'Monitor warning signs (**S-T-G-T** sensors)'],
    ['2. PROTECT', 'Land-use zoning, **sabo dams** & steep roofs'],
    ['3. PREPARE', 'Alert levels, drills, shelters & **livestock plans**'],
  ], { w: 720, stroke: GEO9.gold });

  /* 2. Hazard Maps & Exclusion Zones ('zones') */
  const znP = ep3Panel(d.fg, 710, 444, 'PROTECT: HAZARD MAPS & EXCLUSION ZONES', GEO9.sky);
  // Concentric radar rings on left
  const mapG = G(znP); tr(mapG, -158, 16);
  E('circle', { r: 146, fill: 'rgba(245,183,49,0.10)', stroke: GEO9.gold, 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, mapG);
  const ring20 = E('circle', { r: 112, fill: 'rgba(249,115,22,0.16)', stroke: '#F97316', 'stroke-width': 3 }, mapG);
  const ring10 = E('circle', { r: 66, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 3 }, mapG);
  // Valley hazard channels radiating down-left and down-right
  E('path', { d: 'M-8,12 Q-52,58 -104,102 M8,12 Q46,66 86,118', fill: 'none', stroke: '#38BDF8', 'stroke-width': 8, opacity: 0.55, 'stroke-linecap': 'round' }, mapG);
  E('polygon', { points: '-20,16 0,-22 20,16', fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 2.5 }, mapG);
  T(mapG, 0, -34, '10 km RED', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mapG, 0, -84, '20 km EXCLUSION', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mapG, 0, 170, 'Mount Merapi (2010): 10–20 km zone', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right bullet card
  E('rect', { x: 16, y: -132, width: 310, height: 318, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: GEO9.sky, 'stroke-width': 2.5 }, znP);
  T(znP, 34, -96, 'LAND-USE PLANNING', { size: 18, weight: 800, fill: '#38BDF8' });
  const zLines = [
    ['•  Map past flow paths', 'Identify pyroclastic & lahar valleys'],
    ['•  Ban permanent homes', 'Keep river channels clear of towns'],
    ['•  Exclusion zones', 'Legally restricted danger perimeter'],
    ['•  Temporary evacuation', 'Clear 10–20 km ahead of eruption!'],
  ];
  zLines.forEach(([h, s], i) => {
    const y = -56 + i * 62;
    T(znP, 34, y, h, { size: 16.5, weight: 800, fill: '#FFE45C' });
    T(znP, 48, y + 23, s, { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
  });

  /* 3. SHOWPIECE: Sabo Dams & Engineering Limits ('sabo') */
  const sabP = ep3Panel(d.fg, 710, 444, 'SABO DAMS & WALLS — WHAT WORKS vs LIMIT!', '#F97316');
  // Top lane: WORKS (slow lava & small lahar boulders trapped)
  E('rect', { x: -322, y: -136, width: 644, height: 152, rx: 14, fill: 'rgba(86,214,155,0.10)', stroke: GEO9.good, 'stroke-width': 2.5 }, sabP);
  T(sabP, -300, -106, '✓  WORKS FOR SLOW LAVA & SMALL LAHARS (Japan & Indonesia)', { size: 16.5, weight: 800, fill: '#56D69B' });
  // Concrete sabo check-dam catching boulders/mudflow
  E('path', { d: 'M-292,-10 L-60,-10', stroke: '#0284C7', 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0.75 }, sabP);
  E('circle', { cx: -115, cy: -14, r: 9, fill: '#94A3B8' }, sabP);
  E('circle', { cx: -92, cy: -10, r: 11, fill: '#64748B' }, sabP);
  E('rect', { x: -64, y: -60, width: 22, height: 64, rx: 4, fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 2.5 }, sabP);
  T(sabP, -53, -70, 'Sabo dam', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const sabTick = tick(sabP, 18, GEO9.good); tr(sabTick, 42, -32);
  T(sabP, 188, -36, 'Traps boulders, slows mud,', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sabP, 188, -12, 'diverts slow lava flows!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Bottom lane: LIMIT (100+ km/h pyroclastic flow vaults right over wall!)
  E('rect', { x: -322, y: 34, width: 644, height: 156, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, sabP);
  T(sabP, -300, 64, '✗  CRITICAL LIMIT: CANNOT STOP MAJOR PYROCLASTIC FLOWS!', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -64, y: 112, width: 22, height: 42, rx: 4, fill: '#94A3B8', stroke: '#475569', 'stroke-width': 2 }, sabP);
  const vaultCloud = E('path', { d: 'M-292,140 Q-160,122 -54,88 Q68,80 266,118', fill: 'none', stroke: '#EF4444', 'stroke-width': 18, 'stroke-linecap': 'round', opacity: 0.72, pathLength: 1, 'stroke-dasharray': '1 1' }, sabP);
  const vaultCore = E('path', { d: 'M-292,140 Q-160,122 -54,88 Q68,80 266,118', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, sabP);
  T(sabP, 20, 174, '100+ km/h, 700 °C — EVACUATION REMAINS ESSENTIAL!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Roof Design Showdown ('roofs') */
  const rfP = ep3Panel(d.fg, 710, 444, 'BUILDING DESIGN: FLAT ROOF vs STEEP ROOF', GEO9.emerald);
  // Left: Flat roof buckling
  E('rect', { x: -322, y: -136, width: 310, height: 326, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: GEO9.bad, 'stroke-width': 2.5 }, rfP);
  T(rfP, -167, -102, '✗  RYAN’S FLAT ROOF', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const badHouse = ep3Villa(rfP, true, 1.12); tr(badHouse, -167, 26);
  T(rfP, -167, 126, 'Wet ash (>200 kg/m²) piles up', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rfP, -167, 156, 'and collapses the structure!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Right: Steep-pitched reinforced roof shedding ash
  E('rect', { x: 12, y: -136, width: 310, height: 326, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, rfP);
  T(rfP, 167, -102, '✓  STEEP REINFORCED ROOF', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const goodHouse = ep3Villa(rfP, false, 1.12); tr(goodHouse, 167, 36);
  T(rfP, 167, 126, 'Steep pitch lets heavy ash', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rfP, 167, 156, 'slide cleanly off before collapse!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* 5. Prepare: 4-Tier Alert Scale + Merapi 2010 Livestock & 350,000+ Evacuated ('prep') */
  const prP = ep3Panel(d.fg, 710, 444, 'PREPARE: 4-TIER ALERTS & MERAPI 2010 SUCCESS', GEO9.teal);
  // 4-tier alert scale across top
  const tiers = [
    ['1. NORMAL', '#22C55E', -240],
    ['2. ADVISORY', '#FACC15', -80],
    ['3. WATCH', '#F97316', 80],
    ['4. EVACUATE!', '#EF4444', 240],
  ];
  const tierGs = tiers.map(([lbl, col, cx], i) => {
    const g = G(prP);
    E('rect', { x: cx - 72, y: -132, width: 144, height: 64, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 3 }, g);
    T(g, cx, -94, lbl, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    if (i < 3) arrow(g, cx + 74, -100, cx + 88, -100, { color: '#CBD5E1', width: 3, head: 8 });
    return g;
  });

  // Middle readiness kit row
  E('rect', { x: -322, y: -46, width: 644, height: 108, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2 }, prP);
  T(prP, 0, -14, 'CONCRETE PREPARATION MEASURES:', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(prP, 0, 16, '•  Rehearsed evacuation drills & routes    •  Designated emergency shelters', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(prP, 0, 44, '•  Fine-ash breathing masks    •  Livestock evacuation plans (cattle shelters!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom Merapi 2010 human impact hero stat
  const merBox = G(prP);
  E('rect', { x: -322, y: 80, width: 644, height: 112, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: GEO9.good, 'stroke-width': 2.8 }, merBox);
  T(merBox, 0, 120, 'MOUNT MERAPI (2010): OVER 350,000 EVACUATED SAFELY!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(merBox, 0, 152, 'Adding cattle shelters stops farmers sneaking past roadblocks —', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(merBox, 0, 176, 'turning scientific S-T-G-T warnings into tens of thousands of lives saved!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('zones') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('sabo') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('roofs') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('prep') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(p3P, at('threeps') + 0.05, end('threeps') + 0.2, 775, 385);
  d.pop(znP, at('zones') + 0.05, end('zones') + 0.2, 775, 385);
  d.pop(sabP, at('sabo') + 0.05, end('sabo') + 0.2, 775, 385);
  d.pop(rfP, at('roofs') + 0.05, end('roofs') + 0.2, 775, 385);
  d.pop(prP, at('prep') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // 1. 3 Ps cascade
    p3P.step(P(t, mid('threeps', 0.14), 0.22, linear) + P(t, mid('threeps', 0.42), 0.22, linear) + P(t, mid('threeps', 0.68), 0.22, linear));
    // 2. Pulsing exclusion zone rings
    if (t >= at('zones') && t <= end('zones') + 0.3) {
      ring10.style.opacity = (0.7 + 0.3 * Math.sin(t * 4.5)).toFixed(3);
      ring20.style.opacity = (0.7 + 0.3 * Math.cos(t * 3.5)).toFixed(3);
    }
    // 3. Sabo dam tick & pyroclastic vault animation
    if (t >= at('sabo') && t <= end('sabo') + 0.3) {
      op(sabTick, P(t, mid('sabo', 0.22), 0.25, pop));
      const vp = P(t, mid('sabo', 0.56), 0.65, easeOut);
      vaultCloud.setAttribute('stroke-dashoffset', (1 - vp).toFixed(4));
      vaultCore.setAttribute('stroke-dashoffset', (1 - vp).toFixed(4));
    }
    // 4. Flat roof sagging vs steep roof shedding ash
    if (t >= at('roofs') && t <= end('roofs') + 0.3) {
      badHouse.sag(P(t, mid('roofs', 0.15), 0.7, ease));
      goodHouse.shed(t);
    }
    // 5. Alert tiers & Merapi hero banner
    if (t >= at('prep')) {
      tierGs.forEach((g, i) => op(g, P(t, mid('prep', 0.06 + i * 0.10), 0.20, pop)));
      op(merBox, P(t, mid('prep', 0.58), 0.28, pop));
    }
  };
});
