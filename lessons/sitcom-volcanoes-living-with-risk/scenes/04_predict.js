/* Scene 4: Monitoring & predicting eruptions.
   Earthquake vs Volcano prediction puzzle (Pinatubo 1991 & Merapi 2010 predicted days ahead) ->
   SHOWPIECE Part 1: Animated volcano with rising magma pulsing Seismometer waveform (harmonic tremors) & Tiltmeter + GPS/InSAR bulge ->
   SHOWPIECE Part 2: Rising SO2 Gas Spectrometer plume & infrared Thermal Camera / acidic crater lake ->
   Multi-sensor cross-check (preventing 'cry wolf' false alarms) ->
   48-hour observatory drill dashboard (5->180/hr tremors, 9 cm bulge, 3x SO2 -> RED WARNING EVACUATE!). */
scene('predict', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Earthquake vs Volcano Prediction Puzzle ('puzzle') */
  const puzP = geo9Compare(d.fg,
    { title: 'EARTHQUAKES (SUDDEN)', col: GEO9.bad,
      body: '• Fault stress builds silently deep underground\n• Rock snaps abruptly in **seconds**\n• **NO reliable short-term warning** days ahead!' },
    { title: 'VOLCANOES (DAYS AHEAD!)', col: GEO9.good,
      body: '• Rising magma forces upward over **days to weeks**\n• Leaves **4 measurable warning signs**!\n• **Pinatubo (1991)** & **Merapi (2010)** predicted in time!' },
    { w: 720 });

  /* 2 & 3. SHOWPIECE: Four-Sensor Volcano Monitoring Network ('seismotilt' + 'gastherm') */
  const monP = ep3Panel(d.fg, 710, 444, 'VOLCANO EARLY-WARNING NETWORK — S-T-G-T', GEO9.teal);
  // Central volcano cross-section
  E('rect', { x: -324, y: -140, width: 648, height: 332, rx: 14, fill: '#0A1C2E', stroke: '#334155', 'stroke-width': 2 }, monP);
  // Mountain silhouette + bulging dotted flank lines
  E('polygon', { points: '-148,176 -36,-44 36,-44 148,176', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, monP);
  const bulgeL = E('path', { d: 'M-112,102 Q-76,30 -36,-44', fill: 'none', stroke: '#F97316', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, monP);
  const bulgeR = E('path', { d: 'M112,102 Q76,30 36,-44', fill: 'none', stroke: '#F97316', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, monP);
  // Rising magma chamber & pipe
  const magChamber = E('ellipse', { cx: 0, cy: 150, rx: 52, ry: 22, fill: '#EF4444' }, monP);
  const magPipe = E('rect', { x: -11, y: -32, width: 22, height: 180, fill: '#EF4444' }, monP);
  T(monP, 0, 156, 'Rising magma', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // S — Seismometer card (bottom-right)
  const sBox = G(monP);
  E('rect', { x: 112, y: 12, width: 198, height: 126, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: GEO9.sky, 'stroke-width': 2.5 }, sBox);
  T(sBox, 211, 38, 'S · SEISMOMETER', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sBox, 211, 58, 'Harmonic tremors', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const waveTr = ep3WaveTrace(sBox, 174, 52, '#38BDF8'); tr(waveTr, 124, 98);
  E('line', { x1: 112, y1: 72, x2: 68, y2: 72, stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, sBox);
  const qRings = ep3QuakeRings(sBox, '#38BDF8', 30); tr(qRings, 54, 72);

  // T — Tiltmeter + GPS/InSAR card (bottom-left)
  const tBox = G(monP);
  E('rect', { x: -310, y: 12, width: 198, height: 126, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#F97316', 'stroke-width': 2.5 }, tBox);
  T(tBox, -211, 38, 'T · TILTMETER & GPS', { size: 15, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(tBox, -211, 60, 'Precision spirit level', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Animated spirit-level bubble bar
  const levelG = G(tBox); tr(levelG, -211, 86);
  E('rect', { x: -58, y: -11, width: 116, height: 22, rx: 11, fill: '#1E293B', stroke: '#FB923C', 'stroke-width': 2 }, levelG);
  const levelBub = E('circle', { cx: 0, cy: 0, r: 7, fill: '#FFE45C' }, levelG);
  T(tBox, -211, 121, 'Detects flank bulge (+InSAR)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('line', { x1: -112, y1: 72, x2: -82, y2: 72, stroke: '#F97316', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, tBox);

  // G — Gas Spectrometer (top-right)
  const gBox = G(monP);
  const so2Plume = E('path', { d: 'M6,-48 Q16,-92 48,-102 Q74,-108 108,-104', fill: 'none', stroke: '#FFE45C', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0.65 }, gBox);
  E('rect', { x: 112, y: -126, width: 198, height: 116, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: GEO9.gold, 'stroke-width': 2.5 }, gBox);
  T(gBox, 211, -98, 'G · GAS SENSOR', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gBox, 211, -72, 'SO₂ SPIKE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gBox, 211, -46, 'Lower pressure releases', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(gBox, 211, -26, 'sulphur dioxide from vents', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // T — Thermal Camera & Water Sensor (top-left)
  const thBox = G(monP);
  const heatGlow = E('circle', { cx: 0, cy: -48, r: 30, fill: glow('#FF6B35') }, thBox);
  E('rect', { x: -310, y: -126, width: 198, height: 116, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: GEO9.good, 'stroke-width': 2.5 }, thBox);
  T(thBox, -211, -98, 'T · THERMAL CAM', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(thBox, -211, -70, 'CRATER HEAT ↑', { size: 19, weight: 800, anchor: 'middle', fill: '#FF8A3D' });
  T(thBox, -211, -46, 'Infrared tracks hot rocks,', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(thBox, -211, -26, 'melting snow & acidic lakes', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: -112, y1: -66, x2: -24, y2: -50, stroke: '#56D69B', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, thBox);

  /* 4. Multi-Sensor Cross-Check ('multi') */
  const multP = geo9Card(d.fg,
    '**WHY COMBINE ALL FOUR S-T-G-T SENSORS?**\n•  No single signal is 100% foolproof on its own!\n•  Heavy rain can trigger minor landslides on a **seismometer**\n•  Or rising magma can **stall underground** without erupting\n•  Cross-checking **Shake + Tilt + Gas + Temp** stops false alarms so people **trust** evacuations!',
    { w: 710, size: 22.5, stroke: GEO9.gold, tab: 'FALSE-ALARM CHECK', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* 5. Worked Example: 48-Hour Observatory Drill ('drill') */
  const drillP = ep3Panel(d.fg, 710, 444, '48-HOUR OBSERVATORY DRILL — READ THE DATA!', GEO9.bad);
  const dCards = [
    ['SEISMOMETERS', '5 → 180 / hr', 'Harmonic tremors', '#38BDF8', -216],
    ['TILTMETERS / GPS', '+9 cm BULGE', 'Flank inflating', '#FB923C', 0],
    ['GAS SENSORS', '3× SO₂ FLUX', 'Shallow magma', '#FFE45C', 216],
  ];
  const dBoxes = dCards.map(([inst, val, sub, col, cx]) => {
    const g = G(drillP);
    E('rect', { x: cx - 100, y: -134, width: 200, height: 158, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, cx, -100, inst, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, -48, val, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, cx, -8, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  const verdict = G(drillP);
  E('rect', { x: -316, y: 50, width: 632, height: 138, rx: 16, fill: 'rgba(239,68,68,0.20)', stroke: GEO9.bad, 'stroke-width': 3 }, verdict);
  T(verdict, 0, 92, 'VERDICT: RAISE RED WARNING IMMEDIATELY!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(verdict, 0, 128, '1. Enforce strict EXCLUSION ZONE around cone & river valleys', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(verdict, 0, 160, '2. EVACUATE all residents to designated emergency shelters!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('seismotilt') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('gastherm') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('multi') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('drill') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'shock' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(monP, at('seismotilt') + 0.05, end('gastherm') + 0.2, 775, 385);
  d.pop(multP, at('multi') + 0.05, end('multi') + 0.2, 775, 385);
  d.pop(drillP, at('drill') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('seismotilt') && t <= end('gastherm') + 0.3) {
      // Rising magma pulse
      const swell = 0.96 + 0.08 * Math.sin(t * 4);
      attr(magChamber, 'rx', 52 * swell);
      attr(magPipe, 'opacity', (0.85 + 0.15 * Math.sin(t * 5)).toFixed(3));
      // Seismometer & tiltmeter active
      op(sBox, P(t, mid('seismotilt', 0.08), 0.25, pop));
      waveTr.upd(t, 0.85);
      qRings.upd(t, 0.9);
      const tP = P(t, mid('seismotilt', 0.48), 0.3, pop);
      op(tBox, tP);
      const tiltAng = 10 * Math.sin(t * 2.4) * tP;
      tr(levelG, -211, 86, 1, tiltAng);
      attr(levelBub, 'cx', tiltAng * 2.6);
      const bOp = (0.55 + 0.45 * Math.abs(Math.sin(t * 3))) * tP;
      bulgeL.style.opacity = bOp.toFixed(3);
      bulgeR.style.opacity = bOp.toFixed(3);
      // Gas & thermal active in gastherm
      const gP = P(t, mid('gastherm', 0.06), 0.25, pop);
      const thP = P(t, mid('gastherm', 0.50), 0.25, pop);
      op(gBox, gP);
      op(thBox, thP);
      so2Plume.style.opacity = (gP * (0.45 + 0.4 * Math.sin(t * 4.5))).toFixed(3);
      tr(heatGlow, 0, -48, 0.85 + 0.28 * Math.sin(t * 6));
    }
    if (t >= at('drill')) {
      dBoxes.forEach((b, i) => op(b, P(t, mid('drill', 0.08 + i * 0.16), 0.22, pop)));
      op(verdict, P(t, mid('drill', 0.62), 0.26, pop));
    }
  };
});
