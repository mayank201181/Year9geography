/* Scene 6: Save yourself some marks.
   3 memory hooks (A-A-U-S, L-I-N-D, M-R-U) +
   7 classic Year 9 Resource Security exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('stage', geo9StageBg(d.bg));
  d.add('room', geo9Room(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // Intro banner
  const cIntro = geo9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room G3 memory hooks for Food, Taps & NEWater\n•  **7** classic Year 9 Resource Security exam traps to dodge',
    { w: 705, size: 25, stroke: GEO9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep7Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM G3', GEO9.gold);
  const hkRows = [
    { y: -90, col: GEO9.good, tag: 'A – A – U – S   (FAO FOOD SECURITY)', txt: 'Availability · Access · Utilisation · Stability' },
    { y: 20, col: GEO9.sky, tag: 'L – I – N – D   (SINGAPORE’S FOUR TAPS)', txt: 'Local Catchment · Imported (Johor) · NEWater · Desalination' },
    { y: 130, col: GEO9.gold, tag: 'M – R – U   (NEWATER: “M-R-U CLEAN?”)', txt: 'Microfiltration → Reverse Osmosis → Ultraviolet (UV) Disinfection' },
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
      text: '**TRAP 1 · PER-CAPITA vs TOTAL & RECYCLING MYTH**\n✗  Confusing total national footprint with per-capita footprint\n✓  India = **1.2 gha/person** vs Singapore **5.9** / USA **8.1**\n✓  **Circular economy** prioritises **reduce, repair & reuse** before recycling!' },
    { id: 't2', who: 'biome', mood: 'annoyed',
      text: '**TRAP 2 · FOOD MILES ≠ TOTAL CARBON FOOTPRINT**\n✗  Claiming local food always has lower emissions than imports\n✓  Food miles = distance ONLY (**~6%–10%** of food emissions)\n✓  **Beef (~60 kg CO₂e)** & glasshouses dominate — EXCEPT **air freight (~50× ship)**!' },
    { id: 't3', who: 'plate', mood: 'shock',
      text: '**TRAP 3 · “2.5% FRESHWATER IS ALL DRINKABLE”**\n✗  Writing that 2.5% of Earth’s water is accessible drinking water\n✓  **~69%** is frozen in glaciers & **~30%** lies underground in aquifers\n✓  **Less than 1%** (**~0.3%**) is readily accessible in surface rivers & lakes!' },
    { id: 't4', who: 'ms_das', mood: 'annoyed',
      text: '**TRAP 4 · “WATER SCARCITY ONLY HITS DESERTS”**\n✗  Mixing up physical and economic water scarcity on world maps\n✓  **Physical**: rain missing (arid **Qatar <80 mm**, MENA)\n✓  **Economic**: pipes & funding missing (wet **DRC >1,500 mm**, Sub-Saharan Africa)!' },
    { id: 't5', who: 'gauge', mood: 'neutral',
      text: '**TRAP 5 · “SINGAPORE IS WATER-STRESSED FROM LOW RAIN”**\n✗  Claiming Singapore has a dry climate with little rain\n✓  Singapore gets **~2,400 mm/year** (~4× London!)\n✓  Bottleneck = tiny **~735 km²** area, **~6M** people & no lakes/aquifers!' },
    { id: 't6', who: 'biome', mood: 'annoyed',
      text: '**TRAP 6 · NEWATER ORDER & DESALINATION DOWNSIDES**\n✗  Saying NEWater comes straight from toilets or mixing stage order\n✓  Exact order: **Microfiltration → Reverse Osmosis → UV (M-R-U)**\n✓  Desalination is drought-proof BUT **energy-intensive** + salty **brine**!' },
    { id: 't7', who: 'ryan', mood: 'happy',
      text: '**TRAP 7 · FORGETTING DEMAND-SIDE WATER CONSERVATION**\n✗  Listing ONLY Singapore’s Four National Taps (supply side)\n✓  ALWAYS pair with **demand-side**: tariffs, **Water Conservation Tax**,\n    **WELS** ticks, smart meters & **130 L/person/day** 2030 target!' },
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
