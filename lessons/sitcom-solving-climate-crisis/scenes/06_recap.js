/* Scene 6: Save yourself some marks.
   3 memory hooks (M=Cause/A=Aftermath, P-A-R-I-S, C-E-R-S + Green Economy) +
   7 classic Year 9 Climate Solutions exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('stage', geo9StageBg(d.bg));
  d.add('room', geo9Room(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // Intro banner
  const cIntro = geo9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room G3 memory hooks for Mitigation, Paris & Singapore\n•  **7** classic Year 9 Climate Solutions exam traps to dodge',
    { w: 705, size: 25.5, stroke: GEO9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep6Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM G3', GEO9.gold);
  const hkRows = [
    { y: -90, col: GEO9.good, tag: 'M = CAUSE (MAKE LESS GAS)  ·  A = AFTERMATH (ADJUST)', txt: 'Mitigation cuts/removes GHGs · Adaptation copes with impacts!' },
    { y: 20, col: GEO9.sky, tag: 'P – A – R – I – S   (COP21 · 2015)', txt: 'Pledges (NDCs) · Aiming 1.5/<2 °C · Ratchet 5 yrs · Int. Finance · Shared commons' },
    { y: 130, col: GEO9.gold, tag: 'C – E – R – S   (+ GREEN ECONOMY)', txt: 'City in Nature · Energy Reset · Resilient Future · Sustainable Living' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 40, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 6, h.tag, { size: 18, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 26, h.txt, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 7 Exam Traps
  const traps = [
    { id: 't1', who: 'biome', mood: 'shock',
      text: '**TRAP 1 · CALLING SEA WALLS “MITIGATION”**\n✗  Labelling sea walls, barriers or polders as mitigation\n✓  They are **adaptation** (reduce harm without cutting GHGs)\n✓  **Mangroves & urban trees** are rare win–wins doing **BOTH**!' },
    { id: 't2', who: 'plate', mood: 'annoyed',
      text: '**TRAP 2 · “STOP CO₂ TODAY = INSTANT COOLING”**\n✗  Assuming sea levels & temperatures drop immediately at zero emissions\n✓  Existing **CO₂ lingers for centuries** & deep oceans keep expanding\n✓  Humanity MUST pursue **mitigation AND adaptation** together!' },
    { id: 't3', who: 'gauge', mood: 'shock',
      text: '**TRAP 3 · “PARIS FINES COUNTRIES & STOPS AT 1.5 °C”**\n✗  Writing that Paris legally fines nations or guarantees 1.5 °C\n✓  Exact wording: **well below 2 °C, aiming for 1.5 °C** via voluntary **NDCs**\n✓  Cite **NO legal fines** AND the **~2.5–2.7 °C ambition gap**!' },
    { id: 't4', who: 'biome', mood: 'annoyed',
      text: '**TRAP 4 · ONE-SIDED EVALUATION & TREE-ONLY MYTH**\n✗  Claiming trees alone cancel **~37 billion tonnes** of annual CO₂\n✓  Always give **ONE strength + ONE limitation** (solar intermittency, nuclear cost/waste, expensive CCS, wildfire risk)!' },
    { id: 't5', who: 'plate', mood: 'neutral',
      text: '**TRAP 5 · BLURRING HARD vs SOFT COASTAL ENGINEERING**\n✗  Grouping all flood defences together without naming the type\n✓  **Hard**: sea walls, Marina Barrage, polders (**Pulau Tekong**)\n✓  **Soft**: **mangroves** (50–70% wave cut), rain gardens, managed retreat!' },
    { id: 't6', who: 'ms_das', mood: 'annoyed',
      text: '**TRAP 6 · VAGUE SINGAPORE ANSWERS & HYDRO MYTH**\n✗  Writing “plant some trees” or claiming SG can build hydro dams\n✓  Cite **alternative-energy disadvantaged** (~735 km², low winds)\n✓  Quote **1M trees, ≥2 GWp solar, Tengeh, 60k chargers, 360 km MRT, −30% waste, ~800 ha Long Island**!' },
    { id: 't7', who: 'ryan', mood: 'happy',
      text: '**TRAP 7 · NDC CUT vs CAP & ONE-SIDED ACTION ESSAYS**\n✗  Giving the cut (**84 Mt**) instead of the **2030 target cap (156 Mt)**\n✓  Cap = Baseline × (1 − % cut) — check **65% × 240 = 156 Mt**!\n✓  PEEL judgement: **systemic (primary)** + **individual (vital support)**!' },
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
