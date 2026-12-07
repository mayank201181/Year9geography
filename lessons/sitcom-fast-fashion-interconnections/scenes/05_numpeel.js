/* Scene 5: Geo-Numeracy & PEEL Evaluations.
   Percentage Change N-O-O (New minus Old, over Old; doubling 50->100 = +100% not +50%; halving 100->50 = -50%) ->
   Worked Factory Stats (geo9Steps: 40,44,48,36,52 -> Sum 220, Mean 44k, Range 16k, % rise 40->52 = +30%) ->
   SHOWPIECE: Animated Mean vs Median Outlier Bar Chart (4 workers $110-$125 vs 1 director $3,030 -> Mean $700 vs Median $120!) ->
   4-Part PEEL Evaluation Blueprint (Opening -> PEEL 1 -> PEEL 2 However -> Weighed Conclusion) ->
   Live Worked PEEL Example on boycotting Bangladesh garments. */
scene('numpeel', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Percentage Change: N-O-O ('pct') */
  const pctP = ep8Panel(d.fg, 710, 444, 'PERCENTAGE CHANGE: N – O – O (DIVIDE BY OLD!)', GEO9.gold);
  E('rect', { x: -324, y: -136, width: 648, height: 102, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.8 }, pctP);
  T(pctP, 0, -96, 'Percentage Change  =  ((New − Old) ÷ Old) × 100', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pctP, 0, -56, 'N – O – O: New minus Old, OVER OLD — never divide by New!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Left proof: Doubling 50 -> 100
  E('rect', { x: -324, y: -12, width: 312, height: 196, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, pctP);
  T(pctP, -168, 22, 'DOUBLING: 50 → 100 bn', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pctP, -168, 58, 'Trap guess: +50%', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const str50 = strike(pctP, -242, 52, -94, GEO9.bad);
  T(pctP, -168, 100, '(100 − 50) ÷ 50 × 100', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pctP, -168, 146, '= +100% INCREASE!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right proof: Halving 100 -> 50
  E('rect', { x: 12, y: -12, width: 312, height: 196, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, pctP);
  T(pctP, 168, 22, 'HALVING: 100 → 50 bn', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pctP, 168, 58, 'Check the minus sign!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(pctP, 168, 100, '(50 − 100) ÷ 100 × 100', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pctP, 168, 146, '= −50% DECREASE!', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  /* 2. Worked Factory Stats ('factory') */
  const facSteps = geo9Steps(d.fg, 'WORKED EXAMPLE: FACTORY OUTPUT (THOUSANDS)', [
    ['DATA', '5 months: **40, 44, 48, 36, 52** · Sum = **220**'],
    ['MEAN', '220 ÷ 5 = **44 thousand shirts** / month'],
    ['RANGE', 'Maximum − Minimum = 52 − 36 = **16 thousand**'],
    ['% RISE', 'Month 1 → 5: (52 − 40) ÷ 40 × 100 = **+30%**!'],
  ], { w: 720, stroke: GEO9.sky });

  /* 3. SHOWPIECE: Animated Mean vs Median Outlier Salary Chart ('median') */
  const medP = ep8Panel(d.fg, 710, 444, 'MEAN vs MEDIAN: THE OUTLIER SALARY TRAP!', GEO9.emerald);
  // Bar chart region: baseline y = 78, max height = 195 px ($3,030 -> 195 px; $700 -> 45 px; $120 -> 14 px visible minimum)
  const baseY = 76;
  E('line', { x1: -310, y1: baseY, x2: 145, y2: baseY, stroke: '#94A3B8', 'stroke-width': 2.5 }, medP);
  const salaries = [
    { lbl: 'W1', val: '$110', h: 16, col: '#38BDF8' },
    { lbl: 'W2', val: '$115', h: 18, col: '#38BDF8' },
    { lbl: 'W3', val: '$120', h: 20, col: '#56D69B', med: true },
    { lbl: 'W4', val: '$125', h: 22, col: '#38BDF8' },
    { lbl: 'Dir.', val: '$3,030!', h: 190, col: '#EF4444', out: true },
  ];
  const sBars = salaries.map((s, i) => {
    const bx = -282 + i * 86;
    const rect = E('rect', { x: bx, y: baseY, width: 54, height: 0, rx: 6, fill: s.col, stroke: s.med ? '#FFE45C' : '#0F172A', 'stroke-width': s.med ? 3 : 2 }, medP);
    const topT = T(medP, bx + 27, baseY - s.h - 10, s.val, { size: 14, weight: 800, anchor: 'middle', fill: s.out ? '#FCA5A5' : (s.med ? '#56D69B' : '#E2E8F0') });
    T(medP, bx + 27, baseY + 24, s.lbl, { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    return { rect, topT, h: s.h };
  });
  // Mean horizontal dashed line at $700 (~y = baseY - 58)
  const meanLine = E('line', { x1: -306, y1: baseY - 58, x2: 138, y2: baseY - 58, stroke: '#F59E0B', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, medP);
  const meanTag = T(medP, -296, baseY - 68, 'MEAN = $700 (SKEWED!)', { size: 14.5, weight: 800, fill: '#F59E0B' });

  // Right callout cards
  E('rect', { x: 160, y: -124, width: 164, height: 102, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.4 }, medP);
  T(medP, 242, -92, 'MEAN = $700', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(medP, 242, -64, '$3,500 ÷ 5', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(medP, 242, -38, 'Distorted by outlier!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 160, y: -6, width: 164, height: 104, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: GEO9.good, 'stroke-width': 2.6 }, medP);
  T(medP, 242, 26, 'MEDIAN = $120', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(medP, 242, 54, 'Middle sorted value', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(medP, 242, 80, 'Honest worker pay!', { size: 13.8, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  E('rect', { x: -324, y: 124, width: 648, height: 68, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2.2 }, medP);
  T(medP, 0, 164, 'Always choose MEDIAN when extreme anomalies skew a dataset!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. PEEL Evaluation Blueprint ('peel') */
  const peelP = ep8Panel(d.fg, 710, 444, '“TO WHAT EXTENT” 6–8 MARK PEEL BLUEPRINT', GEO9.teal);
  const pRows = [
    [-112, GEO9.gold, '1. OPENING JUDGEMENT', 'State stance clearly (“I agree to a large / partial / limited extent…”).'],
    [-34, GEO9.sky, '2. PEEL 1 (AGREEING)', 'Point → Evidence (named case + stats) → Explain (causal chain) → Link.'],
    [44, GEO9.bad, '3. PEEL 2 (COUNTER)', '“However, on the other hand…” with equally crisp evidence & explanation.'],
    [122, GEO9.good, '4. WEIGHED CONCLUSION', 'Decide WHICH factor matters most (short vs long term, combining levels).'],
  ];
  const peelGs = pRows.map(([y, col, h1, h2]) => {
    const g = G(peelP);
    E('rect', { x: -324, y: y - 28, width: 648, height: 66, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -304, y - 2, h1, { size: 16.5, weight: 800, fill: col });
    T(g, -304, y + 23, h2, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  /* 5. Live PEEL Demo ('peeldemo') */
  const demoP = ep8Panel(d.fg, 710, 444, 'LIVE PEEL: “SHOULD HICs BOYCOTT BANGLADESH?”', GEO9.good);
  const dRows = [
    [-112, GEO9.gold, 'OPENING STANCE', 'Disagree to a large extent — a blanket boycott risks deeper worker poverty.'],
    [-34, GEO9.bad, 'PEEL 1 (HARM)', 'Rana Plaza (2013, 1,134 deaths) & 2%–3% wages prove real exploitation.'],
    [44, GEO9.sky, 'PEEL 2 (COUNTER)', 'However, >4M jobs (mostly women) & >80% of exports lift families out of poverty!'],
    [122, GEO9.good, 'WEIGHED VERDICT', 'Binding rules (Bangladesh Accord) + living wages fix safety WITHOUT cutting jobs!'],
  ];
  const demoGs = dRows.map(([y, col, h1, h2]) => {
    const g = G(demoP);
    E('rect', { x: -324, y: y - 28, width: 648, height: 66, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -304, y - 2, h1, { size: 16.5, weight: 800, fill: col });
    T(g, -304, y + 23, h2, { size: 14.3, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('factory') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('median') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('peel') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('peeldemo') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } });

  d.pop(pctP, at('pct') + 0.05, end('pct') + 0.2, 775, 385);
  d.pop(facSteps, at('factory') + 0.05, end('factory') + 0.2, 775, 385);
  d.pop(medP, at('median') + 0.05, end('median') + 0.2, 775, 385);
  d.pop(peelP, at('peel') + 0.05, end('peel') + 0.2, 775, 385);
  d.pop(demoP, at('peeldemo') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    str50.set(P(t, mid('pct', 0.45), 0.35, easeOut));

    facSteps.step(P(t, mid('factory', 0.05), 0.2, linear) + P(t, mid('factory', 0.28), 0.2, linear) + P(t, mid('factory', 0.52), 0.2, linear) + P(t, mid('factory', 0.76), 0.2, linear));

    sBars.forEach(({ rect, topT, h }, i) => {
      const p = P(t, mid('median', 0.06 + i * 0.10), 0.45, easeOut);
      const hh = h * p;
      attr(rect, 'y', baseY - hh);
      attr(rect, 'height', hh);
      op(topT, clamp(p * 1.5));
    });
    const mOn = P(t, mid('median', 0.55), 0.35, linear);
    op(meanLine, mOn); op(meanTag, mOn);

    peelGs.forEach((g, i) => op(g, P(t, mid('peel', 0.08 + i * 0.20), 0.28, pop)));
    demoGs.forEach((g, i) => op(g, P(t, mid('peeldemo', 0.06 + i * 0.22), 0.28, pop)));
  };
});
