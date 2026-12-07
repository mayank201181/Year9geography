/* Scene 6: Save yourself some marks.
   4 memory hooks (I-O-M-C, B-O-D vs G-C-B, C-D Erupts / C-C Shakes Only, T-E-A) +
   6 classic Year 9 Geography exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('stage', geo9StageBg(d.bg));
  d.add('room', geo9Room(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // Intro banner
  const cIntro = geo9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **4** Room G3 memory hooks for Earth’s layers, margins & maps\n•  **6** classic Year 9 Plate Tectonics exam traps to dodge',
    { w: 705, size: 26, stroke: GEO9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 4 Memory Hooks panel
  const hooksG = ep1Panel(d.fg, 710, 444, 'FOUR MEMORY HOOKS FROM ROOM G3', GEO9.gold);
  const hkRows = [
    { y: -110, col: GEO9.gold, tag: 'I – O – M – C   (EARTH’S 4 LAYERS)', txt: 'Inner solid · Outer liquid · Mantle warm toffee · Crust brittle' },
    { y: -22, col: GEO9.sky, tag: 'B – O – D  vs  G – C – B   (CRUSTS)', txt: 'Basalt-Oceanic-Dense (3.0) sinks · Granite-Continental-Buoyant (2.7) stays' },
    { y: 66, col: '#F97316', tag: 'C – D ERUPTS,  C – C SHAKES ONLY', txt: 'Constructive & Destructive = volcanoes · Conservative & Collision = NO volcanoes' },
    { y: 154, col: GEO9.good, tag: 'T – E – A   (GLOBAL HAZARD MAPS)', txt: 'Trend (linear belts) · Evidence (Ring of Fire) · Anomaly (Hawaii hotspot)' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 34, width: 648, height: 74, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 6, h.tag, { size: 19, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 22, h.txt, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'biome', mood: 'shock',
      text: '**TRAP 1 · “LIQUID MANTLE & LIQUID INNER CORE”**\n✗  Calling the mantle liquid lava or saying the inner core melted\n✓  Mantle = mostly **solid silicate rock** (warm toffee)\n✓  **Inner core = solid** (crushing pressure); ONLY **outer core** is liquid!' },
    { id: 't2', who: 'plate', mood: 'annoyed',
      text: '**TRAP 2 · THICKNESS vs DENSITY & LITHOSPHERE**\n✗  Saying thick continental crust sinks, or mixing up crust/mantle names\n✓  **Oceanic crust** sinks because it is **denser** (**3.0 vs 2.7 g/cm³**)\n✓  Rigid **lithosphere** plates move over the ductile **asthenosphere**!' },
    { id: 't3', who: 'plate', mood: 'shock',
      text: '**TRAP 3 · DESTRUCTIVE vs COLLISION & CONSERVATIVE**\n✗  Putting volcanoes on the Himalayas or thinking transform = opposite only\n✓  **Destructive** (Andes) = trench + volcanoes · **Collision** (Himalayas) = NO volcanoes\n✓  Conservative plates can move in the **same direction at different speeds**!' },
    { id: 't4', who: 'ms_das', mood: 'annoyed',
      text: '**TRAP 4 · “PLATES RUB” & ICELAND VOLCANO TYPE**\n✗  Writing only “plates rub” or calling Iceland explosive composite\n✓  Earthquakes: **friction → pressure build-up → sudden seismic waves**\n✓  **Iceland** (constructive) erupts runny basaltic **shield** volcanoes!' },
    { id: 't5', who: 'gauge', mood: 'shock',
      text: '**TRAP 5 · MISSING ANOMALIES & VAGUE PLACES**\n✗  Forgetting **Hawaii** in T-E-A or writing just “America”\n✓  Always include **Trend + Evidence + Anomaly** (Hawaii hotspot!)\n✓  Cite exact names: **San Andreas Fault**, **Nazca–South American**, **Indian–Eurasian**!' },
    { id: 't6', who: 'ryan', mood: 'happy',
      text: '**TRAP 6 · UNIT CONVERSIONS & MOVING HOTSPOTS**\n✗  Dropping zeroes in cm→km or claiming hotspots move under plates\n✓  **1 km = 100,000 cm**, so **1 cm/yr × 1 Myr = 10 km**!\n✓  The **mantle plume stays stationary** while the plate drifts over it!' },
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
    hkGs.forEach((g, i) => op(g, P(t, mid('hooks', 0.06 + i * 0.22), 0.24, pop)));
  };
});
