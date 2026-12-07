/* Scene 0: Cold open (no card).
   Room G3 establishing shot with 4 Volcano Brochure Disasters alert ->
   Ryan pitches his flat-roofed "Lava-Proof Villa" in a steep valley ->
   SHOWPIECE: Plate flips Ryan's reversed volcano silhouettes (shield 2-10 deg vs composite 25-35 deg) + VISCOSITY! stamp ->
   Biome strikes out "Only lava kills", sends a 700 C pyroclastic flow vaulting the wall & buckles the flat roof ->
   Gauge highlights 800M+ living near volcanoes & lights up 4 S-T-G-T monitoring sensors ->
   Ms Das sets the Room G3 plan -> FAULT LINE LIVE Episode 3 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('title', geo9Title(d.bg, 'Episode 3: The Lava-Proof Villa'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // 1. Establishing shot ('open')
  const cAlert = geo9Card(d.fg,
    '**VOLCANO BROCHURE AUDIT — FOUR DISASTER TRAPS:**\n1.  “Shield volcanoes are steep and explode violently”   ✗\n2.  “Only slow lava kills — my wall & flat roof stop all!”   ✗\n3.  “People live near volcanoes only because they don’t know”   ✗\n4.  “Volcanic eruptions can’t be predicted any better than quakes”   ✗',
    { w: 710, size: 22, stroke: GEO9.bad, tab: 'ROOM G3 · BROCHURE ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room G3 · Year 9 Geography · Singapore', { size: 22, fill: 'rgba(13,32,48,0.94)', stroke: GEO9.teal, sw: 3, color: '#FFFFFF' });

  // 2. Ryan's "Lava-Proof Villa" brochure ('ryan1')
  const ryanG = ep3Panel(d.fg, 696, 390, 'RYAN’S “LAVA-PROOF VILLA” BROCHURE', GEO9.gold);
  // Left illustration: Steep volcano + tiny wall + flat villa in valley
  E('rect', { x: -318, y: -120, width: 326, height: 274, rx: 14, fill: '#0B2235', stroke: GEO9.bad, 'stroke-width': 2.5 }, ryanG);
  const bgCone = ep3CompositeVolcano(ryanG, 0.72); tr(bgCone, -238, 12);
  // Tiny wall + flat villa in valley
  E('rect', { x: -162, y: 26, width: 12, height: 32, rx: 2, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, ryanG);
  const flatV = ep3Villa(ryanG, true, 0.75); tr(flatV, -76, 18);
  T(ryanG, -155, -90, 'VALLEY VILLA + TINY WALL?!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ryanG, -76, 82, 'Flat sunbathing roof ✗', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(ryanG, -155, 134, 'Built right in a steep river valley! ✗', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right claims list
  const claims = [
    ['“Shields are steep”', 'Swapped with composite! ✗'],
    ['“Only lava kills”', 'Ignores pyroclastic flows! ✗'],
    ['“Nobody knows risk”', 'Ignores soils & poverty! ✗'],
    ['“Zero prediction”', 'Ignores S-T-G-T sensors! ✗'],
  ];
  claims.forEach(([h, sub], i) => {
    const y = -118 + i * 70;
    E('rect', { x: 24, y, width: 294, height: 58, rx: 11, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2 }, ryanG);
    T(ryanG, 40, y + 24, h, { size: 17.5, weight: 800, fill: '#FFE45C' });
    T(ryanG, 40, y + 46, sub, { size: 14.5, weight: 700, fill: '#FECACA', font: FB });
  });

  // 3. SHOWPIECE: Plate confessional ('plate1') — flips volcano shapes + VISCOSITY! stamp
  const plateG = ep3Panel(d.fg, 696, 390, 'PLATE FLIPS RYAN’S VOLCANO SHAPES', GEO9.bad);
  E('rect', { x: -318, y: -116, width: 304, height: 272, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, plateG);
  T(plateG, -166, -84, 'SHIELD VOLCANO', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const shV = ep3ShieldVolcano(plateG, 0.88); tr(shV, -166, 18);
  T(plateG, -166, 98, 'Wide base · Gentle 2°–10°', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(plateG, -166, 128, 'Runny low-viscosity basalt!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 14, y: -116, width: 304, height: 272, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: GEO9.bad, 'stroke-width': 2.5 }, plateG);
  T(plateG, 166, -84, 'COMPOSITE CONE', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const coV = ep3CompositeVolcano(plateG, 0.80); tr(coV, 166, 26);
  T(plateG, 166, 98, 'Steep 25°–35° cone', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(plateG, 166, 128, 'Sticky high-viscosity blasts!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const viscStamp = geo9Stamp(d.fg, 'VISCOSITY!', '#F5B731');

  // 4. Biome confessional ('biome1') — pyroclastic flow vaults wall + wet ash buckles flat roof
  const biomeG = ep3Panel(d.fg, 696, 390, 'WHY RYAN’S VILLA FAILS INSTANTLY', GEO9.emerald);
  E('rect', { x: -318, y: -118, width: 636, height: 64, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2 }, biomeG);
  T(biomeG, 0, -79, '✗  “Only slow lava kills — a concrete wall stops everything”', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const lavaStrike = strike(biomeG, -278, -86, 278, GEO9.bad);

  // Visual hazard lane
  E('rect', { x: -318, y: -38, width: 636, height: 196, rx: 14, fill: '#0B1E30', stroke: '#334155', 'stroke-width': 2 }, biomeG);
  // Slope on left
  E('polygon', { points: '-314,154 -314,-12 -150,154', fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, biomeG);
  // Tiny wall & buckling villa on right
  E('rect', { x: -64, y: 112, width: 16, height: 42, rx: 2, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, biomeG);
  T(biomeG, -56, 102, 'Wall', { size: 13.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const sagVilla = ep3Villa(biomeG, true, 0.96); tr(sagVilla, 165, 102);

  // Pyroclastic flow cloud vaulting over the wall
  const pyroCloud = G(biomeG);
  const pyroPath = E('path', { d: 'M-302,-6 Q-188,68 -66,86 Q28,94 102,118', fill: 'none', stroke: '#EF4444', 'stroke-width': 18, 'stroke-linecap': 'round', opacity: 0.72, pathLength: 1, 'stroke-dasharray': '1 1' }, pyroCloud);
  const pyroCore = E('path', { d: 'M-302,-6 Q-188,68 -66,86 Q28,94 102,118', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, pyroCloud);
  T(biomeG, 52, 8, 'PYROCLASTIC FLOW: 700 °C · 100+ km/h!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(biomeG, 52, 34, '+ Lahars down valleys · Wet ash crushes flat roofs!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 5. Gauge confessional ('gauge1') — 800M+ people & 4 monitoring sensors
  const gaugeG = ep3Panel(d.fg, 696, 390, '800 MILLION+ AT RISK — AND WE CAN MONITOR!', GEO9.gold);
  // Top stat banner
  E('rect', { x: -316, y: -116, width: 632, height: 106, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, 0, -76, 'OVER 800 MILLION PEOPLE', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gaugeG, 0, -40, 'live within 100 km of an active volcano — incl. tens of millions in Indonesia!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Bottom 4 sensor chips
  const sChips = [
    ['S · SEISMOMETER', 'Harmonic tremors', '#38BDF8', -235],
    ['T · TILTMETER', 'Flank bulge', '#F97316', -78],
    ['G · GAS SENSOR', 'SO₂ spike', '#FFE45C', 78],
    ['T · THERMAL', 'Crater heat', '#56D69B', 235],
  ];
  const sBoxes = sChips.map(([nm, desc, col, cx]) => {
    const g = G(gaugeG);
    E('rect', { x: cx - 72, y: 18, width: 144, height: 126, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, cx, 56, nm.split(' · ')[0], { size: 28, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, 90, nm.split(' · ')[1], { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, cx, 118, desc, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  // 6. Ms Das mission roadmap ('das1')
  const cDas = geo9Card(d.fg,
    '**EPISODE 3 — ROOM G3 VOLCANO PLAN:**\n•  **Shield vs Composite** — viscosity, silica & eruption style\n•  **Primary vs Secondary Hazards** — pyroclastic flows, lahars & ash\n•  **Living with Risk** — economic (**F-G-T-M**) & social (**F-P-M**) reasons\n•  **The 3 Ps** — **Predict (S-T-G-T)**, **Protect** & **Prepare**!',
    { w: 660, size: 21.5, stroke: GEO9.good, tab: 'ROOM G3 PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('ryan1') - 0.05, { set: 'room', cast: { ryan: { x: 200, y: 455, s: 0.94, mood: 'smug' } } })
    .shot(at('plate1') - 0.05, { conf: 'plate', cast: { plate: { x: 245, y: 425, s: 0.98, mood: 'shock' } } })
    .shot(at('biome1') - 0.05, { conf: 'biome', cast: { biome: { x: 245, y: 425, s: 0.98, mood: 'annoyed' } } })
    .shot(at('gauge1') - 0.05, { conf: 'gauge', cast: { gauge: { x: 245, y: 425, s: 0.98, mood: 'happy' } } })
    .shot(at('das1') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 465, s: 0.92, mood: 'happy' }, ryan: { x: 1065, y: 475, s: 0.76, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ryan: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      ms_das: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      plate: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      biome: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      gauge: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('ryan', at('ryan1') + 0.08, 2.7);
  d.lower('plate', at('plate1') + 0.08, 2.7);
  d.lower('biome', at('biome1') + 0.08, 2.7);
  d.lower('gauge', at('gauge1') + 0.08, 2.7);
  d.lower('ms_das', at('das1') + 0.08, 2.7);
  d.shake(at('plate1') + 0.08, 7);

  d.pop(cAlert, at('open') + 0.08, end('open') + 0.15, 650, 290);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 515);
  d.pop(ryanG, at('ryan1') + 0.08, end('ryan1') + 0.15, 765, 360);
  d.pop(plateG, at('plate1') + 0.06, end('plate1') + 0.15, 770, 360);
  d.pop(biomeG, at('biome1') + 0.06, end('biome1') + 0.15, 770, 360);
  d.pop(gaugeG, at('gauge1') + 0.06, end('gauge1') + 0.15, 770, 360);
  d.pop(cDas, at('das1') + 0.08, end('das1') + 0.15, 635, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    bgCone.upd(t);
    shV.upd(t);
    coV.upd(t);
    // Plate stamp
    const stOn = t >= mid('plate1', 0.52) && t < end('plate1') + 0.15;
    op(viscStamp, stOn ? 1 : 0);
    if (stOn) { tr(viscStamp, 770, 558, 0.36); viscStamp.set(P(t, mid('plate1', 0.52), 0.3, linear)); }
    // Biome strike, pyroclastic flow & flat roof buckling
    lavaStrike.set(P(t, mid('biome1', 0.12), 0.35, easeOut));
    const pf = P(t, mid('biome1', 0.25), 0.65, easeOut);
    pyroPath.setAttribute('stroke-dashoffset', (1 - pf).toFixed(4));
    pyroCore.setAttribute('stroke-dashoffset', (1 - pf).toFixed(4));
    sagVilla.sag(P(t, mid('biome1', 0.62), 0.7, ease));
    // Gauge 4 sensors pop-in
    sBoxes.forEach((b, i) => op(b, P(t, mid('gauge1', 0.22 + i * 0.10), 0.24, pop)));
  };
});
