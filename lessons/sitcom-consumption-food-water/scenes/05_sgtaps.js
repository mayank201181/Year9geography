/* Scene 5: Singapore's Four National Taps.
   Discovery Paradox (~2,400 mm rain/yr yet water-stressed on ~735 km2, ~6M people; PUB ~440 MGD, L-I-N-D) ->
   Tap 1: Local Catchment (2/3 of island, 17 reservoirs, Marina Barrage 2008 350 m 3-in-1, drought limit) ->
   Tap 2: Imported Water (Johor River, 1962 Water Agreement, up to 250 MGD, expires 2061) ->
   SHOWPIECE: Tap 3 — Animated NEWater 3-Stage Purification Pipeline (M-R-U: Microfiltration -> Reverse Osmosis -> UV; ~40% -> ~55% by 2060) ->
   Tap 4: Desalination (Keppel Marina East dual-mode; energy + brine; ~25% -> ~30% by 2060; why NEWater > Desal) ->
   Demand-Side Conservation (tariffs, Water Conservation Tax, WELS ticks, smart meters, ~141 -> 130 L/person/day by 2030) ->
   Worked Example 5 (4 people cut 145 -> 130 L/day = 15 L each -> 60 L/day -> 1,800 L saved in 30 days). */
scene('sgtaps', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Singapore Rainfall Paradox & L-I-N-D Overview ('paradox') */
  const parP = ep7Panel(d.fg, 710, 444, 'SINGAPORE’S WATER PARADOX & FOUR NATIONAL TAPS', GEO9.sky);
  E('rect', { x: -322, y: -140, width: 644, height: 140, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, parP);
  T(parP, -296, -106, '~2,400 mm rain / year (~4× London!) — YET WATER-STRESSED!', { size: 17.5, weight: 800, fill: '#FFE45C' });
  T(parP, -296, -70, '• Tiny ~735 km² land area — most rain rushes to the sea!', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(parP, -296, -42, '• No natural lakes or deep aquifers · ~6 million dense population', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(parP, -296, -14, '• PUB secures ~440 million gallons/day (MGD) via L-I-N-D:', { size: 15.5, weight: 800, fill: '#56D69B', font: FB });

  const lind = [
    ['L', 'TAP 1', 'Local Catchment', 'Weather-dependent', GEO9.sky],
    ['I', 'TAP 2', 'Imported (Johor)', 'Expires 2061', GEO9.gold],
    ['N', 'TAP 3', 'NEWater (M-R-U)', 'Weather-resilient!', GEO9.good],
    ['D', 'TAP 4', 'Desalination', 'Weather-resilient!', GEO9.teal],
  ];
  const lindGs = lind.map(([ltr, num, nm, tag, col], i) => {
    const x = -322 + i * 164;
    const g = G(parP);
    E('rect', { x, y: 20, width: 152, height: 170, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, x + 76, 56, ltr, { size: 30, weight: 800, anchor: 'middle', fill: col });
    T(g, x + 76, 84, num, { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, x + 76, 112, nm, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('rect', { x: x + 10, y: 140, width: 132, height: 32, rx: 8, fill: 'rgba(255,255,255,0.08)' }, g);
    T(g, x + 76, 161, tag, { size: 11.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    return g;
  });

  /* 2. Tap 1: Local Catchment & Marina Barrage ('tap1') */
  const t1P = ep7Panel(d.fg, 710, 444, 'TAP 1 — LOCAL CATCHMENT & MARINA BARRAGE (2008)', GEO9.sky);
  E('rect', { x: -322, y: -140, width: 644, height: 102, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, t1P);
  T(t1P, 0, -104, 'Drains, canals & rivers collect rain across 2/3 of Singapore → 17 Reservoirs!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(t1P, 0, -68, 'Flagship: Marina Barrage (opened 2008 · 350 m dam across Marina Channel)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const mb3 = [
    ['1. WATER SUPPLY', 'Freshwater city-centre\n15th reservoir', '#38BDF8'],
    ['2. FLOOD CONTROL', 'Crest gates & pumps guard\nChinatown & Boat Quay', '#56D69B'],
    ['3. LIFESTYLE HUB', 'Rooftop park & water\nsports attraction', '#FFE45C'],
  ];
  mb3.forEach(([h1, h2, col], i) => {
    const x = -322 + i * 218;
    E('rect', { x, y: -18, width: 206, height: 132, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, t1P);
    T(t1P, x + 103, 18, h1, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    h2.split('\n').forEach((ln, k) =>
      T(t1P, x + 103, 56 + k * 28, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
  });
  E('rect', { x: -322, y: 132, width: 644, height: 56, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, t1P);
  T(t1P, 0, 166, '✗ Limitation: Vulnerable to prolonged dry spells & El Niño droughts!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 3. Tap 2: Imported Water from Johor ('tap2') */
  const t2P = ep7Panel(d.fg, 710, 444, 'TAP 2 — IMPORTED WATER (JOHOR RIVER, MALAYSIA)', GEO9.gold);
  // Pipeline graphic from Johor -> Singapore
  E('rect', { x: -316, y: -134, width: 186, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, t2P);
  T(t2P, -223, -88, 'JOHOR RIVER', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(t2P, -223, -54, 'Malaysia', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 130, y: -134, width: 186, height: 112, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, t2P);
  T(t2P, 223, -88, 'SINGAPORE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(t2P, 223, -54, 'Up to 250 MGD', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('line', { x1: -128, y1: -78, x2: 128, y2: -78, stroke: '#38BDF8', 'stroke-width': 16, 'stroke-linecap': 'round' }, t2P);
  const johorDots = [0, 1, 2, 3].map(() => E('circle', { cy: -78, r: 5.5, fill: '#FFE45C' }, t2P));

  E('rect', { x: -316, y: 2, width: 632, height: 84, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, t2P);
  T(t2P, 0, 36, '1962 WATER AGREEMENT  ·  UP TO 250 MGD  ·  EXPIRES IN 2061', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(t2P, 0, 68, 'Low-cost treated supply when Johor rainfall is normal', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -316, y: 104, width: 632, height: 84, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, t2P);
  T(t2P, 0, 138, '✗ Limitations: Vulnerable to dry spells in Johor &', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(t2P, 0, 166, 'geopolitical reliance on a neighbouring country!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 4. SHOWPIECE: Tap 3 — NEWater 3-Stage Pipeline (M-R-U) ('newater') */
  const nwP = ep7Panel(d.fg, 710, 444, 'TAP 3 — NEWATER: 3-STAGE CLOSED WATER LOOP (M–R–U)', GEO9.emerald);
  // Pipe behind 3 stage chambers
  E('line', { x1: -292, y1: -50, x2: 292, y2: -50, stroke: '#0284C7', 'stroke-width': 18, 'stroke-linecap': 'round' }, nwP);
  const nwDots = [0, 1, 2, 3, 4].map(() => E('circle', { cy: -50, r: 6.5, fill: '#A7F3D0' }, nwP));

  const stages = [
    { x: -214, tag: '1. M', name: 'MICROFILTRATION', desc: 'Blocks microscopic\nsolids & bacteria', col: '#38BDF8' },
    { x: 0, tag: '2. R', name: 'REVERSE OSMOSIS', desc: 'Strips viruses, heavy\nmetals & salts', col: '#56D69B' },
    { x: 214, tag: '3. U', name: 'UV DISINFECTION', desc: 'Final safety barrier\ndestroying microbes', col: '#A78BFA' },
  ];
  const stGs = stages.map(st => {
    const g = G(nwP); tr(g, st.x, -50);
    E('rect', { x: -94, y: -76, width: 188, height: 152, rx: 14, fill: '#0D2234', stroke: st.col, 'stroke-width': 3 }, g);
    T(g, 0, -44, st.tag, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, -14, st.name, { size: 14, weight: 800, anchor: 'middle', fill: st.col });
    st.desc.split('\n').forEach((ln, k) =>
      T(g, 0, 22 + k * 24, ln, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return g;
  });

  // Bottom facts bar
  E('rect', { x: -322, y: 52, width: 644, height: 138, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, nwP);
  T(nwP, 0, 84, '✓ WEATHER-INDEPENDENT · CLEANER THAN WHO STANDARDS!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nwP, 0, 118, '• Mostly serves wafer-fab plants & cooling · tops up reservoirs (indirect potable)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nwP, 0, 150, 'Share of demand: ~40% TODAY  →  targeted ~55% by 2060!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 5. Tap 4 — Desalination & NEWater vs Desalination ('desal') */
  const desP = ep7Panel(d.fg, 710, 444, 'TAP 4 — DESALINATION & WHY NEWATER TAKES 55% BY 2060', GEO9.teal);
  E('rect', { x: -322, y: -140, width: 644, height: 136, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, desP);
  T(desP, 0, -106, 'SEAWATER → REVERSE OSMOSIS (e.g. Keppel Marina East Dual-Mode)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(desP, -300, -70, '✓  Drought-proof & unlimited surrounding seawater (~25% → ~30% by 2060)', { size: 15, weight: 800, fill: '#56D69B', font: FB });
  T(desP, -300, -36, '✗  High energy demand (costly electricity & CO₂) + salty brine waste!', { size: 15, weight: 800, fill: '#FCA5A5', font: FB });

  // Bottom compare: Why NEWater (~55%) > Desalination (~30%)
  E('rect', { x: -322, y: 16, width: 644, height: 174, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, desP);
  T(desP, 0, 48, '2060 TARGET SHARE: WHY NEWATER (~55%) > DESALINATION (~30%)?', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(desP, -304, 86, 'NEWater (55%):', { size: 15, weight: 800, fill: '#56D69B' });
  const nwBar = ep7Bar(desP, 240, 22, GEO9.good); tr(nwBar, -142, 69);
  T(desP, 110, 86, 'Low salt → less power!', { size: 13.5, weight: 700, fill: '#A7F3D0', font: FB });
  T(desP, -304, 126, 'Desalination (30%):', { size: 15, weight: 800, fill: '#38BDF8' });
  const dsBar = ep7Bar(desP, 240, 22, GEO9.sky); tr(dsBar, -142, 109);
  T(desP, 110, 126, 'High power + salty brine', { size: 13.5, weight: 700, fill: '#FCA5A5', font: FB });
  T(desP, 0, 170, 'NEWater closes Singapore’s urban water loop without ocean brine discharge!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 6. Demand-Side Conservation ('demand') */
  const demP = ep7Panel(d.fg, 710, 444, 'DEMAND-SIDE CONSERVATION: MAKING EVERY DROP COUNT', GEO9.gold);
  const dCards = [
    ['WATER PRICING', 'Progressive tariffs +\nWater Conservation Tax', '#FFE45C'],
    ['WELS TICKS', 'Mandatory Water Efficiency\nLabelling on taps/washers', '#56D69B'],
    ['SMART METERS', 'Digital tracking spots\nhidden leaks early!', '#38BDF8'],
  ];
  dCards.forEach(([h1, h2, col], i) => {
    const x = -322 + i * 218;
    E('rect', { x, y: -136, width: 206, height: 146, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, demP);
    T(demP, x + 103, -98, h1, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    h2.split('\n').forEach((ln, k) =>
      T(demP, x + 103, -58 + k * 28, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
  });
  E('rect', { x: -322, y: 34, width: 644, height: 150, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2.8 }, demP);
  T(demP, 0, 72, 'PUB DOMESTIC WATER TARGET BY 2030', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(demP, 0, 126, '~141 L/person/day   →   130 L/person/day!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(demP, 0, 164, 'Top exam answers ALWAYS evaluate BOTH supply (Four Taps) AND demand!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 7. Worked Example 5: Household Water Savings ('watercalc') */
  const wCalc = geo9Steps(d.fg, 'WORKED EXAMPLE: HOUSEHOLD WELS WATER SAVINGS', [
    ['PER PERSON', '145 − 130 = **15 litres / person / day** saved'],
    ['4 PEOPLE', '4 × 15 = **60 litres / day** saved'],
    ['30 DAYS', '60 × 30 = **1,800 litres saved** in 30 days!'],
    ['TIP', 'Pair supply taps with demand savings for full marks!'],
  ], { w: 720, stroke: GEO9.emerald });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('tap1') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('tap2') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('newater') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('desal') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'deadpan' } } })
    .shot(at('demand') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('watercalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(parP, at('paradox') + 0.05, end('paradox') + 0.2, 775, 385);
  d.pop(t1P, at('tap1') + 0.05, end('tap1') + 0.2, 775, 385);
  d.pop(t2P, at('tap2') + 0.05, end('tap2') + 0.2, 775, 385);
  d.pop(nwP, at('newater') + 0.05, end('newater') + 0.2, 775, 385);
  d.pop(desP, at('desal') + 0.05, end('desal') + 0.2, 775, 385);
  d.pop(demP, at('demand') + 0.05, end('demand') + 0.2, 775, 385);
  d.pop(wCalc, at('watercalc') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // 1. L-I-N-D boxes pop
    lindGs.forEach((g, i) => op(g, P(t, mid('paradox', 0.34 + i * 0.08), 0.25, pop)));
    // 3. Johor pipe flowing water dots
    johorDots.forEach((dot, i) => {
      const p = ((t * (S.reduce ? 0.25 : 0.65)) + i / johorDots.length) % 1;
      attr(dot, 'cx', lerp(-120, 120, p));
    });
    // 4. NEWater M-R-U pipeline animation
    stGs.forEach((g, i) => op(g, P(t, mid('newater', 0.08 + i * 0.18), 0.3, pop)));
    nwDots.forEach((dot, i) => {
      const p = ((t * (S.reduce ? 0.2 : 0.55)) + i / nwDots.length) % 1;
      attr(dot, 'cx', lerp(-285, 285, p));
    });
    // 5. 2060 target bars
    nwBar.set(0.88 * P(t, mid('desal', 0.45), 0.45, easeOut));
    dsBar.set(0.48 * P(t, mid('desal', 0.55), 0.45, easeOut));
    // 7. WELS calculation steps
    wCalc.step(P(t, mid('watercalc', 0.06), 0.2, linear) + P(t, mid('watercalc', 0.32), 0.2, linear) + P(t, mid('watercalc', 0.60), 0.2, linear) + P(t, mid('watercalc', 0.80), 0.2, linear));
  };
});
