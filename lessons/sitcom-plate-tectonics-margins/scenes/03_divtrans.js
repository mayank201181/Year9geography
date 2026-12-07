/* Scene 3: Constructive (Divergent) & Conservative (Transform) margins.
   Iceland vs San Andreas discovery -> SHOWPIECE animated Constructive cross-section (decompression melting, new crust) ->
   Constructive landforms & examples (Mid-Atlantic Ridge, Iceland Silfra Fissure, shield volcanoes, East African Rift) ->
   Iceland worked example (2.0 cm/yr * 10,000 yr = 200 m) ->
   SHOWPIECE animated Conservative map view (sideways / same-direction diff speeds) ->
   Stick-slip earthquake cycle (friction -> pressure build -> sudden seismic waves) ->
   San Andreas Fault case study (1906 M7.9, 1989 M6.9, NO VOLCANOES) ->
   geo9Compare showdown -> Volcano test exam rule. */
scene('divtrans', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle: Iceland vs San Andreas ('puzzle') */
  const puzP = ep1Panel(d.fg, 710, 420, 'DISCOVERY: WHY DOES ICELAND ERUPT & CALIFORNIA NOT?', GEO9.gold);
  // Left: Iceland
  E('rect', { x: -320, y: -124, width: 302, height: 264, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#F97316', 'stroke-width': 2.5 }, puzP);
  T(puzP, -169, -90, 'ICELAND', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const icVolc = ep1Volcano(puzP, 'shield', 0.95); tr(icVolc, -169, 2);
  T(puzP, -169, 78, 'Earthquakes  +  Lava Fountains!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(puzP, -169, 108, 'Plates pull APART (Constructive)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: San Andreas
  E('rect', { x: 18, y: -124, width: 302, height: 264, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, puzP);
  T(puzP, 169, -90, 'SAN ANDREAS FAULT', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('path', { d: 'M169,-62 L162,-28 L176,4 L161,38 L171,62', fill: 'none', stroke: '#EF4444', 'stroke-width': 5 }, puzP);
  const puzRings = ep1QuakeRings(puzP, '#FF6B6B', 46); tr(puzRings, 169, 0);
  T(puzP, 169, 78, 'Fierce Quakes  ·  ZERO Volcanoes!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(puzP, 169, 108, 'Plates slide SIDEWAYS (Conservative)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(puzP, 0, 178, 'Let’s inspect the exact geological process at each boundary!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 2. SHOWPIECE: Constructive (Divergent) Cross-Section ('consproc') */
  const conP = ep1Panel(d.fg, 710, 444, '1. CONSTRUCTIVE (DIVERGENT) MARGIN — PLATES APART', '#F97316');
  // Ocean water + hot mantle
  E('rect', { x: -322, y: -136, width: 644, height: 108, rx: 8, fill: '#0C4A6E' }, conP);
  E('rect', { x: -322, y: 24, width: 644, height: 118, rx: 8, fill: 'rgba(185,28,28,0.38)', stroke: '#F97316', 'stroke-width': 2 }, conP);
  // Two oceanic plates pulling apart (animated via group transform)
  const plateL = G(conP);
  E('polygon', { points: '-322,-28 -44,-28 -18,-56 -18,24 -322,24', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, plateL);
  arrow(plateL, -100, -2, -230, -2, { color: '#38BDF8', width: 6, head: 14 });
  T(plateL, -172, -38, 'Plate pulls left', { size: 15, weight: 800, anchor: 'middle', fill: '#E0F2FE', font: FB });
  const plateR = G(conP);
  E('polygon', { points: '18,-56 44,-28 322,-28 322,24 18,24', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, plateR);
  arrow(plateR, 100, -2, 230, -2, { color: '#38BDF8', width: 6, head: 14 });
  T(plateR, 172, -38, 'Plate pulls right', { size: 15, weight: 800, anchor: 'middle', fill: '#E0F2FE', font: FB });
  // Rising magma wedge in the centre
  const magmaRise = G(conP);
  E('polygon', { points: '-24,142 -18,24 -12,-52 0,-72 12,-52 18,24 24,142', fill: linGrad('#FFE45C', '#DC2626', true) }, magmaRise);
  arrow(magmaRise, 0, 128, 0, -20, { color: '#FFE45C', width: 5, head: 13 });
  T(conP, 0, -96, 'MID-OCEAN RIDGE (NEW BASALTIC CRUST)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(conP, 0, 118, 'DECOMPRESSION MELTING (pressure drops → runny basaltic magma rises!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -322, y: 154, width: 644, height: 50, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2 }, conP);
  T(conP, 0, 186, 'Magma cools & solidifies → brand-new oceanic crust CONSTRUCTED!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. Constructive Landforms & Hazards ('consland') */
  const landP = ep1Panel(d.fg, 710, 444, 'CONSTRUCTIVE LANDFORMS, EXAMPLES & HAZARDS', GEO9.emerald);
  const CLAND = [
    ['MID-OCEAN RIDGES', 'Mid-Atlantic Ridge (16,000 km submarine chain)', '#38BDF8'],
    ['VOLCANIC ISLANDS', 'Iceland (N. American & Eurasian · Silfra Fissure!)', '#F5B731'],
    ['SHIELD VOLCANOES', 'Broad, gentle slopes · runny basaltic lava', '#F97316'],
    ['RIFT VALLEYS', 'Continent splitting: East African Rift Valley', '#56D69B'],
  ];
  const clTiles = CLAND.map(([k, v, col], i) => {
    const g = G(landP), y = -138 + i * 68;
    E('rect', { x: -322, y, width: 644, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -300, y + 24, k, { size: 17.5, weight: 800, fill: col });
    T(g, -300, y + 46, v, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });
  E('rect', { x: -322, y: 142, width: 644, height: 60, rx: 12, fill: 'rgba(249,115,22,0.16)', stroke: '#F97316', 'stroke-width': 2.5 }, landP);
  T(landP, 0, 168, 'HAZARDS: Frequent EFFUSIVE (non-explosive) runny lava', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(landP, 0, 192, '+ shallow, mild-to-moderate earthquakes from stretching rock', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 4. Iceland Worked Example ('icelandex') */
  const iceP = geo9Steps(d.fg, 'WORKED EXAMPLE: NEW CRUST IN ICELAND (2.0 cm/yr)', [
    ['MULTIPLY', '**2.0 cm/yr × 10,000 yr** = **20,000 cm** wide'],
    ['TO METRES', '**20,000 cm ÷ 100** = **200 m** of new basalt!'],
    ['SPLIT', 'Roughly **100 m** added to each plate edge at the rift'],
    ['REAL LIFE', 'At **Silfra Fissure**, snorkellers touch BOTH plates!'],
  ], { w: 715, stroke: GEO9.gold });

  /* 5. SHOWPIECE: Conservative (Transform) Map View ('transproc') */
  const trP = ep1Panel(d.fg, 710, 444, '2. CONSERVATIVE (TRANSFORM) MARGIN — MAP VIEW', GEO9.sky);
  // Two sliding tectonic slabs (animated opposite shift)
  const trL = G(trP);
  E('rect', { x: -245, y: -124, width: 222, height: 222, rx: 12, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, trL);
  arrow(trL, -134, 58, -134, -74, { color: '#38BDF8', width: 7, head: 16 });
  T(trL, -134, 84, 'Pacific Plate', { size: 18, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  const trR = G(trP);
  E('rect', { x: 23, y: -124, width: 222, height: 222, rx: 12, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 3 }, trR);
  arrow(trR, 134, -74, 134, 58, { color: '#FFE45C', width: 7, head: 16 });
  T(trR, 134, 84, 'N. American Plate', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  // Jagged fault line down the middle
  E('path', { d: 'M0,-124 L-8,-86 L9,-48 L-9,-8 L8,30 L-7,68 L0,98', fill: 'none', stroke: '#EF4444', 'stroke-width': 5 }, trP);
  E('rect', { x: -322, y: 112, width: 644, height: 90, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, trP);
  T(trP, 0, 146, 'Opposite directions  OR  SAME direction at DIFFERENT speeds!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(trP, 0, 180, 'Crust is NEITHER created NOR destroyed — it is CONSERVED!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. Stick-Slip Earthquake Mechanism ('stickslip') */
  const ssP = ep1Panel(d.fg, 710, 434, 'HOW CONSERVATIVE EARTHQUAKES HAPPEN (STICK-SLIP)', GEO9.bad);
  const ssSteps = [
    ['1. FRICTION', 'Jagged rock edges lock while plate interiors move', '#F5B731'],
    ['2. PRESSURE', 'Stress & pressure build over decades or centuries', '#FB923C'],
    ['3. FRACTURE', 'Rock fractures & jolts forward suddenly!', '#EF4444'],
    ['4. SEISMIC WAVES', 'Stored energy radiates as a shallow earthquake!', '#38BDF8'],
  ];
  const ssRows = ssSteps.map(([tag, desc, col], i) => {
    const g = G(ssP), y = -132 + i * 74;
    E('rect', { x: -320, y, width: 640, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    E('rect', { x: -306, y: y + 10, width: 176, height: 40, rx: 9, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, g);
    T(g, -218, y + 36, tag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(g, -114, y + 36, desc, { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
    return g;
  });
  const ssRing = ep1QuakeRings(ssP, '#FF6B6B', 24); tr(ssRing, 286, 178);
  T(ssP, -36, 184, 'Chain ALL 3: Friction → Pressure build-up → Seismic waves!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 7. San Andreas Fault Case Study ('sanandreas') */
  const saP = ep1Panel(d.fg, 710, 440, 'NAMED EXAMPLE: SAN ANDREAS FAULT, CALIFORNIA', GEO9.gold);
  E('rect', { x: -320, y: -132, width: 640, height: 124, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, saP);
  T(saP, 0, -94, 'Pacific Plate slides NW past North American Plate (~3–5 cm/yr)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(saP, 0, -60, 'Landforms: offset rivers, linear fault valleys & fault scarps', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(saP, 0, -28, 'Major quakes: San Francisco 1906 (M7.9) · Loma Prieta 1989 (M6.9)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const noVBox = G(saP);
  E('rect', { x: -320, y: 14, width: 640, height: 166, rx: 16, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, noVBox);
  T(noVBox, 0, 62, 'ZERO VOLCANOES ON THE FAULT!', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(noVBox, 0, 106, 'No crust subducts into the mantle to trigger melting,', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(noVBox, 0, 138, 'and no rift gap opens for magma to reach the surface!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 8. Side-by-Side Comparison ('compare') */
  const cmpP = geo9Compare(d.fg,
    { title: 'CONSTRUCTIVE (← →)', col: '#F97316',
      body: '**Creates** new basaltic crust\n**Mid-Atlantic Ridge / Iceland**\n**East African Rift Valley**\n**Volcanoes:** Yes — runny shield\n**Quakes:** Shallow, mild/moderate' },
    { title: 'CONSERVATIVE (↑ ↓)', col: GEO9.sky,
      body: '**Conserves** crust (none made/lost)\n**San Andreas Fault, California**\nOpposite OR diff speeds\n**Volcanoes:** **NO VOLCANOES!**\n**Quakes:** Shallow & very powerful' },
    { w: 720 });

  /* 9. Volcano Test Exam Tip ('voltest') */
  const volC = geo9Card(d.fg,
    '**THE VOLCANO TEST & NAME DECODER:**\n•  **Constructive** CONSTRUCTS crust → runny basaltic **shield** lava + rift\n•  **Conservative** CONSERVES crust → fierce shallow quakes + **ZERO volcanoes**!',
    { w: 705, size: 23.5, stroke: GEO9.good, tab: 'EXAM SHORTCUT', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('consproc') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('consland') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('icelandex') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('transproc') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('stickslip') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('sanandreas') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('compare') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('voltest') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(conP, at('consproc') + 0.05, end('consproc') + 0.2, 775, 385);
  d.pop(landP, at('consland') + 0.05, end('consland') + 0.2, 775, 385);
  d.pop(iceP, at('icelandex') + 0.05, end('icelandex') + 0.2, 775, 385);
  d.pop(trP, at('transproc') + 0.05, end('transproc') + 0.2, 775, 385);
  d.pop(ssP, at('stickslip') + 0.05, end('stickslip') + 0.2, 775, 385);
  d.pop(saP, at('sanandreas') + 0.05, end('sanandreas') + 0.2, 775, 385);
  d.pop(cmpP, at('compare') + 0.05, end('compare') + 0.2, 775, 385);
  d.pop(volC, at('voltest') + 0.05, Infinity, 775, 380);

  d.shake(mid('stickslip', 0.65), 7);

  return t => {
    d.upd(t);
    icVolc.erupt(t);
    puzRings.upd(t);
    // Constructive pulling apart animation
    if (t >= at('consproc') && t <= end('consproc') + 0.3) {
      const pull = 12 * P(t, mid('consproc', 0.12), 1.8, ease);
      tr(plateL, -pull, 0); tr(plateR, pull, 0);
      magmaRise.style.opacity = (0.78 + 0.22 * Math.sin(t * 5)).toFixed(3);
    }
    // Constructive landform cascade
    if (t >= at('consland') && t <= end('consland') + 0.3) {
      clTiles.forEach((g, i) => op(g, P(t, mid('consland', 0.06 + i * 0.18), 0.24, pop)));
    }
    // Iceland steps
    iceP.step(P(t, mid('icelandex', 0.08), 0.2, linear) + P(t, mid('icelandex', 0.30), 0.2, linear) + P(t, mid('icelandex', 0.56), 0.2, linear) + P(t, mid('icelandex', 0.78), 0.2, linear));
    // Conservative sideways slide
    if (t >= at('transproc') && t <= end('transproc') + 0.3) {
      const sh = 14 * Math.sin(t * 1.4);
      tr(trL, 0, -sh); tr(trR, 0, sh);
    }
    // Stick-slip cascade & seismic rings
    if (t >= at('stickslip') && t <= end('stickslip') + 0.3) {
      ssRows.forEach((g, i) => op(g, P(t, mid('stickslip', 0.06 + i * 0.2), 0.24, pop)));
      ssRing.upd(t, 0.9);
    }
    // San Andreas NO VOLCANOES box pop
    if (t >= at('sanandreas') && t <= end('sanandreas') + 0.3) {
      op(noVBox, P(t, mid('sanandreas', 0.55), 0.35, pop));
    }
  };
});
