/* Scene 1: Shield vs composite volcanoes.
   Water vs cold honey viscosity puzzle -> Silica (SiO2) molecular chains ->
   SHOWPIECE Shield volcano cross-section (basaltic ~50% silica, 1,100-1,200 C, 2-10 deg, Mauna Loa 9 km) ->
   SHOWPIECE Composite stratovolcano cross-section (andesitic/acidic 60-70% silica, 800-950 C, 25-35 deg, ash/lava strata) ->
   Field data worked example (32 deg & 64% silica vs 6 deg & 50% silica) ->
   Cause-and-effect chain + SHIELD vs CONE memory hook. */
scene('shapes', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle: Warm Water vs Cold Thick Honey ('puzzle') */
  const puzP = ep3Panel(d.fg, 710, 444, 'DISCOVERY: WARM WATER vs COLD HONEY', GEO9.gold);
  // Left: Warm water
  E('rect', { x: -324, y: -140, width: 306, height: 214, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, puzP);
  T(puzP, -171, -108, 'LOW VISCOSITY (RUNNY)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('ellipse', { cx: -171, cy: 16, rx: 118, ry: 12, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, puzP);
  const waterBlob = E('path', { d: 'M-272,14 Q-171,-14 -70,14 Z', fill: '#38BDF8', opacity: 0.72 }, puzP);
  const wBubbles = bubbles(puzP, -220, -68, 98, 66, { n: 6, r: 5, speed: 0.65, color: '#E0F2FE', seed: 11 });
  T(puzP, -171, 56, 'Spreads wide · Gas escapes quietly', { size: 15, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  // Right: Cold honey
  E('rect', { x: 18, y: -140, width: 306, height: 214, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, puzP);
  T(puzP, 171, -108, 'HIGH VISCOSITY (STICKY)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('ellipse', { cx: 171, cy: 16, rx: 118, ry: 12, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, puzP);
  E('path', { d: 'M108,14 Q146,-68 171,-72 Q196,-68 234,14 Z', fill: '#D97706', stroke: '#FBBF24', 'stroke-width': 2.5 }, puzP);
  const trappedGas = [
    E('circle', { cx: 156, cy: -22, r: 7, fill: 'rgba(255,255,255,0.45)', stroke: '#FFE45C', 'stroke-width': 2 }, puzP),
    E('circle', { cx: 184, cy: -34, r: 8.5, fill: 'rgba(255,255,255,0.45)', stroke: '#FFE45C', 'stroke-width': 2 }, puzP),
    E('circle', { cx: 170, cy: -8, r: 6.5, fill: 'rgba(255,255,255,0.45)', stroke: '#FFE45C', 'stroke-width': 2 }, puzP),
  ];
  T(puzP, 171, 56, 'Piles steeply · Traps gas pressure!', { size: 15, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  // Definition banner
  const defBox = G(puzP);
  E('rect', { x: -324, y: 92, width: 648, height: 100, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: GEO9.teal, 'stroke-width': 2.5 }, defBox);
  T(defBox, 0, 128, 'VISCOSITY = Resistance of magma to flowing', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(defBox, 0, 166, 'Controls volcano slope angle, gas trapping & explosivity!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2. Silica (SiO2) Molecular Chains ('silica') */
  const silP = ep3Panel(d.fg, 710, 444, 'WHY SILICA (SiO₂) CONTROLS VISCOSITY', GEO9.emerald);
  // Top: Low silica (~50%)
  E('rect', { x: -322, y: -136, width: 644, height: 144, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, silP);
  T(silP, -300, -104, 'LOW SILICA (~50% SiO₂) · VERY HOT (~1,100–1,200 °C)', { size: 17.5, weight: 800, fill: '#38BDF8' });
  // Short tidy silica links
  const shortLinks = G(silP);
  [-240, -135, -30, 80, 185].forEach(x => {
    E('line', { x1: x, y1: -50, x2: x + 46, y2: -50, stroke: '#FFE45C', 'stroke-width': 4 }, shortLinks);
    E('circle', { cx: x, cy: -50, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, shortLinks);
    E('circle', { cx: x + 46, cy: -50, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, shortLinks);
  });
  T(silP, 0, -8, 'Short chains glide easily → Low viscosity → Gas bubbles escape smoothly!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom: High silica (60-70%)
  E('rect', { x: -322, y: 26, width: 644, height: 168, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, silP);
  T(silP, -300, 58, 'HIGH SILICA (60–70% SiO₂) · COOLER (~800–950 °C)', { size: 17.5, weight: 800, fill: '#FCA5A5' });
  const tangled = E('path', { d: 'M-270,114 Q-220,76 -170,126 Q-120,164 -65,96 Q-10,72 48,132 Q105,164 162,92 Q216,74 268,124', fill: 'none', stroke: '#F97316', 'stroke-width': 6, 'stroke-linecap': 'round' }, silP);
  const tangled2 = E('path', { d: 'M-250,140 Q-180,84 -105,138 Q-30,166 36,92 Q110,78 188,136 Q235,150 282,100', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.85 }, silP);
  const trapBub = [[-140, 114], [12, 118], [150, 116]].map(([x, y]) =>
    E('circle', { cx: x, cy: y, r: 11, fill: 'rgba(255,255,255,0.28)', stroke: '#FFFFFF', 'stroke-width': 2.5 }, silP));
  T(silP, 0, 174, 'Long tangled SiO₂ chains resist flow → High viscosity → Trapped gas EXPLODES!', { size: 14.8, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. SHOWPIECE: Shield Volcano ('shield' + 'shieldshape') */
  const shP = ep3Panel(d.fg, 710, 444, 'SHIELD VOLCANO — CONSTRUCTIVE & HOTSPOTS', GEO9.sky);
  const shArt = ep3ShieldVolcano(shP, 1.38); tr(shArt, 0, -24);
  T(shP, -225, -52, 'Gentle 2°–10°', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(shP, 220, -52, 'Lava layers only', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(shP, 0, -108, 'Frequent, effusive (non-explosive) lava rivers', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FF8A3D' });

  const shStats1 = G(shP);
  E('rect', { x: -322, y: 74, width: 312, height: 122, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2 }, shStats1);
  T(shStats1, -304, 102, 'MAGMA & SETTING', { size: 16.5, weight: 800, fill: '#38BDF8' });
  T(shStats1, -304, 130, '•  Constructive margins & hotspots', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
  T(shStats1, -304, 155, '•  Basaltic · ~50% silica · 1,100–1,200 °C', { size: 15, weight: 700, fill: '#FFE45C', font: FB });
  T(shStats1, -304, 180, '•  Low viscosity (runny, spreads far)', { size: 15, weight: 700, fill: '#A7F3D0', font: FB });

  const shStats2 = G(shP);
  E('rect', { x: 10, y: 74, width: 312, height: 122, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2 }, shStats2);
  T(shStats2, 28, 102, 'SHAPE & NAMED EXAMPLES', { size: 16.5, weight: 800, fill: '#FFE45C' });
  T(shStats2, 28, 130, '•  Very wide base · Gentle 2°–10°', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
  T(shStats2, 28, 155, '•  Mauna Loa & Kīlauea (Hawaii)', { size: 15, weight: 700, fill: '#56D69B', font: FB });
  T(shStats2, 28, 180, '•  Skjaldbreiður · Mauna Loa >9 km!', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });

  /* 4. SHOWPIECE: Composite Stratovolcano ('composite' + 'compshape') */
  const coP = ep3Panel(d.fg, 710, 444, 'COMPOSITE (STRATOVOLCANO) — DESTRUCTIVE MARGINS', GEO9.bad);
  const coArt = ep3CompositeVolcano(coP, 1.25); tr(coArt, -162, 22);
  T(coP, -268, -28, 'Steep', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(coP, -268, -8, '25°–35°', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coP, -162, 128, 'Alternating ash & lava strata', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(coP, -162, 152, '+ Secondary vent on flank', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F97316', font: FB });

  const coStats1 = G(coP);
  E('rect', { x: -16, y: -136, width: 342, height: 154, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2 }, coStats1);
  T(coStats1, 2, -106, 'MAGMA & PLATE SETTING', { size: 17, weight: 800, fill: '#FCA5A5' });
  T(coStats1, 2, -76, '•  Destructive subduction margins', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(coStats1, 2, -48, '•  Andesitic / acidic (60–70% silica)', { size: 15.5, weight: 700, fill: '#FFE45C', font: FB });
  T(coStats1, 2, -20, '•  Cooler (~800–950 °C) · High viscosity', { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(coStats1, 2, 8, '•  Mt Merapi, Mt Fuji, Mt Vesuvius', { size: 15.5, weight: 800, fill: '#56D69B', font: FB });

  const coStats2 = G(coP);
  E('rect', { x: -16, y: 34, width: 342, height: 154, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2 }, coStats2);
  T(coStats2, 2, 64, 'ERUPTION STYLE & GASES', { size: 17, weight: 800, fill: '#FFE45C' });
  T(coStats2, 2, 94, '•  Narrower base · Steep symmetrical cone', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(coStats2, 2, 122, '•  Traps H₂O vapour, CO₂ & SO₂ gases', { size: 15.5, weight: 700, fill: '#38BDF8', font: FB });
  T(coStats2, 2, 150, '•  Infrequent, violently EXPLOSIVE!', { size: 16, weight: 800, fill: '#FCA5A5', font: FB });
  T(coStats2, 2, 176, '•  Tephra, ash plumes & pyroclastic flows', { size: 15, weight: 700, fill: '#CBD5E1', font: FB });

  /* 5. Worked Example: Field Data Classification ('fieldex') */
  const exP = geo9Compare(d.fg,
    { title: 'SITE A → COMPOSITE', col: GEO9.bad,
      body: '• **180 km** inland from trench\n• Steep **32° slopes**\n• **64% silica** + ash/andesite\n\nVerdict: **Stratovolcano** — violent explosive blasts!' },
    { title: 'SITE B → SHIELD', col: GEO9.sky,
      body: '• Mid-ocean island hotspot\n• Gentle **6° slopes**\n• **50% silica** runny basalt\n\nVerdict: **Shield volcano** — frequent effusive lava!' },
    { w: 720 });

  /* 6. Causal Chain & SHIELD vs CONE Memory Hook ('chain') */
  const chP = ep3Panel(d.fg, 710, 444, 'CAUSAL CHAIN & SHIELD vs CONE HOOK', GEO9.teal);
  // 4-box causal chain across top
  const chainItems = [
    ['1. PLATE MARGIN', 'Subduction vs Rift', '#38BDF8', -240],
    ['2. VISCOSITY', 'High vs Low SiO₂', '#FFE45C', -80],
    ['3. GAS PRESSURE', 'Trapped vs Escapes', '#F97316', 80],
    ['4. SHAPE & BLAST', 'Steep vs Gentle', '#56D69B', 240],
  ];
  const chBoxes = chainItems.map(([t1, t2, col, cx], i) => {
    const g = G(chP);
    E('rect', { x: cx - 72, y: -124, width: 144, height: 86, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, cx, -88, t1, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, -58, t2, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    if (i < 3) arrow(g, cx + 74, -81, cx + 88, -81, { color: '#FFE45C', width: 3.5, head: 9 });
    return g;
  });

  // SHIELD hook
  E('rect', { x: -322, y: -10, width: 644, height: 92, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, chP);
  T(chP, 0, 26, 'SHIELD = Spreads Horizontally In Easy Lava Drifts', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(chP, 0, 58, 'Runny basaltic lava · Gentle 2°–10° · Constructive margins & hotspots', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // CONE hook
  E('rect', { x: -322, y: 100, width: 644, height: 94, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, chP);
  T(chP, 0, 136, 'CONE = Clogged · Oozes slowly · Narrow steep sides · Explodes', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(chP, 0, 168, 'Viscous silica-rich magma · Steep 25°–35° ash/lava strata · Subduction', { size: 16, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('silica') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('shield') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('shieldshape') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('composite') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('compshape') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('fieldex') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('chain') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(silP, at('silica') + 0.05, end('silica') + 0.2, 775, 385);
  d.pop(shP, at('shield') + 0.05, end('shieldshape') + 0.2, 775, 385);
  d.pop(coP, at('composite') + 0.05, end('compshape') + 0.2, 775, 385);
  d.pop(exP, at('fieldex') + 0.05, end('fieldex') + 0.2, 775, 385);
  d.pop(chP, at('chain') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // 1. Water bubbles & honey pressure pulse
    if (t >= at('puzzle') && t <= end('puzzle') + 0.3) {
      wBubbles.upd(t, 1);
      trappedGas.forEach((c, i) => attr(c, 'r', (7 + i * 0.6) * (0.9 + 0.22 * Math.abs(Math.sin(t * 4.5 + i)))));
      op(defBox, P(t, mid('puzzle', 0.56), 0.3, pop));
    }
    // 2. Silica chains gentle pulse
    if (t >= at('silica') && t <= end('silica') + 0.3) {
      tr(shortLinks, Math.sin(t * 2.5) * 8, 0);
      trapBub.forEach((b, i) => attr(b, 'r', 10 + 2.5 * Math.sin(t * 5 + i * 2)));
    }
    // 3. Shield volcano & progressive card reveal
    if (t >= at('shield') && t <= end('shieldshape') + 0.3) {
      shArt.upd(t);
      op(shStats1, P(t, mid('shield', 0.12), 0.3, pop));
      op(shStats2, P(t, mid('shieldshape', 0.08), 0.3, pop));
    }
    // 4. Composite volcano & progressive card reveal
    if (t >= at('composite') && t <= end('compshape') + 0.3) {
      coArt.upd(t);
      op(coStats1, P(t, mid('composite', 0.12), 0.3, pop));
      op(coStats2, P(t, mid('compshape', 0.08), 0.3, pop));
    }
    // 6. Causal chain cascade
    if (t >= at('chain')) {
      chBoxes.forEach((b, i) => op(b, P(t, mid('chain', 0.06 + i * 0.12), 0.22, pop)));
    }
  };
});
