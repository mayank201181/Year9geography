/* Scene 3: Global Cooperation — COP & Paris 2015.
   Global commons & free-rider problem (195 factories sharing 1 lake) ->
   SHOWPIECE: Paris Agreement (2015, COP21) Temperature Thermometer & Target Ladder (+1.2 C today, +1.5 C aim, <2.0 C limit, ~2.5-2.7 C pledges) ->
   Bottom-up NDCs & animated 5-Year Ratchet wheel (Kyoto 1997 contrast, solar/battery costs -80%+) ->
   Climate justice, $100B+/yr Climate Finance & COP27/28 Loss and Damage Fund ->
   Balanced Evaluation compare card (Strengths vs Challenges) ->
   Worked Example 3 (Paris NDC Cap: 240 Mt, 35% cut = 84 Mt -> 156 Mt cap) ->
   P-A-R-I-S memory hook card. */
scene('paris', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Global Commons & Free-Rider Problem ('commons') */
  const comP = ep6Panel(d.fg, 710, 444, 'WHY GLOBAL TREATIES? THE GLOBAL COMMONS', GEO9.sky);
  // Shared lake visual
  E('ellipse', { cx: 0, cy: -52, rx: 165, ry: 58, fill: 'rgba(56,189,248,0.22)', stroke: GEO9.sky, 'stroke-width': 3 }, comP);
  T(comP, 0, -58, 'SHARED ATMOSPHERE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(comP, 0, -32, 'CO₂ mixes across ALL borders!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Mini factory badges left & right
  E('rect', { x: -316, y: -96, width: 132, height: 84, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: GEO9.good, 'stroke-width': 2.5 }, comP);
  T(comP, -250, -60, '192 Nations', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(comP, -250, -34, 'Pay for clean', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 184, y: -96, width: 132, height: 84, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: GEO9.bad, 'stroke-width': 2.5 }, comP);
  T(comP, 250, -60, 'Free-Riders', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(comP, 250, -34, 'Burn cheap fuel!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -316, y: 34, width: 632, height: 152, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, comP);
  T(comP, 0, 68, 'THE FREE-RIDER PROBLEM → UN COP SUMMITS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(comP, 0, 104, 'Nations are tempted to skip costly cuts while enjoying others’ progress.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(comP, 0, 134, 'Nearly 200 nations meet yearly at UN COP (Conference of the Parties)', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(comP, 0, 164, 'to negotiate shared targets and hold each other accountable!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 2. SHOWPIECE: Paris Agreement Temperature Ladder ('paris') */
  const parP = ep6Panel(d.fg, 710, 444, 'COP21 PARIS AGREEMENT (2015) — ~195 PARTIES', GEO9.gold);
  const LADDER = [
    { y: -124, label: 'Observed Today', val: '+1.2 °C', frac: 0.42, col: '#38BDF8', note: 'Warming already locked in' },
    { y: -44, label: 'Paris Aim (SIDS)', val: '+1.5 °C', frac: 0.54, col: '#22C55E', note: '“1.5 to Stay Alive” (Maldives)' },
    { y: 36, label: 'Paris Upper Limit', val: '< 2.0 °C', frac: 0.70, col: '#F5B731', note: 'Hold well below 2 °C' },
    { y: 116, label: 'Current Pledges', val: '~2.5–2.7 °C', frac: 0.94, col: '#EF4444', note: 'THE AMBITION GAP!' },
  ];
  const ladBars = LADDER.map(row => {
    T(parP, -314, row.y, row.label, { size: 17, weight: 800, fill: row.col });
    T(parP, 314, row.y, row.note, { size: 15, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    const bar = ep6Bar(parP, 500, 28, row.col); tr(bar, -314, row.y + 10);
    T(parP, 200, row.y + 30, row.val, { size: 18, weight: 800, fill: row.col });
    return { bar, frac: row.frac };
  });

  /* 3. NDCs & 5-Year Ratchet Mechanism ('ndc') */
  const ndcP = ep6Panel(d.fg, 710, 444, 'VOLUNTARY NDCs & THE 5-YEAR RATCHET', GEO9.teal);
  // Left: Animated ratchet gear
  E('rect', { x: -322, y: -140, width: 254, height: 326, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: GEO9.teal, 'stroke-width': 2.5 }, ndcP);
  const gear = ep6Gear(ndcP, 58, GEO9.teal); tr(gear, -195, -24);
  T(ndcP, -195, -18, '5 YRS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ndcP, -195, 74, 'Global Stocktake', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ndcP, -195, 104, 'Every 5 years, tighten', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ndcP, -195, 128, 'pledges — NO backsliding!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ndcP, -195, 162, 'Solar/battery cost −80%+!', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // Right: Kyoto vs Paris comparison
  E('rect', { x: -50, y: -140, width: 372, height: 148, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: GEO9.bad, 'stroke-width': 2.5 }, ndcP);
  T(ndcP, 136, -108, '1997 KYOTO PROTOCOL', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ndcP, 136, -70, '• Top-down caps on HICs ONLY', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ndcP, 136, -40, '• Major emitters opted out', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ndcP, 136, -10, '• Limited global coverage', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -50, y: 24, width: 372, height: 162, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, ndcP);
  T(ndcP, 136, 56, '2015 PARIS AGREEMENT (NDCs)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ndcP, 136, 92, '• Bottom-up: EVERY nation files a', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ndcP, 136, 118, '  Nationally Determined Contribution', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ndcP, 136, 150, '• Transparent reporting + peer pressure', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* 4. Climate Justice, Finance & Loss and Damage ('finance') */
  const finP = ep6Panel(d.fg, 710, 444, 'CLIMATE JUSTICE, FINANCE & LOSS AND DAMAGE', GEO9.emerald);
  E('rect', { x: -322, y: -140, width: 224, height: 156, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2.5 }, finP);
  T(finP, -210, -104, 'HICs (Wealthy)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(finP, -210, -68, 'Most historical CO₂', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(finP, -210, -40, 'Higher per-capita', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(finP, -210, -12, 'emissions & wealth', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const finArr = arrow(finP, -92, -62, 86, -62, { color: GEO9.gold, width: 6, head: 14 });
  T(finP, -4, -84, '$100B+/yr', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(finP, -4, -30, '(rising post-2025)', { size: 14, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  E('rect', { x: 96, y: -140, width: 226, height: 156, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, finP);
  T(finP, 209, -104, 'LICs & SIDS', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(finP, 209, -68, 'Leapfrog to solar/wind', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(finP, 209, -40, 'Fund coastal & drought', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(finP, 209, -12, 'adaptation resilience', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  E('rect', { x: -322, y: 36, width: 644, height: 152, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, finP);
  T(finP, 0, 70, '“COMMON BUT DIFFERENTIATED RESPONSIBILITIES”', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(finP, 0, 106, 'NEEs (India, Indonesia) need affordable energy to end poverty', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(finP, 0, 138, 'COP27 / COP28 Loss and Damage Fund:', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(finP, 0, 166, 'Helps vulnerable states recover from irreversible climate disasters!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 5. Balanced Evaluation Compare ('gap') */
  const gapP = geo9Compare(d.fg,
    { title: 'PARIS CHALLENGES', col: GEO9.bad,
      body: '• **Non-binding NDCs**: NO legal fines\n• **Ambition Gap**: pledges → **~2.5–2.7 °C**\n• **Free-riding** & election policy swings\n• Finance shortfalls & development tension' },
    { title: 'PARIS STRENGTHS', col: GEO9.good,
      body: '• Near-universal (**~195 nations**)\n• Shared **1.5 °C / <2 °C** market signal\n• **5-year ratchet** & transparent peer pressure\n• **$100B+/yr** finance & **Loss & Damage**' },
    { w: 724 });

  /* 6. Worked Example 3: NDC Emissions Cap ('ndccalc') */
  const ndcCalc = geo9Steps(d.fg, 'WORKED EXAMPLE: PARIS NDC EMISSIONS CAP', [
    ['BASELINE', 'Country K in 2015 = **240 Mt** CO₂/yr'],
    ['35% CUT', '**35%** × 240 Mt = **84 Mt reduced**'],
    ['2030 CAP', '240 − 84 = **156 Mt** max cap!'],
    ['TRAP!', 'Check **65% × 240 = 156** (NOT 84 Mt!)'],
  ], { w: 720, stroke: GEO9.gold });

  /* 7. P-A-R-I-S Mnemonic ('hook') */
  const hookP = ep6Panel(d.fg, 710, 444, 'MEMORY HOOK: P – A – R – I – S', GEO9.gold);
  const P_ROWS = [
    ['P', 'Pledges (voluntary bottom-up NDCs from every nation)', GEO9.sky],
    ['A', 'Aiming for 1.5 °C (well below 2 °C above pre-industrial)', GEO9.good],
    ['R', 'Ratchet every 5 years via transparent Global Stocktake', GEO9.teal],
    ['I', 'International finance ($100B+/yr & Loss and Damage Fund)', GEO9.gold],
    ['S', 'Shared global commons (~195 nations) — argue BOTH sides!', '#F97316'],
  ];
  const pRows = P_ROWS.map(([ltr, desc, col], i) => {
    const g = G(hookP), y = -132 + i * 64;
    E('rect', { x: -318, y, width: 636, height: 52, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.4 }, g);
    E('rect', { x: -308, y: y + 7, width: 38, height: 38, rx: 8, fill: col }, g);
    T(g, -289, y + 34, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -256, y + 33, desc, { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
    return g;
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('paris') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('ndc') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('finance') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('gap') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('ndccalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('hook') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(comP, at('commons') + 0.05, end('commons') + 0.2, 775, 385);
  d.pop(parP, at('paris') + 0.05, end('paris') + 0.2, 775, 385);
  d.pop(ndcP, at('ndc') + 0.05, end('ndc') + 0.2, 775, 385);
  d.pop(finP, at('finance') + 0.05, end('finance') + 0.2, 775, 385);
  d.pop(gapP, at('gap') + 0.05, end('gap') + 0.2, 775, 385);
  d.pop(ndcCalc, at('ndccalc') + 0.05, end('ndccalc') + 0.2, 775, 385);
  d.pop(hookP, at('hook') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // Temperature ladder cascade
    ladBars.forEach(({ bar, frac }, i) => {
      bar.set(frac * P(t, mid('paris', 0.14 + i * 0.18), 0.45, easeOut));
    });
    // Spinning 5-year ratchet gear
    gear.upd(t, S.reduce ? 12 : 36);
    // Finance arrow draw
    finArr.set(P(t, mid('finance', 0.35), 0.55, easeOut));
    // NDC calc cascade
    ndcCalc.step(P(t, mid('ndccalc', 0.06), 0.2, linear) + P(t, mid('ndccalc', 0.30), 0.2, linear) + P(t, mid('ndccalc', 0.56), 0.2, linear) + P(t, mid('ndccalc', 0.78), 0.2, linear));
    // P-A-R-I-S rows cascade
    pRows.forEach((r, i) => op(r, P(t, mid('hook', 0.08 + i * 0.15), 0.25, pop)));
  };
});
