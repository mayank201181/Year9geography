/* Scene 4: Freshwater, Scarcity & Virtual Water.
   SHOWPIECE: Earth's Water Zoom Breakdown (97.5% ocean -> 2.5% freshwater -> 69% glaciers + 30% groundwater + <1% (~0.3%) surface!) ->
   Hydrological Thresholds (<1,700 stress, <1,000 scarcity, <500 absolute scarcity) ->
   Physical vs Economic Water Scarcity ("Is rain missing, or are pipes missing?" Qatar vs DRC + solutions) ->
   Virtual (Embedded) Water Dashboard (70% farming; Beef 15,400 L, T-shirt 2,700 L, Rice 2,500 L, Choc 1,700 L, Coffee 140 L) ->
   Worked Example 4 (Meal Virtual Water: 3,850 + 500 + 140 = 4,490 L ≈ 32 days of tap use) ->
   Transboundary Rivers (>260 basins: River Nile / Ethiopia's GERD vs Egypt >90% reliance + Mekong / Tigris-Euphrates). */
scene('scarcity', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. SHOWPIECE: Earth's Water Breakdown ('fresh') */
  const frP = ep7Panel(d.fg, 710, 444, 'EARTH’S FRESHWATER: ONLY <1% EASILY ACCESSIBLE!', GEO9.sky);
  // Bar 1: All Water on Earth (100%)
  T(frP, -314, -124, '1. ALL WATER ON EARTH (71% of surface)', { size: 16, weight: 800, fill: '#93C5FD' });
  E('rect', { x: -314, y: -110, width: 610, height: 42, rx: 6, fill: '#0369A1', stroke: '#38BDF8', 'stroke-width': 2 }, frP);
  T(frP, -24, -83, 'Salty Ocean Water — ~97.5%', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const freshSliver = E('rect', { x: 296, y: -110, width: 18, height: 42, rx: 3, fill: '#22C55E', stroke: '#A7F3D0', 'stroke-width': 1.5 }, frP);
  T(frP, 314, -124, '2.5% Fresh!', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B' });

  // Zoom lines into Bar 2
  const zLine1 = E('line', { x1: 296, y1: -68, x2: -314, y2: -34, stroke: '#56D69B', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, frP);
  const zLine2 = E('line', { x1: 314, y1: -68, x2: 314, y2: -34, stroke: '#56D69B', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, frP);

  // Bar 2: Zooming into the 2.5% Freshwater
  const zoomG = G(frP);
  T(zoomG, -314, -18, '2. ZOOMING INTO THAT 2.5% FRESHWATER', { size: 15.5, weight: 800, fill: '#56D69B' });
  E('rect', { x: -314, y: -8, width: 432, height: 46, rx: 6, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, zoomG);
  T(zoomG, -98, 21, 'Glaciers & Ice Caps (~69%)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 118, y: -8, width: 186, height: 46, rx: 4, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2 }, zoomG);
  T(zoomG, 211, 21, 'Aquifers (~30%)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  E('rect', { x: 304, y: -8, width: 10, height: 46, rx: 2, fill: '#EF4444' }, zoomG);

  // Callout arrow to <1% surface rivers & lakes
  const surfG = G(frP);
  const sArr = arrow(surfG, 309, 40, 309, 86, { color: GEO9.bad, width: 4, head: 10 });
  E('rect', { x: -240, y: 90, width: 554, height: 96, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.8 }, surfG);
  T(surfG, 37, 126, 'SURFACE RIVERS & LAKES: LESS THAN 1%!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(surfG, 37, 158, 'Only ~0.3% of freshwater is readily accessible at the surface!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2. Water Stress & Scarcity Thresholds ('thresh') */
  const thP = ep7Panel(d.fg, 710, 444, 'WATER STRESS & SCARCITY THRESHOLDS (m³/person/yr)', GEO9.gold);
  const tiers = [
    { y: -116, title: 'WATER STRESS', val: '< 1,700 m³ / person / yr', note: 'Supply struggles during dry seasons or peaks', col: '#F59E0B', w: 0.90 },
    { y: -4, title: 'WATER SCARCITY', val: '< 1,000 m³ / person / yr', note: 'Chronic shortage constrains food, health & economy', col: '#F97316', w: 0.58 },
    { y: 108, title: 'ABSOLUTE SCARCITY', val: '< 500 m³ / person / yr', note: 'Severe survival & development crisis!', col: '#EF4444', w: 0.30 },
  ];
  const thBars = tiers.map(tr_ => {
    const g = G(thP);
    E('rect', { x: -322, y: tr_.y - 12, width: 644, height: 96, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: tr_.col, 'stroke-width': 2.5 }, g);
    T(g, -300, tr_.y + 18, tr_.title, { size: 18, weight: 800, fill: tr_.col });
    T(g, 300, tr_.y + 18, tr_.val, { size: 18, weight: 800, anchor: 'end', fill: '#FFE45C' });
    const b = ep7Bar(g, 588, 18, tr_.col); tr(b, -300, tr_.y + 30);
    T(g, -300, tr_.y + 72, tr_.note, { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
    return { g, b, w: tr_.w };
  });

  /* 3. Physical vs Economic Water Scarcity ('types') */
  const tyP = ep7Panel(d.fg, 710, 444, 'TEST: “IS RAIN MISSING, OR ARE PIPES MISSING?”', GEO9.teal);
  // Left: Physical
  E('rect', { x: -322, y: -140, width: 310, height: 326, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, tyP);
  T(tyP, -167, -106, 'PHYSICAL SCARCITY', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tyP, -167, -74, 'RAIN / SUPPLY IS MISSING!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ['• Demand > natural supply', '• Arid climate, high evaporation', '• Over-pumped rivers/aquifers', '• e.g. Qatar (<80 mm), MENA,', '  Central Asia, SW USA'].forEach((s, i) =>
    T(tyP, -306, -34 + i * 28, s, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB }));
  E('rect', { x: -306, y: 112, width: 278, height: 58, rx: 10, fill: 'rgba(56,189,248,0.18)', stroke: GEO9.sky, 'stroke-width': 2 }, tyP);
  T(tyP, -167, 136, 'Right Fix: Conservation,', { size: 14.5, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(tyP, -167, 158, 'recycling & desalination!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Economic
  E('rect', { x: 12, y: -140, width: 310, height: 326, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, tyP);
  T(tyP, 167, -106, 'ECONOMIC SCARCITY', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tyP, 167, -74, 'PIPES & FUNDING ARE MISSING!', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  ['• Nature HAS abundant rain/rivers', '• Poverty & weak infrastructure', '• Lack of pipes/treatment plants', '• Corruption or conflict', '• e.g. DRC (>1,500 mm), Ethiopia'].forEach((s, i) =>
    T(tyP, 28, -34 + i * 28, s, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB }));
  E('rect', { x: 28, y: 112, width: 278, height: 58, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: GEO9.good, 'stroke-width': 2 }, tyP);
  T(tyP, 167, 136, 'Right Fix: Pipes, pumps,', { size: 14.5, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(tyP, 167, 158, 'boreholes & good governance!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 4. Virtual (Embedded) Water Dashboard ('virtual') */
  const vwP = ep7Panel(d.fg, 710, 444, 'VIRTUAL (EMBEDDED) WATER: AGRICULTURE = ~70% OF USE!', GEO9.sky);
  const vItems = [
    { name: '1 kg Beef', l: 15400, col: '#EF4444' },
    { name: '1 Cotton T-shirt', l: 2700, col: '#F97316' },
    { name: '1 kg Rice', l: 2500, col: '#F59E0B' },
    { name: '100 g Chocolate', l: 1700, col: '#A78BFA' },
    { name: '1 Cup Coffee (125 ml)', l: 140, col: '#38BDF8' },
  ];
  const vBars = vItems.map((it, i) => {
    const y = -114 + i * 48;
    T(vwP, -110, y + 18, it.name, { size: 16, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    const b = ep7Bar(vwP, 310, 24, it.col); tr(b, -98, y);
    T(vwP, 224, y + 18, `~${it.l.toLocaleString()} L`, { size: 16, weight: 800, fill: '#FFE45C' });
    return { b, frac: Math.max(0.06, it.l / 16000) };
  });
  E('rect', { x: -322, y: 132, width: 644, height: 60, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2 }, vwP);
  T(vwP, 0, 168, 'Importing beef, cotton or avocados from dry regions shifts water stress abroad!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* 5. Worked Example 4: Virtual Water Meal ('mealcalc') */
  const mCalc = geo9Steps(d.fg, 'WORKED EXAMPLE: VIRTUAL WATER IN ONE MEAL', [
    ['BEEF', '0.25 kg × 15,400 L/kg = **3,850 L**'],
    ['RICE', '0.2 kg × 2,500 L/kg = **500 L**'],
    ['COFFEE', '1 cup (125 ml) = **140 L**'],
    ['TOTAL', '3,850 + 500 + 140 = **4,490 L** (~32 days tap use!)'],
  ], { w: 720, stroke: GEO9.sky });

  /* 6. Transboundary River Tensions: River Nile & GERD ('rivers') */
  const rivP = ep7Panel(d.fg, 710, 444, 'TRANSBOUNDARY RIVERS (>260 BASINS): RIVER NILE & GERD', GEO9.teal);
  // Animated river flowing left (Upstream Ethiopia) -> Dam -> Right (Downstream Egypt)
  E('path', { d: 'M-302,-14 C-180,-42 -80,12 0,-12 C100,-36 200,8 302,-14', fill: 'none', stroke: '#0284C7', 'stroke-width': 26, 'stroke-linecap': 'round' }, rivP);
  const rivDash = E('path', { d: 'M-302,-14 C-180,-42 -80,12 0,-12 C100,-36 200,8 302,-14', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 6, 'stroke-dasharray': '14 14', 'stroke-linecap': 'round' }, rivP);
  // GERD dam wall
  E('rect', { x: -24, y: -56, width: 48, height: 86, rx: 6, fill: '#475569', stroke: '#FFE45C', 'stroke-width': 3 }, rivP);
  T(rivP, 0, -68, 'GERD DAM', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Upstream box: Ethiopia
  E('rect', { x: -322, y: 42, width: 306, height: 146, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, rivP);
  T(rivP, -169, 72, 'UPSTREAM: ETHIOPIA', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rivP, -169, 104, 'Grand Ethiopian Renaissance Dam', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rivP, -169, 132, '(Africa’s largest hydro dam on', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rivP, -169, 156, 'Blue Nile) → vital electricity!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Downstream box: Egypt
  E('rect', { x: 16, y: 42, width: 306, height: 146, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, rivP);
  T(rivP, 169, 72, 'DOWNSTREAM: EGYPT', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rivP, 169, 104, 'Relies on Nile for >90% of water!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rivP, 169, 132, 'Fears shrinking flow, crop loss &', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rivP, 169, 156, 'salinisation (salt build-up)!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Top note: Mekong & Tigris-Euphrates
  E('rect', { x: -322, y: -144, width: 644, height: 48, rx: 10, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2 }, rivP);
  T(rivP, 0, -114, 'Mekong & Tigris–Euphrates face similar tensions → need treaties & joint action!', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('thresh') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('types') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('virtual') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('mealcalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('rivers') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } });

  d.pop(frP, at('fresh') + 0.05, end('fresh') + 0.2, 775, 385);
  d.pop(thP, at('thresh') + 0.05, end('thresh') + 0.2, 775, 385);
  d.pop(tyP, at('types') + 0.05, end('types') + 0.2, 775, 385);
  d.pop(vwP, at('virtual') + 0.05, end('virtual') + 0.2, 775, 385);
  d.pop(mCalc, at('mealcalc') + 0.05, end('mealcalc') + 0.2, 775, 385);
  d.pop(rivP, at('rivers') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // 1. Freshwater zoom cascade
    const zp = P(t, mid('fresh', 0.28), 0.45, easeOut);
    op(zLine1, zp); op(zLine2, zp); op(zoomG, zp);
    const sp = P(t, mid('fresh', 0.62), 0.4, pop);
    op(surfG, sp); sArr.set(sp);
    // 2. Threshold bars
    thBars.forEach(({ g, b, w }, i) => {
      const k = P(t, mid('thresh', 0.10 + i * 0.24), 0.45, easeOut);
      op(g, clamp(k * 3));
      b.set(w * k);
    });
    // 4. Virtual water bars
    vBars.forEach(({ b, frac }, i) => b.set(frac * P(t, mid('virtual', 0.12 + i * 0.12), 0.45, easeOut)));
    // 5. Meal virtual water steps
    mCalc.step(P(t, mid('mealcalc', 0.06), 0.2, linear) + P(t, mid('mealcalc', 0.30), 0.2, linear) + P(t, mid('mealcalc', 0.56), 0.2, linear) + P(t, mid('mealcalc', 0.78), 0.2, linear));
    // 6. River flow animation
    attr(rivDash, 'stroke-dashoffset', (-(t * (S.reduce ? 12 : 48)) % 28).toFixed(1));
  };
});
