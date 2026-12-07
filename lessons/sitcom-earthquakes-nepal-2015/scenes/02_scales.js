/* Scene 2: Logarithmic magnitude vs Mercalli scale.
   Nepal M7.8 vs M5.8 discovery puzzle -> Moment Magnitude & live seismograph ->
   SHOWPIECE animated logarithmic energy tower (+1.0 = 10x / 32x; +2.0 = 100x / 1,000x) ->
   Worked example 1 (M5.0 vs M7.0 and M8.0) -> Modified Mercalli (I-XII) ->
   Side-by-side comparison -> SHOWPIECE 2 Worked example 2 (Town X soft mud/liquefaction vs Town Y bedrock) ->
   Exam tip. */
scene('scales', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle ('puzzle') */
  const puzP = ep2Panel(d.fg, 710, 420, 'DISCOVERY: IS M7.8 JUST TWICE AS BIG AS M5.8?', GEO9.gold);
  E('rect', { x: -316, y: -120, width: 294, height: 158, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, puzP);
  T(puzP, -169, -76, 'M5.8 QUAKE', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(puzP, -169, -32, 'Modest damage', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(puzP, -169, 4, 'Two steps lower', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  E('rect', { x: 22, y: -120, width: 294, height: 158, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, puzP);
  T(puzP, 169, -76, 'NEPAL 2015 · M7.8', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 169, -32, 'Nearly 9,000 killed!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(puzP, 169, 4, '+2.0 steps higher', { size: 16, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  E('rect', { x: -316, y: 58, width: 632, height: 120, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, puzP);
  T(puzP, -110, 108, '“2× bigger?”', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const twoStrike = strike(puzP, -198, 100, -22, '#EF4444');
  const puzRev = T(puzP, 118, 108, '1,000× MORE ENERGY!', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(puzP, 0, 152, 'Moment Magnitude is LOGARITHMIC — not linear!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. Moment Magnitude & Seismograph ('mag') */
  const magP = ep2Panel(d.fg, 710, 434, 'MOMENT MAGNITUDE (REPLACING RICHTER)', GEO9.sky);
  const seis = ep2Seismograph(magP, 600, 148); tr(seis, 0, -56);
  T(magP, 0, -142, 'LIVE SEISMOMETER / SEISMOGRAPH RECORDING', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const magRows = [
    ['Measures:', 'Objective energy released underground at the focus'],
    ['Scale type:', 'Open-ended logarithmic decimal scale (e.g. 6.2, 7.8, 9.0)'],
    ['Per quake:', 'ONE single magnitude value for the whole earthquake!'],
  ];
  magRows.forEach(([k, v], i) => {
    const y = 46 + i * 48;
    E('rect', { x: -316, y: y - 16, width: 632, height: 40, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(56,189,248,0.35)', 'stroke-width': 1.5 }, magP);
    T(magP, -296, y + 11, k, { size: 17.5, weight: 800, fill: '#FFE45C' });
    T(magP, -172, y + 11, v, { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });
  });

  /* 3. SHOWPIECE: Logarithmic Energy Jumps ('jumps') */
  const jmpP = ep2Panel(d.fg, 710, 444, 'LOGARITHMIC JUMPS: AMPLITUDE vs ENERGY', GEO9.bad);
  // Three rising towers: M5, M6, M7
  const b5 = E('rect', { x: -272, y: 58, width: 132, height: 34, rx: 8, fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, jmpP);
  const b6 = E('rect', { x: -66, y: 58, width: 132, height: 34, rx: 8, fill: '#D97706', stroke: '#FBBF24', 'stroke-width': 2.5 }, jmpP);
  const b7 = E('rect', { x: 140, y: 58, width: 132, height: 34, rx: 8, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 2.5 }, jmpP);
  T(jmpP, -206, 122, 'M5.0', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(jmpP, 0, 122, 'M6.0 (+1.0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(jmpP, 206, 122, 'M7.0 (+2.0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const lbl5 = T(jmpP, -206, 42, '1×', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const lbl6 = G(jmpP);
  T(lbl6, 0, -28, '10× wave', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(lbl6, 0, -4, '≈ 32× energy', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lbl7 = G(jmpP);
  T(lbl7, 206, -128, '100× wave', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(lbl7, 206, -102, '1,000× energy!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -316, y: 146, width: 632, height: 52, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: GEO9.gold, 'stroke-width': 2.5 }, jmpP);
  T(jmpP, 0, 179, '10× Shake, 32× Energy (+1.0)  ·  100× Shake, 1,000× Energy (+2.0)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. Worked Example 1 ('ex1') */
  const ex1P = geo9Steps(d.fg, 'WORKED EXAMPLE: M5.0 vs M7.0 (AND M8.0)', [
    ['STEP 1', 'Difference: **7.0 − 5.0 = 2.0** whole steps'],
    ['AMPLITUDE', 'Each +1.0 = 10× → **10² = 100×** bigger waves'],
    ['ENERGY', 'Each +1.0 ≈ 31.623× → **31.623² = 1,000×** energy!'],
    ['M5 → M8', '+3.0 steps → **10³ = 1,000×** wave amplitude!'],
  ], { w: 720, stroke: GEO9.emerald });

  /* 5. Modified Mercalli Intensity Scale ('mercalli') */
  const merP = ep2Panel(d.fg, 710, 424, 'MODIFIED MERCALLI INTENSITY SCALE (I–XII)', GEO9.violet);
  const bandCols = ['#38BDF8', '#22C55E', '#EAB308', '#F97316', '#EF4444', '#991B1B'];
  const bandLabels = ['I–II\nBarely felt', 'III–IV\nLight sway', 'V–VI\nCracks', 'VII–VIII\nWall fall', 'IX–X\nCollapse', 'XI–XII\nTotal ruin'];
  bandCols.forEach((col, i) => {
    const x = -312 + i * 106;
    E('rect', { x, y: -116, width: 96, height: 112, rx: 10, fill: col, opacity: 0.85, stroke: '#FFFFFF', 'stroke-width': 2 }, merP);
    T(merP, x + 48, -70, bandLabels[i], { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 24 });
  });
  E('rect', { x: -312, y: 22, width: 624, height: 154, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.violet, 'stroke-width': 2.5 }, merP);
  T(merP, 0, 58, 'SUBJECTIVE — Eyewitness reports & damage surveys', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(merP, 0, 96, 'Uses Roman numerals I (barely felt) to XII (total destruction)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(merP, 0, 134, 'MANY values per earthquake — varies by distance, soil & buildings!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. Side-by-Side Comparison ('compare') */
  const cmpP = geo9Compare(d.fg,
    { title: 'MOMENT MAGNITUDE', col: GEO9.sky,
      body: '• **Objective** energy at focus\n• Measured by **seismometer**\n• Open-ended **logarithmic** decimals\n• **ONE** number per quake' },
    { title: 'MODIFIED MERCALLI', col: GEO9.gold,
      body: '• **Subjective** local damage\n• Eyewitness & damage surveys\n• **Roman numerals I–XII**\n• **MANY** values per quake' },
    { w: 720 });

  /* 7. SHOWPIECE 2: Worked Example 2 — Town X vs Town Y ('ex2') */
  const ex2P = ep2Panel(d.fg, 710, 444, 'ONE M6.8 QUAKE → TWO MERCALLI SCORES!', GEO9.teal);
  // Town X (left)
  E('rect', { x: -318, y: -130, width: 304, height: 320, rx: 14, fill: 'rgba(239,68,68,0.13)', stroke: '#EF4444', 'stroke-width': 2.5 }, ex2P);
  T(ex2P, -166, -98, 'TOWN X · MERCALLI X', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const txBldg = ep2Building(ex2P, 'rigid'); tr(txBldg, -166, -4, 0.70);
  E('rect', { x: -294, y: 68, width: 256, height: 30, rx: 6, fill: '#78350F', stroke: '#F59E0B', 'stroke-width': 2 }, ex2P);
  T(ex2P, -166, 89, 'Soft river mud (liquefies!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(ex2P, -166, 128, 'Unreinforced brick walls', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ex2P, -166, 158, 'Waves amplify → COLLAPSE!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Town Y (right)
  E('rect', { x: 14, y: -130, width: 304, height: 320, rx: 14, fill: 'rgba(86,214,155,0.13)', stroke: '#56D69B', 'stroke-width': 2.5 }, ex2P);
  T(ex2P, 166, -98, 'TOWN Y · MERCALLI V', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tyBldg = ep2Building(ex2P, 'aseismic'); tr(tyBldg, 166, -4, 0.70);
  E('rect', { x: 38, y: 68, width: 256, height: 30, rx: 6, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, ex2P);
  T(ex2P, 166, 89, 'Solid bedrock foundation', { size: 14.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ex2P, 166, 126, 'Engineered steel frames', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ex2P, 166, 156, 'Minor plaster cracks only!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 8. Exam Alert ('tip') */
  const tipC = geo9Card(d.fg,
    '**GOLDEN EXAM CHECK — AMPLITUDE vs ENERGY:**\n•  Asked for **wave amplitude**? Multiply by **10** per +1.0 step (**10×, 100×, 1,000×**)\n•  Asked for **energy released**? Multiply by **≈ 32×** per +1.0 (**1,000×** per +2.0)!\n•  Never mix them up — read the exact word in the question!',
    { w: 710, size: 22, stroke: GEO9.gold, tab: 'EXAM ALERT', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('mag') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('jumps') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('ex1') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('mercalli') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('compare') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('ex2') - 0.05, { set: 'stage', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('tip') - 0.05, { set: 'room', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.18, 775, 385);
  d.pop(magP, at('mag') + 0.05, end('mag') + 0.18, 775, 385);
  d.pop(jmpP, at('jumps') + 0.05, end('jumps') + 0.18, 775, 385);
  d.pop(ex1P, at('ex1') + 0.05, end('ex1') + 0.18, 775, 385);
  d.pop(merP, at('mercalli') + 0.05, end('mercalli') + 0.18, 775, 385);
  d.pop(cmpP, at('compare') + 0.05, end('compare') + 0.18, 775, 385);
  d.pop(ex2P, at('ex2') + 0.05, end('ex2') + 0.18, 775, 385);
  d.pop(tipC, at('tip') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    twoStrike.set(P(t, mid('puzzle', 0.65), 0.3, easeOut));
    op(puzRev, P(t, mid('puzzle', 0.72), 0.3, pop));
    if (t >= at('mag') && t <= end('mag') + 0.3) {
      seis.upd(t, 0.85, 'pulse');
    }
    if (t >= at('jumps') && t <= end('jumps') + 0.3) {
      const p6 = P(t, mid('jumps', 0.18), 0.5, easeOut);
      const p7 = P(t, mid('jumps', 0.52), 0.55, easeOut);
      const h6 = lerp(34, 86, p6); attr(b6, 'y', 92 - h6); attr(b6, 'height', h6);
      const h7 = lerp(34, 168, p7); attr(b7, 'y', 92 - h7); attr(b7, 'height', h7);
      op(lbl6, clamp(p6 * 2));
      op(lbl7, clamp(p7 * 2));
    }
    ex1P.step(P(t, mid('ex1', 0.05), 0.2, linear) + P(t, mid('ex1', 0.25), 0.2, linear) + P(t, mid('ex1', 0.48), 0.2, linear) + P(t, mid('ex1', 0.72), 0.2, linear));
    if (t >= at('ex2') && t <= end('ex2') + 0.3) {
      const sh = P(t, mid('ex2', 0.15), 0.4, easeOut);
      txBldg.upd(t, sh);
      tyBldg.upd(t, sh * 0.65);
    }
  };
});
