/* Scene 2: Food Security & the Food Miles Myth.
   FAO Food Security (A-A-U-S 4 Pillars + 1/3 lost/wasted + Physical vs Human factors) ->
   London January Tomatoes Discovery (40 km gas-heated glasshouse vs 1,600 km sunny Spanish lorry) ->
   SHOWPIECE: Animated Food Carbon Footprint Bar Chart (Production vs Transport: Beef 60, Cheese 21, Chicken 6, Tofu 3, Lentils 1) ->
   Air Freight Exception (cargo plane 50x container ship, air-freighted veg ~11 kg CO2e/kg) ->
   Worked Example 3 (10 kg Local Beef 600 vs 10 kg Shipped Lentils 12 -> 588 kg saved, 98% cut!) ->
   Exam Rule (Transport mode + Production + Pillars). */
scene('foodmiles', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. FAO Food Security & A-A-U-S Pillars ('pillars') */
  const pilP = ep7Panel(d.fg, 710, 444, 'FOOD SECURITY (FAO) — FOUR PILLARS: A-A-U-S', GEO9.teal);
  const pillars = [
    ['A', 'AVAILABILITY', 'Enough food grown', '#56D69B'],
    ['A', 'ACCESS', 'Affordable & reachable', '#38BDF8'],
    ['U', 'UTILISATION', 'Safe & nutritious', '#FFE45C'],
    ['S', 'STABILITY', 'Reliable over time', '#A78BFA'],
  ];
  const pilBoxes = pillars.map(([ltr, ttl, sub, col], i) => {
    const x = -322 + i * 164;
    const g = G(pilP);
    E('rect', { x, y: -140, width: 152, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, x + 76, -104, ltr, { size: 28, weight: 800, anchor: 'middle', fill: col });
    T(g, x + 76, -72, ttl, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, x + 76, -46, sub, { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  E('rect', { x: -322, y: -6, width: 644, height: 48, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2 }, pilP);
  T(pilP, 0, 24, 'Global paradox: enough calories grown — yet ~1/3 of all food is LOST or WASTED!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Physical vs Human Factors
  E('rect', { x: -322, y: 58, width: 312, height: 132, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, pilP);
  T(pilP, -166, 88, 'PHYSICAL FACTORS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pilP, -166, 118, '• Droughts, cyclones, heatwaves', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pilP, -166, 144, '• Soil quality & water supply', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pilP, -166, 170, '• Crop pests & diseases', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 10, y: 58, width: 312, height: 132, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: GEO9.gold, 'stroke-width': 2.5 }, pilP);
  T(pilP, 166, 88, 'HUMAN FACTORS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pilP, 166, 118, '• Poverty (cannot afford food)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pilP, 166, 144, '• Conflict blocking harvests/exports', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pilP, 166, 170, '• Farming tech & global trade', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2. London January Tomatoes Discovery ('tomatoes') */
  const tomP = ep7Panel(d.fg, 710, 444, 'DISCOVERY: LONDON TOMATOES IN JANUARY', GEO9.gold);
  // Left: UK Heated Glasshouse
  E('rect', { x: -322, y: -140, width: 306, height: 256, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, tomP);
  T(tomP, -169, -106, 'LOCAL UK TOMATOES', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tomP, -169, -74, 'Only 40 km away!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stylized glasshouse + rising heat waves
  E('path', { d: 'M-228,-12 L-169,-52 L-110,-12 L-110,30 L-228,30 Z', fill: 'rgba(239,68,68,0.22)', stroke: '#FCA5A5', 'stroke-width': 2.5 }, tomP);
  const hw = heatWaves(tomP, { n: 3, h: 36, spacing: 18, color: '#FB923C', width: 3.5 }); tr(hw, -169, 22);
  T(tomP, -169, 60, 'Gas-heated winter glasshouse', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(tomP, -169, 92, 'HIGHER CARBON FOOTPRINT! ✗', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Right: Spanish Open Field
  E('rect', { x: 16, y: -140, width: 306, height: 256, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, tomP);
  T(tomP, 169, -106, 'SPANISH FIELD TOMATOES', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tomP, 169, -74, '1,600 km away by lorry', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const spSun = sun(tomP, 20); tr(spSun, 169, -18);
  const spPl = ep7Plant(tomP, 1.0); tr(spPl, 169, 24);
  T(tomP, 169, 60, 'Free winter sunshine in open fields', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(tomP, 169, 92, 'LOWER CARBON FOOTPRINT! ✓', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -322, y: 132, width: 644, height: 60, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2 }, tomP);
  T(tomP, 0, 168, 'FOOD MILES = transport distance ONLY (~6%–10% of global food emissions)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. SHOWPIECE: Food Carbon Footprint Bar Chart ('carbon') */
  const carbP = ep7Panel(d.fg, 710, 444, 'FOOD CARBON FOOTPRINT (kg CO₂e/kg): PRODUCTION WINS!', GEO9.emerald);
  // Legend
  E('rect', { x: -245, y: -146, width: 16, height: 14, rx: 3, fill: '#38BDF8' }, carbP);
  T(carbP, -220, -133, 'Farming, Land Use & Methane', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
  E('rect', { x: 65, y: -146, width: 16, height: 14, rx: 3, fill: '#EF4444' }, carbP);
  T(carbP, 90, -133, 'Transport (Food Miles)', { size: 14.5, weight: 700, fill: '#FCA5A5', font: FB });

  const foods = [
    { name: 'Beef (herd)', prod: 59.5, trans: 0.5, lbl: '~60 kg (CH₄ + pasture)', col: '#EF4444' },
    { name: 'Cheese', prod: 20.4, trans: 0.6, lbl: '~21 kg (dairy methane)', col: '#F97316' },
    { name: 'Chicken', prod: 5.7, trans: 0.3, lbl: '~6 kg (feed & housing)', col: '#F59E0B' },
    { name: 'Tofu', prod: 2.8, trans: 0.2, lbl: '~3 kg (soybeans)', col: '#38BDF8' },
    { name: 'Peas / Lentils', prod: 0.9, trans: 0.1, lbl: '~1 kg (low-input crop!)', col: '#22C55E' },
  ];
  const fX0 = -152, fW = 280;
  const fBars = foods.map((f, i) => {
    const y = -102 + i * 50;
    T(carbP, -164, y + 18, f.name, { size: 15.5, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    const bg = E('rect', { x: fX0, y, width: fW, height: 24, rx: 6, fill: 'rgba(255,255,255,0.08)' }, carbP);
    const pBar = E('rect', { x: fX0, y, width: 0, height: 24, rx: 6, fill: f.col }, carbP);
    const tBar = E('rect', { x: fX0, y, width: 0, height: 24, rx: 2, fill: '#EF4444' }, carbP);
    T(carbP, fX0 + fW + 10, y + 18, f.lbl, { size: 13.5, weight: 800, fill: '#FFE45C', font: FB });
    return { pBar, tBar, pW: (f.prod / 62) * fW, tW: Math.max(3, (f.trans / 62) * fW) };
  });

  E('rect', { x: -322, y: 144, width: 644, height: 48, rx: 10, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2 }, carbP);
  T(carbP, 0, 174, 'Farming method & livestock methane (CH₄) dwarf food-mile transport bars!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 4. The Air Freight Exception ('airfreight') */
  const airP = ep7Panel(d.fg, 710, 444, 'THE ONE HUGE TRANSPORT EXCEPTION: AIR FREIGHT!', GEO9.bad);
  // Top: Air freight lane
  E('rect', { x: -322, y: -138, width: 644, height: 146, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, airP);
  T(airP, -300, -104, 'AIR FREIGHT (delicate out-of-season berries, green beans)', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  const plane = ep7Plane(airP, 1.0); tr(plane, -210, -52);
  T(airP, 80, -60, '~50× MORE CO₂ per tonne-km!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(airP, 80, -24, 'Spikes flown vegetables to ~11 kg CO₂e / kg!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Bottom: Ocean Container Ship lane
  E('rect', { x: -322, y: 24, width: 644, height: 146, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, airP);
  T(airP, -300, 58, 'OCEAN CONTAINER SHIPPING (seasonal crops, lentils, grains)', { size: 16.5, weight: 800, fill: '#56D69B' });
  const ship = ep7Ship(airP, 0.95); tr(ship, -210, 114);
  T(airP, 80, 102, '1× baseline — remarkably efficient!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(airP, 80, 136, '10,000 km by ship can beat 500 km by plane!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 5. Worked Example 3: Local Beef vs Shipped Lentils ('beefcalc') */
  const bCalc = geo9Steps(d.fg, 'WORKED EXAMPLE: LOCAL BEEF vs SHIPPED LENTILS', [
    ['LOCAL BEEF', '10 kg × 60 = **600 kg CO₂e** (0.5 kg road)'],
    ['LENTILS', '10 kg × 1.2 = **12 kg CO₂e** (8,000 km ship)'],
    ['SAVING', '600 − 12 = **588 kg CO₂e saved**'],
    ['IMPACT', '**98% carbon cut** despite far more food miles!'],
  ], { w: 720, stroke: GEO9.emerald });

  /* 6. Exam Check Rule ('check') */
  const chkC = geo9Card(d.fg,
    '**FOOD SECURITY EXAM RULES:**\n•  Never write “local is always greener” — check **transport mode** (ship vs air) AND **production**!\n•  Diagnose hunger via **A-A-U-S**: is food missing (**Availability**) or unaffordable (**Access**)?',
    { w: 710, size: 21.5, stroke: GEO9.gold, tab: 'FOOD RULES', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('tomatoes') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('carbon') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('airfreight') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('beefcalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('check') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(pilP, at('pillars') + 0.05, end('pillars') + 0.2, 775, 385);
  d.pop(tomP, at('tomatoes') + 0.05, end('tomatoes') + 0.2, 775, 385);
  d.pop(carbP, at('carbon') + 0.05, end('carbon') + 0.2, 775, 385);
  d.pop(airP, at('airfreight') + 0.05, end('airfreight') + 0.2, 775, 385);
  d.pop(bCalc, at('beefcalc') + 0.05, end('beefcalc') + 0.2, 775, 385);
  d.pop(chkC, at('check') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // 1. Pillars pop
    pilBoxes.forEach((g, i) => op(g, P(t, mid('pillars', 0.06 + i * 0.1), 0.25, pop)));
    // 2. Heat waves & Spanish sun
    hw.upd(t);
    spSun.upd(t);
    // 3. Carbon bars animate
    fBars.forEach(({ pBar, tBar, pW, tW }, i) => {
      const k = P(t, mid('carbon', 0.08 + i * 0.13), 0.45, easeOut);
      const pw = Math.max(4, pW * k);
      attr(pBar, 'width', k > 0.01 ? pw : 0);
      attr(tBar, 'x', fX0 + pw);
      attr(tBar, 'width', k > 0.01 ? tW * k : 0);
    });
    // 4. Plane & ship gentle motion
    const sway = S.reduce ? 0 : Math.sin(t * 2.4) * 14;
    tr(plane, -210 + sway, -52);
    tr(ship, -210 - sway * 0.6, 114);
    // 5. Beef vs lentils worked example cascade
    bCalc.step(P(t, mid('beefcalc', 0.06), 0.2, linear) + P(t, mid('beefcalc', 0.30), 0.2, linear) + P(t, mid('beefcalc', 0.56), 0.2, linear) + P(t, mid('beefcalc', 0.78), 0.2, linear));
  };
});
