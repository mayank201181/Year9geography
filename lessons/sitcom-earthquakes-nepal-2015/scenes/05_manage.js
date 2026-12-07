/* Scene 5: Reducing earthquake risk — Predict, Protect & Prepare.
   Volcano vs Earthquake warning puzzle (Japan 11 March 2011) ->
   1. PREDICT (limited: seismic gaps & weak precursors) ->
   SHOWPIECE: Earthquake Early Warning P-wave vs S-wave race (J-Alert + 27 Shinkansen trains, DETECTION != PREDICTION!) ->
   EEW Worked Math (210 km -> 60s vs 35s -> 25s city gap / 60s epicentre sensor) ->
   SHOWPIECE 2: 2. PROTECT animated aseismic skyscraper (base isolation, steel cross-bracing, Taipei 101 660-tonne damper) ->
   Extra Protect features (bedrock piles, shatterproof glass, auto gas shut-off, open parks) ->
   Appropriate LIC retrofits (timber ring-beams, lightweight roofs) ->
   3. PREPARE (Drop-Cover-Hold On, 1 Sept Japan day, 72-hr kit, bolted shelves) -> 6-mark verdict. */
scene('manage', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle ('puzzle') */
  const puzP = geo9Compare(d.fg,
    { title: 'VOLCANOES (WARNABLE)', col: GEO9.good,
      body: 'Rising magma bulges slopes, releases gas & triggers tremors **days or weeks** before erupting!' },
    { title: 'EARTHQUAKES (SUDDEN)', col: GEO9.bad,
      body: 'Buried fault rock builds hidden stress and snaps in **milliseconds** — even Japan could NOT predict **11 March 2011 (M9.0, 2:46 pm)**!' },
    { w: 720 });

  /* 2. 1. PREDICT — Limited ('predict') */
  const preP = geo9Steps(d.fg, '1. PREDICT — MONITORING & PROBABILITIES ONLY', [
    ['GOLDEN RULE', 'Exact date, time, size & place = **IMPOSSIBLE**!'],
    ['SEISMIC GAPS', 'Locked faults (W. Nepal, S. San Andreas) → **30-yr %**'],
    ['PRECURSORS', 'Foreshocks, GPS crustal strain & radon (unreliable)'],
    ['VERDICT', 'Useful for risk maps — **NOT** day-by-day alarms!'],
  ], { w: 730, stroke: GEO9.gold });

  /* 3. SHOWPIECE: Earthquake Early Warning (EEW) P-wave vs S-wave Race ('eew') */
  const eewP = ep2Panel(d.fg, 710, 444, 'EARTHQUAKE EARLY WARNING (EEW) — J-ALERT', GEO9.sky);
  // Fault on left, City + Shinkansen on right
  E('rect', { x: -312, y: -116, width: 624, height: 186, rx: 14, fill: '#0B1D2C', stroke: '#38BDF8', 'stroke-width': 2 }, eewP);
  const fDot = ep2QuakeRings(eewP, '#EF4444', 32); tr(fDot, -258, -22);
  T(eewP, -258, 34, 'RUPTURE', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // City silhouette on right
  E('rect', { x: 226, y: -76, width: 22, height: 74, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, eewP);
  E('rect', { x: 254, y: -58, width: 24, height: 56, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, eewP);
  T(eewP, 250, 22, 'CITY +', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eewP, 250, 42, '27 TRAINS', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated P-wave bar & S-wave bar
  E('line', { x1: -222, y1: -56, x2: 214, y2: -56, stroke: 'rgba(56,189,248,0.22)', 'stroke-width': 10, 'stroke-linecap': 'round' }, eewP);
  const pLine = E('line', { x1: -222, y1: -56, x2: -222, y2: -56, stroke: '#38BDF8', 'stroke-width': 10, 'stroke-linecap': 'round' }, eewP);
  T(eewP, -4, -76, 'Fast P-waves (6.0 km/s) → radio SMS alert!', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  E('line', { x1: -222, y1: -4, x2: 214, y2: -4, stroke: 'rgba(239,68,68,0.22)', 'stroke-width': 10, 'stroke-linecap': 'round' }, eewP);
  const sLine = E('line', { x1: -222, y1: -4, x2: -222, y2: -4, stroke: '#EF4444', 'stroke-width': 10, 'stroke-linecap': 'round' }, eewP);
  T(eewP, -4, 24, 'Slower destructive S-waves (3.5 km/s)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -312, y: 88, width: 624, height: 102, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, eewP);
  T(eewP, 0, 124, 'Gives 5–60 seconds warning — braked 27 Shinkansen trains in 2011!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eewP, 0, 158, 'EXAM RULE: Real-time DETECTION AFTER rupture — NOT prediction!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const detStamp = geo9Stamp(d.fg, 'NOT PREDICTION!', '#F5B731');

  /* 4. EEW Worked Math ('eewmath') */
  const emP = geo9Steps(d.fg, 'WORKED MATH: P-WAVE EARLY WARNING (210 km)', [
    ['S-WAVES', '210 km ÷ 3.5 km/s  =  **60 seconds** to arrive'],
    ['P-WAVES', '210 km ÷ 6.0 km/s  =  **35 seconds** to arrive'],
    ['CITY GAP', '60 s − 35 s  =  **25 seconds** warning at the city!'],
    ['EPICENTRE', 'Sensor right at epicentre gives up to **60 seconds**!'],
  ], { w: 730, stroke: GEO9.emerald });

  /* 5. SHOWPIECE 2: 2. PROTECT — Aseismic Skyscraper Cutaway ('protect1') */
  const pr1P = ep2Panel(d.fg, 710, 444, '2. PROTECT — ASEISMIC ENGINEERING (FLEX, DON’T SNAP!)', GEO9.teal);
  const skyB = ep2Building(pr1P, 'aseismic'); tr(skyB, -168, 34, 1.48);
  // Right callout rows for the 3 star features
  const feats = [
    ['BASE ISOLATION', 'Rubber-and-lead shock pads decouple building from shaking ground', '#38BDF8'],
    ['STEEL CROSS-BRACING', 'Diagonal X-frames lock walls into rigid triangles against shear', '#F5B731'],
    ['TUNED MASS DAMPER', 'Taipei 101’s 660-tonne pendulum cuts sway up to 40%!', '#56D69B'],
  ];
  feats.forEach(([hd, desc, col], i) => {
    const y = -114 + i * 100;
    E('rect', { x: -24, y, width: 344, height: 84, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, pr1P);
    T(pr1P, -6, y + 30, hd, { size: 17.5, weight: 800, fill: col });
    const wrapL = geo9Wrap(desc, 15.5, 312, FB, 700);
    wrapL.forEach((ln, k) => T(pr1P, -6, y + 54 + k * 21, ln, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB }));
  });

  /* 6. Extra Protect Features ('protect2') */
  const pr2P = geo9Steps(d.fg, 'MORE PROTECT FEATURES & LAND-USE PLANNING', [
    ['FOUNDATIONS', 'Deep piled foundations anchored into **solid bedrock**'],
    ['WINDOWS', '**Shatterproof laminated glass** stops falling shards'],
    ['FIRE SAFETY', '**Auto gas & electricity shut-off** stops secondary fires'],
    ['LAND USE', 'Wide **open evacuation parks** away from collapse zones'],
  ], { w: 730, stroke: GEO9.sky });

  /* 7. Appropriate Low-Cost LIC Technology ('lictech') */
  const licP = ep2Panel(d.fg, 710, 444, 'APPROPRIATE LOW-COST LIC RETROFITS (NEPAL)', GEO9.gold);
  const licHouse = ep2Building(licP, 'lic'); tr(licHouse, -172, 30, 1.48);
  E('rect', { x: -24, y: -116, width: 344, height: 292, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: GEO9.gold, 'stroke-width': 2.5 }, licP);
  T(licP, 148, -82, 'SAVES MOST LIVES PER DOLLAR!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const licItems = [
    '• Horizontal timber / concrete',
    '  ring-beams tie walls together',
    '• Lightweight corrugated tin',
    '  roofs replace heavy stone',
    '• Bamboo / wire-mesh wall',
    '  reinforcement + mason training',
    '✗ Never suggest $50M dampers',
    '  for rural Nepalese villages!',
  ];
  licItems.forEach((ln, i) => {
    T(licP, -6, -42 + i * 27, ln, { size: 16, weight: 700, fill: i >= 6 ? '#FCA5A5' : '#FFFFFF', font: FB });
  });

  /* 8. 3. PREPARE ('prepare') */
  const prpP = geo9Steps(d.fg, '3. PREPARE — DRILLS, KITS & HOME SAFETY', [
    ['DRILLS', '**Drop, Cover, Hold On!** (Japan **1 Sept** annual day)'],
    ['72-HR KIT', 'Water, food, torch, **whistle**, radio, first-aid, IDs'],
    ['HOME PREP', 'Bolt heavy bookcases & water heaters to walls'],
    ['COMMUNITY', 'Family meeting points & local first-aid teams'],
  ], { w: 730, stroke: GEO9.good });

  /* 9. 6-Mark Evaluation Verdict ('eval') */
  const evC = geo9Card(d.fg,
    '**SIX-MARK EVALUATION VERDICT (THE 3 Ps):**\n•  Exact **Predict** is impossible (only probabilities & P-wave EEW)\n•  **Protect** (aseismic design) + **Prepare** (drills & kits) save far more lives!\n•  Match tech to wealth: **base isolation/dampers** (HIC) vs **timber ring-beams** (LIC)!',
    { w: 710, size: 21.5, stroke: GEO9.good, tab: '6-MARK ESSAY KEY', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('predict') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'deadpan' } } })
    .shot(at('eew') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('eewmath') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('protect1') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('protect2') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('lictech') - 0.05, { set: 'stage', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('prepare') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.18, 775, 385);
  d.pop(preP, at('predict') + 0.05, end('predict') + 0.18, 775, 385);
  d.pop(eewP, at('eew') + 0.05, end('eew') + 0.18, 775, 385);
  d.pop(emP, at('eewmath') + 0.05, end('eewmath') + 0.18, 775, 385);
  d.pop(pr1P, at('protect1') + 0.05, end('protect1') + 0.18, 775, 385);
  d.pop(pr2P, at('protect2') + 0.05, end('protect2') + 0.18, 775, 385);
  d.pop(licP, at('lictech') + 0.05, end('lictech') + 0.18, 775, 385);
  d.pop(prpP, at('prepare') + 0.05, end('prepare') + 0.18, 775, 385);
  d.pop(evC, at('eval') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    preP.step(P(t, mid('predict', 0.06), 0.2, linear) + P(t, mid('predict', 0.30), 0.2, linear) + P(t, mid('predict', 0.56), 0.2, linear) + P(t, mid('predict', 0.78), 0.2, linear));
    if (t >= at('eew') && t <= end('eew') + 0.3) {
      fDot.upd(t, 0.9);
      const pw = P(t, mid('eew', 0.14), 1.8, linear);
      const sw = P(t, mid('eew', 0.14), 3.1, linear);
      attr(pLine, 'x2', lerp(-222, 214, pw));
      attr(sLine, 'x2', lerp(-222, 214, sw));
      const dOn = t >= mid('eew', 0.72) && t < end('eew') + 0.15;
      op(detStamp, dOn ? 1 : 0);
      if (dOn) { tr(detStamp, 985, 252, 0.33); detStamp.set(P(t, mid('eew', 0.72), 0.28, linear)); }
    } else {
      op(detStamp, 0);
    }
    emP.step(P(t, mid('eewmath', 0.06), 0.2, linear) + P(t, mid('eewmath', 0.30), 0.2, linear) + P(t, mid('eewmath', 0.54), 0.2, linear) + P(t, mid('eewmath', 0.76), 0.2, linear));
    if (t >= at('protect1') && t <= end('protect1') + 0.3) {
      skyB.upd(t, 0.85);
    }
    pr2P.step(P(t, mid('protect2', 0.06), 0.2, linear) + P(t, mid('protect2', 0.28), 0.2, linear) + P(t, mid('protect2', 0.52), 0.2, linear) + P(t, mid('protect2', 0.76), 0.2, linear));
    if (t >= at('lictech') && t <= end('lictech') + 0.3) {
      licHouse.upd(t, 0.75);
    }
    prpP.step(P(t, mid('prepare', 0.06), 0.2, linear) + P(t, mid('prepare', 0.28), 0.2, linear) + P(t, mid('prepare', 0.54), 0.2, linear) + P(t, mid('prepare', 0.76), 0.2, linear));
  };
});
