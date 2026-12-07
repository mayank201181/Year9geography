/* Scene 2: Why tectonic plates move & plate math.
   Internal heat from radioactive decay (1-15 cm/yr) ->
   SHOWPIECE unified 3-engine tectonic cross-section lighting up in 3 acts:
     1. Mantle Convection Currents ('conv')
     2. Ridge Push ('ridge')
     3. Slab Pull — STRONGEST FORCE! ('slab') ->
   Pacific (8-10 cm/yr) vs African (~2 cm/yr) speed bars ->
   Worked Example 2: Atlantic widening 2.5 cm/yr * 4 Myr = 100 km ->
   Golden Shortcut (1 cm/yr * 1 Myr = 10 km; 4 * 5 * 10 = 200 km) ->
   Exam rule card (name all 3 forces, slab pull strongest). */
scene('engines', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Heat Engine & Speed Intro ('heat') */
  const heatP = ep1Panel(d.fg, 710, 420, 'WHAT DRIVES PLATES AT 1 TO 15 cm PER YEAR?', GEO9.gold);
  // Radioactive heat core graphic at bottom
  const glowC = E('ellipse', { cx: 0, cy: 136, rx: 190, ry: 55, fill: glow('#FF6B35') }, heatP);
  const hw1 = heatWaves(heatP, { n: 5, h: 80, spacing: 36, color: '#FF8A3D', width: 4.5 }); tr(hw1, 0, 118);
  E('rect', { x: -290, y: -120, width: 580, height: 112, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, heatP);
  T(heatP, 0, -82, 'MAJOR TECTONIC PLATES  (1–15 cm/yr)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(heatP, 0, -48, 'Pacific · Eurasian · Indian · Nazca · North American', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(heatP, 0, -22, 'Roughly the speed your fingernails grow!', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('rect', { x: -290, y: 120, width: 580, height: 64, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 2.5 }, heatP);
  T(heatP, 0, 159, 'Fuelled by RADIOACTIVE DECAY in Earth’s core & mantle!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2-4. SHOWPIECE: Unified Three-Engine Cross-Section ('conv', 'ridge', 'slab') */
  const engP = ep1Panel(d.fg, 718, 452, 'THE THREE LINKED PLATE-DRIVING ENGINES', GEO9.teal);
  // Ocean backdrop + warm mantle backdrop
  E('rect', { x: -328, y: -138, width: 656, height: 102, rx: 8, fill: '#0C3654' }, engP);
  E('rect', { x: -328, y: -36, width: 656, height: 202, rx: 8, fill: 'rgba(185,28,28,0.34)', stroke: '#F97316', 'stroke-width': 2 }, engP);
  // Left & Right convection loops inside mantle
  const cellL = ep1ConvectionCell(engP, 95, 58, -1, '#FF8A3D'); tr(cellL, -210, 68);
  const cellR = ep1ConvectionCell(engP, 110, 58, 1, '#FF8A3D'); tr(cellR, 42, 68);
  // Oceanic lithosphere slab: elevated ridge at x=-102 -> slides right -> plunges steeply at x=196
  E('path', { d: 'M-324,-34 L-128,-34 L-102,-66 L-76,-34 L178,-34 L264,132 L236,144 L162,-10 L-76,-10 L-102,-40 L-128,-10 L-324,-10 Z', fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, engP);
  // Overriding continental plate on far right
  E('path', { d: 'M192,-50 L328,-50 L328,12 L196,12 L182,-24 Z', fill: '#B45309', stroke: '#F5B731', 'stroke-width': 2.5 }, engP);
  T(engP, 260, -14, 'Continental', { size: 15, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB });
  // Upwelling magma plume at ridge
  const ridgeMagma = E('path', { d: 'M-112,42 L-102,-56 L-92,42 Z', fill: '#EF4444' }, engP);

  // Highlight Callout 1: Convection
  const tagConv = G(engP);
  E('rect', { x: -135, y: 122, width: 266, height: 40, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#FF8A3D', 'stroke-width': 2.5 }, tagConv);
  T(tagConv, -2, 148, '1. CONVECTION CURRENTS', { size: 17, weight: 800, anchor: 'middle', fill: '#FF8A3D' });

  // Highlight Callout 2: Ridge Push
  const tagRidge = G(engP);
  const rpArrL = arrow(tagRidge, -118, -76, -210, -56, { color: '#FFE45C', width: 5, head: 12 });
  const rpArrR = arrow(tagRidge, -86, -76, 30, -56, { color: '#FFE45C', width: 5, head: 12 });
  E('rect', { x: -242, y: -132, width: 280, height: 42, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, tagRidge);
  T(tagRidge, -102, -105, '2. RIDGE PUSH (gravity slides)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Highlight Callout 3: Slab Pull (STRONGEST!)
  const tagSlab = G(engP);
  const spArr = arrow(tagSlab, 198, 22, 246, 114, { color: '#56D69B', width: 7, head: 16 });
  E('rect', { x: 46, y: -132, width: 274, height: 54, rx: 12, fill: 'rgba(21,128,61,0.94)', stroke: '#56D69B', 'stroke-width': 3 }, tagSlab);
  T(tagSlab, 183, -108, '3. SLAB PULL', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tagSlab, 183, -86, 'STRONGEST DRIVING FORCE!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Bottom status bar on engP
  const engFoot = T(engP, 0, 198, 'Hot mantle rises, spreads, cools & sinks in slow convection loops', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 5. Pacific vs African Speed Proof ('pacaf') */
  const speedP = ep1Panel(d.fg, 710, 420, 'PROOF THAT SLAB PULL IS STRONGEST', GEO9.sky);
  T(speedP, -296, -84, 'Pacific Plate (huge subduction slabs attached):', { size: 19, weight: 800, fill: '#38BDF8', font: FB });
  const mPac = meter(speedP, { w: 460, h: 36, color: '#38BDF8' }); tr(mPac, -296, -64);
  T(speedP, 304, -38, '8–10 cm/yr', { size: 22, weight: 800, anchor: 'end', fill: '#FFE45C' });

  T(speedP, -296, 20, 'African Plate (almost NO subducting slab):', { size: 19, weight: 800, fill: '#F5B731', font: FB });
  const mAfr = meter(speedP, { w: 460, h: 36, color: '#F5B731' }); tr(mAfr, -296, 40);
  T(speedP, 304, 66, '~2 cm/yr', { size: 22, weight: 800, anchor: 'end', fill: '#F5B731' });

  E('rect', { x: -306, y: 110, width: 612, height: 70, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, speedP);
  T(speedP, 0, 152, 'Heavy sinking slabs yank the Pacific Plate 4–5× faster!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 6. Worked Example 2: Atlantic Widening ('atlcalc') */
  const atlP = geo9Steps(d.fg, 'WORKED EXAMPLE: ATLANTIC WIDENING (2.5 cm/yr × 4 Myr)', [
    ['MULTIPLY', '**2.5 cm/yr × 4,000,000 yr** = **10,000,000 cm**'],
    ['TO METRES', '**10,000,000 ÷ 100** = **100,000 m**'],
    ['TO KM', '**100,000 ÷ 1,000** = **100 km** wider!'],
    ['CHECK', 'North American & Eurasian plates: **2.5 × 4 × 10 = 100 km** ✓'],
  ], { w: 720, stroke: GEO9.sky });

  /* 7. Golden Shortcut ('shortcut') */
  const scP = ep1Panel(d.fg, 710, 420, 'GOLDEN PLATE-MATH SHORTCUT', GEO9.gold);
  E('rect', { x: -310, y: -120, width: 620, height: 112, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: GEO9.gold, 'stroke-width': 3 }, scP);
  T(scP, 0, -76, '1 km = 100,000 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(scP, 0, -32, '1 cm/yr × 1 million years = 10 km', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const testBox = G(scP);
  E('rect', { x: -310, y: 24, width: 620, height: 146, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, testBox);
  T(testBox, 0, 64, 'INSTANT CHECK:  4 cm/yr  for  5 million years', { size: 20, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  T(testBox, 0, 114, '4 × 5 × 10 km  =  200 km!', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(testBox, 0, 150, '(Equals 20,000,000 cm ÷ 100,000 — zero dropped zeroes!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 8. Exam Rule ('three') */
  const threeC = geo9Card(d.fg,
    '**EXAM RULE — “WHY DO TECTONIC PLATES MOVE?”**\n1.  **Mantle convection currents** (heat from radioactive decay)\n2.  **Ridge push** (gravity sliding cooled crust off elevated ridges)\n3.  **Slab pull** (sinking dense oceanic crust — **STRONGEST FORCE**!)',
    { w: 710, size: 23, stroke: GEO9.good, tab: 'FULL-MARK CHECKLIST', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('conv') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('ridge') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('slab') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('pacaf') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('atlcalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('shortcut') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('three') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(heatP, at('heat') + 0.05, end('heat') + 0.2, 775, 385);
  d.pop(engP, at('conv') + 0.05, end('slab') + 0.2, 775, 385);
  d.pop(speedP, at('pacaf') + 0.05, end('pacaf') + 0.2, 775, 385);
  d.pop(atlP, at('atlcalc') + 0.05, end('atlcalc') + 0.2, 775, 385);
  d.pop(scP, at('shortcut') + 0.05, end('shortcut') + 0.2, 775, 385);
  d.pop(threeC, at('three') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    // 1. Heat waves
    if (t >= at('heat') && t <= end('heat') + 0.3) {
      hw1.upd(t);
      tr(glowC, 0, 136, 0.95 + 0.08 * Math.sin(t * 4));
    }
    // 2-4. Unified 3-engine animation
    if (t >= at('conv') && t <= end('slab') + 0.3) {
      cellL.upd(t); cellR.upd(t);
      const onConv = t < at('ridge');
      const onRidge = t >= at('ridge') && t < at('slab');
      const onSlab = t >= at('slab');
      op(tagConv, onConv ? 1 : 0.4);
      const rp = P(t, at('ridge') + 0.1, 0.5, easeOut);
      op(tagRidge, onRidge ? 1 : (onSlab ? 0.45 : 0));
      rpArrL.set(rp); rpArrR.set(rp);
      const sp = P(t, at('slab') + 0.1, 0.5, easeOut);
      op(tagSlab, onSlab ? 1 : 0);
      spArr.set(sp);
      ridgeMagma.style.opacity = (0.7 + 0.3 * Math.sin(t * 5)).toFixed(3);
      if (onConv) setText(engFoot, '1. Hot mantle rises, spreads sideways, cools & sinks slowly');
      else if (onRidge) setText(engFoot, '2. Elevated ridge cools & thickens — gravity slides it downhill');
      else setText(engFoot, '3. Cold dense oceanic slab sinks & yanks trailing plate (STRONGEST!)');
    }
    // 5. Speed bars
    if (t >= at('pacaf') && t <= end('pacaf') + 0.3) {
      mPac.set(0.9 * P(t, mid('pacaf', 0.15), 0.7, easeOut));
      mAfr.set(0.2 * P(t, mid('pacaf', 0.48), 0.7, easeOut));
    }
    // 6. Atlantic math steps
    atlP.step(P(t, mid('atlcalc', 0.10), 0.2, linear) + P(t, mid('atlcalc', 0.34), 0.2, linear) + P(t, mid('atlcalc', 0.56), 0.2, linear) + P(t, mid('atlcalc', 0.76), 0.2, linear));
    // 7. Shortcut test box
    op(testBox, P(t, mid('shortcut', 0.48), 0.35, pop));
  };
});
