/* Scene 0: Cold open (no card).
   Room G3 establishing alert (4 Fast Fashion & Geo-Skills Myths) ->
   Ryan unveils his "$15 Bargain Showcase" (polyester eco claim, charity bins + Bangladesh boycott, 50->100 = +50%, India 1.2 gha uniform) ->
   SHOWPIECE: Biome confessional with animated 25,000 km world-tour T-shirt arc, 2,700 L water bar vs oil-based polyester microfibres + TRADE-OFF TRAP stamp ->
   Plate confessional: Kantamanto Market Accra (~40% charity bale waste) vs Bangladesh RMG (>4M jobs, >80% exports) ->
   Gauge confessional: Percentage change N-O-O fix (+100% not +50%) + India 1.2 gha choropleth hiding Mumbai vs rural Bihar ->
   Ms Das sets Episode 8 mission -> FAULT LINE LIVE Episode 8 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('title', geo9Title(d.bg, 'Episode 8: The $15 World Tour'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  // 1. Establishing alert ('open')
  const cAlert = geo9Card(d.fg,
    '**FAST FASHION & GEO-SKILLS AUDIT — 4 MYTHS:**\n1.  “Swap cotton for **polyester** = instant eco-win!”   ✗\n2.  “**Charity bins** erase waste — just boycott **Bangladesh**!”   ✗\n3.  “Doubling **50** shirts to **100** is a **+50%** rise!”   ✗\n4.  “A **choropleth** map gives every town’s exact score!”   ✗',
    { w: 716, size: 22, stroke: GEO9.bad, tab: 'ROOM G3 · WARDROBE AUDIT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room G3 · Year 9 Geography · Singapore', { size: 22, fill: 'rgba(13,32,48,0.94)', stroke: GEO9.teal, sw: 3, color: '#FFFFFF' });

  // 2. Ryan's "$15 Bargain" 4-box easel ('ryan1')
  const ryanG = ep8Panel(d.fg, 696, 376, 'RYAN’S “$15 BARGAIN” ECO-SHOWCASE', GEO9.gold);
  const rBoxes = [
    [-316, -110, 'POLYESTER = ECO-WIN?', '“Saves water, zero footprint!” ✗', GEO9.bad],
    [14, -110, 'CHARITY + BOYCOTT?', '“Donate old stuff, stop exports!” ✗', GEO9.bad],
    [-316, 26, '50 → 100 = +50%?!', '“Doubling is clearly +50%!” ✗', GEO9.bad],
    [14, 26, 'UNIFORM CHOROPLETH?', '“Every Indian town = 1.2 gha!” ✗', GEO9.bad],
  ];
  rBoxes.forEach(([x, y, h1, h2, col]) => {
    E('rect', { x, y, width: 302, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, ryanG);
    T(ryanG, x + 151, y + 46, h1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ryanG, x + 151, y + 84, h2, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  });

  // 3. SHOWPIECE: Biome confessional ('biome1') — 25,000 km tour + 2,700 L vs Polyester Microfibres
  const biomeG = ep8Panel(d.fg, 696, 376, 'BIOME’S REALITY CHECK: 25,000 km & FIBRE TRAP!', GEO9.emerald);
  // Top row: Cotton T-shirt world tour + 2,700 L
  E('rect', { x: -316, y: -112, width: 632, height: 120, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, biomeG);
  const sh1 = ep8Shirt(biomeG, 0.85, '#38BDF8', '$15'); tr(sh1, -245, -52);
  E('path', { d: 'M-192,-56 Q-55,-106 82,-56', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, biomeG);
  const tourDot = E('circle', { r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, biomeG);
  T(biomeG, -55, -86, '>25,000 km · 4 countries', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bWater = ep8Bar(biomeG, 240, 20, '#38BDF8'); tr(bWater, -175, -36);
  T(biomeG, 195, -62, '~2,700 L', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(biomeG, 195, -34, 'water / cotton shirt!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom row: Polyester oil & microfibres
  E('rect', { x: -316, y: 24, width: 632, height: 132, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, biomeG);
  T(biomeG, -296, 56, 'POLYESTER TRADE-OFF (OIL-BASED PLASTIC):', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  T(biomeG, -296, 86, '•  Made from crude oil → fossil CO₂ emissions', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(biomeG, -296, 114, '•  Sheds microplastic fibres into marine food chains', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(biomeG, -296, 142, '•  Takes 200+ years to break down in landfill!', { size: 15.5, weight: 800, fill: '#FFE45C', font: FB });
  const fibres = [];
  for (let i = 0; i < 6; i++) {
    fibres.push(E('path', { d: 'M-8,0 Q0,-6 8,0 Q16,6 24,0', fill: 'none', stroke: i % 2 ? '#38BDF8' : '#F06A8A', 'stroke-width': 3, 'stroke-linecap': 'round' }, biomeG));
  }
  const trapStamp = geo9Stamp(d.fg, 'TRADE-OFF TRAP!', '#EF4444');

  // 4. Plate confessional ('plate1') — Ghana Waste vs Bangladesh Jobs
  const plateG = ep8Panel(d.fg, 696, 376, 'CHARITY BALES & THE BANGLADESH TRADE-OFF!', GEO9.bad);
  E('rect', { x: -316, y: -110, width: 300, height: 256, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, plateG);
  T(plateG, -166, -74, 'KANTAMANTO, ACCRA', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(plateG, -166, -34, '~40% UNUSABLE WASTE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ghBar = ep8Bar(plateG, 240, 22, GEO9.bad); tr(ghBar, -286, -8);
  T(plateG, -166, 48, 'Oversupply of HIC charity bales', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(plateG, -166, 74, 'clogs local drains & beaches!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -294, y: 98, width: 256, height: 32, rx: 8, fill: 'rgba(239,68,68,0.24)' }, plateG);
  T(plateG, -166, 119, 'DONATING ≠ NO WASTE', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: 16, y: -110, width: 300, height: 256, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, plateG);
  T(plateG, 166, -74, 'BANGLADESH GARMENTS', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(plateG, 166, -32, '>4 MILLION JOBS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(plateG, 166, 4, '(Majority women employed!)', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(plateG, 166, 44, '>80% of export earnings', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(plateG, 166, 74, 'Boycott hurts workers — fix pay!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 38, y: 98, width: 256, height: 32, rx: 8, fill: 'rgba(34,197,94,0.22)' }, plateG);
  T(plateG, 166, 119, 'FIX PAY, DON’T BOYCOTT', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. Gauge confessional ('gauge1') — +100% N-O-O + Choropleth Gap
  const gaugeG = ep8Panel(d.fg, 696, 376, 'GEO-SKILLS FACT CHECK: % CHANGE & CHOROPLETHS', GEO9.gold);
  E('rect', { x: -316, y: -110, width: 298, height: 256, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, -167, -74, 'PERCENTAGE CHANGE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gaugeG, -167, -34, '50 → 100 = +50%?', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const pctStrike = strike(gaugeG, -264, -40, -70, GEO9.bad);
  T(gaugeG, -167, 14, 'Divide by ORIGINAL (Old):', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(gaugeG, -167, 50, '(100 − 50) ÷ 50 × 100', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -272, y: 76, width: 210, height: 48, rx: 10, fill: 'rgba(34,197,94,0.22)', stroke: GEO9.good, 'stroke-width': 2 }, gaugeG);
  T(gaugeG, -167, 107, '= +100% RISE!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: 10, y: -110, width: 306, height: 256, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, gaugeG);
  T(gaugeG, 163, -74, 'CHOROPLETH MAP TRAP', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gaugeG, 163, -34, 'India Avg = 1.2 gha/person', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gaugeG, 163, 6, 'One national shade HIDES', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gaugeG, 163, 34, 'huge rich–poor gaps inside:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gaugeG, 163, 74, 'Wealthy Mumbai  vs  Rural Bihar', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gaugeG, 163, 114, 'National average ≠ every town!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Ms Das mission roadmap ('das1')
  const cDas = geo9Card(d.fg,
    '**ROOM G3 MISSION — FAST FASHION & GEO-SKILLS:**\n•  **Supply Chains**: TNCs, 52 micro-seasons, containers & $20 split\n•  **Impacts**: Aral Sea (~90%), dyes, microfibres & Rana Plaza (2013)\n•  **Slow Fashion**: cost/wear, Fairtrade, greenwashing & EPR laws\n•  **Geo-Skills**: Choropleth vs Proportional, **TEA**, **N-O-O** & **PEEL**!',
    { w: 676, size: 20.5, stroke: GEO9.good, tab: 'EPISODE 8 MISSION', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('ryan1') - 0.05, { set: 'room', cast: { ryan: { x: 200, y: 455, s: 0.94, mood: 'smug' } } })
    .shot(at('biome1') - 0.05, { conf: 'biome', cast: { biome: { x: 245, y: 425, s: 0.98, mood: 'shock' } } })
    .shot(at('plate1') - 0.05, { conf: 'plate', cast: { plate: { x: 245, y: 425, s: 0.98, mood: 'annoyed' } } })
    .shot(at('gauge1') - 0.05, { conf: 'gauge', cast: { gauge: { x: 245, y: 425, s: 0.98, mood: 'deadpan' } } })
    .shot(at('das1') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 465, s: 0.92, mood: 'happy' }, ryan: { x: 1065, y: 475, s: 0.76, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ryan: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      ms_das: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      plate: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      biome: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      gauge: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('ryan', at('ryan1') + 0.08, 2.7);
  d.lower('biome', at('biome1') + 0.08, 2.7);
  d.lower('plate', at('plate1') + 0.08, 2.7);
  d.lower('gauge', at('gauge1') + 0.08, 2.7);
  d.lower('ms_das', at('das1') + 0.08, 2.7);
  d.shake(at('biome1') + 0.08, 7);

  d.pop(cAlert, at('open') + 0.08, end('open') + 0.15, 650, 290);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 515);
  d.pop(ryanG, at('ryan1') + 0.08, end('ryan1') + 0.15, 765, 355);
  d.pop(biomeG, at('biome1') + 0.06, end('biome1') + 0.15, 770, 355);
  d.pop(plateG, at('plate1') + 0.06, end('plate1') + 0.15, 770, 355);
  d.pop(gaugeG, at('gauge1') + 0.06, end('gauge1') + 0.15, 770, 355);
  d.pop(cDas, at('das1') + 0.08, end('das1') + 0.15, 635, 340);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    // Biome world-tour dot, water bar, drifting microfibres, stamp
    const u = ((t * (S.reduce ? 0.18 : 0.55)) % 1);
    const qx = (1 - u) * (1 - u) * (-192) + 2 * (1 - u) * u * (-55) + u * u * 82;
    const qy = (1 - u) * (1 - u) * (-56) + 2 * (1 - u) * u * (-106) + u * u * (-56);
    attr(tourDot, 'cx', qx); attr(tourDot, 'cy', qy);
    bWater.set(0.92 * P(t, mid('biome1', 0.22), 0.45, easeOut));
    fibres.forEach((f, i) => {
      const fx = 165 + ((i * 23 + t * (S.reduce ? 8 : 26)) % 120);
      const fy = 68 + (i % 3) * 28 + Math.sin(t * 3 + i) * 5;
      tr(f, fx, fy, 0.85, Math.sin(t * 2 + i) * 14);
    });
    const stOn = t >= mid('biome1', 0.68) && t < end('biome1') + 0.15;
    op(trapStamp, stOn ? 1 : 0);
    if (stOn) { tr(trapStamp, 975, 472, 0.36); trapStamp.set(P(t, mid('biome1', 0.68), 0.3, linear)); }
    // Plate waste bar
    ghBar.set(0.40 * P(t, mid('plate1', 0.20), 0.45, easeOut));
    // Gauge strike
    pctStrike.set(P(t, mid('gauge1', 0.28), 0.35, easeOut));
  };
});
