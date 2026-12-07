/* Scene 1: Inside the Earth & two types of crust.
   Inner core temperature vs pressure puzzle -> SHOWPIECE concentric 4-layer cutaway Earth (I-O-M-C) ->
   Outer core magnetic field -> Mantle solid-toffee vs asthenosphere & lithosphere plates ->
   Oceanic crust profile -> Continental crust profile -> B-O-D vs G-C-B density showdown ->
   Worked example (80 Myr Pacific basalt vs 3 Byr Canadian granite) -> Ryan's locked-in summary. */
scene('layers', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle: Solid Inner Core at 5,500 C ('puzzle') */
  const puzP = ep1Panel(d.fg, 710, 440, 'DISCOVERY: WHY IS THE INNER CORE SOLID?', GEO9.gold);
  // Left heat card
  E('rect', { x: -322, y: -140, width: 290, height: 170, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, puzP);
  T(puzP, -177, -102, 'EXTREME HEAT', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(puzP, -177, -54, '~5,500 °C', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, -177, -18, 'Hotter than Sun’s surface!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(puzP, -177, 10, '(Surface iron melts at 1,538 °C)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right crushing pressure animation
  E('rect', { x: 32, y: -140, width: 290, height: 170, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, puzP);
  T(puzP, 177, -102, 'CRUSHING PRESSURE', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const coreBall = E('circle', { cx: 177, cy: -38, r: 30, fill: ball('#FFE45C', '#D97706'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, puzP);
  T(puzP, 177, -32, 'Fe/Ni', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const pArrows = [
    arrow(puzP, 95, -38, 140, -38, { color: '#38BDF8', width: 4.5, head: 11 }),
    arrow(puzP, 259, -38, 214, -38, { color: '#38BDF8', width: 4.5, head: 11 }),
    arrow(puzP, 177, -86, 177, -72, { color: '#38BDF8', width: 4.5, head: 10 }),
    arrow(puzP, 177, 14, 177, -4, { color: '#38BDF8', width: 4.5, head: 10 }),
  ];
  T(puzP, 177, 18, '>5,000 km of overlying rock!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Answer banner
  const puzAns = G(puzP);
  E('rect', { x: -322, y: 54, width: 644, height: 132, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, puzAns);
  T(puzAns, 0, 94, 'PRESSURE WINS OVER HEAT!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(puzAns, 0, 128, 'Immense weight squeezes iron & nickel atoms tightly together,', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(puzAns, 0, 156, 'locking the inner core SOLID despite 5,000–6,000 °C heat!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. SHOWPIECE: Four Concentric Layers — I-O-M-C ('four') */
  const fourP = ep1Panel(d.fg, 710, 444, 'EARTH’S FOUR CONCENTRIC LAYERS — I-O-M-C', GEO9.teal);
  const earthG = G(fourP); tr(earthG, -172, 18);
  const cCrust = E('circle', { r: 142, fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 4 }, earthG);
  const cMantle = E('circle', { r: 129, fill: '#B91C1C', stroke: '#F97316', 'stroke-width': 3 }, earthG);
  const cOuter = E('circle', { r: 76, fill: '#EA580C', stroke: '#FBBF24', 'stroke-width': 3 }, earthG);
  const cInner = E('circle', { r: 36, fill: ball('#FEF08A', '#F59E0B'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, earthG);
  T(earthG, 0, 6, 'Inner', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(earthG, 0, 172, 'Centre ≈ 6,370 km deep', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });

  const LAYER_ROWS = [
    ['I  Inner core', 'SOLID Fe/Ni · r ≈ 1,220 km · 5,000–6,000 °C', '#FDE047'],
    ['O  Outer core', 'LIQUID Fe/Ni · ≈ 2,200 km · 4,000–5,000 °C', '#FB923C'],
    ['M  Mantle', 'Semi-solid silicate · ≈ 2,900 km · 1,000–3,700 °C', '#F87171'],
    ['C  Crust', 'Brittle shell · 5–70 km · 0–1,000 °C', '#38BDF8'],
  ];
  const lRows = LAYER_ROWS.map(([nm, desc, col], i) => {
    const g = G(fourP), y = -134 + i * 82;
    E('rect', { x: -4, y, width: 332, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 12, y + 26, nm, { size: 19, weight: 800, fill: col });
    T(g, 12, y + 52, desc, { size: 13.5, weight: 700, fill: '#E2E8F0', font: FB });
    return g;
  });

  /* 3. Outer Core Magnetic Field ('coremag') */
  const magP = ep1Panel(d.fg, 710, 420, 'LIQUID OUTER CORE → MAGNETIC FIELD', '#FB923C');
  const magEarth = G(magP); tr(magEarth, 0, -10);
  // Magnetic field loops
  const loops = [
    E('ellipse', { cx: -110, cy: 0, rx: 108, ry: 122, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '9 7' }, magEarth),
    E('ellipse', { cx: 110, cy: 0, rx: 108, ry: 122, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '9 7' }, magEarth),
    E('ellipse', { cx: -75, cy: 0, rx: 72, ry: 90, fill: 'none', stroke: '#22D3EE', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }, magEarth),
    E('ellipse', { cx: 75, cy: 0, rx: 72, ry: 90, fill: 'none', stroke: '#22D3EE', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }, magEarth),
  ];
  E('circle', { r: 78, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3.5 }, magEarth);
  const swirl = E('circle', { r: 52, fill: '#EA580C', stroke: '#FDE047', 'stroke-width': 4, 'stroke-dasharray': '18 10' }, magEarth);
  E('circle', { r: 24, fill: '#FEF08A', stroke: '#FFFFFF', 'stroke-width': 2 }, magEarth);
  T(magEarth, 0, 5, 'Solid', { size: 12.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('rect', { x: -312, y: 128, width: 624, height: 60, rx: 14, fill: 'rgba(251,146,60,0.16)', stroke: '#FB923C', 'stroke-width': 2.5 }, magP);
  T(magP, 0, 165, 'Swirling liquid iron & nickel generates Earth’s protective magnetic field!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 4. Mantle vs Asthenosphere & Lithosphere ('mantle') */
  const manP = ep1Panel(d.fg, 710, 444, 'LITHOSPHERE PLATES OVER THE ASTHENOSPHERE', GEO9.bad);
  // Stratified zoom cross-section
  E('rect', { x: -320, y: -136, width: 640, height: 66, rx: 10, fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, manP);
  E('path', { d: 'M-60,-136 L-72,-70 M115,-136 L102,-70', stroke: '#0F172A', 'stroke-width': 6 }, manP);
  T(manP, -195, -96, 'Brittle Crust', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(manP, 20, -96, '+ Rigid Upper Mantle', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(manP, 220, -96, '= LITHOSPHERE', { size: 18, weight: 800, anchor: 'middle', fill: '#A7F3D0' });

  E('rect', { x: -320, y: -56, width: 640, height: 92, rx: 10, fill: 'rgba(234,88,12,0.34)', stroke: '#FB923C', 'stroke-width': 2.5 }, manP);
  T(manP, 0, -18, 'ASTHENOSPHERE (Upper Ductile Mantle)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(manP, 0, 14, 'Semi-molten, ductile zone that flows slowly like warm toffee!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -320, y: 50, width: 640, height: 64, rx: 10, fill: 'rgba(185,28,28,0.28)', stroke: '#EF4444', 'stroke-width': 2.5 }, manP);
  T(manP, 0, 88, 'Lower Mantle: mostly SOLID silicate rock — NOT liquid lava!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FECACA' });

  E('rect', { x: -320, y: 128, width: 640, height: 68, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, manP);
  T(manP, 0, 158, 'Lithosphere (70–150 km) is cracked into moving TECTONIC PLATES:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(manP, 0, 184, 'Pacific · Eurasian · Indian · Nazca · North American', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 5. Oceanic Crust Profile ('oceanic') */
  const ocP = geo9Steps(d.fg, 'OCEANIC CRUST PROFILE (UNDER OCEANS)', [
    ['THICKNESS', 'Thin: **5–10 km**'],
    ['DENSITY', 'Denser: **≈ 3.0 g/cm³**'],
    ['ROCK & AGE', 'Dark **basalt** · young (**< 200 Myr**)'],
    ['SUBDUCTS?', '**YES** — created at ridges, sinks at trenches'],
  ], { w: 720, stroke: GEO9.sky });

  /* 6. Continental Crust Profile ('continental') */
  const coP = geo9Steps(d.fg, 'CONTINENTAL CRUST PROFILE (LANDMASSES)', [
    ['THICKNESS', 'Thick: **30–70 km** (avg **≈ 35 km**)'],
    ['DENSITY', 'Buoyant / less dense: **≈ 2.7 g/cm³**'],
    ['ROCK & AGE', 'Lighter **granite** · up to **4 billion yrs**'],
    ['SUBDUCTS?', '**NO** — too buoyant to sink into mantle'],
  ], { w: 720, stroke: GEO9.gold });

  /* 7. B-O-D vs G-C-B Density Showdown ('bodgcb') */
  const bodP = geo9Compare(d.fg,
    { title: 'B – O – D  (SINKS ↓)', col: GEO9.sky,
      body: '**B**asalt (dark volcanic rock)\n**O**ceanic crust (5–10 km)\n**D**ense (**≈ 3.0 g/cm³**)\n\nYoung (<200 Myr) — dives down & **subducts**!' },
    { title: 'G – C – B  (FLOATS ↑)', col: GEO9.gold,
      body: '**G**ranite (lighter rock)\n**C**ontinental crust (30–70 km)\n**B**uoyant (**≈ 2.7 g/cm³**)\n\nAncient (up to 4 Byr) — stays afloat at surface!' },
    { w: 720 });

  /* 8. Worked Example 1: Pacific Basalt vs Canadian Granite ('coreex') */
  const exP = geo9Steps(d.fg, 'WORKED EXAMPLE: WHY OCEAN FLOOR IS YOUNG', [
    ['IDENTIFY', 'Pacific **basalt** (3.0) vs Canadian **granite** (2.7)'],
    ['BUOYANCY', 'Denser oceanic basalt **subducts** into mantle'],
    ['RESULT', 'Basalt < **200 Myr**; granite lasts **3+ Byr**!'],
    ['CHAIN', 'Always link:  **Density → Subduction → Age**!'],
  ], { w: 720, stroke: GEO9.emerald });

  /* 9. Ryan's Locked-in Wrap ('ryanfix') */
  const fixC = geo9Card(d.fg,
    '**RYAN’S LAYER CHECKLIST — FIXED!**\n•  **Density** (3.0 vs 2.7 g/cm³) decides what sinks — NOT thickness!\n•  Rigid **lithosphere** plates ride over the warm-toffee **asthenosphere**\n•  Only the **outer core** is liquid — inner core is **solid** by pressure!',
    { w: 700, size: 23, stroke: GEO9.good, tab: 'MYTHS BUSTED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('four') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('coremag') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('mantle') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('oceanic') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('continental') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('bodgcb') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('coreex') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('ryanfix') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(fourP, at('four') + 0.05, end('four') + 0.2, 775, 385);
  d.pop(magP, at('coremag') + 0.05, end('coremag') + 0.2, 775, 385);
  d.pop(manP, at('mantle') + 0.05, end('mantle') + 0.2, 775, 385);
  d.pop(ocP, at('oceanic') + 0.05, end('oceanic') + 0.2, 775, 385);
  d.pop(coP, at('continental') + 0.05, end('continental') + 0.2, 775, 385);
  d.pop(bodP, at('bodgcb') + 0.05, end('bodgcb') + 0.2, 775, 385);
  d.pop(exP, at('coreex') + 0.05, end('coreex') + 0.2, 775, 385);
  d.pop(fixC, at('ryanfix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    // 1. Pressure arrows & answer reveal
    if (t >= at('puzzle') && t <= end('puzzle') + 0.3) {
      const pa = P(t, mid('puzzle', 0.48), 0.4, easeOut);
      pArrows.forEach(a => a.set(pa));
      const pulse = 1 - 0.06 * pa * Math.abs(Math.sin(t * 4));
      tr(coreBall, 0, 0, 1); attr(coreBall, 'r', 30 * pulse);
      op(puzAns, P(t, mid('puzzle', 0.62), 0.3, pop));
    }
    // 2. Four layers progressive reveal inside-out
    if (t >= at('four') && t <= end('four') + 0.3) {
      const p1 = P(t, mid('four', 0.05), 0.25, pop);
      const p2 = P(t, mid('four', 0.22), 0.25, pop);
      const p3 = P(t, mid('four', 0.42), 0.25, pop);
      const p4 = P(t, mid('four', 0.62), 0.25, pop);
      op(cInner, clamp(p1 * 2)); op(cOuter, clamp(p2 * 2));
      op(cMantle, clamp(p3 * 2)); op(cCrust, clamp(p4 * 2));
      [p1, p2, p3, p4].forEach((p, i) => op(lRows[i], clamp(p * 2)));
    }
    // 3. Swirling outer core & pulsing magnetic field
    if (t >= at('coremag') && t <= end('coremag') + 0.3) {
      swirl.setAttribute('transform', `rotate(${(t * 36) % 360})`);
      loops.forEach((lp, i) => lp.setAttribute('stroke-dashoffset', (-t * (22 + i * 4)).toFixed(1)));
    }
    // 5, 6, 8 Steps cascade
    ocP.step(P(t, mid('oceanic', 0.06), 0.2, linear) + P(t, mid('oceanic', 0.24), 0.2, linear) + P(t, mid('oceanic', 0.45), 0.2, linear) + P(t, mid('oceanic', 0.68), 0.2, linear));
    coP.step(P(t, mid('continental', 0.06), 0.2, linear) + P(t, mid('continental', 0.24), 0.2, linear) + P(t, mid('continental', 0.45), 0.2, linear) + P(t, mid('continental', 0.68), 0.2, linear));
    exP.step(P(t, mid('coreex', 0.06), 0.2, linear) + P(t, mid('coreex', 0.28), 0.2, linear) + P(t, mid('coreex', 0.52), 0.2, linear) + P(t, mid('coreex', 0.74), 0.2, linear));
  };
});
