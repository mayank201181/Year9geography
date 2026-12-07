/* Scene 6: Save yourself some marks.
   3 Episode 3 memory hooks (SHIELD vs CONE, F-G-T-M + F-P-M, S-T-G-T) +
   6 classic Year 9 Volcano exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('stage', geo9StageBg(d.bg));
  d.add('room', geo9Room(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // Intro banner
  const cIntro = geo9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room G3 memory hooks for shapes, living with risk & monitoring\n•  **6** classic Year 9 Volcano exam traps to dodge',
    { w: 705, size: 25.5, stroke: GEO9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep3Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM G3', GEO9.gold);
  const hkRows = [
    { y: -92, col: GEO9.sky, tag: 'SHIELD  vs  CONE   (VOLCANO SHAPES)',
      l1: 'SHIELD: Spreads Horizontally In Easy Lava Drifts',
      l2: 'CONE: Clogged vent · Oozes slowly · Narrow steep · Explodes' },
    { y: 18, col: GEO9.good, tag: 'F-G-T-M  +  F-P-M   (LIVING WITH RISK)',
      l1: 'Economic: Fertile soils · Geothermal · Tourism · Mining',
      l2: 'Social: Family ties · Poverty/no choice · Monitoring trust' },
    { y: 128, col: GEO9.gold, tag: 'S – T – G – T   (FOUR MONITORING TOOLS)',
      l1: 'Shake (Seismometer) · Tilt (Tiltmeter / GPS)',
      l2: 'Gas (SO₂ Spectrometer) · Temperature (Thermal camera)' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -326, y: h.y - 44, width: 652, height: 96, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 16, h.tag, { size: 18.5, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 12, h.l1, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(g, 0, h.y + 34, h.l2, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'plate', mood: 'shock',
      text: '**TRAP 1 · “VOLCANOES AT ALL BOUNDARIES”**\n✗  Writing that every plate boundary creates volcanoes\n✓  Volcanoes form at **constructive**, **destructive** & **hotspots**\n✓  **Conservative** and **collision** margins have quakes — **ZERO volcanoes**!' },
    { id: 't2', who: 'biome', mood: 'annoyed',
      text: '**TRAP 2 · MISSING “VISCOSITY” & SWAPPED SHAPES**\n✗  Saying just “thick/runny” or calling shields steep\n✓  Use the keyword **viscosity** (high silica → high viscosity)\n✓  **Shield** = gentle (**2°–10°**) basalt · **Composite** = steep (**25°–35°**) ash & lava!' },
    { id: 't3', who: 'gauge', mood: 'shock',
      text: '**TRAP 3 · MIXING PRIMARY & SECONDARY HAZARDS**\n✗  Calling **lahars** or **flight bans** primary hazards\n✓  **Primary** (direct from vent): pyroclastic flows, tephra, lava, gases\n✓  **Secondary** (triggered after): **lahars**, roof collapse, crop loss, flight bans!' },
    { id: 't4', who: 'biome', mood: 'annoyed',
      text: '**TRAP 4 · ECONOMICS ONLY & FRESH ASH MYTH**\n✗  Listing only soils/tourism or claiming raw lava grows crops instantly\n✓  Pair **economic (F-G-T-M)** with **social (F-P-M)** factors\n✓  Volcanic ash is barren until **weathering** releases minerals!' },
    { id: 't5', who: 'plate', mood: 'shock',
      text: '**TRAP 5 · NAMING TOOLS WITHOUT THE CAUSE**\n✗  Writing just “use a tiltmeter” with zero explanation\n✓  Chain **instrument → physical sign → underground cause**\n✓  **Tiltmeter** → detects **flank bulge** → rising magma inflates chamber!' },
    { id: 't6', who: 'ryan', mood: 'happy',
      text: '**TRAP 6 · VAGUE PREP & NO NAMED PLACES**\n✗  Writing “people get ready” or claiming walls stop pyroclastic flows\n✓  Cite real names: **Mauna Loa**, **Merapi**, **Fuji**, **Iceland**, **Etna**\n✓  Name concrete prep: **exclusion zones, sabo dams, steep roofs, ash masks**!' },
  ];

  const tCards = traps.map((trp, idx) =>
    geo9Card(d.fg, trp.text, { w: 710, size: 21.5, stroke: GEO9.bad, tab: `TRAP ${idx + 1} OF 6`, tabCol: '#DC2626', boldFill: '#56D69B' })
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
    hkGs.forEach((g, i) => op(g, P(t, mid('hooks', 0.06 + i * 0.28), 0.24, pop)));
  };
});
