/* Scene 5: Individual vs Systemic Action.
   Ryan's Room G3 debate question (Can recycling & 25 C air-con solve it alone?) ->
   Value of individual habits (MRT, 25 C, less food waste, plant-rich meals, green demand, voter signals) ->
   Why systemic government & corporate reform is indispensable (>90% natural-gas grid, 360 km MRT, S$50-80/t tax, Long Island) ->
   SHOWPIECE: Animated Singapore EV-on-a-Greening-Grid synergy diagram (solar + ASEAN imports shrink EV emissions bar year by year) ->
   Best Year 9 PEEL Balanced Conclusion card. */
scene('action', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Debate Question ('debate') */
  const debC = geo9Card(d.fg,
    '**THE BIG YEAR 9 DEBATE:**\nIf students recycle bottles, turn off lights, ride the **MRT**, and set air-con to **25 °C**…\n\nCan **individual action** solve the climate crisis — or must **governments & companies** lead?',
    { w: 705, size: 23.5, stroke: GEO9.gold, tab: 'ROOM G3 DEBATE', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* 2. Value of Individual Action ('indiv') */
  const indP = ep6Panel(d.fg, 710, 444, 'WHY INDIVIDUAL ACTION GENUINELY MATTERS', GEO9.good);
  const habits = [
    ['MRT / Walking', 'Slashes transport CO₂ per passenger'],
    ['Air-con at 25 °C', 'Cuts household cooling electricity'],
    ['Less Waste & Plant Diets', 'Lowers landfill & livestock CH₄'],
    ['Fly Less & Less Fashion', 'Shrinks personal carbon footprint'],
  ];
  habits.forEach(([h, desc], i) => {
    const y = -134 + i * 62;
    E('rect', { x: -316, y, width: 632, height: 50, rx: 10, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2 }, indP);
    T(indP, -298, y + 32, '✓  ' + h + ':', { size: 16, weight: 800, fill: '#56D69B' });
    T(indP, -20, y + 32, desc, { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  });
  E('rect', { x: -316, y: 122, width: 632, height: 66, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.2 }, indP);
  T(indP, 0, 150, 'Bigger ripple effect: builds green market demand', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(indP, 0, 176, 'and signals voters’ climate priorities to leaders!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3. Why Systemic Action Is Indispensable ('system') */
  const sysP = ep6Panel(d.fg, 710, 444, 'WHY INDIVIDUAL ACTION ALONE IS NOT ENOUGH', GEO9.bad);
  T(sysP, 0, -118, 'NO STUDENT CAN PERSONALLY BUILD PLANETARY INFRASTRUCTURE:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const sysCards = [
    [-318, -94, 'POWER GRID (>90% GAS)', 'Switch gas plants → solar & ASEAN', GEO9.sky],
    [10, -94, '360 km MRT NETWORK', 'Build 360 km rail & 60k EV chargers', GEO9.teal],
    [-318, 22, 'S$50–80/t CARBON TAX', 'Price CO₂ so firms decarbonise', GEO9.gold],
    [10, 22, 'EAST COAST LONG ISLAND', 'Invest S$100B+ in coastal defence', GEO9.bad],
  ];
  sysCards.forEach(([x, y, t1, t2, col]) => {
    E('rect', { x, y, width: 308, height: 100, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.4 }, sysP);
    T(sysP, x + 154, y + 36, t1, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(sysP, x + 154, y + 70, t2, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });
  E('rect', { x: -318, y: 138, width: 636, height: 52, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: GEO9.bad, 'stroke-width': 2 }, sysP);
  T(sysP, 0, 170, 'Planetary speed & scale need government laws & corporate reform!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. SHOWPIECE: EV on a Greening Grid ('evgrid') */
  const evP = ep6Panel(d.fg, 710, 444, 'SYNERGY: INDIVIDUAL EV + SYSTEMIC CLEAN GRID', GEO9.teal);
  // Top row: Grid -> Wire -> EV icon
  E('rect', { x: -316, y: -136, width: 214, height: 122, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, evP);
  T(evP, -209, -104, 'SINGAPORE GRID', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const evSol = ep6Solar(evP, 88, 44); tr(evSol, -209, -58);
  T(evP, -209, -20, '≥2 GWp Solar + ASEAN', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const evWire = wire(evP, [[-98, -74], [98, -74]], { color: '#56D69B', dotColor: '#FFE45C', width: 5, spacing: 36 });

  E('rect', { x: 102, y: -136, width: 214, height: 122, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, evP);
  T(evP, 209, -104, 'ELECTRIC VEHICLE', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Stylized EV silhouette
  E('path', { d: 'M146,-56 L166,-80 L248,-80 L272,-56 L278,-42 L140,-42 Z', fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, evP);
  E('circle', { cx: 170, cy: -42, r: 9, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 3 }, evP);
  E('circle', { cx: 248, cy: -42, r: 9, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 3 }, evP);
  T(evP, 209, -18, 'Zero tailpipe CO₂!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Animated emissions comparison bars
  T(evP, -310, 20, 'Petrol Car:', { size: 16, weight: 800, fill: '#FCA5A5' });
  const bPet = ep6Bar(evP, 434, 22, GEO9.bad); tr(bPet, -142, 4);
  T(evP, -310, 62, 'EV (Gas Grid):', { size: 16, weight: 800, fill: '#FFE45C' });
  const bEv1 = ep6Bar(evP, 434, 22, GEO9.gold); tr(bEv1, -142, 46);
  T(evP, -310, 104, 'EV (Clean Grid):', { size: 16, weight: 800, fill: '#56D69B' });
  const bEv2 = ep6Bar(evP, 434, 22, GEO9.good); tr(bEv2, -142, 88);

  E('rect', { x: -316, y: 132, width: 632, height: 56, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2 }, evP);
  T(evP, 0, 166, 'The exact same EV gets cleaner EVERY YEAR as systemic clean power grows!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. Best Year 9 PEEL Judgement ('peel') */
  const peelC = geo9Card(d.fg,
    '**TOP-BAND YEAR 9 PEEL CONCLUSION:**\n•  **Systemic action** (governments & corporations) = **PRIMARY DRIVER** for planetary speed and scale\n•  **Individual action & civic pressure** = **VITAL SUPPORTING ROLE** shifting norms, demand & votes\n•  Never write a one-sided essay — weigh BOTH roles clearly!',
    { w: 710, size: 22, stroke: GEO9.good, tab: 'PEEL JUDGEMENT', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('indiv') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('system') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('evgrid') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('peel') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(debC, at('debate') + 0.05, end('debate') + 0.2, 775, 385);
  d.pop(indP, at('indiv') + 0.05, end('indiv') + 0.2, 775, 385);
  d.pop(sysP, at('system') + 0.05, end('system') + 0.2, 775, 385);
  d.pop(evP, at('evgrid') + 0.05, end('evgrid') + 0.2, 775, 385);
  d.pop(peelC, at('peel') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    evWire.upd(t, S.reduce ? 25 : 75);
    bPet.set(0.95 * P(t, mid('evgrid', 0.10), 0.4, easeOut));
    bEv1.set(0.56 * P(t, mid('evgrid', 0.28), 0.45, easeOut));
    bEv2.set(0.20 * P(t, mid('evgrid', 0.56), 0.5, easeOut));
  };
});
