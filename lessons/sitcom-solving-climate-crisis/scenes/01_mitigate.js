/* Scene 1: Mitigation — Turning Down the Tap.
   SHOWPIECE Climate Bathtub (420+ ppm CO2, Sources Tap vs Sinks Drain, Net Zero) ->
   Clean Energy (Solar PV & Wind + intermittency vs Hydro & Geothermal) ->
   Nuclear Fission baseload + Electrifying Transport & Efficiency ->
   Animated Carbon Capture & Storage (CCS) pipeline ->
   Afforestation vs Reforestation tree growth & limits ->
   Food & Methane (CH4: 12 yrs, 80x heat, beef 15-30x tofu/lentils) ->
   Worked Example 1 (Coal -> Solar: 170,000 t CO2/yr saved) ->
   Cause Test & Evaluation Rule. */
scene('mitigate', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. SHOWPIECE: Climate Bathtub ('bathtub') */
  const tubP = ep6Panel(d.fg, 710, 444, 'MITIGATION: TURNING DOWN THE TAP & WIDENING THE DRAIN', GEO9.teal);
  // Left: Emissions Tap (Sources)
  E('rect', { x: -326, y: -140, width: 204, height: 266, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, tubP);
  T(tubP, -224, -108, 'EMISSIONS TAP', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ['1. Fossil power (CO₂)', '2. Petrol cars (CO₂)', '3. Steel & cement', '4. Cattle & rice (CH₄)', '5. Deforestation'].forEach((s, i) =>
    T(tubP, -312, -70 + i * 32, s, { size: 15, weight: 700, fill: '#F8FAFC', font: FB }));
  E('rect', { x: -312, y: 78, width: 176, height: 34, rx: 8, fill: 'rgba(239,68,68,0.28)' }, tubP);
  T(tubP, -224, 100, 'Slash inflow! ↓', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Centre: Atmospheric Stock
  E('rect', { x: -96, y: -112, width: 192, height: 210, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: GEO9.sky, 'stroke-width': 3 }, tubP);
  T(tubP, 0, -76, 'ATMOSPHERIC', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tubP, 0, -52, 'CARBON STOCK', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const ppmVal = T(tubP, 0, -4, '420+ ppm', { size: 30, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(tubP, 0, 24, 'CO₂ in air today', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const nzBox = G(tubP);
  E('rect', { x: -82, y: 40, width: 164, height: 46, rx: 10, fill: 'rgba(86,214,155,0.20)', stroke: GEO9.good, 'stroke-width': 2 }, nzBox);
  T(nzBox, 0, 62, 'NET ZERO', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nzBox, 0, 80, 'Inflow = Outflow', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Right: Carbon Drain (Sinks)
  E('rect', { x: 122, y: -140, width: 204, height: 266, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, tubP);
  T(tubP, 224, -108, 'CARBON DRAIN', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  ['Natural Sinks:', '• Afforestation', '• Mangroves / peat', 'Tech Removal:', '• CCS underground'].forEach((s, i) =>
    T(tubP, 136, -70 + i * 32, s, { size: 15, weight: i === 0 || i === 3 ? 800 : 700, fill: i === 0 || i === 3 ? '#FFE45C' : '#F8FAFC', font: FB }));
  E('rect', { x: 136, y: 78, width: 176, height: 34, rx: 8, fill: 'rgba(34,197,94,0.25)' }, tubP);
  T(tubP, 224, 100, 'Remove leftover CO₂', { size: 14.5, weight: 800, anchor: 'middle', fill: '#A7F3D0' });

  const arrIn = arrow(tubP, -122, -8, -98, -8, { color: GEO9.bad, width: 5, head: 12 });
  const arrOut = arrow(tubP, 96, -8, 120, -8, { color: GEO9.good, width: 5, head: 12 });

  E('rect', { x: -326, y: 140, width: 652, height: 54, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2 }, tubP);
  T(tubP, 0, 173, 'Mitigation fixes the ROOT CAUSE — reducing or removing greenhouse gases!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. Clean Energy ('clean') */
  const cleanP = ep6Panel(d.fg, 710, 444, 'LEVER 1: TRANSITIONING TO CLEAN ENERGY', GEO9.emerald);
  // Left card: Solar PV & Wind
  E('rect', { x: -322, y: -140, width: 310, height: 326, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, cleanP);
  T(cleanP, -167, -108, 'SOLAR PV & WIND', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sol = ep6Solar(cleanP, 108, 58); tr(sol, -236, -42);
  const turb = ep6Turbine(cleanP, 0.85); tr(turb, -102, -32);
  T(cleanP, -167, 48, '✓ Cheapest new electricity', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(cleanP, -167, 74, '✓ Zero operational CO₂', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('rect', { x: -306, y: 94, width: 278, height: 76, rx: 10, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2 }, cleanP);
  T(cleanP, -167, 122, '✗ Intermittent (variable)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cleanP, -167, 150, 'Needs batteries & smart grids', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right card: Hydro & Geothermal
  E('rect', { x: 12, y: -140, width: 310, height: 326, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: GEO9.teal, 'stroke-width': 2.5 }, cleanP);
  T(cleanP, 167, -108, 'HYDRO & GEOTHERMAL', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stylized dam icon
  E('path', { d: 'M62,-18 L112,-18 L132,-70 L166,-70 L186,-18 L272,-18 L272,8 L62,8 Z', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, cleanP);
  E('rect', { x: 64, y: -56, width: 52, height: 38, fill: 'rgba(56,189,248,0.65)' }, cleanP);
  T(cleanP, 167, 48, '✓ Steady low-carbon power', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(cleanP, 167, 74, '✓ Iceland & Norway leaders', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('rect', { x: 28, y: 94, width: 278, height: 76, rx: 10, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2 }, cleanP);
  T(cleanP, 167, 122, '✗ Geography-limited', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cleanP, 167, 150, 'Large dams flood valleys', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 3. Nuclear, Transport & Efficiency ('nuclear') */
  const nucP = ep6Panel(d.fg, 710, 444, 'NUCLEAR BASELOAD, EVs & ENERGY EFFICIENCY', GEO9.gold);
  // Top: Nuclear Fission
  E('rect', { x: -322, y: -140, width: 644, height: 152, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: GEO9.gold, 'stroke-width': 2.5 }, nucP);
  T(nucP, 0, -108, 'NUCLEAR FISSION — HIGH-OUTPUT BASELOAD', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nucP, -300, -72, '✓  Reliable 24/7 baseload · near-zero operational CO₂', { size: 17, weight: 800, fill: '#56D69B', font: FB });
  T(nucP, -300, -40, '✗  Very high upfront cost & long construction times', { size: 17, weight: 700, fill: '#FCA5A5', font: FB });
  T(nucP, -300, -8, '✗  Radioactive waste storage & safety (Fukushima 2011)', { size: 17, weight: 700, fill: '#FCA5A5', font: FB });
  // Bottom: Transport + Efficiency
  E('rect', { x: -322, y: 28, width: 310, height: 162, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, nucP);
  T(nucP, -167, 62, 'ELECTRIFY TRANSPORT', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(nucP, -167, 96, '• EVs on clean grids slash CO₂', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nucP, -167, 124, '• MRT rail & cycling lanes', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nucP, -167, 154, '• Cuts urban air pollution too!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 12, y: 28, width: 310, height: 162, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.emerald, 'stroke-width': 2.5 }, nucP);
  T(nucP, 167, 62, 'ENERGY EFFICIENCY', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nucP, 167, 96, '• LEDs & building insulation', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nucP, 167, 124, '• Smart district cooling', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nucP, 167, 154, 'Cleanest kWh = never wasted!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Carbon Capture & Storage (CCS) ('ccs') */
  const ccsP = ep6Panel(d.fg, 710, 444, 'CARBON CAPTURE & STORAGE (CCS)', GEO9.sky);
  // Smokestack -> Pipe -> Underground reservoir
  E('rect', { x: -306, y: -120, width: 112, height: 118, rx: 8, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, ccsP);
  E('rect', { x: -278, y: -146, width: 26, height: 32, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, ccsP);
  T(ccsP, -250, -56, 'Cement /', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ccsP, -250, -34, 'Steel Plant', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Pipe path
  E('path', { d: 'M-252,-140 L-110,-140 L-110,-48 L120,-48 L120,66', fill: 'none', stroke: '#38BDF8', 'stroke-width': 12, 'stroke-linejoin': 'round' }, ccsP);
  const ccsDots = [0, 1, 2, 3].map(() => E('circle', { r: 6.5, fill: '#FFE45C' }, ccsP));
  // Compressor box
  E('rect', { x: -162, y: -82, width: 104, height: 58, rx: 10, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2.5 }, ccsP);
  T(ccsP, -110, -56, 'Capture &', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ccsP, -110, -36, 'Liquefy', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Underground rock strata
  E('rect', { x: -306, y: 12, width: 612, height: 92, rx: 12, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2 }, ccsP);
  E('ellipse', { cx: 120, cy: 68, rx: 132, ry: 26, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ccsP);
  T(ccsP, 120, 74, 'Deep Depleted Reservoir / Saline Aquifer', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ccsP, -165, 62, 'Deep geological', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ccsP, -165, 84, 'rock storage', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Evaluation bar
  E('rect', { x: -316, y: 122, width: 632, height: 70, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, ccsP);
  T(ccsP, 0, 150, '✓ Helps hard-to-abate cement & steel   ·   ✗ Expensive & energy-intensive', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ccsP, 0, 178, 'Still tiny globally — CANNOT replace rapid fossil-fuel phase-out!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* 5. Afforestation vs Reforestation ('sinks') */
  const sinkP = ep6Panel(d.fg, 710, 444, 'NATURAL CARBON SINKS: AFFORESTATION vs REFORESTATION', GEO9.emerald);
  E('rect', { x: -322, y: -140, width: 310, height: 222, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, sinkP);
  T(sinkP, -167, -108, 'AFFORESTATION', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tA1 = ep6Tree(sinkP, 0.85, '#22C55E'); tr(tA1, -222, -26);
  const tA2 = ep6Tree(sinkP, 1.0, '#16A34A'); tr(tA2, -167, -20);
  const tA3 = ep6Tree(sinkP, 0.85, '#22C55E'); tr(tA3, -112, -26);
  T(sinkP, -167, 36, 'Planting trees on land with', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sinkP, -167, 60, 'NO recent forest cover', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 12, y: -140, width: 310, height: 222, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: GEO9.teal, 'stroke-width': 2.5 }, sinkP);
  T(sinkP, 167, -108, 'REFORESTATION', { size: 20, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  const tR1 = ep6Tree(sinkP, 0.9, '#10B981'); tr(tR1, 118, -22);
  const tR2 = ep6Tree(sinkP, 1.0, '#059669'); tr(tR2, 167, -20);
  const tR3 = ep6Tree(sinkP, 0.9, '#10B981'); tr(tR3, 216, -22);
  T(sinkP, 167, 36, 'Replanting trees on', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sinkP, 167, 60, 'recently CLEARED forests', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -322, y: 100, width: 644, height: 92, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, sinkP);
  T(sinkP, 0, 130, '✓ Cheap CO₂ photosynthesis + biodiversity', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(sinkP, 0, 158, '✗ Decades to mature · competes with food farms (37 Gt/yr)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(sinkP, 0, 182, '✗ Wildfires can re-release stored carbon back into the air!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 6. Food & Methane ('methane') */
  const ch4P = ep6Panel(d.fg, 710, 444, 'FOOD & METHANE (CH₄) — FAST NEAR-TERM COOLING', '#FB923C');
  E('rect', { x: -322, y: -140, width: 644, height: 146, rx: 14, fill: 'rgba(251,146,60,0.12)', stroke: '#FB923C', 'stroke-width': 2.5 }, ch4P);
  T(ch4P, 0, -108, 'AGRICULTURE ≈ 25% OF GLOBAL EMISSIONS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ch4P, -296, -72, '1 kg Beef:', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  const beefB = ep6Bar(ch4P, 332, 24, GEO9.bad); tr(beefB, -196, -90);
  T(ch4P, 148, -72, '15–30× GHGs!', { size: 16, weight: 800, fill: '#FCA5A5' });
  T(ch4P, -296, -32, '1 kg Tofu:', { size: 16.5, weight: 800, fill: '#56D69B' });
  const tofuB = ep6Bar(ch4P, 332, 24, GEO9.good); tr(tofuB, -196, -50);
  T(ch4P, 148, -32, '1× baseline', { size: 16, weight: 800, fill: '#56D69B' });

  E('rect', { x: -322, y: 20, width: 310, height: 170, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, ch4P);
  T(ch4P, -167, 52, '4 METHANE LEVERS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  ['• Cut food waste (landfill CH₄)', '• Plant-rich diets (tofu/lentils)', '• Red seaweed in cattle feed', '• Alternate wet/dry rice'].forEach((s, i) =>
    T(ch4P, -306, 86 + i * 26, s, { size: 15, weight: 700, fill: '#FFFFFF', font: FB }));

  E('rect', { x: 12, y: 20, width: 310, height: 170, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, ch4P);
  T(ch4P, 167, 52, 'WHY CH₄ COOLS FAST', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ch4P, 167, 94, '~12 yrs in air · ~80× heat!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ch4P, 167, 128, 'Cutting CH₄ bends warming', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ch4P, 167, 154, 'THIS decade (CO₂ = centuries)!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 7. Worked Example 1: Coal -> Solar ('calc') */
  const calcP = geo9Steps(d.fg, 'WORKED EXAMPLE: COAL → SOLAR CO₂ SAVED', [
    ['SHIFTED', '**40%** × 500,000 MWh = **200,000 MWh**'],
    ['PER MWh', '0.90 (coal) − 0.05 (solar) = **0.85 t/MWh**'],
    ['TOTAL', '200,000 × 0.85 = **170,000 t CO₂/yr saved**'],
    ['CHECK', 'Always multiply shifted MWh × saving!'],
  ], { w: 720, stroke: GEO9.emerald });

  /* 8. Cause Test & Evaluation Rule ('causetest') */
  const ruleC = geo9Card(d.fg,
    '**MITIGATION EXAM RULE — CAUSE TEST:**\n•  Lowers atmospheric **CO₂ or CH₄** → **MITIGATION** ✓\n•  Protects from floods/heat without cutting gases → **ADAPTATION**\n•  Always evaluate with **ONE strength + ONE limitation**!',
    { w: 705, size: 22.5, stroke: GEO9.gold, tab: 'CAUSE TEST', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('clean') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('nuclear') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('ccs') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'deadpan' } } })
    .shot(at('sinks') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('methane') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('calc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('causetest') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } });

  d.pop(tubP, at('bathtub') + 0.05, end('bathtub') + 0.2, 775, 385);
  d.pop(cleanP, at('clean') + 0.05, end('clean') + 0.2, 775, 385);
  d.pop(nucP, at('nuclear') + 0.05, end('nuclear') + 0.2, 775, 385);
  d.pop(ccsP, at('ccs') + 0.05, end('ccs') + 0.2, 775, 385);
  d.pop(sinkP, at('sinks') + 0.05, end('sinks') + 0.2, 775, 385);
  d.pop(ch4P, at('methane') + 0.05, end('methane') + 0.2, 775, 385);
  d.pop(calcP, at('calc') + 0.05, end('calc') + 0.2, 775, 385);
  d.pop(ruleC, at('causetest') + 0.05, Infinity, 775, 385);

  // CCS pipeline waypoints
  const pipePts = [[-252, -140], [-110, -140], [-110, -48], [120, -48], [120, 66]];
  const pipePos = p => {
    const seg = p * (pipePts.length - 1);
    const i = Math.min(pipePts.length - 2, Math.floor(seg));
    const f = seg - i;
    return [lerp(pipePts[i][0], pipePts[i + 1][0], f), lerp(pipePts[i][1], pipePts[i + 1][1], f)];
  };

  return t => {
    d.upd(t);
    // 1. Bathtub arrows & Net Zero pulse
    arrIn.set(P(t, mid('bathtub', 0.12), 0.45, easeOut));
    arrOut.set(P(t, mid('bathtub', 0.45), 0.45, easeOut));
    op(nzBox, P(t, mid('bathtub', 0.56), 0.35, pop));
    ppmVal.style.opacity = (0.85 + 0.15 * Math.sin(t * 4)).toFixed(3);
    // 2. Spinning wind turbine
    turb.upd(t, S.reduce ? 25 : 105);
    // 4. CCS flowing CO2 molecules
    ccsDots.forEach((dot, i) => {
      const p = ((t * 0.45) + i / ccsDots.length) % 1;
      const [x, y] = pipePos(p);
      attr(dot, 'cx', x); attr(dot, 'cy', y);
    });
    // 5. Trees growing
    const tg = P(t, mid('sinks', 0.10), 0.65, pop);
    [tA1, tA2, tA3, tR1, tR2, tR3].forEach(trEl => trEl.grow(tg));
    // 6. Beef vs Tofu bars
    beefB.set(0.95 * P(t, mid('methane', 0.28), 0.5, easeOut));
    tofuB.set(0.08 * P(t, mid('methane', 0.36), 0.4, easeOut));
    // 7. Worked example cascade
    calcP.step(P(t, mid('calc', 0.06), 0.2, linear) + P(t, mid('calc', 0.32), 0.2, linear) + P(t, mid('calc', 0.60), 0.2, linear) + P(t, mid('calc', 0.80), 0.2, linear));
  };
});
