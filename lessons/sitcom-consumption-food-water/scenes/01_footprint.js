/* Scene 1: Footprints, Overshoot & Circular Economy.
   Definitions & Earth Overshoot Day (~1.6 gha biocapacity, ~1.7 Earths) ->
   HIC vs NEE/LIC Ecological Footprint Bar Chart (USA 8.1, SG 5.9, UK 4.2, India 1.2, Bangladesh 0.8) ->
   Worked Example 1 (Country X: 4.8 - 1.2 = 3.6 gha deficit; 4.8 / 1.6 = 3 Earths) ->
   Linear Economy & E-Waste (Agbogbloshie Ghana + Semakau Landfill ~2035) ->
   SHOWPIECE: Animated Circular Economy Loop (Refuse -> Reduce -> Repair -> Reuse -> Remanufacture -> Recycle) ->
   Worked Example 2 (120 School Laptops: Linear dump vs Battery Repair + Reuse) ->
   Exam Golden Rules (Per-capita vs Total + Circular Hierarchy). */
scene('footprint', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Ecological Footprint, Biocapacity & Earth Overshoot ('define') */
  const defP = ep7Panel(d.fg, 710, 444, 'ECOLOGICAL FOOTPRINT, BIOCAPACITY & OVERSHOOT', GEO9.teal);
  E('rect', { x: -324, y: -140, width: 312, height: 184, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, defP);
  T(defP, -168, -108, 'ECOLOGICAL FOOTPRINT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(defP, -168, -72, 'Productive land & sea (gha)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(defP, -168, -42, 'needed to supply resources', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(defP, -168, -16, 'and absorb CO₂ waste.', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(defP, -168, 22, '8B+ people = surging demand!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 12, y: -140, width: 312, height: 184, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, defP);
  T(defP, 168, -108, 'BIOCAPACITY', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(defP, 168, -72, 'Nature’s regenerative limit', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(defP, 168, -42, 'to renew biological resources', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(defP, 168, -16, 'and absorb carbon waste.', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(defP, 168, 22, 'Global avg ≈ 1.6 gha / person', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom bar: Global Overshoot ~1.7 Earths + Earth Overshoot Day
  E('rect', { x: -324, y: 62, width: 648, height: 132, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, defP);
  const g1 = ep7Globe(defP, 26, '#38BDF8'); tr(g1, -264, 118);
  const g2 = ep7Globe(defP, 26, '#F59E0B'); tr(g2, -198, 118);
  T(defP, -142, 102, 'GLOBAL OVERSHOOT: ~1.7 EARTHS / YEAR', { size: 18, weight: 800, fill: '#FFE45C' });
  T(defP, -142, 134, 'Earth Overshoot Day hits in late July or early August —', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
  T(defP, -142, 160, 'humanity runs an ecological deficit faster than nature regrows!', { size: 15, weight: 700, fill: '#FCA5A5', font: FB });

  /* 2. Uneven Global Consumption Bar Chart ('uneven') */
  const unP = ep7Panel(d.fg, 710, 444, 'UNEVEN FOOTPRINTS: HICs vs NEEs & LICs', GEO9.sky);
  const countries = [
    { name: 'USA (HIC)', gha: 8.1, earths: '5.1 Earths', col: '#EF4444' },
    { name: 'Singapore (HIC)', gha: 5.9, earths: '3.7 Earths', col: '#F97316' },
    { name: 'UK (HIC)', gha: 4.2, earths: '2.6 Earths', col: '#F59E0B' },
    { name: 'India (NEE)', gha: 1.2, earths: '0.8 Earths', col: '#22C55E' },
    { name: 'Bangladesh (LIC/NEE)', gha: 0.8, earths: '0.5 Earths', col: '#14B8A6' },
  ];
  // Biocapacity dashed line at 1.6 gha (max scale = 9.0 gha across 264px -> x0=-132)
  const bx0 = -132, bw = 264, bioX = bx0 + (1.6 / 9.0) * bw;
  E('line', { x1: bioX, y1: -136, x2: bioX, y2: 118, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, unP);
  T(unP, bioX + 6, -124, '1.6 gha limit', { size: 13.5, weight: 800, fill: '#56D69B' });

  const cBars = countries.map((c, i) => {
    const y = -94 + i * 44;
    T(unP, -142, y + 17, c.name, { size: 15, weight: 800, anchor: 'end', fill: '#F8FAFC' });
    const b = ep7Bar(unP, bw, 22, c.col); tr(b, bx0, y);
    T(unP, bx0 + bw + 12, y + 17, `${c.gha} gha (${c.earths})`, { size: 13.5, weight: 800, fill: '#FFE45C', font: FB });
    return { b, frac: c.gha / 9.0 };
  });

  E('rect', { x: -324, y: 130, width: 648, height: 64, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, unP);
  T(unP, 0, 158, 'EXAM WATCH: Per-Capita vs Total Footprint!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(unP, 0, 182, 'India has a huge TOTAL footprint — yet only ~1.2 gha per person (vs 5.9 SG / 8.1 USA)!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3. Worked Example 1: Ecological Deficit & Earths Needed ('deficit') */
  const defCalc = geo9Steps(d.fg, 'WORKED EXAMPLE: DEFICIT & EARTHS NEEDED', [
    ['DATA', 'Country X: **4.8 gha** footprint · **1.2 gha** local'],
    ['DEFICIT', '4.8 − 1.2 = **3.6 gha/person** ecological deficit'],
    ['EARTHS', '4.8 ÷ 1.6 (global limit) = **3 Earths needed**'],
    ['MEANING', 'Uses **4×** local biocapacity & **3×** global share!'],
  ], { w: 720, stroke: GEO9.gold });

  /* 4. Linear Economy & Global E-Waste ('linear') */
  const linP = ep7Panel(d.fg, 710, 444, 'LINEAR ECONOMY & GLOBAL E-WASTE CHAINS', GEO9.bad);
  const lSteps = ['1. TAKE\nExtract', '2. MAKE\nFactory', '3. USE\nShort life', '4. DISPOSE\nLandfill!'];
  const lArrows = [];
  lSteps.forEach((lbl, i) => {
    const x = -296 + i * 158;
    const isEnd = i === 3;
    E('rect', { x, y: -130, width: 124, height: 74, rx: 12, fill: isEnd ? 'rgba(239,68,68,0.35)' : 'rgba(255,255,255,0.07)', stroke: GEO9.bad, 'stroke-width': 2.5 }, linP);
    const parts = lbl.split('\n');
    T(linP, x + 62, -98, parts[0], { size: 15.5, weight: 800, anchor: 'middle', fill: isEnd ? '#FFFFFF' : '#FCA5A5' });
    T(linP, x + 62, -74, parts[1], { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    if (i < 3) lArrows.push(arrow(linP, x + 126, -93, x + 154, -93, { color: GEO9.bad, width: 4, head: 10 }));
  });

  // Left case: Agbogbloshie, Ghana
  E('rect', { x: -324, y: -32, width: 320, height: 222, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, linP);
  T(linP, -164, 2, 'AGBOGBLOSHIE, GHANA', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(linP, -164, 34, 'HIC plastics & e-waste shipped', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(linP, -164, 58, 'to informal LIC/NEE scrapyards.', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(linP, -164, 96, 'Burning cables for copper releases:', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(linP, -164, 124, '• Toxic lead & heavy metals', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(linP, -164, 150, '• Dioxins into air, soil & water!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right case: Semakau Landfill Singapore
  E('rect', { x: 14, y: -32, width: 310, height: 222, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, linP);
  T(linP, 169, 2, 'SEMAKAU LANDFILL (SG)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(linP, 169, 44, 'Singapore’s ONLY offshore landfill', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const semBar = ep7Bar(linP, 252, 24, GEO9.bad); tr(semBar, 43, 72);
  T(linP, 169, 124, 'Projected FULL around 2035!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(linP, 169, 154, 'Must design out waste early!', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 5. SHOWPIECE: Animated Circular Economy Loop ('circular') */
  const circP = ep7Panel(d.fg, 710, 444, 'CIRCULAR ECONOMY: DESIGN OUT WASTE & LOOP VALUE', GEO9.emerald);
  // Central glowing ring + moving dots
  E('ellipse', { cx: 0, cy: -8, rx: 225, ry: 112, fill: 'none', stroke: 'rgba(86,214,155,0.28)', 'stroke-width': 10 }, circP);
  const cLoopDash = E('ellipse', { cx: 0, cy: -8, rx: 225, ry: 112, fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-dasharray': '18 14' }, circP);
  const loopNodes = [
    [0, -118, '1. REFUSE & REDUCE', 'Design out waste first!', '#56D69B'],
    [225, -8, '2. USE & SHARE', 'Keep products active', '#38BDF8'],
    [0, 102, '3. REPAIR & REUSE', 'Extend product life!', '#FFE45C'],
    [-225, -8, '4. REMANUFACTURE', '& Recycle last!', '#14B8A6'],
  ];
  const nodeGs = loopNodes.map(([nx, ny, h1, h2, col]) => {
    const ng = G(circP); tr(ng, nx, ny);
    E('rect', { x: -108, y: -32, width: 216, height: 64, rx: 14, fill: '#0F2436', stroke: col, 'stroke-width': 2.8 }, ng);
    T(ng, 0, -6, h1, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 18, h2, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return ng;
  });
  const orbDots = [0, 1, 2, 3].map(() => E('circle', { r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, circP));
  T(circP, 0, -18, 'NOT JUST', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(circP, 0, 8, 'RECYCLING!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: 150, width: 644, height: 48, rx: 10, fill: 'rgba(34,197,94,0.16)', stroke: GEO9.good, 'stroke-width': 2 }, circP);
  T(circP, 0, 180, 'Repair & reuse keep embodied energy & minerals — recycling alone degrades plastics!', { size: 13.8, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* 6. Worked Example 2: 120 School Laptops ('laptops') */
  const lapP = geo9Compare(d.fg,
    { title: 'LINEAR OUTCOME ✗', col: GEO9.bad,
      body: '• Dump or export **120** laptops after 3 yrs\n• Loses **gold, copper & rare earths**\n• Risks toxic **leachate** & burning fumes' },
    { title: 'CIRCULAR ACTIONS ✓', col: GEO9.good,
      body: '• **1. Repair**: swap worn **lithium-ion batteries** (+3–4 yrs life!)\n• **2. Reuse / Remanufacture**: refurbish & donate/lease before recycling' },
    { w: 720 });

  /* 7. Exam Golden Rules ('rule') */
  const ruleC = geo9Card(d.fg,
    '**CONSUMPTION EXAM GOLDEN RULES:**\n•  Compare **per-capita** vs **total** footprints (India = large total, low 1.2 gha/person)\n•  Climb the **Circular Hierarchy**: **Refuse → Reduce → Repair → Reuse** BEFORE recycling!',
    { w: 710, size: 22, stroke: GEO9.gold, tab: 'EXAM RULES', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('uneven') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('deficit') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('linear') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('circular') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('laptops') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('rule') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } });

  d.pop(defP, at('define') + 0.05, end('define') + 0.2, 775, 385);
  d.pop(unP, at('uneven') + 0.05, end('uneven') + 0.2, 775, 385);
  d.pop(defCalc, at('deficit') + 0.05, end('deficit') + 0.2, 775, 385);
  d.pop(linP, at('linear') + 0.05, end('linear') + 0.2, 775, 385);
  d.pop(circP, at('circular') + 0.05, end('circular') + 0.2, 775, 385);
  d.pop(lapP, at('laptops') + 0.05, end('laptops') + 0.2, 775, 385);
  d.pop(ruleC, at('rule') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // 1. Overshoot globes pop
    op(g1, P(t, mid('define', 0.45), 0.3, pop));
    op(g2, P(t, mid('define', 0.58), 0.3, pop));
    // 2. Country bars animate
    cBars.forEach(({ b, frac }, i) => b.set(frac * P(t, mid('uneven', 0.08 + i * 0.11), 0.45, easeOut)));
    // 3. Deficit steps cascade
    defCalc.step(P(t, mid('deficit', 0.05), 0.2, linear) + P(t, mid('deficit', 0.28), 0.2, linear) + P(t, mid('deficit', 0.55), 0.2, linear) + P(t, mid('deficit', 0.78), 0.2, linear));
    // 4. Linear arrows + Semakau fill
    lArrows.forEach((ar, i) => ar.set(P(t, mid('linear', 0.08 + i * 0.12), 0.3, easeOut)));
    semBar.set(0.88 * P(t, mid('linear', 0.65), 0.6, easeOut));
    // 5. Circular economy animated loop
    attr(cLoopDash, 'stroke-dashoffset', (-(t * (S.reduce ? 12 : 42)) % 32).toFixed(1));
    nodeGs.forEach((ng, i) => op(ng, P(t, mid('circular', 0.06 + i * 0.14), 0.3, pop)));
    orbDots.forEach((dot, i) => {
      const ang = (t * (S.reduce ? 0.3 : 1.05) + i * TAU / orbDots.length);
      attr(dot, 'cx', Math.cos(ang) * 225);
      attr(dot, 'cy', -8 + Math.sin(ang) * 112);
    });
  };
});
