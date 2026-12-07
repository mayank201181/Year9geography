/* Scene 4: Singapore Green Plan 2030.
   Tiny island profile (~735 km2, 30% <5 m, alt-energy disadvantaged -> Net Zero 2050, 5 pillars C-E-R-S + Green Economy) ->
   Pillar 1 City in Nature (1M trees 2020-2030, +50% parks 10-min walk, Sungei Buloh & Pulau Ubin mangroves) ->
   Pillar 2 Energy Reset (>=2 GWp solar, HDB roofs & Tengeh 60 MWp floating solar, ~30% ASEAN imports, 2030 EVs, 60,000 chargers) ->
   SHOWPIECE: Animated Rising Carbon Tax Staircase (S$5 -> S$25 -> S$45 -> S$50-80/t by 2030) ->
   Pillar 3 Resilient Future (S$100B+ coastal defence, Tekong polder, Marina Barrage, ~800 ha Long Island, 2035 local food targets) ->
   Pillar 4 Sustainable Living (360 km MRT, -30% Semakau waste, 130 L/person/day water) ->
   Worked Example 4 (Solar 0.4 -> 2.0 GWp = 400% rise; 40,000 t x S$20/t = S$800,000 extra tax/yr). */
scene('sgplan', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Singapore Profile & 5 Pillars Overview ('disadv') */
  const disP = ep6Panel(d.fg, 710, 444, 'SINGAPORE GREEN PLAN 2030 → NET ZERO BY 2050', GEO9.teal);
  E('rect', { x: -322, y: -140, width: 644, height: 96, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, disP);
  T(disP, 0, -106, 'ONLY ~735 km²  ·  30% BELOW 5 m  ·  ALT-ENERGY DISADVANTAGED', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(disP, 0, -72, 'Launched 2021: dual-purpose design across 5 pillars (C-E-R-S + Green Economy)!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const PILLS = [
    [-322, -26, 'C · City in Nature', 'Mitigation + Adaptation', GEO9.good],
    [12, -26, 'E · Energy Reset', 'Mitigation', GEO9.sky],
    [-322, 62, 'R · Resilient Future', 'Adaptation', GEO9.bad],
    [12, 62, 'S · Sustainable Living', 'Mitigation + Circularity', GEO9.gold],
  ];
  PILLS.forEach(([x, y, t1, t2, col]) => {
    E('rect', { x, y, width: 310, height: 74, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.4 }, disP);
    T(disP, x + 155, y + 32, t1, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(disP, x + 155, y + 58, t2, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  E('rect', { x: -322, y: 150, width: 644, height: 44, rx: 10, fill: 'rgba(34,197,94,0.16)', stroke: GEO9.emerald, 'stroke-width': 2 }, disP);
  T(disP, 0, 178, '+ 5th Pillar: GREEN ECONOMY (green jobs, green finance & business incentives)', { size: 15, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* 2. Pillar 1: City in Nature ('nature') */
  const natP = ep6Panel(d.fg, 710, 444, 'PILLAR 1: CITY IN NATURE (MITIGATION + ADAPTATION)', GEO9.good);
  const natTrees = [-240, -160, -80, 0, 80, 160, 240].map((x, i) => {
    const tr_ = ep6Tree(natP, i % 2 === 0 ? 0.92 : 1.06, i % 2 === 0 ? '#22C55E' : '#16A34A');
    tr(tr_, x, -58);
    return tr_;
  });
  E('rect', { x: -316, y: -12, width: 632, height: 50, rx: 12, fill: 'rgba(34,197,94,0.22)', stroke: GEO9.good, 'stroke-width': 2.5 }, natP);
  T(natP, 0, 20, 'PLANT 1 MILLION MORE TREES (2020–2030)!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -316, y: 56, width: 306, height: 130, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.teal, 'stroke-width': 2.2 }, natP);
  T(natP, -163, 92, 'PARKS & COOLING', { size: 17.5, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(natP, -163, 124, '• +50% nature park area', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(natP, -163, 152, '• 10-min walk for every home', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  E('rect', { x: 10, y: 56, width: 306, height: 130, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.emerald, 'stroke-width': 2.2 }, natP);
  T(natP, 163, 92, 'COASTAL MANGROVES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(natP, 163, 124, '• Sungei Buloh & Pulau Ubin', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(natP, 163, 152, '• Absorbs CO₂ + cools streets!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. Pillar 2: Energy Reset ('energy') */
  const enP = ep6Panel(d.fg, 710, 444, 'PILLAR 2: ENERGY RESET (MITIGATION)', GEO9.sky);
  // Floating solar farm visual
  E('rect', { x: -322, y: -140, width: 644, height: 152, rx: 14, fill: 'rgba(14,165,233,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, enP);
  const fSol1 = ep6Solar(enP, 114, 58); tr(fSol1, -242, -64);
  const fSol2 = ep6Solar(enP, 114, 58); tr(fSol2, -112, -64);
  T(enP, 134, -104, '≥ 2 GWp SOLAR BY 2030', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(enP, 134, -72, 'Powers ~350,000 households!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(enP, 134, -44, '• HDB & industrial rooftops', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(enP, 134, -16, '• Tengeh Reservoir: 60 MWp (45 fields,', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(enP, 134, 4, '  5 water plants — water cools panels!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -322, y: 28, width: 310, height: 162, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: GEO9.teal, 'stroke-width': 2.5 }, enP);
  T(enP, -167, 62, 'ASEAN POWER GRID', { size: 18, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(enP, -167, 98, 'Up to ~30% low-carbon imports', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(enP, -167, 130, 'Laos · Malaysia · Indonesia ·', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(enP, -167, 156, 'Cambodia hydro & solar power', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 12, y: 28, width: 310, height: 162, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, enP);
  T(enP, 167, 62, 'EV TRANSITION', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(enP, 167, 98, '100% cleaner new cars (2030)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(enP, 167, 130, '• ICE vehicle phase-out by 2040', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(enP, 167, 158, '• 60,000 EV charging points!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  /* 4. SHOWPIECE: Rising Carbon Tax Staircase ('tax') */
  const taxP = ep6Panel(d.fg, 710, 444, 'SINGAPORE’S RISING CARBON TAX STAIRCASE', GEO9.gold);
  const STEPS = [
    { x: -252, h: 36, yr: '2019–23', val: 'S$5/t', col: '#64748B' },
    { x: -84, h: 98, yr: '2024–25', val: 'S$25/t', col: '#38BDF8' },
    { x: 84, h: 168, yr: '2026–27', val: 'S$45/t', col: '#F5B731' },
    { x: 252, h: 224, yr: '2030 Goal', val: 'S$50–80/t', col: '#22C55E' },
  ];
  const baseY = 104;
  E('line', { x1: -316, y1: baseY, x2: 316, y2: baseY, stroke: '#94A3B8', 'stroke-width': 3 }, taxP);
  const taxCols = STEPS.map(st => {
    const r = E('rect', { x: st.x - 56, y: baseY, width: 112, height: 0, rx: 10, fill: st.col, stroke: '#FFFFFF', 'stroke-width': 2 }, taxP);
    const tv = T(taxP, st.x, baseY - st.h - 14, st.val, { size: 19, weight: 800, anchor: 'middle', fill: st.col });
    T(taxP, st.x, baseY + 28, st.yr, { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { r, tv, h: st.h };
  });
  E('rect', { x: -316, y: 146, width: 632, height: 48, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: GEO9.good, 'stroke-width': 2 }, taxP);
  T(taxP, 0, 176, 'Predictable rising price rewards companies that cut CO₂ early!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 5. Pillar 3: Resilient Future ('resilient') */
  const resP = ep6Panel(d.fg, 710, 444, 'PILLAR 3: RESILIENT FUTURE (ADAPTATION)', GEO9.bad);
  E('rect', { x: -322, y: -140, width: 644, height: 194, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, resP);
  T(resP, 0, -108, 'S$100 BILLION+ CENTURY COASTAL DEFENCE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(resP, -304, -70, '• East Coast “Long Island”: ~800 ha raised land blocking rising seas', { size: 16, weight: 800, fill: '#56D69B', font: FB });
  T(resP, -304, -40, '  + encloses a new freshwater reservoir & 20 km of waterfront parks!', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(resP, -304, -6, '• Pulau Tekong polder (dikes + pumps) & Marina Barrage tidal gates', { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(resP, -304, 26, '• Higher minimum reclamation levels guarding 30% low-lying land', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });

  E('rect', { x: -322, y: 72, width: 644, height: 118, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, resP);
  T(resP, 0, 106, 'LOCAL FOOD RESILIENCE (VERTICAL & INDOOR FARMS)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(resP, 0, 140, 'Original “30 by 30” goal updated in 2025 to 2035 targets:', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(resP, 0, 170, '20% of fibre & 30% of protein produced locally!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 6. Pillar 4: Sustainable Living ('living') */
  const livP = geo9Steps(d.fg, 'PILLAR 4: SUSTAINABLE LIVING (CIRCULARITY)', [
    ['MRT RAIL', 'Expand to **360 km** (8 in 10 within 10 min)'],
    ['WASTE CUT', 'Cut **Semakau Landfill** waste by **30%**'],
    ['WATER USE', 'Down to **130 litres/person/day**'],
    ['DESIGN', 'Systemic transit makes green living easy!'],
  ], { w: 720, stroke: GEO9.teal });

  /* 7. Worked Example 4: Solar Growth & Carbon Tax ('sgcalc') */
  const sgCalc = geo9Steps(d.fg, 'WORKED EXAMPLE: SG SOLAR & CARBON TAX', [
    ['SOLAR +', '0.4 → 2.0 GWp: **+1.6 GWp** (5-fold!)'],
    ['% RISE', '(1.6 ÷ 0.4) × 100 = **400% increase**'],
    ['TAX JUMP', 'S$45 − S$25 = **+S$20/tonne** CO₂'],
    ['EXTRA BILL', '40,000 t × S$20 = **S$800,000/yr extra**'],
  ], { w: 720, stroke: GEO9.gold });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('nature') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('energy') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('tax') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('resilient') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('living') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('sgcalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(disP, at('disadv') + 0.05, end('disadv') + 0.2, 775, 385);
  d.pop(natP, at('nature') + 0.05, end('nature') + 0.2, 775, 385);
  d.pop(enP, at('energy') + 0.05, end('energy') + 0.2, 775, 385);
  d.pop(taxP, at('tax') + 0.05, end('tax') + 0.2, 775, 385);
  d.pop(resP, at('resilient') + 0.05, end('resilient') + 0.2, 775, 385);
  d.pop(livP, at('living') + 0.05, end('living') + 0.2, 775, 385);
  d.pop(sgCalc, at('sgcalc') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // City in Nature trees growing in wave
    natTrees.forEach((trEl, i) => trEl.grow(P(t, mid('nature', 0.06 + i * 0.07), 0.35, pop)));
    // Carbon Tax Staircase climbing step-by-step
    taxCols.forEach(({ r, tv, h }, i) => {
      const p = P(t, mid('tax', 0.12 + i * 0.18), 0.45, easeOut);
      const curH = h * p;
      attr(r, 'y', baseY - curH);
      attr(r, 'height', curH);
      op(tv, clamp(p * 2));
    });
    // Steps cascade
    livP.step(P(t, mid('living', 0.06), 0.2, linear) + P(t, mid('living', 0.30), 0.2, linear) + P(t, mid('living', 0.56), 0.2, linear) + P(t, mid('living', 0.78), 0.2, linear));
    sgCalc.step(P(t, mid('sgcalc', 0.06), 0.2, linear) + P(t, mid('sgcalc', 0.28), 0.2, linear) + P(t, mid('sgcalc', 0.52), 0.2, linear) + P(t, mid('sgcalc', 0.74), 0.2, linear));
  };
});
