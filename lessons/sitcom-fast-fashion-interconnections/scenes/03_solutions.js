/* Scene 3: Towards Sustainable & Circular Fashion.
   SHOWPIECE: Animated Cost-per-Wear & CO2e-per-Wear Duel (Maya $12/4 vs Ravi $48/60; Fast Jumper vs Durable Jumper) ->
   Level 1 Citizens: Slow Fashion (capsule wardrobe 2x = -50%, Refash & Cloop SG -> Semakau, upcycling, cold wash & filters) ->
   Level 2 Materials & Fairtrade (Organic cotton, rPET trade-off, closed-loop Tencel ~99%, Fairtrade Min Price + Premium) ->
   Greenwashing Radar (Brand X 50-shirt Conscious Line vs 1,000 weekly styles + GREENWASHING! stamp + Tier 1-3 checks) ->
   Level 3 Binding Laws (Bangladesh Accord >200 brands + EPR: EU Digital Passports, unsold bans, France repair bonus) ->
   Closing Takeaway (Most sustainable garment = already in your wardrobe!). */
scene('solutions', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. SHOWPIECE: Cost-per-Wear & CO2e-per-Wear Duel ('costwear') */
  const cwP = ep8Panel(d.fg, 710, 444, 'COST PER WEAR & CO₂ PER WEAR DUEL', GEO9.emerald);
  // Top row: Maya vs Ravi T-shirts
  E('rect', { x: -324, y: -140, width: 312, height: 158, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, cwP);
  T(cwP, -168, -110, 'MAYA · CHEAP SHIRT ($12)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cwP, -168, -76, 'Worn 4 times → $12 ÷ 4 =', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cwP, -168, -42, '$3.00 / WEAR!', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const bMaya = ep8Bar(cwP, 250, 18, GEO9.bad); tr(bMaya, -293, -22);

  E('rect', { x: 12, y: -140, width: 312, height: 158, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, cwP);
  T(cwP, 168, -110, 'RAVI · DURABLE SHIRT ($48)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cwP, 168, -76, 'Worn 60 times → $48 ÷ 60 =', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cwP, 168, -42, '$0.80 / WEAR!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bRavi = ep8Bar(cwP, 250, 18, GEO9.good); tr(bRavi, 43, -22);

  // Bottom row: Jumpers Cost + CO2e per wear
  E('rect', { x: -324, y: 28, width: 648, height: 170, rx: 14, fill: 'rgba(15,23,42,0.72)', stroke: GEO9.gold, 'stroke-width': 2.5 }, cwP);
  T(cwP, 0, 58, 'JUMPER CARBON & COST COMPARISON', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cwP, -304, 92, 'Fast ($18 · 12 kg CO₂e · 6 wears):', { size: 15, weight: 800, fill: '#FCA5A5', font: FB });
  T(cwP, 304, 92, '$3.00 & 2.0 kg CO₂e / wear', { size: 15.5, weight: 800, anchor: 'end', fill: '#FF6B6B', font: FB });
  const bJFast = ep8Bar(cwP, 220, 16, GEO9.bad); tr(bJFast, -304, 102);

  T(cwP, -304, 142, 'Durable ($72 · 16 kg · 80 wears):', { size: 15, weight: 800, fill: '#A7F3D0', font: FB });
  T(cwP, 304, 142, '$0.90 & 0.2 kg CO₂e / wear', { size: 15.5, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  const bJDur = ep8Bar(cwP, 220, 16, GEO9.good); tr(bJDur, -304, 152);
  T(cwP, 118, 174, 'Over 3× cheaper & 10× less CO₂e!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. Level 1 Citizens: Slow Fashion ('citizens') */
  const citP = ep8Panel(d.fg, 710, 444, 'LEVEL 1 · CITIZENS: SLOW FASHION HABITS', GEO9.good);
  const cTiles = [
    [-320, -134, 'CAPSULE WARDROBE', 'Fewer, timeless items.\nWear 2× longer = −50%\nwater & CO₂ per wear!', GEO9.good],
    [10, -134, 'REPAIR, SWAP & THRIFT', 'Mend hems & shop pre-loved:\nRefash & Cloop (SG) keep\nclothes off Semakau!', GEO9.sky],
    [-320, 30, 'UPCYCLING vs DOWNCYCLING', 'Transform old fabric into\nhigher-value new designs\n(not just cleaning rags!).', GEO9.gold],
    [10, 30, 'LOW-IMPACT LAUNDRY', 'Wash less, use cold cycles,\nline-dry & fit microfibre-\ncatching wash bags/filters!', GEO9.teal],
  ];
  const citCards = cTiles.map(([x, y, title, body, col]) => {
    const g = G(citP);
    E('rect', { x, y, width: 310, height: 148, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, x + 155, y + 34, title, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    body.split('\n').forEach((ln, k) => T(g, x + 155, y + 68 + k * 25, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return g;
  });

  /* 3. Level 2 Brands: Better Materials & Fairtrade ('materials') */
  const matP = ep8Panel(d.fg, 710, 444, 'LEVEL 2 · BETTER MATERIALS & FAIRTRADE', GEO9.sky);
  const mTiles = [
    [-320, -134, 'ORGANIC COTTON', 'Zero synthetic pesticides or\nchemical fertilisers (still\nneeds water unless rain-fed).', GEO9.good],
    [10, -134, 'RECYCLED FIBRES (rPET)', 'Diverts plastic bottles & scraps\nfrom landfill — WARNING:\nstill sheds microfibres!', GEO9.gold],
    [-320, 30, 'CLOSED-LOOP TENCEL', 'Wood-pulp lyocell recycling\n~99% of water & solvents\ninside closed-loop mills!', GEO9.sky],
    [10, 30, 'FAIRTRADE COTTON', 'Guarantees farmers a Minimum\nPrice plus a Community\nPremium (schools & clinics).', GEO9.teal],
  ];
  const matCards = mTiles.map(([x, y, title, body, col]) => {
    const g = G(matP);
    E('rect', { x, y, width: 310, height: 148, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, x + 155, y + 34, title, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    body.split('\n').forEach((ln, k) => T(g, x + 155, y + 68 + k * 25, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return g;
  });

  /* 4. Greenwashing Radar ('greenwash') */
  const gwP = ep8Panel(d.fg, 710, 444, 'SPOTTING GREENWASHING vs TRANSPARENCY', GEO9.bad);
  E('rect', { x: -324, y: -136, width: 648, height: 162, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, gwP);
  T(gwP, -304, -104, 'BRAND X: “CONSCIOUS LINE” vs REAL BUSINESS MODEL', { size: 16, weight: 800, fill: '#FFE45C' });
  T(gwP, -304, -68, '“Conscious” Line (50 shirts · 20% rPET):', { size: 14.5, weight: 700, fill: '#A7F3D0', font: FB });
  const bConsc = ep8Bar(gwP, 236, 18, GEO9.good); tr(bConsc, 64, -84);
  T(gwP, -304, -28, 'Weekly Drops (1,000 styles · secret):', { size: 14.5, weight: 800, fill: '#FCA5A5', font: FB });
  const bFastX = ep8Bar(gwP, 236, 18, GEO9.bad); tr(bFastX, 64, -44);
  T(gwP, -304, 10, 'Tiny “eco” marketing distracting from unchanged linear overproduction!', { size: 14.5, weight: 800, fill: '#FFFFFF', font: FB });

  E('rect', { x: -324, y: 44, width: 648, height: 148, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, gwP);
  T(gwP, 0, 76, '3 GENUINE TRANSPARENCY CHECKS (“WHO MADE MY CLOTHES?”)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gwP, -296, 110, '1.  What % of the brand’s ENTIRE range is independently certified?', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
  T(gwP, -296, 140, '2.  Are full Tier 1–3 factory lists & living wages publicly published?', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
  T(gwP, -296, 170, '3.  Are total garment production volumes actually falling?', { size: 15, weight: 800, fill: '#FFE45C', font: FB });
  const gwStamp = geo9Stamp(d.fg, 'GREENWASHING!', '#EF4444');

  /* 5. Level 3 Binding Laws & EPR ('laws') */
  const lawP = ep8Panel(d.fg, 710, 444, 'LEVEL 3 · BINDING LAWS & SYSTEMIC REFORM', GEO9.gold);
  E('rect', { x: -324, y: -136, width: 312, height: 244, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, lawP);
  T(lawP, -168, -102, 'BANGLADESH ACCORD', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(lawP, -168, -68, '(Fire & Building Safety)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(lawP, -168, -28, '•  Signed by >200 global brands', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lawP, -168, 2, '    after Rana Plaza (2013)', { size: 14.8, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(lawP, -168, 38, '•  Independent engineers inspect', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lawP, -168, 64, '    & fix thousands of factories', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lawP, -168, 94, 'Binding rules > voluntary codes!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 12, y: -136, width: 312, height: 244, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, lawP);
  T(lawP, 168, -102, 'EPR & REGULATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lawP, 168, -68, 'Extended Producer Responsibility', { size: 13.8, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(lawP, 168, -28, '•  EU Digital Product Passports', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lawP, 168, 6, '•  Bans on destroying unsold stock', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lawP, 168, 40, '•  France’s clothing repair bonus', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lawP, 168, 86, 'Brands pay for end-of-life waste!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -324, y: 124, width: 648, height: 68, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: GEO9.good, 'stroke-width': 2.2 }, lawP);
  T(lawP, 0, 164, 'Solves the collective-action problem: polluters can’t undercut ethical brands!', { size: 16, weight: 800, anchor: 'middle', fill: '#A7F3D0' });

  /* 6. Closing Wardrobe Card ('wardrobe') */
  const wardC = geo9Card(d.fg,
    '**THE MOST SUSTAINABLE GARMENT?**\nThe one **already hanging in your wardrobe**!\n•  Scale answers across **3 levels**: **Individual** (wear longer, thrift, repair), **Brand** (Fairtrade, Tencel, open factories) & **Government** (Accord, EPR laws)!',
    { w: 710, size: 21, stroke: GEO9.good, tab: 'CIRCULAR TAKEAWAY', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('citizens') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('materials') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('greenwash') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('laws') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('wardrobe') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(cwP, at('costwear') + 0.05, end('costwear') + 0.2, 775, 385);
  d.pop(citP, at('citizens') + 0.05, end('citizens') + 0.2, 775, 385);
  d.pop(matP, at('materials') + 0.05, end('materials') + 0.2, 775, 385);
  d.pop(gwP, at('greenwash') + 0.05, end('greenwash') + 0.2, 775, 385);
  d.pop(lawP, at('laws') + 0.05, end('laws') + 0.2, 775, 385);
  d.pop(wardC, at('wardrobe') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    bMaya.set(0.95 * P(t, mid('costwear', 0.14), 0.45, easeOut));
    bRavi.set(0.25 * P(t, mid('costwear', 0.30), 0.45, easeOut));
    bJFast.set(0.95 * P(t, mid('costwear', 0.54), 0.45, easeOut));
    bJDur.set(0.10 * P(t, mid('costwear', 0.72), 0.45, easeOut));

    citCards.forEach((g, i) => op(g, P(t, mid('citizens', 0.06 + i * 0.18), 0.28, pop)));
    matCards.forEach((g, i) => op(g, P(t, mid('materials', 0.06 + i * 0.18), 0.28, pop)));

    bConsc.set(0.08 * P(t, mid('greenwash', 0.18), 0.35, easeOut));
    bFastX.set(0.96 * P(t, mid('greenwash', 0.36), 0.45, easeOut));
    const gwOn = t >= mid('greenwash', 0.56) && t < end('greenwash') + 0.2;
    op(gwStamp, gwOn ? 1 : 0);
    if (gwOn) { tr(gwStamp, 975, 290, 0.36); gwStamp.set(P(t, mid('greenwash', 0.56), 0.3, linear)); }
  };
});
