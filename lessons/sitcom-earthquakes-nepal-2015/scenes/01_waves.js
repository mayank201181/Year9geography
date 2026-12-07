/* Scene 1: Stick-slip faults, focus & seismic waves.
   Geographer saying -> SHOWPIECE animated 4-step stick-slip fault rupture ->
   P-waves (fast push-pull, solids & liquids) -> S-waves (side-to-side, solids only) & surface waves ->
   Focus (hypocentre) vs Epicentre cutaway -> F/E mnemonic ->
   SHOWPIECE 2 Shallow (<70 km) vs Deep (>300 km) focus attenuation -> Ryan wrap. */
scene('waves', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Geographer Quote ('quote') */
  const qCard = geo9Card(d.fg,
    '“Earthquakes don’t kill people;\n**collapsing buildings** do.”\n\nHuman choices turn a tectonic tremor into a survivable shock — or a disaster.',
    { w: 700, size: 26, stroke: GEO9.gold, tab: 'GEOGRAPHER RULE', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* 2. SHOWPIECE: Stick-Slip 4-Step Cycle ('stickslip') */
  const ssP = ep2Panel(d.fg, 710, 444, 'THE FOUR-STEP STICK-SLIP CYCLE (ALL 4 MARGINS)', GEO9.bad);
  // Two jagged tectonic slabs across a diagonal fault
  const slabL = G(ssP), slabR = G(ssP);
  E('path', { d: 'M-300,-116 L-24,-116 L-8,-76 L-26,-38 L-6,0 L-22,40 L-300,40 Z', fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, slabL);
  T(slabL, -162, -32, 'PLATE A', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('path', { d: 'M24,-116 L300,-116 L300,40 L22,40 L8,0 L28,-38 L10,-76 Z', fill: '#3F2718', stroke: '#F59E0B', 'stroke-width': 3 }, slabR);
  T(slabR, 162, -32, 'PLATE B', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  const ssRings = ep2QuakeRings(ssP, '#FF6B6B', 80); tr(ssRings, 0, -38);
  // Strain meter bar
  const strainM = meter(ssP, { w: 460, h: 24, color: '#EF4444', label: 'ELASTIC STRAIN STORED AT LOCKED FAULT', labelSize: 18 });
  tr(strainM, -230, 102);
  // 4 step chips along bottom
  const ssChips = ['1. Move', '2. Friction Locks', '3. Pressure Builds', '4. Sudden Snap!'].map((txt, i) => {
    const ch = chip(ssP, txt, { size: 16.5, fill: 'rgba(15,23,42,0.92)', stroke: i === 3 ? '#EF4444' : GEO9.gold, sw: 2.5, color: '#FFFFFF', padX: 11 });
    tr(ch, -236 + i * 158, 174);
    return ch;
  });

  /* 3. P-Waves ('pwaves') */
  const pwP = ep2Panel(d.fg, 710, 424, 'P-WAVES (PRIMARY) — FAST PUSH-PULL', GEO9.sky);
  // Solids + Liquids bar
  E('rect', { x: -310, y: -120, width: 300, height: 146, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pwP);
  T(pwP, -160, -90, 'SOLID ROCK ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 10, y: -120, width: 300, height: 146, rx: 12, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.5 }, pwP);
  T(pwP, 160, -90, 'LIQUID CORE ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Longitudinal compression dots moving left-to-right across both zones
  const pDots = [];
  for (let i = 0; i < 18; i++) {
    pDots.push(E('circle', { cx: -280 + i * 33, cy: -34, r: 9, fill: ball('#38BDF8', '#0369A1') }, pwP));
  }
  arrow(pwP, -110, 16, 110, 16, { color: '#FFE45C', width: 5, head: 13 });
  T(pwP, 0, -4, 'Push ↔ Pull (Compressional)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -310, y: 52, width: 620, height: 120, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.sky, 'stroke-width': 2 }, pwP);
  T(pwP, 0, 90, 'Fastest seismic wave:  ~6 km/s — arrives FIRST!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pwP, 0, 126, 'Travels through BOTH solids AND liquids!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pwP, 0, 154, '(Used by Earthquake Early Warning sensors to flash alerts!)', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* 4. S-Waves & Surface Waves ('swaves') */
  const swP = ep2Panel(d.fg, 710, 444, 'S-WAVES (SOLIDS ONLY) & ROLLING SURFACE WAVES', GEO9.bad);
  // Top: S-wave transverse hitting liquid wall
  E('rect', { x: -316, y: -136, width: 416, height: 144, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, swP);
  T(swP, -108, -108, 'S-WAVES (~3.5 km/s) · Side-to-Side · SOLIDS ONLY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sWave = sineWave(swP, { w: 380, amp: 28, wl: 95, color: '#F5B731', width: 5 }); tr(sWave, -298, -50);
  E('rect', { x: 112, y: -136, width: 204, height: 144, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, swP);
  T(swP, 214, -84, 'LIQUID', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(swP, 214, -52, 'BLOCKED! ✗', { size: 20, weight: 800, anchor: 'middle', fill: '#EF4444' });
  T(swP, 214, -18, 'S-waves cannot', { size: 15, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  T(swP, 214, 0, 'pass liquids', { size: 15, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Bottom: Surface waves collapsing building
  E('rect', { x: -316, y: 24, width: 632, height: 168, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, swP);
  T(swP, -110, 62, 'ROLLING SURFACE WAVES', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const surfW = sineWave(swP, { w: 340, amp: 18, wl: 85, color: '#FF6B6B', width: 5.5 }); tr(surfW, -290, 114);
  T(swP, -110, 168, 'Slowest — cause the WORST building collapse!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const swBldg = ep2Building(swP, 'rigid'); tr(swBldg, 210, 104, 0.66);

  /* 5. Focus vs Epicentre ('focusepi') */
  const feP = ep2Panel(d.fg, 710, 440, 'FOCUS (HYPOCENTRE) vs EPICENTRE', GEO9.teal);
  // Cross-section block
  E('rect', { x: -312, y: -62, width: 624, height: 214, rx: 10, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2.5 }, feP);
  E('rect', { x: -312, y: -62, width: 624, height: 18, rx: 4, fill: '#15803D' }, feP);
  E('line', { x1: -312, y1: -62, x2: 312, y2: -62, stroke: '#56D69B', 'stroke-width': 3.5 }, feP);
  // Diagonal fault plane
  E('line', { x1: -140, y1: 148, x2: 88, y2: -62, stroke: '#F59E0B', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, feP);
  T(feP, -155, 134, 'Fault Line', { size: 17, weight: 800, anchor: 'end', fill: '#FDE68A' });
  // Vertical line from Focus to Epicentre
  E('line', { x1: -26, y1: -62, x2: -26, y2: 44, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '5 5' }, feP);
  // Surface buildings & epicentre triangle
  E('rect', { x: -58, y: -102, width: 20, height: 40, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, feP);
  E('rect', { x: -8, y: -92, width: 18, height: 30, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, feP);
  E('polygon', { points: '-26,-78 -36,-62 -16,-62', fill: '#38BDF8' }, feP);
  const feRings = ep2QuakeRings(feP, '#FF6B6B', 78); tr(feRings, -26, 44);
  // Clear callout labels
  T(feP, -26, -114, 'EPICENTRE — Earth’s surface directly above', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(feP, 162, 38, 'FOCUS (Hypocentre)', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(feP, 162, 66, 'Underground point where', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(feP, 162, 88, 'rock first ruptures!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(feP, 0, 186, 'Seismic waves radiate outward in ALL directions from the underground focus!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 6. Memory Hook ('mnemonic') */
  const mnC = geo9Compare(d.fg,
    { title: 'F = FOCUS (FAULT)', col: GEO9.bad,
      body: '**F** = **Floor / Fault** underground\n\nExact subterranean point where rock snaps and seismic energy is released!' },
    { title: 'E = EPICENTRE', col: GEO9.sky,
      body: '**E** = **Earth’s surface**\n\nSurface point directly vertically above the focus — where news maps pin the quake!' },
    { w: 720 });

  /* 7. SHOWPIECE 2: Shallow (<70 km) vs Deep (>300 km) Focus ('depth') */
  const depP = ep2Panel(d.fg, 710, 444, 'WHY FOCUS DEPTH MATTERS (SAME MAGNITUDE!)', GEO9.gold);
  // Left: Shallow (<70 km)
  E('rect', { x: -318, y: -130, width: 304, height: 320, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, depP);
  T(depP, -166, -100, 'SHALLOW (< 70 km)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -294, y: -62, width: 256, height: 158, rx: 6, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, depP);
  E('line', { x1: -294, y1: -62, x2: -38, y2: -62, stroke: '#EF4444', 'stroke-width': 4 }, depP);
  const shRings = ep2QuakeRings(depP, '#FF6B6B', 52); tr(shRings, -166, -24);
  T(depP, -166, 124, 'Short trip to surface', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(depP, -166, 152, 'Waves lose LESS energy', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(depP, -166, 178, '→ VIOLENT SHAKING!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right: Deep (>300 km)
  E('rect', { x: 14, y: -130, width: 304, height: 320, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, depP);
  T(depP, 166, -100, 'DEEP (> 300 km)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: 38, y: -62, width: 256, height: 158, rx: 6, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, depP);
  E('line', { x1: 38, y1: -62, x2: 294, y2: -62, stroke: '#56D69B', 'stroke-width': 4 }, depP);
  const dpRings = ep2QuakeRings(depP, '#38BDF8', 74); tr(dpRings, 166, 66);
  T(depP, 166, 124, 'Long trip through rock', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(depP, 166, 152, 'Energy spreads & fades', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(depP, 166, 178, '→ WEAKER SHAKING!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 8. Ryan's Wrap ('wrap') */
  const wrC = geo9Card(d.fg,
    '**WAVES & FOCUS CHECKLIST:**\n•  **Stick-slip**: plate motion → friction lock → pressure → sudden snap\n•  **P-waves** (~6 km/s, solid & liquid) · **S-waves** (~3.5 km/s, solid only)\n•  **Surface waves** collapse buildings · **Shallow focus (< 70 km)** = deadliest!',
    { w: 710, size: 22, stroke: GEO9.good, tab: 'LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('stickslip') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('pwaves') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('swaves') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('focusepi') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('mnemonic') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('depth') - 0.05, { set: 'stage', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('wrap') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.shake(mid('stickslip', 0.72), 9);

  d.pop(qCard, at('quote') + 0.05, end('quote') + 0.18, 775, 380);
  d.pop(ssP, at('stickslip') + 0.05, end('stickslip') + 0.18, 775, 385);
  d.pop(pwP, at('pwaves') + 0.05, end('pwaves') + 0.18, 775, 385);
  d.pop(swP, at('swaves') + 0.05, end('swaves') + 0.18, 775, 385);
  d.pop(feP, at('focusepi') + 0.05, end('focusepi') + 0.18, 775, 385);
  d.pop(mnC, at('mnemonic') + 0.05, end('mnemonic') + 0.18, 775, 385);
  d.pop(depP, at('depth') + 0.05, end('depth') + 0.18, 775, 385);
  d.pop(wrC, at('wrap') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    // Stick-slip animation
    if (t >= at('stickslip') && t <= end('stickslip') + 0.3) {
      const snap = P(t, mid('stickslip', 0.72), 0.18, easeOut);
      const strain = P(t, mid('stickslip', 0.25), 1.8, linear) * (1 - snap);
      strainM.set(clamp(strain));
      const vib = strain > 0.2 && snap < 0.1 ? Math.sin(t * 40) * 2.5 * strain : 0;
      tr(slabL, vib, lerp(0, -28, snap));
      tr(slabR, -vib, lerp(0, 28, snap));
      op(ssRings, snap > 0.05 ? 1 : 0);
      ssRings.upd(t, 0.9);
      ssChips.forEach((ch, i) => op(ch, P(t, mid('stickslip', 0.08 + i * 0.22), 0.22, pop)));
    }
    // P-waves compression pulse
    if (t >= at('pwaves') && t <= end('pwaves') + 0.3) {
      pDots.forEach((dot, i) => {
        const base = -280 + i * 33;
        const dx = Math.sin(i * 0.7 - t * 6.5) * 11;
        attr(dot, 'cx', base + dx);
      });
    }
    // S-waves & surface waves
    if (t >= at('swaves') && t <= end('swaves') + 0.3) {
      sWave.set({ phase: t * 1.4 });
      surfW.set({ phase: t * 1.0 });
      swBldg.upd(t, P(t, mid('swaves', 0.48), 0.35, easeOut));
    }
    feRings.upd(t);
    shRings.upd(t, 0.9);
    dpRings.upd(t, 0.55);
  };
});
