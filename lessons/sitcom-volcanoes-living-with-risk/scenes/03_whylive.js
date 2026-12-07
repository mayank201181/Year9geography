/* Scene 3: Why 800 million live near volcanoes.
   Java risk-perception puzzle (30+ volcanoes, 150M+ people) ->
   F: Fertile weathered volcanic soils (Merapi & Etna, 2-3 crops/yr) ->
   SHOWPIECE G: Animated geothermal turbine plant (Iceland: 25-30% elec, 85-90% home heating) ->
   T & M: Tourism (Fuji, Blue Lagoon, Pompeii) & Mining (Kawah Ijen 70-90 kg sulphur) ->
   Social F-P-M factors (Family/culture, Poverty/no choice, Monitoring trust) ->
   Worked Math: 4.5 -> 7.2 t/ha = 60% higher rice yield! ->
   Balanced F-G-T-M + F-P-M exam wrap. */
scene('whylive', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Java Risk-Perception Puzzle ('puzzle') */
  const puzP = ep3Panel(d.fg, 710, 444, 'RISK PERCEPTION: WHY STAY IN JAVA?', GEO9.gold);
  // Top Java fact strip
  E('rect', { x: -322, y: -138, width: 644, height: 82, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, puzP);
  T(puzP, 0, -104, 'JAVA, INDONESIA  ≈  SIZE OF ENGLAND', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 0, -72, '30+ active volcanoes   ·   OVER 150 MILLION PEOPLE!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Animated tipping risk-reward scale
  const scaleG = G(puzP); tr(scaleG, 0, 54);
  E('polygon', { points: '-24,96 0,44 24,96', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2.5 }, scaleG);
  const beam = G(scaleG); tr(beam, 0, 44);
  E('line', { x1: -240, y1: 0, x2: 240, y2: 0, stroke: '#CBD5E1', 'stroke-width': 7, 'stroke-linecap': 'round' }, beam);
  // Left heavy pan: Everyday rewards
  E('rect', { x: -292, y: -62, width: 210, height: 54, rx: 12, fill: 'rgba(86,214,155,0.20)', stroke: GEO9.good, 'stroke-width': 2.5 }, beam);
  T(beam, -187, -38, 'CERTAIN DAILY REWARD', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(beam, -187, -18, 'Soils · Energy · Jobs', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Right light pan: Rare risk
  E('rect', { x: 82, y: -62, width: 210, height: 54, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: GEO9.bad, 'stroke-width': 2.5 }, beam);
  T(beam, 187, -38, 'RARE CATASTROPHE', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(beam, 187, -18, 'Once every 50–200 yrs', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(puzP, 0, 182, 'People weigh immediate daily benefits heavier than rare future blasts!', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 2. F — Fertile Weathered Volcanic Soils ('soils') */
  const soilP = ep3Panel(d.fg, 710, 444, 'F — FERTILE WEATHERED VOLCANIC SOILS', GEO9.emerald);
  // Weathering 2-step warning box
  E('rect', { x: -322, y: -136, width: 644, height: 78, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2 }, soilP);
  T(soilP, 0, -104, 'EXAM KEY: Fresh raw ash & lava start BARREN!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(soilP, 0, -74, 'After weathering → releases Potassium, Phosphorus & Magnesium', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Two case cards
  E('rect', { x: -322, y: -38, width: 310, height: 228, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.emerald, 'stroke-width': 2.5 }, soilP);
  T(soilP, -167, -2, 'MOUNT MERAPI (JAVA)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(soilP, -167, 36, '2–3 HARVESTS / YEAR', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(soilP, -167, 74, '•  Warm wet climate weathers', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(soilP, -167, 100, '   volcanic ash rapidly', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(soilP, -167, 134, '•  High-yield rice, vegetables', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(soilP, -167, 160, '   & coffee farms!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  E('rect', { x: 12, y: -38, width: 310, height: 228, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, soilP);
  T(soilP, 167, -2, 'MOUNT ETNA (SICILY)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(soilP, 167, 36, 'ORCHARDS & VINES', { size: 22, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(soilP, 167, 74, '•  Prized blood oranges,', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(soilP, 167, 100, '   pistachios, grapes & wine', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(soilP, 167, 134, '•  Supports hundreds of', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(soilP, 167, 160, '   thousands around Catania!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  /* 3. SHOWPIECE: G — Geothermal Energy Plant ('geotherm') */
  const geoP = ep3Panel(d.fg, 710, 444, 'G — GEOTHERMAL ENERGY (ICELAND)', GEO9.sky);
  // Animated schematic on left
  E('rect', { x: -322, y: -136, width: 364, height: 326, rx: 14, fill: '#0A1C2E', stroke: '#334155', 'stroke-width': 2 }, geoP);
  // Underground rock + magma heat source
  E('rect', { x: -316, y: 18, width: 352, height: 166, rx: 8, fill: '#292524' }, geoP);
  E('ellipse', { cx: -140, cy: 158, rx: 120, ry: 32, fill: '#EF4444' }, geoP);
  T(geoP, -140, 164, 'UNDERGROUND MAGMA', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Pipes: cold water down left, pressurised steam up right
  E('path', { d: 'M-224,-40 L-224,110 L-140,110', fill: 'none', stroke: '#38BDF8', 'stroke-width': 10, 'stroke-linejoin': 'round' }, geoP);
  const steamPipe = E('path', { d: 'M-140,110 L-58,110 L-58,-44', fill: 'none', stroke: '#F97316', 'stroke-width': 10, 'stroke-linejoin': 'round' }, geoP);
  const steamDash = E('path', { d: 'M-140,110 L-58,110 L-58,-44', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '10 10' }, geoP);
  T(geoP, -224, -52, 'Water ↓', { size: 14.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(geoP, -58, -98, 'Steam ↑ spins turbine!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Spinning turbine wheel
  const turb = G(geoP); tr(turb, -58, -56);
  E('circle', { r: 26, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 3 }, turb);
  const blades = G(turb);
  for (let i = 0; i < 6; i++) E('line', { x1: 0, y1: 0, x2: Math.cos(i * TAU / 6) * 20, y2: Math.sin(i * TAU / 6) * 20, stroke: '#56D69B', 'stroke-width': 4, 'stroke-linecap': 'round' }, blades);
  E('circle', { r: 5, fill: '#FFE45C' }, turb);

  // Right stats for Iceland
  E('rect', { x: 58, y: -136, width: 266, height: 152, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, geoP);
  T(geoP, 191, -100, 'ICELAND ELECTRICITY', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(geoP, 191, -48, '25–30%', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(geoP, 191, -10, 'Clean renewable power!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 58, y: 34, width: 266, height: 156, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, geoP);
  T(geoP, 191, 68, 'ICELAND HOME HEAT', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(geoP, 191, 120, '85–90%', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(geoP, 191, 158, 'Plus pavements & greenhouses!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 4. T & M — Tourism & Mining ('tourmine') */
  const tmP = geo9Compare(d.fg,
    { title: 'T — TOURISM INCOME', col: GEO9.sky,
      body: '• Craters, hot springs & lava fields\n• Funds hotels, guides, transport & restaurants\n• Examples:\n  **Mount Fuji** (Japan)\n  **Blue Lagoon** (Iceland)\n  **Pompeii / Vesuvius** (Italy)' },
    { title: 'M — MINERAL MINING', col: GEO9.gold,
      body: '• Hydrothermal **copper, gold, silver, pumice & basalt**\n• **Kawah Ijen** (East Java):\n  miners haul **70–90 kg** sulphur baskets for matches, fertiliser & sugar refining!' },
    { w: 720 });

  /* 5. Social & Constraint Factors: F-P-M ('social') */
  const socP = geo9Steps(d.fg, 'SOCIAL & CONSTRAINT FACTORS — F-P-M', [
    ['F · FAMILY', 'Ancestral land & sacred ties (**Merapi** ceremonies)'],
    ['P · POVERTY', 'Poor families cannot afford safe land or insurance'],
    ['M · MONITOR', 'Long dormancy + faith in observatories & evacuation'],
  ], { w: 720, stroke: GEO9.bad });

  /* 6. Worked Math: Rice Yield Percentage Increase ('yieldmath') */
  const ymP = ep3Panel(d.fg, 710, 444, 'WORKED MATH: VOLCANIC SOIL CROP YIELD', GEO9.emerald);
  // Bar chart on left
  E('rect', { x: -322, y: -136, width: 274, height: 326, rx: 14, fill: '#0A1C2E', stroke: '#334155', 'stroke-width': 2 }, ymP);
  E('line', { x1: -292, y1: 120, x2: -76, y2: 120, stroke: '#94A3B8', 'stroke-width': 3 }, ymP);
  const barNon = E('rect', { x: -266, y: 120, width: 68, height: 0, rx: 8, fill: '#64748B' }, ymP);
  const barVol = E('rect', { x: -162, y: 120, width: 68, height: 0, rx: 8, fill: '#22C55E' }, ymP);
  T(ymP, -232, 148, 'Non-volc', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ymP, -232, 170, '4.5 t/ha', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ymP, -128, 148, 'Merapi soil', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(ymP, -128, 170, '7.2 t/ha', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Steps on right
  const ymSteps = [
    ['1. GAIN', '7.2 − 4.5  =  2.7 t/ha', '#38BDF8'],
    ['2. DIVIDE', '2.7 ÷ 4.5  =  0.6', '#FFE45C'],
    ['3. PERCENT', '0.6 × 100  =  +60% YIELD!', '#56D69B'],
  ];
  const ymRows = ymSteps.map(([tag, eq, col], i) => {
    const g = G(ymP), y = -124 + i * 102;
    E('rect', { x: -28, y, width: 350, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -8, y + 32, tag, { size: 16, weight: 800, fill: col });
    T(g, -8, y + 66, eq, { size: 23, weight: 800, fill: '#FFFFFF' });
    return g;
  });

  /* 7. Exam Balance Wrap ('balance') */
  const balP = geo9Compare(d.fg,
    { title: 'ECONOMIC (F-G-T-M)', col: GEO9.good,
      body: '**F**ertile weathered soils (Merapi, Etna)\n**G**eothermal power (Iceland)\n**T**ourism (Mt Fuji, Blue Lagoon)\n**M**ining (Kawah Ijen sulphur)' },
    { title: 'SOCIAL (F-P-M)', col: GEO9.gold,
      body: '**F**amily, cultural & ancestral ties\n**P**overty & lack of alternatives\n**M**onitoring trust & long dormancy\n\nAlways pair BOTH in 4–6 mark answers!' },
    { w: 720 });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('soils') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('geotherm') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('tourmine') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('social') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('yieldmath') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('balance') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(soilP, at('soils') + 0.05, end('soils') + 0.2, 775, 385);
  d.pop(geoP, at('geotherm') + 0.05, end('geotherm') + 0.2, 775, 385);
  d.pop(tmP, at('tourmine') + 0.05, end('tourmine') + 0.2, 775, 385);
  d.pop(socP, at('social') + 0.05, end('social') + 0.2, 775, 385);
  d.pop(ymP, at('yieldmath') + 0.05, end('yieldmath') + 0.2, 775, 385);
  d.pop(balP, at('balance') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // 1. Scale tilts towards daily rewards
    if (t >= at('puzzle') && t <= end('puzzle') + 0.3) {
      const ang = lerp(0, -10, P(t, mid('puzzle', 0.45), 0.7, ease));
      tr(beam, 0, 44, 1, ang);
    }
    // 3. Spinning geothermal turbine + flowing steam
    if (t >= at('geotherm') && t <= end('geotherm') + 0.3) {
      blades.setAttribute('transform', `rotate(${(t * 210) % 360})`);
      steamDash.setAttribute('stroke-dashoffset', (-t * 48).toFixed(1));
      steamPipe.style.opacity = (0.85 + 0.15 * Math.sin(t * 5)).toFixed(3);
    }
    // 5. Social steps cascade
    socP.step(P(t, mid('social', 0.10), 0.22, linear) + P(t, mid('social', 0.40), 0.22, linear) + P(t, mid('social', 0.70), 0.22, linear));
    // 6. Rice yield animated bars & math steps
    if (t >= at('yieldmath') && t <= end('yieldmath') + 0.3) {
      const p1 = P(t, mid('yieldmath', 0.06), 0.45, easeOut);
      const p2 = P(t, mid('yieldmath', 0.18), 0.55, easeOut);
      const h1 = 128 * p1, h2 = 205 * p2;
      attr(barNon, 'y', 120 - h1); attr(barNon, 'height', h1);
      attr(barVol, 'y', 120 - h2); attr(barVol, 'height', h2);
      ymRows.forEach((r, i) => op(r, P(t, mid('yieldmath', 0.12 + i * 0.20), 0.22, pop)));
    }
  };
});
