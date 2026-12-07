/* Scene 3: Singapore's High-Tech Food Resilience.
   Import Vulnerability (<1% farmland, >90% imported from >180 countries, Malaysia 2022 chicken export ban) ->
   Policy Evolution Timeline (2019 SFA '30 by 30' -> Nov 2025 'Singapore Food Story 2' 2035 targets: 20% fibre & 30% protein) ->
   SHOWPIECE: Animated Indoor Vertical Farm (Sky Greens & Lim Chu Kang LED hydroponics/aeroponics, up to 90% less water) + Closed Aquaculture + Alt Proteins ->
   Balanced Evaluation Compare (High yield/m2 & weather-proof vs Heavy LED electricity cost) ->
   Pairing Strategy (Local agri-tech buffer + >180 diverse import countries). */
scene('sgfood', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Singapore Import Vulnerability ('vuln') */
  const vulnP = ep7Panel(d.fg, 710, 444, 'SINGAPORE’S FOOD IMPORT VULNERABILITY', GEO9.bad);
  E('rect', { x: -322, y: -140, width: 306, height: 170, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, vulnP);
  T(vulnP, -169, -104, 'IMPORT RELIANCE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(vulnP, -169, -46, '>90%', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vulnP, -169, -10, 'of food imported from >180 countries', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vulnP, -169, 14, '(<1% of land available for farming!)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 16, y: -140, width: 306, height: 170, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, vulnP);
  T(vulnP, 169, -104, 'SUPPLY CHAIN SHOCKS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ['• Extreme climate & droughts', '• Pandemics disrupting shipping', '• Export bans by neighbours!'].forEach((s, i) =>
    T(vulnP, 32, -62 + i * 32, s, { size: 15, weight: 700, fill: '#F8FAFC', font: FB }));

  E('rect', { x: -322, y: 50, width: 644, height: 132, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.5 }, vulnP);
  T(vulnP, 0, 86, 'REAL SHOCK: MALAYSIA’S 2022 TEMPORARY CHICKEN EXPORT BAN', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vulnP, 0, 120, 'Even with >180 import countries, one neighbour’s export ban immediately', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vulnP, 0, 148, 'squeezed fresh chicken supplies — proving local capability is vital!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 2. Policy Evolution: 30 by 30 -> Singapore Food Story 2 ('targets') */
  const tgtP = ep7Panel(d.fg, 710, 444, 'SINGAPORE FOOD AGENCY: POLICY UPDATE (2019 → 2025)', GEO9.gold);
  // Left: Original 2019 '30 by 30'
  E('rect', { x: -322, y: -136, width: 282, height: 254, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, tgtP);
  T(tgtP, -181, -98, '2019 ORIGINAL GOAL', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tgtP, -181, -46, '“30 by 30”', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tgtP, -181, 0, 'Build agri-food capacity', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(tgtP, -181, 26, 'to produce 30% of', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(tgtP, -181, 52, 'nutritional needs', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(tgtP, -181, 78, 'locally by 2030.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });

  const updArr = arrow(tgtP, -36, -10, 20, -10, { color: GEO9.gold, width: 6, head: 14 });

  // Right: Nov 2025 Singapore Food Story 2
  const box25 = G(tgtP);
  E('rect', { x: 26, y: -136, width: 296, height: 254, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 3 }, box25);
  T(box25, 174, -98, 'NOV 2025 UPDATE (2035 TARGETS)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(box25, 174, -62, '“Singapore Food Story 2”', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 46, y: -36, width: 256, height: 64, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: GEO9.good, 'stroke-width': 2 }, box25);
  T(box25, 174, -8, '20% OF FIBRE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(box25, 174, 16, 'Veg, beansprouts & mushrooms', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 46, y: 40, width: 256, height: 64, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: GEO9.sky, 'stroke-width': 2 }, box25);
  T(box25, 174, 68, '30% OF PROTEIN', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(box25, 174, 92, 'Locally farmed eggs & seafood', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -322, y: 136, width: 644, height: 54, rx: 10, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2 }, tgtP);
  T(tgtP, 0, 169, 'Cite “30 by 30” AND Nov 2025 update: 20% fibre & 30% protein by 2035!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. SHOWPIECE: Animated High-Tech Vertical Farm & Agri-Tech ('vertical') */
  const vertP = ep7Panel(d.fg, 710, 444, 'SINGAPORE AGRI-TECH: VERTICAL FARMS & AQUACULTURE', GEO9.emerald);
  // Left: Animated 3-tier LED vertical hydroponic tower
  E('rect', { x: -322, y: -140, width: 320, height: 328, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: GEO9.emerald, 'stroke-width': 2.5 }, vertP);
  T(vertP, -162, -108, 'VERTICAL INDOOR FARMS', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vertP, -162, -84, 'Sky Greens & Lim Chu Kang', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const trays = [], ledGlows = [], plants = [];
  for (let row = 0; row < 3; row++) {
    const ty = -36 + row * 68;
    // LED light strip above tray
    const led = E('rect', { x: -286, y: ty - 24, width: 248, height: 8, rx: 4, fill: '#E879F9' }, vertP);
    ledGlows.push(led);
    // Hydroponic tray
    E('rect', { x: -292, y: ty + 14, width: 260, height: 14, rx: 4, fill: '#334155', stroke: '#38BDF8', 'stroke-width': 2 }, vertP);
    for (let col = 0; col < 4; col++) {
      const pl = ep7Plant(vertP, 0.85);
      tr(pl, -252 + col * 60, ty + 6);
      plants.push(pl);
    }
    trays.push(ty);
  }
  E('rect', { x: -302, y: 140, width: 280, height: 34, rx: 8, fill: 'rgba(34,197,94,0.22)' }, vertP);
  T(vertP, -162, 162, 'Hydroponics/Aeroponics · 90% less water!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Right top: Closed-containment aquaculture
  E('rect', { x: 14, y: -140, width: 308, height: 156, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, vertP);
  T(vertP, 168, -108, 'CLOSED AQUACULTURE', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(vertP, 168, -72, '• Recirculating enclosed fish tanks', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vertP, 168, -44, '• Shields fish from algae blooms', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vertP, 168, -16, '• Protects against marine oil spills!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right bottom: Alternative proteins
  E('rect', { x: 14, y: 32, width: 308, height: 156, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: GEO9.violet, 'stroke-width': 2.5 }, vertP);
  T(vertP, 168, 64, 'ALTERNATIVE PROTEINS', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(vertP, 168, 100, '• Plant-based meats & tofu tech', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vertP, 168, 128, '• Precision fermentation proteins', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vertP, 168, 156, '• Tiny land & water footprint!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Balanced Evaluation ('eval') */
  const evalP = geo9Compare(d.fg,
    { title: 'ADVANTAGES ✓', col: GEO9.good,
      body: '• Far **higher yield per m²** on tiny plots\n• Uses **up to 90% less water**\n• **Year-round**, weather-proof harvests' },
    { title: 'CHALLENGES ✗', col: GEO9.bad,
      body: '• **LED grow-lights** & climate control burn heavy **electricity**\n• Higher costs make local greens **pricier** than cheap imports' },
    { w: 720 });

  /* 5. Pairing Resilience Strategy ('pair') */
  const pairC = geo9Card(d.fg,
    '**WHY NOT 100% SELF-SUFFICIENCY?**\n•  Tiny **<1%** land & high energy limits make 100% impossible\n•  Smart resilience = **Local Agri-Tech Buffer** + **>180 Diverse Import Sources**!',
    { w: 710, size: 22, stroke: GEO9.gold, tab: 'FOOD RESILIENCE', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('targets') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('vertical') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('pair') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(vulnP, at('vuln') + 0.05, end('vuln') + 0.2, 775, 385);
  d.pop(tgtP, at('targets') + 0.05, end('targets') + 0.2, 775, 385);
  d.pop(vertP, at('vertical') + 0.05, end('vertical') + 0.2, 775, 385);
  d.pop(evalP, at('eval') + 0.05, end('eval') + 0.2, 775, 385);
  d.pop(pairC, at('pair') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // 2. Policy arrow & 2025 card pop
    updArr.set(P(t, mid('targets', 0.34), 0.35, easeOut));
    op(box25, P(t, mid('targets', 0.42), 0.35, pop));
    // 3. Vertical farm LED shimmer & plant growth
    const pg = P(t, mid('vertical', 0.12), 0.75, pop);
    plants.forEach(pl => pl.grow(pg));
    ledGlows.forEach((led, i) => {
      led.style.opacity = (0.72 + 0.28 * Math.sin(t * 4 + i * 1.1)).toFixed(3);
    });
  };
});
