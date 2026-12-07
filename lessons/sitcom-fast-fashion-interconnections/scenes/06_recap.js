/* Scene 6: Save yourself some marks.
   3 memory hooks (T-E-A, P-E-E-L, N-O-O) +
   7 classic Year 9 Fast Fashion & Geographical Skills exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('stage', geo9StageBg(d.bg));
  d.add('room', geo9Room(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // Intro banner
  const cIntro = geo9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room G3 memory hooks: **T-E-A**, **P-E-E-L** & **N-O-O**\n•  **7** classic Fast Fashion & Geo-Skills traps to dodge',
    { w: 705, size: 25, stroke: GEO9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep8Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM G3', GEO9.gold);
  const hkRows = [
    { y: -90, col: GEO9.sky, tag: 'T – E – A   (DESCRIBE ANY GEOGRAPHY GRAPH)', txt: 'Trend (direction) · Evidence (exact data + units) · Anomaly (outlier)' },
    { y: 20, col: GEO9.good, tag: 'P – E – E – L   (BALANCED EVALUATIONS)', txt: 'Point → Evidence (case + stats) → Explain (cause) → Link + Verdict' },
    { y: 130, col: GEO9.gold, tag: 'N – O – O   (PERCENTAGE CHANGE FORMULA)', txt: 'New minus Old, OVER OLD × 100 — NEVER divide by New!' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 40, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 6, h.tag, { size: 18, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 26, h.txt, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 7 Exam Traps
  const traps = [
    { id: 't1', who: 'gauge', mood: 'shock',
      text: '**TRAP 1 · DIVIDING BY NEW IN PERCENTAGE CHANGE**\n✗  Claiming doubling 50 bn → 100 bn is a +50% increase\n✓  **N-O-O**: always divide by **Old (original)** value!\n✓  (100 − 50) ÷ 50 × 100 = **+100%** (halving 100 → 50 = **−50%**)' },
    { id: 't2', who: 'biome', mood: 'annoyed',
      text: '**TRAP 2 · THE POLYESTER SINGLE-FIBRE TRAP**\n✗  Claiming polyester solves cotton’s environmental footprint\n✓  Saves cotton water, BUT uses **crude oil (CO₂)**,\n    sheds marine **microplastic fibres** & lasts **200+ years**!' },
    { id: 't3', who: 'plate', mood: 'shock',
      text: '**TRAP 3 · ONE-SIDED BANGLADESH BOYCOTTS**\n✗  Listing only Rana Plaza & demanding a total HIC boycott\n✓  Balance **Rana Plaza 2013 (1,134 deaths)** with **>4M jobs**\n    (mostly women) & **>80% of exports** → push for **Accord & living wages**!' },
    { id: 't4', who: 'ms_das', mood: 'annoyed',
      text: '**TRAP 4 · THE CHARITY BIN WASTE ILLUSION**\n✗  Assuming donating fast fashion eliminates textile waste\n✓  **~40%** of bales at **Kantamanto Market, Accra** end up dumped!\n✓  Buy less, wear **2× longer (−50% footprint)** & repair first!' },
    { id: 't5', who: 'gauge', mood: 'neutral',
      text: '**TRAP 5 · MIXING UP CHOROPLETH & PROPORTIONAL MAPS**\n✗  Claiming a choropleth gives every town’s exact score\n✓  **Choropleth** shades **rates** (hides Mumbai vs rural Bihar gaps)\n✓  **Proportional symbols** scale circles for **true totals** regardless of area!' },
    { id: 't6', who: 'biome', mood: 'annoyed',
      text: '**TRAP 6 · VAGUE “THE LINE GOES UP” GRAPH ANSWERS**\n✗  Forgetting units or skipping outliers on TEA questions\n✓  Tick all 3: **Trend**, exact **Evidence + units** from BOTH axes,\n    AND any **Anomaly** (e.g. 2020 COVID dip to **80 bn** garments)!' },
    { id: 't7', who: 'ryan', mood: 'happy',
      text: '**TRAP 7 · MEAN WITH OUTLIERS & VAGUE POLLUTION**\n✗  Using mean when a CEO skews pay, or writing “bad for nature”\n✓  Pick **median** ($120 vs $700 mean) when outliers distort data!\n✓  Name mechanisms: **Buriganga azo dyes**, **Aral Sea ~90%**, **microfibres**!' },
  ];

  const tCards = traps.map((trp, idx) =>
    geo9Card(d.fg, trp.text, { w: 710, size: 21, stroke: GEO9.bad, tab: `TRAP ${idx + 1} OF 7`, tabCol: '#DC2626', boldFill: '#56D69B' })
  );

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });
  traps.forEach(trp => {
    const isHuman = trp.who === 'ryan' || trp.who === 'ms_das';
    d.shot(at(trp.id) - 0.05, { set: 'stage', cast: { [trp.who]: { x: 195, y: isHuman ? 475 : 460, s: isHuman ? 0.94 : 0.95, mood: trp.mood } } });
  });

  d.pop(cIntro, at('intro') + 0.06, end('intro') + 0.15, 770, 385);
  d.pop(hooksG, at('hooks') + 0.06, end('hooks') + 0.15, 770, 385);
  traps.forEach((trp, idx) => {
    d.pop(tCards[idx], at(trp.id) + 0.06, idx === traps.length - 1 ? Infinity : end(trp.id) + 0.15, 770, 385);
  });

  return t => {
    d.upd(t);
    hkGs.forEach((g, i) => op(g, P(t, mid('hooks', 0.08 + i * 0.28), 0.25, pop)));
  };
});
