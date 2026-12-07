/* Scene 5: Global distribution, TEA & hotspots.
   Ring of Fire vs Hawaii discovery -> TEA framework panel -> Trend (linear belts vs quiet interiors) ->
   SHOWPIECE animated Pacific Ring of Fire (40,000 km, ~75% volcanoes, ~80-90% quakes) ->
   Mid-Atlantic Ridge & Alpide belt -> SHOWPIECE animated Hawaiian Hotspot Conveyor Belt (Big Island active vs Kauai 5 Myr NW) ->
   Worked Example: Kauai plate speed (500 km / 5 Myr = 10 cm/yr) ->
   Singapore's Sunda Plate shelter (~500 km NE of Sumatra trench) -> Submarine volcano bonus & TEA summary. */
scene('global', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle: Pacific Horseshoe + Hawaii Anomaly ('puzzle') */
  const puzP = ep1Panel(d.fg, 710, 420, 'DISCOVERY: RING OF FIRE vs HAWAII (3,500 km INLAND!)', GEO9.gold);
  E('rect', { x: -316, y: -124, width: 632, height: 224, rx: 14, fill: '#0A2942', stroke: '#38BDF8', 'stroke-width': 2 }, puzP);
  E('path', { d: 'M-185,78 C-215,12 -198,-64 -132,-94 C-46,-116 68,-112 142,-82 C198,-46 212,24 180,82', fill: 'none', stroke: '#EF4444', 'stroke-width': 8, 'stroke-dasharray': '12 7' }, puzP);
  T(puzP, 0, -70, '>75% OF ACTIVE VOLCANOES RING THE PACIFIC', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const hawGlow = E('circle', { cx: 4, cy: 6, r: 34, fill: glow('#FFE45C') }, puzP);
  E('circle', { cx: 4, cy: 6, r: 10, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 3 }, puzP);
  T(puzP, 4, 38, 'Kīlauea, Hawaii', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 4, 62, '3,500 km from nearest plate margin!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(puzP, 0, 146, 'How can volcanoes ring plate edges AND erupt mid-ocean?', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 2. TEA Framework ('tea') */
  const teaP = ep1Panel(d.fg, 710, 434, 'MAP DESCRIPTION SECRET: ALWAYS USE T – E – A!', GEO9.teal);
  const TEA = [
    ['T  TREND', 'State the overall pattern: uneven, narrow linear belts on plate margins', '#38BDF8'],
    ['E  EVIDENCE', 'Cite named belts, countries & exact numbers (Pacific Ring of Fire, 75%)', '#F5B731'],
    ['A  ANOMALY', 'Name exceptions far from margins — intra-plate hotspots like Hawaii!', '#56D69B'],
  ];
  const teaRows = TEA.map(([k, v, col], i) => {
    const g = G(teaP), y = -126 + i * 86;
    E('rect', { x: -320, y, width: 640, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, -296, y + 28, k, { size: 21, weight: 800, fill: col });
    T(g, -296, y + 54, v, { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });
  T(teaP, 0, 174, '✗ NEVER write just “dots everywhere” or “on the coast”!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 3. Trend: Linear Belts vs Quiet Interiors ('trend') */
  const trdP = geo9Compare(d.fg,
    { title: 'WHERE HAZARDS CLUSTER', col: '#EF4444',
      body: '**Narrow, linear belts** along plate margins!\n\n• **Earthquakes:** ALL FOUR margins\n• **Volcanoes:** ONLY constructive & destructive (absent on conservative & collision!)' },
    { title: 'MOSTLY QUIET INTERIORS', col: GEO9.good,
      body: 'Far inside tectonic plates:\n\n• **Central Australia**\n• **Siberia**\n• **Eastern Brazil**\n\nRare hazards except hotspots!' },
    { w: 720 });

  /* 4. SHOWPIECE: Pacific Ring of Fire ('ring') */
  const ringP = ep1Panel(d.fg, 718, 452, 'E — EVIDENCE: THE PACIFIC RING OF FIRE (40,000 km)', '#EF4444');
  E('rect', { x: -324, y: -136, width: 648, height: 230, rx: 14, fill: '#0A2942', stroke: '#38BDF8', 'stroke-width': 2 }, ringP);
  // Stylized Pacific rim land blocks left (Asia/NZ) & right (Americas)
  E('path', { d: 'M-312,-96 L-232,-104 L-204,-38 L-234,36 L-278,76 L-312,54 Z', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 1.5 }, ringP);
  E('path', { d: 'M216,-106 L310,-98 L314,-14 L268,24 L286,82 L226,86 L204,16 L184,-34 Z', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 1.5 }, ringP);
  // Glowing horseshoe belt
  const rofPath = E('path', { d: 'M-196,76 C-218,10 -208,-66 -140,-102 C-42,-128 84,-126 164,-90 C216,-54 234,18 206,80', fill: 'none', stroke: '#EF4444', 'stroke-width': 9, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, ringP);
  const rofNodes = [
    [-204, 52, 'NZ'], [-204, 4, 'Indonesia'], [-192, -48, 'Japan'], [-64, -114, 'Alaska'],
    [146, -90, 'California'], [212, -26, 'Mexico'], [216, 48, 'Chile/Peru'],
  ].map(([x, y, lbl]) => {
    const ng = G(ringP);
    E('circle', { cx: x, cy: y, r: 7, fill: '#FFE45C', stroke: '#DC2626', 'stroke-width': 2.5 }, ng);
    const ox = x < -100 ? -62 : (x > 100 ? 60 : 0);
    const oy = Math.abs(x) <= 100 ? 22 : 5;
    T(ng, x + ox, y + oy, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return ng;
  });
  T(ringP, 0, -40, 'Pacific · Nazca · Cocos', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(ringP, 0, -14, '& Philippine Sea Plates', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Big stat tiles at bottom
  E('rect', { x: -324, y: 112, width: 310, height: 84, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2.5 }, ringP);
  T(ringP, -169, 150, '≈ 75% of Volcanoes', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ringP, -169, 178, 'Over 450 active volcanoes!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 14, y: 112, width: 310, height: 84, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: GEO9.sky, 'stroke-width': 2.5 }, ringP);
  T(ringP, 169, 150, '≈ 80–90% of Quakes', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ringP, 169, 178, '40,000 km horseshoe rim!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 5. Two More Belts: Mid-Atlantic Ridge & Alpide ('otherbelts') */
  const obP = geo9Compare(d.fg,
    { title: 'MID-ATLANTIC RIDGE', col: '#F97316',
      body: 'Continuous constructive belt down the middle of the Atlantic!\n\n• Mild earthquakes\n• Submarine volcanoes\n• Surfaces as dry land at **Iceland**!' },
    { title: 'ALPIDE BELT', col: GEO9.gold,
      body: '**Himalayan–Mediterranean** zone: S. Europe → Turkey → Iran → Nepal → Tibet\n\n• Fierce collision quakes\n• Volcanoes ONLY at small subduction zones (Italy/Greece) — **NOT Himalayas**!' },
    { w: 720 });

  /* 6. SHOWPIECE: Hawaiian Hotspot Conveyor Belt ('hotspot') */
  const hotP = ep1Panel(d.fg, 718, 452, 'A — ANOMALY: HAWAIIAN HOTSPOT CONVEYOR BELT', GEO9.gold);
  // Ocean sky + plate + hot mantle
  E('rect', { x: -324, y: -134, width: 648, height: 114, rx: 6, fill: '#0C4A6E' }, hotP);
  E('rect', { x: -324, y: 38, width: 648, height: 114, rx: 8, fill: 'rgba(185,28,28,0.34)', stroke: '#F97316', 'stroke-width': 2 }, hotP);
  // Moving Pacific Plate slab (oceanic lithosphere)
  E('rect', { x: -324, y: -20, width: 648, height: 58, fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, hotP);
  arrow(hotP, 108, 9, -158, 9, { color: '#FFFFFF', width: 6, head: 14 });
  T(hotP, -24, 30, 'Pacific Plate drifts NW (~8–10 cm/yr)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E0F2FE', font: FB });
  // Stationary Mantle Plume (fixed at x = 188)
  const plumeGlow = E('ellipse', { cx: 188, cy: 96, rx: 62, ry: 48, fill: glow('#FF6B35') }, hotP);
  E('path', { d: 'M158,152 L176,38 L182,-20 L194,-20 L200,38 L218,152 Z', fill: linGrad('#FFE45C', '#DC2626', true) }, hotP);
  T(hotP, 188, 134, 'STATIONARY MANTLE PLUME', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Age-ordered island chain riding NW on the plate
  const islChain = G(hotP);
  // Active Big Island right above plume
  const bigIsl = ep1Volcano(islChain, 'shield', 0.72); tr(bigIsl, 188, -44);
  T(islChain, 188, -110, 'Big Island (SE)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(islChain, 188, -90, 'Active: Kīlauea, Mauna Loa', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Older mid-islands
  E('polygon', { points: '-36,-20 12,-58 60,-20', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, islChain);
  T(islChain, 12, -72, 'Older (extinct)', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Oldest Kauai (NW)
  E('polygon', { points: '-232,-20 -196,-44 -160,-20', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, islChain);
  T(islChain, -196, -74, 'Kauaʻi (NW · ~5 Myr)', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(islChain, -196, -54, 'Extinct & eroded!', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -324, y: 160, width: 648, height: 48, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: GEO9.gold, 'stroke-width': 2 }, hotP);
  T(hotP, 0, 191, 'Fixed plume + moving plate = island chain (also Yellowstone & Galápagos)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 7. Worked Example: Pacific Plate Speed from Kauai ('hawaiicalc') */
  const hawCalc = geo9Steps(d.fg, 'WORKED EXAMPLE: PACIFIC PLATE SPEED FROM KAUAʻI', [
    ['DATA', '**Kauaʻi** = **500 km** NW · age = **5 Myr**'],
    ['TO CM', '**500 km × 100,000** = **50,000,000 cm**'],
    ['DIVIDE', '**50,000,000 ÷ 5,000,000 yr** = **10 cm/yr**!'],
    ['SHORTCUT', '**500 ÷ 5 ÷ 10 = 10 cm/yr** · Direction: **NW** ✓'],
  ], { w: 720, stroke: GEO9.emerald });

  /* 8. Singapore's Sunda Plate Shelter ('singapore') */
  const sgP = ep1Panel(d.fg, 710, 428, 'SINGAPORE’S SHELTER INSIDE THE SUNDA PLATE', GEO9.teal);
  E('rect', { x: -316, y: -128, width: 632, height: 220, rx: 14, fill: '#0A2942', stroke: '#38BDF8', 'stroke-width': 2 }, sgP);
  // Sumatra trench line on SW + island
  E('path', { d: 'M-274,-40 L-120,74', stroke: '#EF4444', 'stroke-width': 6, 'stroke-dasharray': '10 6' }, sgP);
  E('path', { d: 'M-220,-52 L-100,40 L-126,58 L-246,-32 Z', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, sgP);
  T(sgP, -198, 42, 'Sunda Trench', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(sgP, -172, -10, 'Sumatra', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sumRings = ep1QuakeRings(sgP, '#FF6B6B', 95); tr(sumRings, -195, 16);
  // Distance arrow to Singapore
  arrow(sgP, -142, -16, 134, -56, { color: '#FFE45C', width: 4, head: 11 });
  T(sgP, -10, -56, '~500 km NE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Singapore dot + swaying HDB tower
  const hdb = G(sgP); tr(hdb, 186, -42);
  E('rect', { x: -18, y: -52, width: 36, height: 64, rx: 4, fill: '#14B8A6', stroke: '#FFFFFF', 'stroke-width': 2.5 }, hdb);
  for (let r = 0; r < 3; r++) E('rect', { x: -11, y: -42 + r * 16, width: 22, height: 8, rx: 2, fill: '#FEF08A' }, hdb);
  T(sgP, 186, 38, 'SINGAPORE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sgP, 186, 62, '(Stable Sunda Plate)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -316, y: 112, width: 632, height: 74, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, sgP);
  T(sgP, 0, 144, 'Spared direct fault ruptures & volcanoes —', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(sgP, 0, 172, 'yet distant Sumatran megathrust waves can make tall HDB towers gently sway!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 9. Submarine Bonus + TEA Checklist ('teasum') */
  const teaSum = geo9Card(d.fg,
    '**3-MARK GLOBAL DISTRIBUTION CHECKLIST (T-E-A):**\n•  **Trend:** Narrow linear belts along plate margins\n•  **Evidence:** Pacific Ring of Fire (~75% volcanoes, ~80–90% quakes)\n•  **Anomaly:** Stationary hotspots like **Hawaii** (+ new volcano **975 m** deep, **35 km** SE!)',
    { w: 710, size: 22, stroke: GEO9.gold, tab: 'FULL TEA MARKS', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('tea') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('trend') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('ring') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('otherbelts') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('hotspot') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('hawaiicalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('singapore') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('teasum') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(teaP, at('tea') + 0.05, end('tea') + 0.2, 775, 385);
  d.pop(trdP, at('trend') + 0.05, end('trend') + 0.2, 775, 385);
  d.pop(ringP, at('ring') + 0.05, end('ring') + 0.2, 775, 385);
  d.pop(obP, at('otherbelts') + 0.05, end('otherbelts') + 0.2, 775, 385);
  d.pop(hotP, at('hotspot') + 0.05, end('hotspot') + 0.2, 775, 385);
  d.pop(hawCalc, at('hawaiicalc') + 0.05, end('hawaiicalc') + 0.2, 775, 385);
  d.pop(sgP, at('singapore') + 0.05, end('singapore') + 0.2, 775, 385);
  d.pop(teaSum, at('teasum') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    tr(hawGlow, 4, 6, 0.9 + 0.2 * Math.sin(t * 5));
    // TEA cascade
    if (t >= at('tea') && t <= end('tea') + 0.3) {
      teaRows.forEach((g, i) => op(g, P(t, mid('tea', 0.14 + i * 0.24), 0.26, pop)));
    }
    // Ring of Fire draw + nodes
    if (t >= at('ring') && t <= end('ring') + 0.3) {
      rofPath.setAttribute('stroke-dashoffset', (1 - P(t, mid('ring', 0.06), 1.2, easeOut)).toFixed(4));
      rofNodes.forEach((ng, i) => op(ng, P(t, mid('ring', 0.14 + i * 0.08), 0.22, pop)));
    }
    // Hawaiian hotspot pulse & active eruption
    if (t >= at('hotspot') && t <= end('hotspot') + 0.3) {
      bigIsl.erupt(t);
      tr(plumeGlow, 188, 96, 0.92 + 0.14 * Math.sin(t * 5));
    }
    // Hawaii calc steps
    hawCalc.step(P(t, mid('hawaiicalc', 0.06), 0.2, linear) + P(t, mid('hawaiicalc', 0.28), 0.2, linear) + P(t, mid('hawaiicalc', 0.52), 0.2, linear) + P(t, mid('hawaiicalc', 0.76), 0.2, linear));
    // Singapore gentle HDB sway + Sumatran waves
    if (t >= at('singapore') && t <= end('singapore') + 0.3) {
      sumRings.upd(t, 0.55);
      tr(hdb, 186, -42, 1, Math.sin(t * 3.5) * 4);
    }
  };
});
