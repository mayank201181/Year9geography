/* Scene 2: Primary & secondary volcanic hazards.
   Merapi 2010 & Nevado del Ruiz 1985 puzzle -> Direct-from-vent test ->
   SHOWPIECE Pyroclastic flow (300-700 C, 100-300+ km/h) + Tephra/ash ->
   Lava flows & volcanic gases (SO2, CO2, H2S) ->
   SHOWPIECE Lahar mudflow racing down river valley (40-70 km/h) ->
   Eyjafjallajokull 2010 aviation shutdown -> Heavy wet ash (>200 kg/m2) & Pinatubo cooling (-0.5 C) ->
   Kali Putih lahar worked example -> 12 km / 144 km/h = 5 minutes travel-time math! */
scene('hazards', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Deadly Puzzle ('puzzle') */
  const puzP = ep3Panel(d.fg, 710, 444, 'DISCOVERY: LAVA KILLED ALMOST NOBODY!', GEO9.bad);
  E('rect', { x: -322, y: -136, width: 306, height: 184, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, puzP);
  T(puzP, -169, -100, 'MOUNT MERAPI (2010)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, -169, -56, '353 deaths', { size: 32, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(puzP, -169, -20, 'Indonesia · Composite volcano', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(puzP, -169, 14, 'Main killer: Pyroclastic flows!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 16, y: -136, width: 306, height: 184, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, puzP);
  T(puzP, 169, -100, 'NEVADO DEL RUIZ (1985)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 169, -56, '23,000 deaths', { size: 32, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(puzP, 169, -20, 'Armero, Colombia · Melted glacier', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(puzP, 169, 14, 'Main killer: Fast volcanic mudflows!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -322, y: 68, width: 644, height: 122, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, puzP);
  T(puzP, 0, 108, 'WHY NOT LAVA FLOWS?', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 0, 142, 'Most lava creeps at walking pace — giving time to evacuate.', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(puzP, 0, 170, 'Pyroclastic flows & lahars race too fast to outrun even by car!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 2. Direct-From-Vent Test ('test') */
  const testP = geo9Compare(d.fg,
    { title: 'PRIMARY HAZARDS', col: GEO9.bad,
      body: '**Direct from the eruption!**\n\n1. **Pyroclastic flows**\n2. **Tephra & volcanic ashfall**\n3. **Lava flows**\n4. **Volcanic gases** (SO₂, CO₂, H₂S)' },
    { title: 'SECONDARY HAZARDS', col: GEO9.sky,
      body: '**Triggered afterwards!**\n(Water, weather & human systems)\n\n1. **Lahars** (ash + rain/meltwater)\n2. **Flight bans** (jet engines)\n3. **Roof collapse, crop loss, cooling**' },
    { w: 720 });

  /* 3. SHOWPIECE: Pyroclastic Flows & Tephra ('pyro') */
  const pyroP = ep3Panel(d.fg, 710, 444, 'PRIMARY KILLERS: PYROCLASTIC FLOWS & TEPHRA', GEO9.bad);
  E('rect', { x: -322, y: -140, width: 644, height: 224, rx: 14, fill: '#0A1C2E', stroke: '#334155', 'stroke-width': 2 }, pyroP);
  // Steep volcano slope on left
  E('polygon', { points: '-316,80 -216,-88 -174,-88 -54,80', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, pyroP);
  E('rect', { x: -201, y: -88, width: 12, height: 168, fill: '#EF4444' }, pyroP);
  // Tephra plume shooting up-right
  const tephArc = E('path', { d: 'M-195,-92 Q-120,-138 24,-118 Q165,-106 284,-94', fill: 'none', stroke: '#94A3B8', 'stroke-width': 24, 'stroke-linecap': 'round', opacity: 0.45 }, pyroP);
  T(pyroP, 118, -108, 'TEPHRA & JAGGED GLASS ASH', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  // Animated pyroclastic flow racing downslope
  const pfHalo = E('path', { d: 'M-174,-82 Q-112,-14 -38,34 Q82,66 254,68', fill: 'none', stroke: '#EF4444', 'stroke-width': 24, 'stroke-linecap': 'round', opacity: 0.65, pathLength: 1, 'stroke-dasharray': '1 1' }, pyroP);
  const pfJet = E('path', { d: 'M-174,-82 Q-112,-14 -38,34 Q82,66 254,68', fill: 'none', stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, pyroP);
  T(pyroP, 128, -24, 'PYROCLASTIC FLOW', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pyroP, 128, 6, '300–700 °C  ·  100–300+ km/h!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pyroP, 128, 32, 'Merapi 2010 · Pompeii AD 79', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom summary bar
  E('rect', { x: -322, y: 100, width: 644, height: 92, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2 }, pyroP);
  T(pyroP, 0, 134, 'Dome or column collapse → superheated gas, ash & rock avalanche', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pyroP, 0, 166, 'Tephra = solid bombs near vent + microscopic glass ash hundreds of km downwind', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Lava Flows & Toxic Gases ('lavagas') */
  const lgP = geo9Compare(d.fg,
    { title: 'LAVA FLOWS (PRIMARY)', col: '#F97316',
      body: '• Molten rock (**700–1,200 °C**)\n• Usually slow enough to evacuate\n• Permanently destroys homes, farms & roads\n• Examples: **Kīlauea 2018**, **La Palma 2021**' },
    { title: 'TOXIC GASES (PRIMARY)', col: GEO9.gold,
      body: '• **SO₂** (sulphur dioxide) → acid rain\n• **CO₂** (dense, invisible) → pools in valleys & suffocates\n• **H₂S** (hydrogen sulphide) → toxic rotten-egg gas' },
    { w: 720 });

  /* 5. SHOWPIECE: Lahars ('lahar') */
  const lahP = ep3Panel(d.fg, 710, 444, 'SECONDARY KILLER: LAHARS (VOLCANIC MUDFLOWS)', GEO9.sky);
  E('rect', { x: -322, y: -140, width: 644, height: 222, rx: 14, fill: '#0A1C2E', stroke: GEO9.sky, 'stroke-width': 2 }, lahP);
  // Rain cloud + melted summit ice
  E('ellipse', { cx: -210, cy: -102, rx: 66, ry: 22, fill: '#64748B' }, lahP);
  E('ellipse', { cx: -172, cy: -106, rx: 46, ry: 18, fill: '#94A3B8' }, lahP);
  const rainDrops = [-240, -218, -196, -174, -152].map((rx, i) =>
    E('line', { x1: rx, y1: -76, x2: rx - 6, y2: -58, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-linecap': 'round' }, lahP));
  T(lahP, -60, -104, 'Heavy rain or melted ice + loose ash', { size: 17, weight: 800, fill: '#38BDF8' });

  // Mountain + valley channel
  E('polygon', { points: '-316,78 -226,-56 -170,-56 -64,78', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, lahP);
  E('polygon', { points: '-212,-34 -198,-56 -184,-34', fill: '#E0F2FE' }, lahP); // summit snow
  const laharFlow = E('path', { d: 'M-184,-42 Q-120,16 -52,58 Q84,70 296,68', fill: 'none', stroke: '#0284C7', 'stroke-width': 22, 'stroke-linecap': 'round', opacity: 0.85, pathLength: 1, 'stroke-dasharray': '1 1' }, lahP);
  const laharDebris = E('path', { d: 'M-184,-42 Q-120,16 -52,58 Q84,70 296,68', fill: 'none', stroke: '#94A3B8', 'stroke-width': 6, 'stroke-dasharray': '12 14', 'stroke-linecap': 'round' }, lahP);
  T(lahP, 118, -16, '40–70 km/h WET CONCRETE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lahP, 118, 16, 'Sweeps bridges & towns down river valleys', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom details
  E('rect', { x: -322, y: 100, width: 644, height: 92, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2 }, lahP);
  T(lahP, 0, 134, 'Can strike DAYS, WEEKS, or YEARS after an eruption!', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(lahP, 0, 166, 'Named examples: Armero, Colombia (1985) · Mount Pinatubo (1991)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 6. Aviation Shutdown ('aviation') */
  const avP = ep3Panel(d.fg, 710, 420, 'SECONDARY IMPACT: EYJAFJALLAJÖKULL (2010)', GEO9.gold);
  // Ash cloud + plane with X
  E('rect', { x: -320, y: -134, width: 640, height: 144, rx: 14, fill: '#0C2438', stroke: '#64748B', 'stroke-width': 2 }, avP);
  E('ellipse', { cx: -140, cy: -62, rx: 145, ry: 44, fill: '#94A3B8', opacity: 0.38 }, avP);
  E('ellipse', { cx: 60, cy: -58, rx: 165, ry: 40, fill: '#CBD5E1', opacity: 0.30 }, avP);
  // Stylized jet icon
  const jet = G(avP); tr(jet, 100, -64);
  E('path', { d: 'M-52,0 L40,0 L56,-14 L46,0 L56,14 L40,0 M-8,0 L-22,-34 L-4,-34 L14,0 M-8,0 L-22,34 L-4,34 L14,0', fill: '#F8FAFC', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-linejoin': 'round' }, jet);
  const jetX = cross(avP, 26, '#EF4444'); tr(jetX, 100, -64);
  T(avP, -138, -66, 'Glass ash melts', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(avP, -138, -40, 'inside jet engines!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 3 stats boxes
  const avStats = [
    ['6 DAYS', 'European airspace shut', '#38BDF8', -216],
    ['100,000+', 'Flights cancelled', '#FFE45C', 0],
    ['10 MILLION', 'Travellers stranded', '#FCA5A5', 216],
  ];
  avStats.forEach(([big, sub, col, cx]) => {
    E('rect', { x: cx - 98, y: 32, width: 196, height: 138, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, avP);
    T(avP, cx, 92, big, { size: 28, weight: 800, anchor: 'middle', fill: col });
    T(avP, cx, 134, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  /* 7. Heavy Wet Ash & Climate Cooling ('ashroof') */
  const arP = ep3Panel(d.fg, 710, 444, 'SECONDARY: ROOF COLLAPSE, CROPS & COOLING', GEO9.emerald);
  // Left: Buckling roof
  E('rect', { x: -322, y: -136, width: 312, height: 326, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: GEO9.bad, 'stroke-width': 2.5 }, arP);
  T(arP, -166, -104, 'WET ASH = 2.5× WATER', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const roofVilla = ep3Villa(arP, true, 1.05); tr(roofVilla, -166, 22);
  T(arP, -166, 114, '10–15 cm wet ash > 200 kg/m²', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(arP, -166, 142, 'Like 3 adults on EVERY m² of roof!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(arP, -166, 168, 'Smothers rice paddies & pasture', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Pinatubo 1991 cooling
  E('rect', { x: 10, y: -136, width: 312, height: 326, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, arP);
  T(arP, 166, -104, 'MOUNT PINATUBO (1991)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const th = thermometer(arP, 130, '#38BDF8'); tr(th, 94, 62);
  T(arP, 222, -26, '−0.5 °C', { size: 36, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(arP, 222, 10, 'Global cooling', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(arP, 222, 38, 'for 1–2 years!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(arP, 166, 126, 'Stratospheric SO₂ aerosols', { size: 16, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(arP, 166, 154, 'reflect incoming sunlight!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 8. Worked Example: Kali Putih Lahar ('kaliputih') */
  const kpP = geo9Steps(d.fg, 'WORKED EXAMPLE: KALI PUTIH RIVER VALLEY', [
    ['SCENARIO', '3 weeks post-eruption: monsoon rain + loose ash buries **40 homes**'],
    ['NAME IT', 'Loose volcanic ash + heavy rain in a valley = **LAHAR**'],
    ['CLASSIFY', '**SECONDARY HAZARD** — triggered later by rainfall, not the vent!'],
  ], { w: 720, stroke: GEO9.sky });

  /* 9. Worked Example: Pyroclastic Flow Travel-Time Math ('speedmath') */
  const smP = ep3Panel(d.fg, 710, 444, 'WORKED MATH: PYROCLASTIC FLOW TRAVEL TIME', GEO9.gold);
  const smSteps = [
    ['FORMULA', 'time  =  distance  ÷  speed', '#38BDF8'],
    ['HOURS', '12 km  ÷  144 km/h  =  1/12 hour', '#FFE45C'],
    ['MINUTES', '1/12  ×  60  =  5 MINUTES!', '#56D69B'],
  ];
  const smRows = smSteps.map(([tag, eq, col], i) => {
    const g = G(smP), y = -132 + i * 76;
    E('rect', { x: -318, y, width: 636, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -296, y + 39, tag, { size: 18, weight: 800, fill: col });
    T(g, -140, y + 40, eq, { size: 24, weight: 800, fill: '#FFFFFF' });
    return g;
  });
  // Animated 5-minute countdown bar
  const barWrap = G(smP); tr(barWrap, -310, 116);
  const speedMeter = meter(barWrap, { w: 620, h: 30, color: '#EF4444', label: '12 km down-valley at 144 km/h → ONLY 5 MINUTES (impossible to outrun!)', labelSize: 17.5, labelFill: '#FCA5A5' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('test') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('pyro') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('lavagas') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('lahar') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('aviation') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('ashroof') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('kaliputih') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('speedmath') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'shock' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(testP, at('test') + 0.05, end('test') + 0.2, 775, 385);
  d.pop(pyroP, at('pyro') + 0.05, end('pyro') + 0.2, 775, 385);
  d.pop(lgP, at('lavagas') + 0.05, end('lavagas') + 0.2, 775, 385);
  d.pop(lahP, at('lahar') + 0.05, end('lahar') + 0.2, 775, 385);
  d.pop(avP, at('aviation') + 0.05, end('aviation') + 0.2, 775, 385);
  d.pop(arP, at('ashroof') + 0.05, end('ashroof') + 0.2, 775, 385);
  d.pop(kpP, at('kaliputih') + 0.05, end('kaliputih') + 0.2, 775, 385);
  d.pop(smP, at('speedmath') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // Pyroclastic flow rush
    if (t >= at('pyro') && t <= end('pyro') + 0.3) {
      const p = P(t, mid('pyro', 0.14), 0.75, easeOut);
      pfHalo.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      pfJet.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      tephArc.style.opacity = (0.35 + 0.15 * Math.sin(t * 4)).toFixed(3);
    }
    // Lahar rain + mudflow
    if (t >= at('lahar') && t <= end('lahar') + 0.3) {
      rainDrops.forEach((r, i) => {
        const f = ((t * 1.4) + i * 0.2) % 1;
        tr(r, 0, f * 24);
        r.style.opacity = Math.sin(f * Math.PI).toFixed(3);
      });
      const lp = P(t, mid('lahar', 0.16), 0.75, easeOut);
      laharFlow.setAttribute('stroke-dashoffset', (1 - lp).toFixed(4));
      laharDebris.setAttribute('stroke-dashoffset', (-t * 42).toFixed(1));
    }
    // Jet grounded cross
    if (t >= at('aviation') && t <= end('aviation') + 0.3) {
      op(jetX, P(t, mid('aviation', 0.28), 0.25, pop));
    }
    // Wet ash buckling roof & thermometer drop
    if (t >= at('ashroof') && t <= end('ashroof') + 0.3) {
      roofVilla.sag(P(t, mid('ashroof', 0.12), 0.7, ease));
      th.set(lerp(0.75, 0.28, P(t, mid('ashroof', 0.55), 0.65, ease)));
    }
    // Kali Putih steps
    kpP.step(P(t, mid('kaliputih', 0.06), 0.22, linear) + P(t, mid('kaliputih', 0.36), 0.22, linear) + P(t, mid('kaliputih', 0.64), 0.22, linear));
    // Speed math steps & bar
    if (t >= at('speedmath')) {
      smRows.forEach((r, i) => op(r, P(t, mid('speedmath', 0.08 + i * 0.24), 0.22, pop)));
      speedMeter.set(P(t, mid('speedmath', 0.55), 0.9, easeOut));
    }
  };
});
