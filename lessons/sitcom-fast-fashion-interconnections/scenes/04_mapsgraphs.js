/* Scene 4: Thematic Maps & TEA Graph Analysis.
   Choropleth Maps (graduated shade scale + India 1.2 gha hiding Mumbai vs rural Bihar) ->
   Proportional Symbol Maps (scaled circles showing totals so tiny Singapore & Bangladesh stand out + overlap limit) ->
   T-E-A Graph Guide (Trend, Evidence with exact data & units from BOTH axes, Anomaly) ->
   SHOWPIECE: Live-Drawing Global Clothing Output Line Graph (2000: 50 bn -> 2016: 100 bn -> pulsing 2020 COVID Anomaly: 80 bn -> 2024: 125 bn, +150%) ->
   Map & Graph Exam Checklist. */
scene('mapsgraphs', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Choropleth Maps ('choro') */
  const chP = ep8Panel(d.fg, 710, 444, 'THEMATIC MAPS (1): CHOROPLETH MAPS', GEO9.sky);
  // Left visual: stylized choropleth shaded regions + colour legend
  E('rect', { x: -324, y: -136, width: 312, height: 244, rx: 14, fill: 'rgba(15,23,42,0.75)', stroke: GEO9.sky, 'stroke-width': 2.5 }, chP);
  T(chP, -168, -106, 'GRADUATED SHADING (RATES)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const cBlocks = [
    [-296, -86, 120, 74, '#0369A1', 'USA 8.1'],
    [-168, -86, 130, 74, '#0EA5E9', 'UK 4.2'],
    [-296, -4, 152, 74, '#38BDF8', 'INDIA 1.2 gha'],
    [-136, -4, 98, 74, '#BAE6FD', 'BD 0.8'],
  ];
  cBlocks.forEach(([x, y, w, h, col, lbl]) => {
    E('rect', { x, y, width: w, height: h, rx: 8, fill: col, stroke: '#0F172A', 'stroke-width': 2.5 }, chP);
    T(chP, x + w / 2, y + h / 2 + 5, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: col === '#BAE6FD' ? '#0F172A' : '#FFFFFF' });
  });
  // Legend bar
  const legCols = ['#BAE6FD', '#38BDF8', '#0EA5E9', '#0369A1'];
  legCols.forEach((c, i) => E('rect', { x: -292 + i * 62, y: 80, width: 58, height: 14, rx: 3, fill: c }, chP));
  T(chP, -292, 104, 'Low rate', { size: 11.5, weight: 700, fill: '#CBD5E1', font: FB });
  T(chP, -46, 104, 'High rate', { size: 11.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });

  // Right visual: Strengths & Limitations
  E('rect', { x: 12, y: -136, width: 312, height: 244, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.gold, 'stroke-width': 2.5 }, chP);
  T(chP, 168, -104, 'STRENGTH & LIMITATIONS', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chP, 28, -66, '✓  Instant visual global pattern', { size: 15, weight: 800, fill: '#56D69B', font: FB });
  T(chP, 28, -40, '    for rates / densities per person.', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(chP, 28, -4, '✗  HIDES INTERNAL VARIATION:', { size: 15, weight: 800, fill: '#FCA5A5', font: FB });
  T(chP, 28, 22, '    India’s 1.2 gha average hides', { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(chP, 28, 46, '    Mumbai vs rural Bihar!', { size: 14.8, weight: 800, fill: '#FFE45C', font: FB });
  T(chP, 28, 82, '✗  False sharp jumps at borders.', { size: 14.8, weight: 700, fill: '#FCA5A5', font: FB });

  E('rect', { x: -324, y: 124, width: 648, height: 68, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.2 }, chP);
  T(chP, 0, 164, 'Best for RATES & DENSITIES (footprint/capita, water stress) — never every town!', { size: 15.8, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. Proportional Symbol Maps ('prop') */
  const prP = ep8Panel(d.fg, 710, 444, 'THEMATIC MAPS (2): PROPORTIONAL SYMBOL MAPS', GEO9.emerald);
  E('rect', { x: -324, y: -136, width: 326, height: 244, rx: 14, fill: 'rgba(15,23,42,0.75)', stroke: GEO9.good, 'stroke-width': 2.5 }, prP);
  T(prP, -161, -106, 'SCALED CIRCLES (TOTAL MAGNITUDE)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Stylized Asian garment hubs with proportional circles
  const hubs = [
    { x: -240, y: -32, r: 44, col: '#F59E0B', lbl: 'China' },
    { x: -124, y: -24, r: 34, col: '#22C55E', lbl: 'Bangladesh' },
    { x: -176, y: 44, r: 26, col: '#38BDF8', lbl: 'Vietnam' },
    { x: -78, y: 48, r: 22, col: '#F06A8A', lbl: 'Singapore' },
  ];
  const pCircs = hubs.map(h => {
    const g = G(prP); tr(g, h.x, h.y);
    E('circle', { r: h.r, fill: h.col, opacity: 0.35, stroke: h.col, 'stroke-width': 3 }, g);
    T(g, 0, 5, h.lbl, { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });
  T(prP, -161, 96, 'Circle size scales with total US$ billions!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 16, y: -136, width: 308, height: 244, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.teal, 'stroke-width': 2.5 }, prP);
  T(prP, 170, -104, 'STRENGTH & LIMITATIONS', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(prP, 32, -62, '✓  Shows TRUE TOTALS without', { size: 15, weight: 800, fill: '#56D69B', font: FB });
  T(prP, 32, -36, '    land-area distortion!', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(prP, 32, -4, '✓  Tiny Singapore & Bangladesh', { size: 15, weight: 800, fill: '#FFE45C', font: FB });
  T(prP, 32, 22, '    stand out clearly!', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(prP, 32, 60, '✗  Big circles OVERLAP in dense', { size: 14.8, weight: 800, fill: '#FCA5A5', font: FB });
  T(prP, 32, 86, '    clusters; exact values need key.', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });

  E('rect', { x: -324, y: 124, width: 648, height: 68, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2.2 }, prP);
  T(prP, 0, 164, 'Best for TOTAL MAGNITUDES (garment exports US$, factory count, tonnage)!', { size: 15.8, weight: 800, anchor: 'middle', fill: '#A7F3D0' });

  /* 3. T-E-A Graph Guide ('tea') */
  const teaP = ep8Panel(d.fg, 710, 444, 'DESCRIBE ANY GRAPH WITH T – E – A', GEO9.gold);
  const tRows = [
    [-92, GEO9.sky, 'T — TREND', 'State the overall direction or correlation (“steep upward trend”, “strong positive correlation”).'],
    [16, GEO9.good, 'E — EVIDENCE', 'Quote at least TWO exact figures with UNITS from BOTH axes — plus the change or % change!'],
    [124, GEO9.bad, 'A — ANOMALY', 'Identify any outlier breaking the main pattern (e.g. a sharp dip) and quote its exact value!'],
  ];
  const teaGs = tRows.map(([y, col, tag, desc]) => {
    const g = G(teaP);
    E('rect', { x: -324, y: y - 44, width: 648, height: 92, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, -300, y - 10, tag, { size: 20, weight: 800, fill: col });
    const lns = geo9Wrap(desc, 16.5, 595, FB, 700);
    lns.forEach((ln, k) => T(g, -300, y + 18 + k * 21, ln, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB }));
    return g;
  });

  /* 4. SHOWPIECE: Animated TEA Global Clothing Output Line Graph ('teawork') */
  const grP = ep8Panel(d.fg, 710, 444, '3-MARK TEA WORKED EXAMPLE: CLOTHING OUTPUT', GEO9.sky);
  // Axes region: x from -270 to 70 (340px wide), y from -112 (160 bn) to 128 (0 bn) -> height 240px (1.5 px per bn)
  const gx0 = -268, gx1 = 68, gy0 = 128, gyTop = -112;
  E('line', { x1: gx0, y1: gyTop, x2: gx0, y2: gy0, stroke: '#94A3B8', 'stroke-width': 2.5 }, grP);
  E('line', { x1: gx0, y1: gy0, x2: gx1, y2: gy0, stroke: '#94A3B8', 'stroke-width': 2.5 }, grP);
  [0, 40, 80, 120, 160].forEach(val => {
    const y = gy0 - val * 1.5;
    if (val > 0) E('line', { x1: gx0, y1: y, x2: gx1, y2: y, stroke: 'rgba(255,255,255,0.12)', 'stroke-dasharray': '4 4' }, grP);
    T(grP, gx0 - 10, y + 5, val === 160 ? '160 bn' : String(val), { size: 12.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });
  // Data points: 2000 (50), 2008 (75), 2016 (100), 2020 (80 anomaly), 2024 (125)
  const gPts = [
    { yr: '2000', x: -248, val: 50 },
    { yr: '2008', x: -172, val: 75 },
    { yr: '2016', x: -96, val: 100 },
    { yr: '2020', x: -20, val: 80, anom: true },
    { yr: '2024', x: 56, val: 125 },
  ].map(p => Object.assign(p, { y: gy0 - p.val * 1.5 }));
  gPts.forEach(p => T(grP, p.x, gy0 + 22, p.yr, { size: 12.5, weight: 700, anchor: 'middle', fill: p.anom ? '#FCA5A5' : '#CBD5E1', font: FB }));
  T(grP, -100, gy0 + 48, 'Year (Illustrative Output: billions of garments/yr)', { size: 13, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const lineD = 'M' + gPts.map(p => `${p.x},${p.y}`).join(' L');
  const dataLine = E('path', { d: lineD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, grP);
  const ptDots = gPts.map(p => E('circle', { cx: p.x, cy: p.y, r: p.anom ? 8 : 5.5, fill: p.anom ? '#EF4444' : '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, grP));
  const anomRing = E('circle', { cx: gPts[3].x, cy: gPts[3].y, r: 16, fill: 'none', stroke: '#EF4444', 'stroke-width': 2.5 }, grP);
  const anomTag = T(grP, gPts[3].x, gPts[3].y + 34, '2020: 80 bn!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right-side 3-mark TEA box
  const boxT = G(grP), boxE = G(grP), boxA = G(grP);
  [
    [boxT, -124, GEO9.sky, 'T — TREND (1 mk)', 'Steep overall upward\nrise (2000–2024).'],
    [boxE, -16, GEO9.good, 'E — EVIDENCE (1 mk)', '50 bn → 125 bn:\n+75 bn (+150%)!'],
    [boxA, 92, GEO9.bad, 'A — ANOMALY (1 mk)', '2020 COVID dip\nsharp to 80 bn!'],
  ].forEach(([bg, y, col, h1, h2]) => {
    E('rect', { x: 94, y, width: 230, height: 94, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.4 }, bg);
    T(bg, 108, y + 26, h1, { size: 14.5, weight: 800, fill: col });
    h2.split('\n').forEach((ln, k) => T(bg, 108, y + 54 + k * 22, ln, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB }));
  });

  /* 5. Map & Graph Quick Checklist ('mapcheck') */
  const chkC = geo9Card(d.fg,
    '**MAPS & GRAPHS TOOLKIT CHECKLIST:**\n•  **Rates / Densities** → **Choropleth** (mention hidden internal gaps!)\n•  **Total Magnitudes** → **Proportional Symbols** (mention overlaps!)\n•  **Any Graph** → Always tick off **T** (Trend), **E** (Evidence + units) & **A** (Anomaly)!',
    { w: 710, size: 21, stroke: GEO9.gold, tab: 'GEO-SKILLS RULE', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('prop') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('tea') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('teawork') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('mapcheck') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(chP, at('choro') + 0.05, end('choro') + 0.2, 775, 385);
  d.pop(prP, at('prop') + 0.05, end('prop') + 0.2, 775, 385);
  d.pop(teaP, at('tea') + 0.05, end('tea') + 0.2, 775, 385);
  d.pop(grP, at('teawork') + 0.05, end('teawork') + 0.2, 775, 385);
  d.pop(chkC, at('mapcheck') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    pCircs.forEach((g, i) => op(g, P(t, mid('prop', 0.06 + i * 0.14), 0.3, pop)));
    teaGs.forEach((g, i) => op(g, P(t, mid('tea', 0.10 + i * 0.26), 0.28, pop)));

    const drawP = P(t, mid('teawork', 0.06), 1.6, ease);
    attr(dataLine, 'stroke-dashoffset', (1 - drawP).toFixed(4));
    ptDots.forEach((pt, i) => op(pt, P(t, mid('teawork', 0.06 + i * 0.10), 0.2, pop)));
    op(boxT, P(t, mid('teawork', 0.12), 0.28, pop));
    op(boxE, P(t, mid('teawork', 0.38), 0.28, pop));
    const aOn = P(t, mid('teawork', 0.68), 0.28, pop);
    op(boxA, aOn); op(anomRing, aOn); op(anomTag, aOn);
    if (aOn > 0.05) attr(anomRing, 'r', (14 + 4 * wave(t, 1.1)).toFixed(1));
  };
});
