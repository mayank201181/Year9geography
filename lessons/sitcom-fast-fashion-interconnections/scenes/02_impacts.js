/* Scene 2: Environmental & Social Impacts of Fast Fashion.
   SHOWPIECE: Animated Shrinking Aral Sea (1960 -> ~90% loss from Amu Darya & Syr Darya cotton irrigation + 2,700 L / 7,500-10,000 L) ->
   Worked Example: Wardrobe Virtual Water (8 T-shirts + 2 jeans = 36,600 L = 12,200 days / >33 years!) ->
   Toxic Dyes (Buriganga River, ~20% wastewater) + >60% Synthetics Microfibres + ~8-10% CO2 ->
   Global Textile Landfills (Atacama Desert ~39,000 t/yr, 200+ yrs + Kantamanto Accra ~15M/wk, ~40% waste) ->
   Rana Plaza Tragedy (24 April 2013, Dhaka, 1,134 deaths, >2,500 injured) ->
   Balanced Social vs Economic Evaluation (geo9Compare: Rana Plaza vs >4M jobs & >80% exports). */
scene('impacts', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. SHOWPIECE: Shrinking Aral Sea & Cotton Water Depletion ('aral') */
  const aralP = ep8Panel(d.fg, 710, 444, 'COTTON WATER DEPLETION & THE SHRINKING ARAL SEA', GEO9.sky);
  // Left visual: Aral Sea basin shrinking ~90%
  E('rect', { x: -324, y: -140, width: 326, height: 244, rx: 14, fill: 'rgba(180,120,60,0.16)', stroke: '#D97706', 'stroke-width': 2.5 }, aralP);
  T(aralP, -161, -110, 'ARAL SEA (CENTRAL ASIA)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Dry former 1960 shoreline ghost
  E('ellipse', { cx: -161, cy: -8, rx: 112, ry: 72, fill: 'rgba(217,119,6,0.22)', stroke: '#F59E0B', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, aralP);
  // Diverted river lines
  E('path', { d: 'M-292,76 Q-250,48 -216,32', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '6 5' }, aralP);
  E('path', { d: 'M-40,76 Q-74,48 -106,32', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '6 5' }, aralP);
  // Shrinking animated water body
  const aralLake = E('ellipse', { cx: -161, cy: -8, rx: 108, ry: 68, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, aralP);
  const aralLbl = T(aralP, -161, 86, 'Shrank ~90% (ships 100 km inland!)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const dustDots = [];
  for (let i = 0; i < 6; i++) dustDots.push(E('circle', { r: 4, fill: '#FDE68A', opacity: 0.75 }, aralP));

  // Right visual: Virtual water per garment
  E('rect', { x: 16, y: -140, width: 308, height: 244, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, aralP);
  T(aralP, 170, -110, 'CONVENTIONAL COTTON WATER', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const dr1 = ep8Drop(aralP, 0.72, '#38BDF8'); tr(dr1, 52, -56);
  T(aralP, 82, -62, '1 Cotton T-Shirt:', { size: 15.5, weight: 800, fill: '#FFFFFF' });
  T(aralP, 82, -36, '~2,700 L (~2.5 yrs drink)', { size: 14, weight: 700, fill: '#FFE45C', font: FB });
  const wShirt = ep8Bar(aralP, 260, 18, '#38BDF8'); tr(wShirt, 40, -18);

  const dr2 = ep8Drop(aralP, 0.82, '#0EA5E9'); tr(dr2, 52, 36);
  T(aralP, 82, 30, '1 Pair of Jeans:', { size: 15.5, weight: 800, fill: '#FFFFFF' });
  T(aralP, 82, 56, '~7,500–10,000 litres!', { size: 14.5, weight: 800, fill: '#FCA5A5', font: FB });
  const wJeans = ep8Bar(aralP, 260, 18, GEO9.bad); tr(wJeans, 40, 72);

  E('rect', { x: -324, y: 120, width: 648, height: 74, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.2 }, aralP);
  T(aralP, 0, 149, 'Amu Darya & Syr Darya diverted for desert cotton irrigation (1960s+)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(aralP, 0, 176, 'Destroyed fisheries & unleashed toxic salt and pesticide dust storms!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2. Worked Example: Wardrobe Virtual Water ('watercalc') */
  const watCalc = geo9Steps(d.fg, 'WORKED EXAMPLE: WARDROBE VIRTUAL WATER', [
    ['SHIRTS', '8 cotton T-shirts × 2,700 L = **21,600 litres**'],
    ['JEANS', '2 pairs of jeans × 7,500 L = **15,000 litres**'],
    ['TOTAL', '21,600 + 15,000 = **36,600 litres** virtual water!'],
    ['DAYS', '36,600 ÷ 3 L/day = **12,200 days (>33 years!)**'],
  ], { w: 720, stroke: GEO9.sky });

  /* 3. Toxic Dyes, Synthetics & Carbon ('dyes') */
  const dyeP = ep8Panel(d.fg, 710, 444, 'TOXIC DYES, SYNTHETIC MICROFIBRES & CARBON', GEO9.bad);
  E('rect', { x: -324, y: -140, width: 312, height: 248, rx: 14, fill: 'rgba(139,92,246,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, dyeP);
  T(dyeP, -168, -108, 'TOXIC TEXTILE DYES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(dyeP, -168, -68, '~20% of Global Industrial', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dyeP, -168, -44, 'Water Pollution!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -296, y: -22, width: 256, height: 34, rx: 10, fill: linGrad('#3B0764', '#1E1B4B', false), stroke: '#C4B5FD', 'stroke-width': 1.5 }, dyeP);
  T(dyeP, -168, 0, 'Buriganga River (Dhaka)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(dyeP, -168, 42, 'Untreated azo dyes, chromium', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dyeP, -168, 66, '& lead turn rivers black/violet,', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dyeP, -168, 90, 'killing fish & poisoning taps!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 12, y: -140, width: 312, height: 248, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, dyeP);
  T(dyeP, 168, -108, 'SYNTHETICS & MICROFIBRES', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(dyeP, 168, -68, '>60% Oil-Based Plastics', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dyeP, 168, -40, '(Polyester, Nylon, Acrylic)', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(dyeP, 168, 2, 'Washing sheds hundreds of', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dyeP, 168, 26, 'thousands of plastic microfibres', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dyeP, 168, 50, 'into oceans & marine food chains!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  const mFibs = [];
  for (let i = 0; i < 5; i++) mFibs.push(E('path', { d: 'M-7,0 Q0,-5 7,0 Q14,5 21,0', fill: 'none', stroke: i % 2 ? '#38BDF8' : '#F472B6', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, dyeP));

  E('rect', { x: -324, y: 124, width: 648, height: 70, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.2 }, dyeP);
  T(dyeP, 0, 155, 'CARBON FOOTPRINT: ~8%–10% OF ALL GLOBAL CO₂ EMISSIONS!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dyeP, 0, 180, 'Avoid single-fibre traps: polyester saves cotton water BUT creates fossil CO₂ & microplastics!', { size: 14.2, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 4. Global Textile Landfills ('landfill') */
  const landP = ep8Panel(d.fg, 710, 444, 'GLOBAL TEXTILE WASTE MOUNTAINS (~100 bn/yr)', GEO9.bad);
  E('rect', { x: -324, y: -136, width: 312, height: 320, rx: 14, fill: 'rgba(245,158,11,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, landP);
  T(landP, -168, -100, 'ATACAMA DESERT, CHILE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M-278,12 L-204,-52 L-144,-22 L-100,-58 L-54,12 Z', fill: '#92400E', stroke: '#F59E0B', 'stroke-width': 2.5 }, landP);
  T(landP, -168, 48, '~39,000 tonnes / year', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(landP, -168, 82, 'Unsold & discarded garments', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(landP, -168, 108, 'dumped across arid dunes.', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(landP, -168, 146, 'Synthetics take 200+ yrs to decay!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 12, y: -136, width: 312, height: 320, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, landP);
  T(landP, 168, -100, 'KANTAMANTO, ACCRA (GHANA)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(landP, 168, -54, '~15 MILLION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(landP, 168, -26, 'HIC second-hand items / week!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const kBar = ep8Bar(landP, 250, 22, GEO9.bad); tr(kBar, 43, 0);
  T(landP, 168, 52, '~40% UNUSABLE WASTE', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(landP, 168, 84, 'Too poor quality to resell —', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(landP, 168, 110, 'clogs local drains & beaches!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(landP, 168, 146, 'Charity bins ≠ waste erased!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. Rana Plaza Case Study ('rana') */
  const ranaP = ep8Panel(d.fg, 710, 444, 'SOCIAL IMPACT CASE STUDY: RANA PLAZA (2013)', GEO9.bad);
  const fac = ep8Factory(ranaP, 1.45, '#475569'); tr(fac, -210, -24);
  // Structural crack lines
  const crack = E('path', { d: 'M-228,-54 L-204,-20 L-220,4 L-198,34', fill: 'none', stroke: '#EF4444', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, ranaP);
  E('rect', { x: -96, y: -136, width: 416, height: 244, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, ranaP);
  T(ranaP, 112, -100, '24 APRIL 2013 · DHAKA, BANGLADESH', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ranaP, -74, -56, '•  Eight-storey garment factory complex collapsed', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(ranaP, -74, -22, '•  Structural cracks ignored by factory owners', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(ranaP, -74, 16, '•  1,134 workers killed · >2,500 injured', { size: 17, weight: 800, fill: '#FF6B6B', font: FB });
  T(ranaP, -74, 52, '•  Driven by tight TNC deadlines, low prices &', { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
  T(ranaP, -56, 76, '12–14 hour shifts with neglected safety.', { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
  E('rect', { x: -324, y: 126, width: 648, height: 66, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.2 }, ranaP);
  T(ranaP, 0, 165, 'Sparked global outrage & exposed hidden human costs of fast fashion!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 6. Balanced Evaluation: Social Costs vs Economic Benefits ('balance') */
  const balP = geo9Compare(d.fg,
    { title: 'SOCIAL COSTS ✗', col: GEO9.bad,
      body: '• **Rana Plaza (24 Apr 2013)**: **1,134** killed, **>2,500** injured\n• Poverty wages (**2%–3%** of price), **12–14 hr** shifts & unsafe buildings' },
    { title: 'ECONOMIC BENEFITS ✓', col: GEO9.good,
      body: '• **>4 million** Bangladesh jobs (majority **women** gaining independence)\n• **>80%** of export earnings funding literacy & clinics (**multiplier effect**)\n• Push for **living wages & safety**, NOT boycotts!' },
    { w: 720 });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('watercalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('dyes') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('landfill') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('rana') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('balance') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(aralP, at('aral') + 0.05, end('aral') + 0.2, 775, 385);
  d.pop(watCalc, at('watercalc') + 0.05, end('watercalc') + 0.2, 775, 385);
  d.pop(dyeP, at('dyes') + 0.05, end('dyes') + 0.2, 775, 385);
  d.pop(landP, at('landfill') + 0.05, end('landfill') + 0.2, 775, 385);
  d.pop(ranaP, at('rana') + 0.05, end('rana') + 0.2, 775, 385);
  d.pop(balP, at('balance') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // Shrinking Aral Sea animation
    const shP = P(t, mid('aral', 0.28), 2.2, ease);
    attr(aralLake, 'rx', lerp(108, 30, shP));
    attr(aralLake, 'ry', lerp(68, 19, shP));
    dustDots.forEach((dd, i) => {
      op(dd, shP * 0.8);
      attr(dd, 'cx', -250 + ((i * 41 + t * (S.reduce ? 10 : 32)) % 180));
      attr(dd, 'cy', -56 + (i % 3) * 44 + Math.sin(t * 2 + i) * 6);
    });
    wShirt.set(0.32 * P(t, mid('aral', 0.35), 0.45, easeOut));
    wJeans.set(0.95 * P(t, mid('aral', 0.50), 0.45, easeOut));

    watCalc.step(P(t, mid('watercalc', 0.05), 0.2, linear) + P(t, mid('watercalc', 0.28), 0.2, linear) + P(t, mid('watercalc', 0.52), 0.2, linear) + P(t, mid('watercalc', 0.76), 0.2, linear));

    mFibs.forEach((mf, i) => {
      const fx = 55 + ((i * 48 + t * (S.reduce ? 8 : 28)) % 220);
      tr(mf, fx, 82 + Math.sin(t * 3 + i) * 7, 0.9, Math.sin(t * 2 + i) * 10);
    });

    kBar.set(0.40 * P(t, mid('landfill', 0.45), 0.5, easeOut));

    op(crack, P(t, mid('rana', 0.32), 0.35, linear));
  };
});
