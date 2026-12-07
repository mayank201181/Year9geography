/* Scene 4: Destructive (Convergent Subduction) & Collision margins.
   Andes vs Himalayas discovery -> SHOWPIECE animated Destructive subduction cross-section (Nazca under South American, trench, Mariana 10,984 m) ->
   Flux melting & viscous composite volcanoes (stratovolcanoes) + fold mountains ->
   Benioff zone deep megathrust earthquakes (up to 700 km, M9.0+) & oceanic-oceanic island arcs ->
   SHOWPIECE animated Collision cross-section (Indian + Eurasian, Himalayas fold mountains) ->
   Everest growing 4-5 mm/yr + Nepal 2015 M7.8 + NO trench & NO volcanoes ->
   2-Step Converging Flowchart -> C-D Erupts, C-C Shakes Only mnemonic -> 4-mark exam chain. */
scene('destcoll', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle: Andes vs Himalayas ('puzzle') */
  const puzP = ep1Panel(d.fg, 710, 420, 'DISCOVERY: ANDES VOLCANOES vs HIMALAYAS (NONE!)', GEO9.gold);
  // Left: Andes
  E('rect', { x: -320, y: -124, width: 302, height: 254, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, puzP);
  T(puzP, -169, -90, 'ANDES (SOUTH AMERICA)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const andesV = ep1Volcano(puzP, 'composite', 0.95); tr(andesV, -169, 14);
  T(puzP, -169, 86, 'Explosive volcanoes (Cotopaxi)!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(puzP, -169, 114, 'Oceanic + Continental', { size: 16, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });

  // Right: Himalayas
  E('rect', { x: 18, y: -124, width: 302, height: 254, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, puzP);
  T(puzP, 169, -90, 'HIMALAYAS (ASIA)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('path', { d: 'M56,56 L112,-20 L169,-58 L226,-16 L282,56 Z', fill: '#475569', stroke: '#E2E8F0', 'stroke-width': 2.5 }, puzP);
  E('path', { d: 'M140,-34 L169,-58 L198,-32 L169,-20 Z', fill: '#F8FAFC' }, puzP);
  T(puzP, 169, 86, 'Even taller — ZERO active volcanoes!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(puzP, 169, 114, 'Continental + Continental', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(puzP, 0, 174, 'Both formed by head-on collisions — crust type changes EVERYTHING!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2-3. SHOWPIECE: Destructive Subduction Cross-Section ('destsub' & 'destmelt') */
  const destP = ep1Panel(d.fg, 718, 452, '1. DESTRUCTIVE (SUBDUCTION) MARGIN — NAZCA + S. AMERICAN', GEO9.bad);
  // Ocean on left + mantle underneath
  E('rect', { x: -328, y: -136, width: 280, height: 84, rx: 6, fill: '#0C4A6E' }, destP);
  E('rect', { x: -328, y: 12, width: 656, height: 156, rx: 8, fill: 'rgba(185,28,28,0.34)', stroke: '#F97316', 'stroke-width': 2 }, destP);
  // Sinking dense oceanic Nazca slab curving down into mantle
  const ocSlab = E('path', { d: 'M-328,-54 L-124,-54 L70,152 L34,166 L-144,-22 L-328,-22 Z', fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, destP);
  arrow(destP, -296, -38, -172, -38, { color: '#FFFFFF', width: 5, head: 12 });
  T(destP, -230, -68, 'Oceanic (Nazca · 3.0)', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  // Deep ocean trench callout
  const trenchTag = G(destP);
  arrow(trenchTag, -94, -104, -104, -50, { color: '#38BDF8', width: 4, head: 10 });
  T(trenchTag, -94, -112, 'DEEP OCEAN TRENCH', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Overriding continental South American plate + fold mountains
  E('path', { d: 'M-96,-48 L-20,-56 L40,-76 L108,-58 L328,-58 L328,12 L-46,12 Z', fill: '#B45309', stroke: '#F5B731', 'stroke-width': 2.5 }, destP);
  arrow(destP, 294, -22, 178, -22, { color: '#FFE45C', width: 5, head: 12 });
  T(destP, 232, -70, 'Continental (S. American · 2.7)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Flux melting magma chamber + composite volcano (lights up on 'destmelt')
  const meltG = G(destP);
  const compV = ep1Volcano(meltG, 'composite', 0.66); tr(compV, 48, -76);
  // Water droplets rising from wet slab into magma pipe
  E('path', { d: 'M48,74 C42,24 48,-18 48,-48', fill: 'none', stroke: '#EF4444', 'stroke-width': 8, 'stroke-linecap': 'round' }, meltG);
  const h2oDots = [[-16, 56], [4, 72], [24, 90]].map(([x, y]) => E('circle', { cx: x, cy: y, r: 6, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, meltG));
  T(meltG, 185, 62, 'FLUX MELTING:', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(meltG, 185, 84, 'Seawater squeezed out', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(meltG, 185, 104, '→ sticky VISCOUS magma!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(meltG, 212, -124, 'Composite Volcano', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(meltG, 212, -104, '(100–200 km inland)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom dynamic caption inside destP
  const destFoot = T(destP, 0, 196, 'Mariana Trench = 10,984 m deep (over 2 km deeper than Everest is tall!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Benioff Zone & Oceanic-Oceanic Island Arcs ('benioff') */
  const benP = ep1Panel(d.fg, 710, 440, 'BENIOFF ZONE QUAKES & OCEANIC–OCEANIC ARCS', GEO9.sky);
  // Top: Benioff Zone
  E('rect', { x: -320, y: -136, width: 640, height: 154, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, benP);
  T(benP, 0, -104, 'BENIOFF ZONE — EARTH’S LARGEST MEGATHRUST QUAKES', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Angled line of seismic foci from shallow to 700 km deep
  E('line', { x1: -260, y1: -80, x2: -60, y2: 4, stroke: '#38BDF8', 'stroke-width': 5 }, benP);
  const bfRings = [[-238, -70], [-162, -38], [-82, -4]].map(([x, y]) => {
    const qr = ep1QuakeRings(benP, '#FF6B6B', 22); tr(qr, x, y); return qr;
  });
  T(benP, 118, -64, 'Shallow to ~700 km deep!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(benP, 118, -32, 'Up to M9.0+ megathrusts', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(benP, 118, -4, '(e.g. Pacific under Eurasia in Japan)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom: Oceanic + Oceanic Island Arcs
  E('rect', { x: -320, y: 34, width: 640, height: 148, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: GEO9.teal, 'stroke-width': 2.5 }, benP);
  T(benP, 0, 72, 'OCEANIC + OCEANIC CONVERGENCE', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(benP, 0, 108, 'Older, denser oceanic slab subducts beneath younger oceanic plate', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(benP, 0, 142, '→ Ocean trench + curved VOLCANIC ISLAND ARC: Japan · Indonesia · Marianas', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. SHOWPIECE: Collision Margin Cross-Section ('collproc') */
  const colP = ep1Panel(d.fg, 710, 444, '2. COLLISION MARGIN — INDIAN + EURASIAN PLATES', GEO9.gold);
  E('rect', { x: -322, y: 42, width: 644, height: 112, rx: 8, fill: 'rgba(185,28,28,0.34)', stroke: '#F97316', 'stroke-width': 2 }, colP);
  // Crumpling continental fold mountains (animated rise!)
  const foldPeaks = G(colP);
  E('path', { d: 'M-322,-18 L-138,-18 L-72,-78 L0,-112 L72,-74 L138,-18 L322,-18 L322,44 L76,84 L-76,84 L-322,44 Z', fill: '#B45309', stroke: '#F5B731', 'stroke-width': 3 }, foldPeaks);
  E('path', { d: 'M-32,-88 L0,-112 L32,-86 L0,-76 Z', fill: '#F8FAFC' }, foldPeaks);
  E('path', { d: 'M0,-112 L-12,82', stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, foldPeaks);
  arrow(colP, -296, 14, -162, 14, { color: '#38BDF8', width: 7, head: 15 });
  arrow(colP, 296, 14, 162, 14, { color: '#38BDF8', width: 7, head: 15 });
  T(colP, -225, -34, 'Indian (~4.5 cm/yr)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(colP, 225, -34, 'Eurasian (2.7 g/cm³)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(colP, 0, -148, 'HIMALAYAS — TOWERING FOLD MOUNTAINS!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -322, y: 160, width: 644, height: 48, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2 }, colP);
  T(colP, 0, 191, 'Both buoyant (≈ 2.7 g/cm³) → NEITHER subducts → crust buckles SKYWARD!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. Collision Hazards & Missing Features ('collhaz') */
  const chP = ep1Panel(d.fg, 710, 424, 'HIMALAYAN REALITY: EVEREST GROWS, ZERO VOLCANOES', GEO9.bad);
  E('rect', { x: -318, y: -124, width: 636, height: 118, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, chP);
  T(chP, 0, -86, 'Mount Everest rises ~4–5 mm EVERY YEAR!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chP, 0, -48, 'Intense compression triggers devastating shallow earthquakes:', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(chP, 0, -20, 'e.g. Nepal 2015 (M7.8) — fold mountains also include the Alps!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const missBox = G(chP);
  E('rect', { x: -318, y: 16, width: 636, height: 156, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, missBox);
  T(missBox, 0, 56, '✗  NO OCEAN TRENCH   ·   ✗  NO ACTIVE VOLCANOES!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(missBox, 0, 98, 'Neither buoyant continental plate can sink into the mantle,', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(missBox, 0, 132, 'so NO wet oceanic slab triggers flux melting to feed volcanoes!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 7. 2-Step Converging Flowchart ('flowchart') */
  const flP = ep1Panel(d.fg, 710, 430, '2-STEP CONVERGING PLATE FLOWCHART', GEO9.teal);
  E('rect', { x: -240, y: -134, width: 480, height: 68, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: GEO9.gold, 'stroke-width': 3 }, flP);
  T(flP, 0, -94, 'IS AN OCEANIC PLATE INVOLVED?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fArrL = arrow(flP, -110, -64, -165, -8, { color: '#EF4444', width: 5, head: 13 });
  const fArrR = arrow(flP, 110, -64, 165, -8, { color: '#38BDF8', width: 5, head: 13 });
  T(flP, -206, -34, 'YES', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(flP, 240, -34, 'NO (both cont.)', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  E('rect', { x: -322, y: 0, width: 304, height: 176, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, flP);
  T(flP, -170, 38, 'DESTRUCTIVE', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(flP, -170, 74, '• Subduction + Ocean trench', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(flP, -170, 104, '• Explosive composite volcanoes', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(flP, -170, 134, '• Fold mountains + megathrusts', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(flP, -170, 162, '(Andes · Japan)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });

  E('rect', { x: 18, y: 0, width: 304, height: 176, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, flP);
  T(flP, 170, 38, 'COLLISION', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(flP, 170, 74, '• NO subduction · NO trench', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(flP, 170, 104, '• NO active volcanoes!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(flP, 170, 134, '• Towering fold mountains + quakes', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(flP, 170, 162, '(Himalayas · Alps)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* 8. C-D Erupts, C-C Shakes Only ('cdcc') */
  const cdP = geo9Compare(d.fg,
    { title: 'C – D  ERUPTS!  🌋', col: '#F97316',
      body: '**C**onstructive (Iceland)\n**D**estructive (Andes, Japan)\n\nQuakes **AND** Volcanoes!\n(Plus intra-plate hotspots)' },
    { title: 'C – C  SHAKES ONLY!  ⚡', col: GEO9.sky,
      body: '**C**onservative (San Andreas)\n**C**ollision (Himalayas)\n\nPowerful Quakes,\n**ZERO active volcanoes!**' },
    { w: 720 });

  /* 9. 4-Mark Destructive Answer Sequence ('examseq') */
  const seqC = geo9Card(d.fg,
    '**4-MARK DESTRUCTIVE MARGIN CHAIN (NO “RUBBING” ONLY!):**\n1.  Denser **oceanic** crust subducts under continental → **ocean trench**\n2.  **Seawater** squeezed out + friction heat melt mantle (**flux melting**)\n3.  Thick, **viscous** gas-rich magma rises → explosive **composite volcano**!',
    { w: 710, size: 22, stroke: GEO9.good, tab: 'TOP-MARK SEQUENCE', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('destsub') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('destmelt') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('benioff') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('collproc') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('collhaz') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('flowchart') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('cdcc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('examseq') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(destP, at('destsub') + 0.05, end('destmelt') + 0.2, 775, 385);
  d.pop(benP, at('benioff') + 0.05, end('benioff') + 0.2, 775, 385);
  d.pop(colP, at('collproc') + 0.05, end('collproc') + 0.2, 775, 385);
  d.pop(chP, at('collhaz') + 0.05, end('collhaz') + 0.2, 775, 385);
  d.pop(flP, at('flowchart') + 0.05, end('flowchart') + 0.2, 775, 385);
  d.pop(cdP, at('cdcc') + 0.05, end('cdcc') + 0.2, 775, 385);
  d.pop(seqC, at('examseq') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    andesV.erupt(t);
    // Destructive showpiece (two beats: subduction+trench, then flux melting + composite eruption)
    if (t >= at('destsub') && t <= end('destmelt') + 0.3) {
      const onMelt = t >= at('destmelt');
      op(meltG, P(t, at('destmelt') + 0.06, 0.45, pop));
      compV.erupt(t);
      h2oDots.forEach((dot, i) => {
        const f = ((t * 0.8) + i * 0.33) % 1;
        attr(dot, 'cy', 76 - f * 48);
        dot.style.opacity = (onMelt ? Math.sin(f * Math.PI) : 0).toFixed(3);
      });
      setText(destFoot, onMelt
        ? 'Flux melting → viscous, gas-trapping magma → violent composite volcanoes!'
        : 'Mariana Trench = 10,984 m deep (over 2 km deeper than Everest is tall!)');
    }
    // Benioff rings
    if (t >= at('benioff') && t <= end('benioff') + 0.3) {
      bfRings.forEach((qr, i) => qr.upd(t + i * 0.25, 0.8));
    }
    // Collision uplift
    if (t >= at('collproc') && t <= end('collproc') + 0.3) {
      const lift = 10 * P(t, mid('collproc', 0.25), 1.4, ease);
      tr(foldPeaks, 0, -lift);
    }
    // Flowchart arrows
    if (t >= at('flowchart') && t <= end('flowchart') + 0.3) {
      fArrL.set(P(t, mid('flowchart', 0.32), 0.35, easeOut));
      fArrR.set(P(t, mid('flowchart', 0.62), 0.35, easeOut));
    }
  };
});
