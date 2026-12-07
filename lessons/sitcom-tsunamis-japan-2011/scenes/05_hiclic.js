/* Scene 5: HIC vs LIC tectonic comparison (Japan 2011 vs Nepal 2015).
   Discovery puzzle (Japan M9.0 ~60x energy + 40 m tsunami vs Nepal M7.8 shallow 8-15 km inland collision) ->
   Buildings & governance (Japan strict aseismic towers vs Nepal unreinforced brick/mud collapse: ~9,000 dead, ~22,000 injured, 3.5M homeless) ->
   SHOWPIECE dual bar chart ($235B+ vs $5B = 47x total $; GDP/capita ~$46,000 vs ~$750) flipping alongside (~4% GDP vs ~25% GDP = >6x deeper shock!) ->
   Step-by-step % GDP calculation card ->
   Warnings, healthcare & aid dependence (100,000 SDF & fast road reopening vs Nepal landslides cutting Langtang/Gorkha, NGO/foreign aid, slow recovery) ->
   Physical geography trap (more deaths in Japan ONLY because M9.0 + 40 m tsunami, NOT poor prep!) ->
   Disaster Risk Equation banner -> B-E-H-A-G checklist & comparative sentence frame. */
scene('hiclic', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle ('puzzle') */
  const puzP = geo9Compare(d.fg,
    { title: 'JAPAN 2011 (HIC · Tōhoku)', col: GEO9.sky,
      body: '•  **Destructive subduction** (**M9.0**)\n•  **~60× more energy** than Nepal\n•  PLUS a **40 m tsunami** & nuclear crisis\n•  Loss: **US$235B+** (**~4% of GDP**)' },
    { title: 'NEPAL 2015 (LIC · Gorkha)', col: GEO9.bad,
      body: '•  **Continental collision** (**M7.8**)\n•  Shallow focus (**8–15 km**), landlocked\n•  NO ocean tsunami — yet massive collapse\n•  Loss: **US$5B** (**~25% of GDP**!)' },
    { w: 724 });

  /* 2. Buildings & Governance ('buildings') */
  const bldP = ep4Panel(d.fg, 716, 434, '1. BUILDINGS & GOVERNANCE: WHY PEOPLE DIED', GEO9.gold);
  // Left: Japan aseismic skyscrapers
  E('rect', { x: -324, y: -124, width: 306, height: 294, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, bldP);
  T(bldP, -171, -90, 'JAPAN (HIC · M9.0)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const jTw = ep4Skyscraper(bldP, 60, 120, '#1E3A5F'); tr(jTw, -171, 64);
  E('line', { x1: -280, y1: 64, x2: -62, y2: 64, stroke: '#94A3B8', 'stroke-width': 3 }, bldP);
  T(bldP, -171, 96, 'Strict aseismic codes ✓', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(bldP, -171, 122, 'Base isolation + cross-bracing', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bldP, -171, 148, 'Very few shaking-collapse deaths!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Nepal unreinforced brick/mud homes
  E('rect', { x: 18, y: -124, width: 306, height: 294, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, bldP);
  T(bldP, 171, -90, 'NEPAL (LIC · M7.8)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Tilting / crumbled brick walls
  const nepHouse = G(bldP); tr(nepHouse, 171, 40);
  E('rect', { x: -58, y: -56, width: 52, height: 68, fill: '#9A3412', stroke: '#FDBA74', 'stroke-width': 2, transform: 'rotate(-14)' }, nepHouse);
  E('rect', { x: 6, y: -48, width: 52, height: 60, fill: '#7C2D12', stroke: '#FDBA74', 'stroke-width': 2, transform: 'rotate(18)' }, nepHouse);
  E('path', { d: 'M-72,24 L-30,6 L14,20 L58,4 L82,24 Z', fill: '#78350F', stroke: '#FDBA74', 'stroke-width': 2 }, nepHouse);
  T(bldP, 171, 96, 'Unreinforced brick & mud homes', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(bldP, 171, 122, '~9,000 dead · ~22,000 injured', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(bldP, 171, 148, '3.5 million homeless (Kathmandu/rural)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3. SHOWPIECE: Economic Paradox Dual Bar Chart ('paradox') */
  const parP = ep4Panel(d.fg, 718, 444, '2. THE ECONOMIC PARADOX: TOTAL $ vs % OF GDP', GEO9.gold);
  // Left half: Absolute US$
  E('rect', { x: -324, y: -124, width: 308, height: 274, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, parP);
  T(parP, -170, -90, 'TOTAL COST (US$ BILLION)', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -294, y1: 86, x2: -46, y2: 86, stroke: '#94A3B8', 'stroke-width': 2.5 }, parP);
  const pBarJ = E('rect', { x: -264, y: -44, width: 72, height: 130, rx: 6, fill: GEO9.sky }, parP);
  T(parP, -228, -54, '$235B+', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(parP, -228, 110, 'Japan', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(parP, -228, 132, '~$46k/cap', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -148, y: 78, width: 72, height: 8, rx: 3, fill: GEO9.bad }, parP);
  T(parP, -112, 66, '$5B', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(parP, -112, 110, 'Nepal', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(parP, -112, 132, '~$750/cap', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right half: % of GDP
  E('rect', { x: 16, y: -124, width: 308, height: 274, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, parP);
  T(parP, 170, -90, 'ECONOMIC BURDEN (% GDP)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 46, y1: 86, x2: 294, y2: 86, stroke: '#94A3B8', 'stroke-width': 2.5 }, parP);
  E('rect', { x: 76, y: 65, width: 72, height: 21, rx: 4, fill: GEO9.sky }, parP);
  T(parP, 112, 54, '~4%', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(parP, 112, 110, 'Japan', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(parP, 112, 132, 'Insured', { size: 13.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  const pBarN = E('rect', { x: 192, y: -44, width: 72, height: 130, rx: 6, fill: GEO9.bad }, parP);
  T(parP, 228, -54, '~25%!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(parP, 228, 110, 'Nepal', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(parP, 228, 132, '1/4 of GDP!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -324, y: 162, width: 648, height: 42, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: GEO9.gold, 'stroke-width': 2 }, parP);
  T(parP, 0, 190, '47× larger total bill in Japan — yet over 6× DEEPER % GDP shock in Nepal!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Step-by-Step % GDP Math ('gdpmath') */
  const mathP = geo9Steps(d.fg, 'CALCULATING ECONOMIC BURDEN (% OF NATIONAL GDP)', [
    ['JAPAN',  '235 ÷ 5,875 × 100 = **4% of GDP** (insured)'],
    ['NEPAL',  '5 ÷ 20 × 100 = **25% of GDP** (1/4 of income!)'],
    ['RATIO',  'Total $:  **235 ÷ 5 = 47×** larger in Japan'],
    ['SHOCK',  'Relative:  **25% vs 4%** = **>6× deeper** in Nepal!'],
  ], { w: 726, stroke: GEO9.gold });

  /* 5. Warnings, Healthcare & Aid ('aid') */
  const aidP = geo9Compare(d.fg,
    { title: 'JAPAN 2011 (SELF-FUNDED)', col: GEO9.good,
      body: '•  **P-wave** SMS alerts & auto-brakes\n•  **100,000 SDF troops** & modern hospitals within hours\n•  Key roads reopened in **weeks**\n•  Largely self-funded & insured' },
    { title: 'NEPAL 2015 (AID-DEPENDENT)', col: GEO9.bad,
      body: '•  NO early warning; scarce hospitals\n•  Mountain landslides cut narrow roads to **Langtang & Gorkha**\n•  Waited days for foreign helicopters\n•  Heavy **NGO** aid · slow multi-year rebuild' },
    { w: 724 });

  /* 6. Physical Geography Death-Toll Trap ('physical') */
  const phyP = geo9Card(d.fg,
    '**DODGE THE #1 HIC vs LIC COMPARISON TRAP!**\n✗  “Japan had more deaths (~18,500 vs ~9,000), so Japan was less prepared.”\n✓  **Physical geography matters!** Japan faced an **M9.0** megathrust (**~60×** more energy) **PLUS a 40 m coastal tsunami**, whereas Nepal’s inland **M7.8** quake had NO ocean tsunami!\n✓  Japan’s drills, alerts, and codes saved **hundreds of thousands** of lives.',
    { w: 716, size: 21, stroke: GEO9.bad, tab: 'PHYSICAL GEOGRAPHY RULE', tabCol: '#DC2626', boldFill: '#FFE45C' });

  /* 7. Disaster Risk Equation ('risk') */
  const riskP = ep4Panel(d.fg, 716, 392, 'THE DISASTER RISK EQUATION', GEO9.teal);
  E('rect', { x: -322, y: -102, width: 644, height: 112, rx: 16, fill: 'rgba(20,184,166,0.16)', stroke: GEO9.teal, 'stroke-width': 3 }, riskP);
  T(riskP, 0, -56, 'Risk  =  (Hazard × Exposure × Vulnerability)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -260, y1: -42, x2: 260, y2: -42, stroke: '#FFFFFF', 'stroke-width': 3 }, riskP);
  T(riskP, 0, -10, 'Capacity to Cope', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(riskP, 0, 56, '•  HIC wealth raises asset value (Exposure $) → higher total dollar losses', { size: 14.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(riskP, 0, 94, '•  HIC wealth SLASHES Vulnerability & BOOSTS Coping → fewer collapse deaths', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(riskP, 0, 134, '•  Hazards become disasters where physical force meets human vulnerability!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 8. B-E-H-A-G Checklist ('behag') */
  const behP = ep4Panel(d.fg, 718, 424, 'HIC vs LIC EXAM CHECKLIST:  B – E – H – A – G', GEO9.gold);
  const bRows = [
    ['B', 'Buildings', 'Strict aseismic steel (Japan) vs unreinforced brick/mud (Nepal)', -108],
    ['E', 'Economy', 'Pair TOTAL $ ($235B vs $5B) with % GDP (~4% vs ~25%)!', -48],
    ['H', 'Health/Warn', 'P-wave alerts & modern hospitals vs landslides & scarce clinics', 12],
    ['A', 'Aid', 'Self-funded fast rebuild vs heavy international NGO reliance', 72],
    ['G', 'Geography', 'M9.0 + 40 m coastal tsunami vs M7.8 shallow inland collision', 132],
  ];
  const bGs = bRows.map(([k, title, desc, y]) => {
    const g = G(behP);
    E('rect', { x: -326, y: y - 24, width: 652, height: 50, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: GEO9.gold, 'stroke-width': 2 }, g);
    E('rect', { x: -318, y: y - 18, width: 38, height: 38, rx: 8, fill: GEO9.gold }, g);
    T(g, -299, y + 8, k, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -268, y + 6, title + ':', { size: 15.5, weight: 800, fill: '#FFE45C' });
    T(g, -138, y + 6, desc, { size: 13.5, weight: 700, fill: '#FFFFFF', font: FB });
    return g;
  });
  T(behP, 0, 192, 'Use “Whereas Japan lost 4% of GDP, Nepal lost 25% of GDP!” for top marks.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('buildings') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('paradox') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('gdpmath') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('aid') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'sad' } } })
    .shot(at('physical') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'annoyed' } } })
    .shot(at('risk') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('behag') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(bldP, at('buildings') + 0.05, end('buildings') + 0.2, 775, 385);
  d.pop(parP, at('paradox') + 0.05, end('paradox') + 0.2, 775, 385);
  d.pop(mathP, at('gdpmath') + 0.05, end('gdpmath') + 0.2, 775, 385);
  d.pop(aidP, at('aid') + 0.05, end('aid') + 0.2, 775, 385);
  d.pop(phyP, at('physical') + 0.05, end('physical') + 0.2, 775, 385);
  d.pop(riskP, at('risk') + 0.05, end('risk') + 0.2, 775, 385);
  d.pop(behP, at('behag') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    jTw.sway(t, 4.5);
    // Paradox bar rises
    if (t >= at('paradox') && t <= end('paradox') + 0.3) {
      const p1 = P(t, mid('paradox', 0.14), 0.7, easeOut);
      attr(pBarJ, 'y', 86 - 130 * p1); attr(pBarJ, 'height', 130 * p1);
      const p2 = P(t, mid('paradox', 0.56), 0.7, easeOut);
      attr(pBarN, 'y', 86 - 130 * p2); attr(pBarN, 'height', 130 * p2);
    }
    // Step reveal on GDP math
    if (t >= at('gdpmath') && t <= end('gdpmath') + 0.3) {
      mathP.step(1 + 3.5 * P(t, at('gdpmath') + 0.2, Math.max(1, end('gdpmath') - at('gdpmath') - 0.8), linear));
    }
    // B-E-H-A-G rows pop sequentially
    if (t >= at('behag') && t <= end('behag') + 0.3) {
      bGs.forEach((g, i) => op(g, P(t, mid('behag', 0.06 + i * 0.14), 0.22, pop)));
    }
  };
});
