/* Scene 6: Save yourself some marks.
   3 memory hooks (S-F-W-H, 11-9-40-18.5-235, B-E-H-A-G) +
   6 classic Year 9 Tsunami exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('stage', geo9StageBg(d.bg));
  d.add('room', geo9Room(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // Intro banner
  const cIntro = geo9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room G3 memory hooks for shoaling, Japan 2011 & HIC vs LIC\n•  **6** classic Year 9 Tsunami exam traps to dodge',
    { w: 705, size: 26, stroke: GEO9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep4Panel(d.fg, 710, 424, 'THREE MEMORY HOOKS FROM ROOM G3', GEO9.gold);
  const hkRows = [
    { y: -88, col: GEO9.sky, tag: 'S – F – W – H   (COASTAL SHOALING)', txt: 'Shallower seabed → Friction slows front → Wavelength shrinks → Height towers' },
    { y: 20,  col: GEO9.bad, tag: '11 – 9 – 40 – 18.5 – 235   (JAPAN 2011)', txt: '11 March 2011 · M9.0 · 40 m max wave · ~18,500 dead/missing · US$235B+' },
    { y: 128, col: GEO9.good, tag: 'B – E – H – A – G   (HIC vs LIC)', txt: 'Buildings · Economy ($ vs % GDP) · Healthcare & Warnings · Aid · Geography' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 40, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 8, h.tag, { size: 20, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 26, h.txt, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps from guide.ts
  const traps = [
    { id: 't1', who: 'plate', mood: 'shock',
      text: '**TRAP 1 · “TIDAL WAVE” & RETURNING AFTER WAVE 1**\n✗  Calling a tsunami a “tidal wave” or thinking it is safe after wave 1\n✓  Tides are driven by the **Moon’s gravity**, NOT submarine quakes!\n✓  Tsunamis arrive as a **wave train** — Wave 2 or 3 is often taller!' },
    { id: 't2', who: 'biome', mood: 'annoyed',
      text: '**TRAP 2 · FORGETTING SEABED FRICTION IN SHOALING**\n✗  Saying waves just grow taller near land without naming the cause\n✓  **Seabed friction** slows the front from ~800 to **30–50 km/h**\n✓  Wavelength compresses and trailing water piles up **10–40 m** high!' },
    { id: 't3', who: 'gauge', mood: 'shock',
      text: '**TRAP 3 · MIXING PRIMARY & SECONDARY IMPACTS**\n✗  Calling Fukushima meltdowns primary or blaming shaking for cracks\n✓  **Primary:** 40 m waves, >90% drowning, **Sendai Airport** flooded\n✓  **Secondary:** **Fukushima** diesels flooded, **450,000** in snow, global auto delays!' },
    { id: 't4', who: 'ms_das', mood: 'annoyed',
      text: '**TRAP 4 · MIXING IMMEDIATE & LONG-TERM RESPONSES**\n✗  Putting 14 m seawalls as immediate or SDF troops as long-term\n✓  **Immediate (sec–weeks):** P-wave SMS alerts, **27 Shinkansen**, **100,000 SDF**\n✓  **Long-term (months–years):** **14 m seawalls**, hillside relocation, **S-net**!' },
    { id: 't5', who: 'gauge', mood: 'shock',
      text: '**TRAP 5 · TOTAL DOLLARS WITHOUT % OF GDP OR HAZARD**\n✗  Quoting only **$235B vs $5B** or saying Japan was poorly prepared\n✓  Always pair **% of GDP**: Japan **~4%** vs Nepal **~25%** (>6× deeper shock)!\n✓  Always weigh **physical hazard**: **M9.0 + 40 m tsunami** vs **M7.8 inland**!' },
    { id: 't6', who: 'ryan', mood: 'happy',
      text: '**TRAP 6 · SPEED UNITS & ONE-SIDED SEAWALL VERDICTS**\n✗  Forgetting **× 3.6** or **× 60**, or giving a one-sided seawall answer\n✓  Convert cleanly: **m/s × 3.6 = km/h** · **hours × 60 = minutes**!\n✓  Weigh **14 m seawalls**: blocks moderate waves vs cost, views, tourism & false security!' },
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
    hkGs.forEach((g, i) => op(g, P(t, mid('hooks', 0.08 + i * 0.28), 0.24, pop)));
  };
});
