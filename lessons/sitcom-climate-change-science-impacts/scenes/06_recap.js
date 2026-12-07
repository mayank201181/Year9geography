/* Scene 6: Save yourself some marks.
   3 memory hooks (SW-In/LW-Trap, M-S-V vs F-A-D, T-E-A) +
   6 classic Year 9 Climate Change exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('stage', geo9StageBg(d.bg));
  d.add('room', geo9Room(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // Intro banner
  const cIntro = geo9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room G3 memory hooks for greenhouse physics, causes & graphs\n•  **6** classic Year 9 Climate Change exam traps to dodge',
    { w: 705, size: 25, stroke: GEO9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep5Panel(d.fg, 710, 434, 'THREE MEMORY HOOKS FROM ROOM G3', GEO9.gold);
  const hkRows = [
    { y: -90, col: GEO9.sky, tag: 'SW – IN,  LW – TRAP   (GREENHOUSE PHYSICS)', txt: 'Short-wave solar radiation enters · Long-wave IR heat is absorbed & re-emitted' },
    { y: 18,  col: '#F97316', tag: 'M – S – V   vs   F – A – D   (CAUSES)', txt: 'Natural: Milankovitch, Solar, Volcanoes · Human: Fossil fuels, Ag, Deforestation' },
    { y: 126, col: GEO9.good, tag: 'T – E – A   (CLIMATE GRAPHS)', txt: 'Trend (overall pace) · Evidence (2 values + years/units) · Anomaly (dips/spikes)' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 42, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 8, h.tag, { size: 19.5, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 24, h.txt, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'biome', mood: 'shock',
      text: '**TRAP 1 · OZONE HOLE & “ALL GREENHOUSE IS BAD”**\n✗  Blaming the ozone hole or calling the natural greenhouse effect bad\n✓  **Ozone depletion** = CFCs letting in UV (completely separate!)\n✓  **Natural** greenhouse (+15 °C) is vital; human **enhanced** warming is the danger!' },
    { id: 't2', who: 'ms_das', mood: 'annoyed',
      text: '**TRAP 2 · VAGUE “TRAPS SUNLIGHT” WORDING**\n✗  Writing only “greenhouse gases trap the Sun’s rays”\n✓  Incoming **short-wave solar radiation** passes freely through air\n✓  GHGs absorb & re-emit outgoing **long-wave infrared (IR) heat**!' },
    { id: 't3', who: 'plate', mood: 'shock',
      text: '**TRAP 3 · SEA-LEVEL RISE & FLOATING SEA ICE**\n✗  Writing only “melting ice” or blaming floating Arctic sea ice\n✓  Name BOTH: **thermal expansion** AND **melting land ice**!\n✓  Floating sea ice already displaces its own mass (no direct rise)!' },
    { id: 't4', who: 'biome', mood: 'annoyed',
      text: '**TRAP 4 · “GOOD” FEEDBACK & BLEACHING vs ACID**\n✗  Calling positive feedback “good” or mixing bleaching & acidification\n✓  **Positive feedback** = **self-amplifying** spiral (ice–albedo, permafrost)\n✓  **Bleaching** = heat stress (+1–2 °C) · **Acidification** = dissolved CO₂ (pH)!' },
    { id: 't5', who: 'plate', mood: 'shock',
      text: '**TRAP 5 · WEATHER vs CLIMATE & VOLCANOES**\n✗  Using one cold week against warming or blaming volcanic CO₂\n✓  **Weather** = hours–days · **Climate** = **30-year** average trend\n✓  Big **volcanoes** cool Earth short-term (SO₂ aerosols) & emit **<1%** human CO₂!' },
    { id: 't6', who: 'gauge', mood: 'happy',
      text: '**TRAP 6 · PERCENTAGE MATH & GENERIC PLACES**\n✗  Dividing by the new number or writing “people lose homes”\n✓  Always divide change by the **ORIGINAL** value (e.g. 140 ÷ **280** = 50%)\n✓  Quote exact places: **Maldives 80% <1 m**, **Bangladesh**, **Sahel**, **Singapore 30% <5 m**!' },
  ];

  const tCards = traps.map((trp, idx) =>
    geo9Card(d.fg, trp.text, { w: 710, size: 21, stroke: GEO9.bad, tab: `TRAP ${idx + 1} OF 6`, tabCol: '#DC2626', boldFill: '#56D69B' })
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
    hkGs.forEach((g, i) => op(g, P(t, mid('hooks', 0.06 + i * 0.28), 0.25, pop)));
  };
});
