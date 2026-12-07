/* Scene 1: Globalisation & Garment Supply Chains.
   Globalisation, TNCs & 52 micro-seasons (output doubling to >100 bn, wears down to 7-10) ->
   SHOWPIECE: Animated 6-Stage Spatial Division of Labour Supply Chain Loop ->
   Containerisation (animated intermodal TEU ship gliding port-to-lorry, cents/shirt) ->
   Where Does Your $20 Go? (animated price breakdown bars + Footloose Capital) ->
   Worked Example ($40 Jacket × 2.5% = $1.00; doubling wage adds just $1.00) ->
   Exam Golden Rules (Follow the Money & Matter + Externalised Costs). */
scene('chains', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Globalisation, TNCs & 52 Micro-Seasons ('global') */
  const globP = ep8Panel(d.fg, 710, 444, 'GLOBALISATION, TNCs & 52 MICRO-SEASONS', GEO9.teal);
  E('rect', { x: -324, y: -140, width: 310, height: 162, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, globP);
  T(globP, -169, -108, 'BEFORE THE 1990s', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(globP, -169, -68, '2 to 4 Seasons / Year', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(globP, -169, -32, 'Slower seasonal collections,', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(globP, -169, -6, 'longer garment lifespans.', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 14, y: -140, width: 310, height: 162, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, globP);
  T(globP, 169, -108, 'FAST-FASHION TNCs TODAY', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(globP, 169, -68, '52 Micro-Seasons / Year!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(globP, 169, -32, 'Zara (Inditex), H&M, Shein:', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(globP, 169, -6, 'weekly/daily impulse drops!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom animated output growth 2000 -> 2020
  E('rect', { x: -324, y: 40, width: 648, height: 152, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: GEO9.gold, 'stroke-width': 2.5 }, globP);
  T(globP, 0, 72, 'GLOBAL OUTPUT DOUBLED (2000 → 2020)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(globP, -298, 108, '2000 (~50 bn):', { size: 15.5, weight: 800, fill: '#CBD5E1' });
  const b2000 = ep8Bar(globP, 330, 20, '#38BDF8'); tr(b2000, -162, 92);
  T(globP, 182, 108, '~50 bn items', { size: 15, weight: 800, fill: '#38BDF8', font: FB });
  T(globP, -298, 144, '2020 (>100 bn):', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  const b2020 = ep8Bar(globP, 330, 20, GEO9.bad); tr(b2020, -162, 128);
  T(globP, 182, 144, '>100 bn items!', { size: 15, weight: 800, fill: '#FCA5A5', font: FB });
  T(globP, 0, 178, 'Average wears before disposal plunged over a third (only 7–10 wears!)', { size: 14.8, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. SHOWPIECE: Spatial Division of Labour 6-Stage Loop ('division') */
  const divP = ep8Panel(d.fg, 710, 444, 'SPATIAL DIVISION OF LABOUR (6-STAGE CHAIN)', GEO9.gold);
  const stages = [
    [-216, -92, '1. HIC HQ & DESIGN', 'Spain, UK, USA, Sweden', '~55% value', GEO9.sky],
    [0, -92, '2. FIBRE / OIL', 'India, China, USA, Uzb.', '~2,700 L water', '#F59E0B'],
    [216, -92, '3. DYE & STITCH', 'Bangladesh, Vietnam', '~2% wage!', GEO9.bad],
    [216, 48, '4. CONTAINER PORTS', 'Shanghai, SG, Rotterdam', 'Cents / shirt', GEO9.teal],
    [0, 48, '5. HIC RETAIL', 'High-rent malls & apps', '7–10 wears', GEO9.sky],
    [-216, 48, '6. EXPORTED WASTE', 'Atacama & Ghana dumps', 'Landfill pile', GEO9.bad],
  ];
  const stNodes = stages.map(([x, y, h1, h2, h3, col]) => {
    const g = G(divP); tr(g, x, y);
    E('rect', { x: -96, y: -44, width: 192, height: 88, rx: 12, fill: '#0F2436', stroke: col, 'stroke-width': 2.6 }, g);
    T(g, 0, -18, h1, { size: 13.8, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 6, h2, { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 29, h3, { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return g;
  });
  const chArrows = [
    arrow(divP, -118, -92, -98, -92, { color: '#FFE45C', width: 3.5, head: 9 }),
    arrow(divP, 98, -92, 118, -92, { color: '#FFE45C', width: 3.5, head: 9 }),
    arrow(divP, 216, -46, 216, 2, { color: '#FFE45C', width: 3.5, head: 9 }),
    arrow(divP, 118, 48, 98, 48, { color: '#FFE45C', width: 3.5, head: 9 }),
    arrow(divP, -98, 48, -118, 48, { color: GEO9.bad, width: 3.5, head: 9 }),
  ];
  const pulseDot = E('circle', { r: 6.5, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, divP);
  E('rect', { x: -322, y: 120, width: 644, height: 74, rx: 12, fill: 'rgba(20,184,166,0.14)', stroke: GEO9.teal, 'stroke-width': 2.2 }, divP);
  T(divP, 0, 148, 'HIGH PROFITS & DESIGN CLUSTER IN HICs', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(divP, 0, 176, 'Water depletion, dye pollution & wage pressure shift to NEEs/LICs via outsourcing!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3. Containerisation & Intermodal Freight ('container') */
  const conP = ep8Panel(d.fg, 710, 444, 'CONTAINERISATION: INTERMODAL GLOBAL FREIGHT', GEO9.sky);
  // Ocean sea band + gliding ship
  E('rect', { x: -324, y: -136, width: 648, height: 150, rx: 14, fill: 'rgba(14,165,233,0.12)', stroke: GEO9.sky, 'stroke-width': 2.2 }, conP);
  E('rect', { x: -322, y: -32, width: 644, height: 44, rx: 8, fill: 'rgba(2,132,199,0.35)' }, conP);
  T(conP, -245, -104, 'BANGLADESH PORT', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(conP, 0, -104, '9,000+ km · Standardised Steel TEUs', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(conP, 245, -104, 'SG / HIC PORT', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const ship = ep8Ship(conP, 1.15); tr(ship, -170, -54);

  // Intermodal chain boxes below
  const imSteps = [
    [-228, 72, 'SHIP', 'Giant vessels'],
    [-76, 72, 'CRANE', 'No unpacking'],
    [76, 72, 'TRAIN', 'Fast rail links'],
    [228, 72, 'LORRY', 'Direct to mall'],
  ];
  imSteps.forEach(([x, y, h1, h2]) => {
    E('rect', { x: x - 66, y: y - 34, width: 132, height: 74, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.teal, 'stroke-width': 2.2 }, conP);
    T(conP, x, y - 6, h1, { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(conP, x, y + 20, h2, { size: 12.8, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  E('rect', { x: -324, y: 136, width: 648, height: 58, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: GEO9.good, 'stroke-width': 2.2 }, conP);
  T(conP, 0, 172, 'Slashed port delays, theft & freight to JUST CENTS PER SHIRT!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. Where Does Your $20 Go? ('twenty') */
  const twP = ep8Panel(d.fg, 710, 444, 'WHERE DOES YOUR $20 FAST-FASHION T-SHIRT GO?', GEO9.gold);
  const splits = [
    { lbl: 'Brand Retail, Rent, Ads & Profit', val: '$10–$12 (50%–60%)', frac: 0.58, col: '#38BDF8' },
    { lbl: 'Raw Cotton & Fabric', val: '~$3–$4 (15%–20%)', frac: 0.20, col: '#F59E0B' },
    { lbl: 'Factory Overhead, Shipping & Tax', val: '~$3–$4 (~18%)', frac: 0.18, col: '#A78BFA' },
    { lbl: 'Garment Worker’s Wage', val: '$0.40–$0.60 (2%–3%!)', frac: 0.04, col: '#EF4444' },
  ];
  const spBars = splits.map((s, i) => {
    const y = -126 + i * 62;
    T(twP, -312, y + 8, s.lbl, { size: 15.5, weight: 800, fill: i === 3 ? '#FCA5A5' : '#F8FAFC' });
    T(twP, 312, y + 8, s.val, { size: 15.5, weight: 800, anchor: 'end', fill: i === 3 ? '#FF6B6B' : '#FFE45C', font: FB });
    const b = ep8Bar(twP, 624, 20, s.col); tr(b, -312, y + 18);
    return { b, frac: s.frac };
  });
  E('rect', { x: -324, y: 126, width: 648, height: 68, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.4 }, twP);
  T(twP, 0, 155, 'FOOTLOOSE CAPITAL:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(twP, 0, 180, 'TNCs can rapidly shift orders between countries — forcing factories to keep wages razor-thin!', { size: 14.3, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 5. Worked Example: $40 Jacket Worker Share ('calc') */
  const calcSteps = geo9Steps(d.fg, 'WORKED EXAMPLE: WORKER SHARE OF A $40 JACKET', [
    ['DATA', 'Singapore retail = **$40** · Worker share = **2.5%**'],
    ['DECIMAL', 'Convert % to decimal: **2.5 ÷ 100 = 0.025**'],
    ['WAGE', 'Multiply: **0.025 × $40 = $1.00** per jacket!'],
    ['INSIGHT', 'Doubling pay to **$2.00** adds just **$1.00 (2.5%)**!'],
  ], { w: 720, stroke: GEO9.gold });

  /* 6. Follow the Money & Matter ('external') */
  const extC = geo9Card(d.fg,
    '**SUPPLY CHAIN GOLDEN RULES:**\n•  **Follow the Money & Matter**: trace BOTH dollars AND raw cotton/oil!\n•  Cheap clothes **externalise** water, dye & wage costs onto NEEs/LICs.\n•  Use exact terms: **TNC**, **outsourcing**, **containerisation**, **52 micro-seasons**, **spatial division of labour**!',
    { w: 710, size: 21, stroke: GEO9.good, tab: 'EXAM RULES', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('division') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('container') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('twenty') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('calc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('external') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(globP, at('global') + 0.05, end('global') + 0.2, 775, 385);
  d.pop(divP, at('division') + 0.05, end('division') + 0.2, 775, 385);
  d.pop(conP, at('container') + 0.05, end('container') + 0.2, 775, 385);
  d.pop(twP, at('twenty') + 0.05, end('twenty') + 0.2, 775, 385);
  d.pop(calcSteps, at('calc') + 0.05, end('calc') + 0.2, 775, 385);
  d.pop(extC, at('external') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    b2000.set(0.48 * P(t, mid('global', 0.45), 0.4, easeOut));
    b2020.set(0.96 * P(t, mid('global', 0.62), 0.5, easeOut));

    stNodes.forEach((ng, i) => op(ng, P(t, mid('division', 0.05 + i * 0.12), 0.28, pop)));
    chArrows.forEach((ar, i) => ar.set(P(t, mid('division', 0.14 + i * 0.12), 0.28, easeOut)));
    const ph = ((t * (S.reduce ? 0.12 : 0.45)) % 1);
    const pts = [[-216, -92], [0, -92], [216, -92], [216, 48], [0, 48], [-216, 48]];
    const idx = Math.min(4, Math.floor(ph * 5)), sub = (ph * 5) - idx;
    attr(pulseDot, 'cx', lerp(pts[idx][0], pts[idx + 1][0], sub));
    attr(pulseDot, 'cy', lerp(pts[idx][1], pts[idx + 1][1], sub));

    const shipP = P(t, mid('container', 0.08), Math.max(2.5, end('container') - at('container') - 0.6), ease);
    tr(ship, lerp(-180, 175, shipP), -54 + Math.sin(t * 3) * (S.reduce ? 1 : 3.5), 1.15);

    spBars.forEach(({ b, frac }, i) => b.set(frac * P(t, mid('twenty', 0.08 + i * 0.16), 0.45, easeOut)));

    calcSteps.step(P(t, mid('calc', 0.05), 0.2, linear) + P(t, mid('calc', 0.28), 0.2, linear) + P(t, mid('calc', 0.52), 0.2, linear) + P(t, mid('calc', 0.76), 0.2, linear));
  };
});
