/* Scene 5: Climate injustice: four places compared.
   Vulnerability equation & climate injustice -> Case 1: Maldives (SIDS) -> Case 2: Bangladesh (Delta LIC/NEE) ->
   Case 3: The Sahel (Semi-arid LIC belt) -> SHOWPIECE Case 4: Singapore (HIC exposure vs adaptive capacity) ->
   Health & vector-borne diseases (Aedes dengue, Anopheles malaria, outdoor heat stress) ->
   Worked Example: Per-capita emissions ratio (14 / 0.7 = 20x) -> Exam comparison strategy. */
scene('people', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Climate Injustice & Vulnerability Equation ('justice') */
  const jusP = ep5Panel(d.fg, 710, 434, 'CLIMATE INJUSTICE: LOWEST EMITTERS, HIGHEST RISK', GEO9.gold);
  E('rect', { x: -314, y: -124, width: 628, height: 84, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: GEO9.gold, 'stroke-width': 2.5 }, jusP);
  T(jusP, 0, -88, 'VULNERABILITY  =  EXPOSURE  ×  SENSITIVITY  ÷  ADAPTIVE CAPACITY', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(jusP, 0, -56, 'Physical hazard location × livelihood dependence ÷ wealth, engineering & governance', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -314, y: -22, width: 300, height: 186, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, jusP);
  T(jusP, -164, 14, 'HICs (HIGH-INCOME)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(jusP, -164, 54, '•  Largest historical CO₂/person\n•  Wealthy infrastructure & funds\n•  HIGH adaptive capacity', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 14, y: -22, width: 300, height: 186, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.5 }, jusP);
  T(jusP, 164, 14, 'LICs & SIDS', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(jusP, 164, 54, '•  Tiny historical emissions\n•  Low-lying / semi-arid exposure\n•  LOW adaptive capacity → highest harm!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* Helper for the 4 structured case-study panels */
  const casePanel = (title, col, statL, statR, bullets, riskFrac, riskLabel, riskCol) => {
    const p = ep5Panel(d.fg, 710, 444, title, col);
    // Top stat strip
    E('rect', { x: -316, y: -128, width: 304, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, p);
    T(p, -164, -90, statL, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('rect', { x: 12, y: -128, width: 304, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, p);
    T(p, 164, -90, statR, { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    // Bullets box
    E('rect', { x: -316, y: -48, width: 632, height: 162, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, p);
    bullets.forEach((b, i) => T(p, -294, -12 + i * 44, b, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    // Risk bar
    T(p, -314, 148, 'OVERALL HUMAN VULNERABILITY:', { size: 15.5, weight: 800, fill: '#CBD5E1' });
    const bar = ep5Bar(p, -314, 158, 360, 22, riskCol);
    T(p, 314, 175, riskLabel, { size: 16.5, weight: 800, anchor: 'end', fill: riskCol });
    return { p, bar, frac: riskFrac };
  };

  /* 2. Case 1: Maldives ('maldives') */
  const cMal = casePanel(
    'CASE 1 — MALDIVES (SIDS · 1,200 CORAL ISLANDS)', GEO9.bad,
    'Emissions: <0.01% global CO₂', 'Elevation: 80% below 1 m!',
    [
      '•  **Coastal erosion** & **saltwater intrusion** ruin freshwater lenses',
      '•  **Coral bleaching** hits fishing & tourism (**>25% of GDP**)',
      '•  Limited land to retreat → costly raised island **Hulhumalé (~2 m)**!',
    ], 0.94, 'EXTREME RISK', '#EF4444'
  );

  /* 3. Case 2: Bangladesh ('bangladesh') */
  const cBan = casePanel(
    'CASE 2 — BANGLADESH (GANGES–BRAHMAPUTRA DELTA)', GEO9.bad,
    'Emissions: ~0.3% global CO₂', 'Population: >170 million',
    [
      '•  A **1 m rise** could flood **10–15%** of land, displacing **15–20M+** people',
      '•  **Salinisation** poisons fertile coastal **rice paddies**',
      '•  Deadlier **cyclone storm surges** despite shelters & embankments!',
    ], 0.90, 'VERY HIGH RISK', '#EF4444'
  );

  /* 4. Case 3: The Sahel ('sahel') */
  const cSah = casePanel(
    'CASE 3 — THE SAHEL (SEMI-ARID LIC BELT)', '#F97316',
    'Mali, Niger, Chad, Sudan, B. Faso', 'Tiny per-capita CO₂',
    [
      '•  Hotter droughts & erratic rains accelerate **desertification**',
      '•  **Crop failure**, livestock deaths & food/water conflict',
      '•  Forces **climate migration** (1951 Refugee Convention omits climate!)',
    ], 0.88, 'VERY HIGH RISK', '#F97316'
  );

  /* 5. SHOWPIECE Case 4: Singapore ('singapore') */
  const cSin = casePanel(
    'CASE 4 — SINGAPORE (HIC · EXPOSURE vs CAPACITY)', GEO9.teal,
    '~30% of land < 5 m sea level', 'Imports >90% of food!',
    [
      '•  **Urban Heat Island** + climate change warm Singapore **~2×** faster',
      '•  Coastal flood risk (East Coast, Marina Bay, Changi), flash floods, **dengue**',
      '•  **HIGH adaptive capacity**: **S$100B+** coastal defences, drainage & cooling!',
    ], 0.56, 'MANAGED (HIGH CAPACITY)', '#14B8A6'
  );

  /* 6. Health & Vector-Borne Diseases ('health') */
  const hltP = ep5Panel(d.fg, 710, 434, 'HEALTH IMPACTS: VECTORS & UNEQUAL HEAT STRESS', GEO9.rose);
  E('rect', { x: -316, y: -124, width: 300, height: 196, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: GEO9.rose, 'stroke-width': 2.5 }, hltP);
  T(hltP, -166, -88, 'AEDES MOSQUITOES', { size: 18, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(hltP, -166, -52, 'Dengue Fever', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hltP, -166, -8, 'Warmer weather & rain shorten\nbreeding cycles in Singapore\n& Southeast Asia!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 16, y: -124, width: 300, height: 196, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, hltP);
  T(hltP, 166, -88, 'ANOPHELES MOSQUITOES', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hltP, 166, -52, 'Malaria Expansion', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(hltP, 166, -8, 'Warming pushes malaria upward\ninto previously cool East\nAfrican highlands!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -316, y: 92, width: 632, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.5 }, hltP);
  T(hltP, 0, 126, 'UNEQUAL HEAT STRESS:', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(hltP, 0, 158, 'Cuts outdoor construction & farm hours — hitting low-income workers & elderly!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 7. Worked Example: Per-Capita Emissions Ratio ('ratio') */
  const ratP = geo9Steps(d.fg, 'WORKED EXAMPLE: PER-CAPITA EMISSIONS RATIO', [
    ['DATA', 'HIC = **14 t/person** · Sahel LIC = **0.7 t/person**'],
    ['DIVIDE', 'Divide HIC by LIC:  **14 ÷ 0.7**'],
    ['CLEAR DEC', 'Multiply both by 10:  **140 ÷ 7 = 20**'],
    ['ANSWER', 'HIC emits **20 times** more CO₂ per person!'],
  ], { w: 720, stroke: GEO9.gold });

  /* 8. Exam Strategy Card ('compare') */
  const cmpC = geo9Card(d.fg,
    '**COMPARING HUMAN IMPACTS — TOP-BAND CHECKLIST:**\n•  Analyse BOTH **physical exposure** AND **adaptive capacity**\n•  Cite exact facts: **Maldives 80% <1 m**, **Bangladesh 10–15%**, **Singapore >90% food**\n•  Chain impacts: **sea-level rise → salinisation → crop loss → migration**!',
    { w: 705, size: 21.5, stroke: GEO9.good, tab: 'JUSTICE MASTERED', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('maldives') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'sad' } } })
    .shot(at('bangladesh') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('sahel') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'sad' } } })
    .shot(at('singapore') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('health') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('ratio') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('compare') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } });

  d.pop(jusP, at('justice') + 0.05, end('justice') + 0.2, 775, 385);
  d.pop(cMal.p, at('maldives') + 0.05, end('maldives') + 0.2, 775, 385);
  d.pop(cBan.p, at('bangladesh') + 0.05, end('bangladesh') + 0.2, 775, 385);
  d.pop(cSah.p, at('sahel') + 0.05, end('sahel') + 0.2, 775, 385);
  d.pop(cSin.p, at('singapore') + 0.05, end('singapore') + 0.2, 775, 385);
  d.pop(hltP, at('health') + 0.05, end('health') + 0.2, 775, 385);
  d.pop(ratP, at('ratio') + 0.05, end('ratio') + 0.2, 775, 385);
  d.pop(cmpC, at('compare') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    if (t >= at('maldives') && t <= end('maldives') + 0.3) cMal.bar.set(cMal.frac * P(t, mid('maldives', 0.25), 0.7, easeOut));
    if (t >= at('bangladesh') && t <= end('bangladesh') + 0.3) cBan.bar.set(cBan.frac * P(t, mid('bangladesh', 0.25), 0.7, easeOut));
    if (t >= at('sahel') && t <= end('sahel') + 0.3) cSah.bar.set(cSah.frac * P(t, mid('sahel', 0.25), 0.7, easeOut));
    if (t >= at('singapore') && t <= end('singapore') + 0.3) cSin.bar.set(cSin.frac * P(t, mid('singapore', 0.25), 0.7, easeOut));
    ratP.step(P(t, mid('ratio', 0.06), 0.2, linear) + P(t, mid('ratio', 0.3), 0.2, linear) + P(t, mid('ratio', 0.56), 0.2, linear) + P(t, mid('ratio', 0.8), 0.2, linear));
  };
});
