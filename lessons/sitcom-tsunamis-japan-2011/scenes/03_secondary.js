/* Scene 3: Fukushima Daiichi & secondary impacts.
   Primary vs Secondary classification ->
   SHOWPIECE animated Fukushima Daiichi cross-section (safe reactor shutdown during M9.0 shaking ->
   ~14-15 m tsunami pouring 9.3 m over 5.7 m seawall -> basement diesel backup generators flood ->
   cooling pumps fail -> 3 reactor cores melt down -> 20 km evacuation of ~150,000+ residents) ->
   Freezing winter snow displacement (450,000 in shelters, 4.4M no power, 1.5M no water) ->
   World Bank US$235B+ costliest disaster & global auto/tech supply chain (Toyota, Sony, Honda) ->
   5-anchor number bar (11-9-40-18.5-235) -> Primary vs Secondary exam rule. */
scene('secondary', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Primary vs Secondary Rule ('rule') */
  const ruleP = geo9Compare(d.fg,
    { title: 'PRIMARY IMPACTS', col: GEO9.bad,
      body: 'Direct hits from shaking & tsunami:\n\n•  Waves up to **40 m**\n•  **~18,500** dead/missing (>90% drowning)\n•  **Sendai Airport** & towns flattened' },
    { title: 'SECONDARY IMPACTS', col: GEO9.gold,
      body: 'Knock-on disasters triggered afterward:\n\n•  **Fukushima Daiichi** meltdowns\n•  **450,000** in snowy shelters · power cuts\n•  **US$235B+** global supply-chain shock' },
    { w: 720 });

  /* 2-3. SHOWPIECE: Fukushima Daiichi Cross-Section Cascade ('fukushima1' & 'fukushima2') */
  const fukP = ep4Panel(d.fg, 718, 452, 'FUKUSHIMA DAIICHI NUCLEAR CASCADE (MARCH 2011)', GEO9.bad);
  // Sky & ground cutaway
  E('rect', { x: -326, y: -134, width: 652, height: 274, rx: 12, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, fukP);
  // Concrete ground slab + basement cavity
  E('path', { d: 'M-326,64 L-82,64 L-82,140 L326,140 L326,64 L290,64 L290,118 L-24,118 L-24,64 Z', fill: '#475569' }, fukP);
  // 5.7 m Coastal Seawall
  E('rect', { x: -94, y: 8, width: 22, height: 132, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, fukP);
  T(fukP, -36, 34, '5.7 m\nwall', { size: 13.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 16 });
  // Reactor building (survived shaking intact!)
  E('rect', { x: 4, y: -76, width: 148, height: 140, rx: 4, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, fukP);
  T(fukP, 78, -86, '3 REACTOR CORES', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const coreGlow = E('ellipse', { cx: 78, cy: -14, rx: 52, ry: 42, fill: glow('#EF4444') }, fukP);
  const cores = [38, 78, 118].map(cx => E('rect', { x: cx - 12, y: -38, width: 24, height: 50, rx: 4, fill: '#64748B', stroke: '#E2E8F0', 'stroke-width': 2 }, fukP));
  // Basement emergency diesel backup generators
  E('rect', { x: 168, y: 12, width: 128, height: 106, rx: 4, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2 }, fukP);
  E('rect', { x: 184, y: 66, width: 96, height: 42, rx: 6, fill: '#B45309', stroke: '#F5B731', 'stroke-width': 2.5 }, fukP);
  T(fukP, 232, 92, 'DIESELS', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fukP, 232, 34, 'Basement', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(fukP, 232, 52, 'backup power', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Animated 14-15 m tsunami wave surging over 5.7 m seawall!
  const fukWave = E('path', { d: 'M-326,140 L-326,-78 Q-196,-94 -94,-78 L-72,-72 L-72,140 Z', fill: 'rgba(56,189,248,0.74)', stroke: '#7DD3FC', 'stroke-width': 3 }, fukP);
  const floodBox = E('rect', { x: 168, y: 58, width: 128, height: 60, fill: 'rgba(56,189,248,0.62)' }, fukP);
  // 9.3 m overtopping callout badge
  const overBadge = G(fukP);
  E('rect', { x: -298, y: -124, width: 254, height: 40, rx: 10, fill: 'rgba(239,68,68,0.9)', stroke: '#FFE45C', 'stroke-width': 2 }, overBadge);
  T(overBadge, -171, -98, '15 − 5.7 = 9.3 m OVER TOP!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Safe shutdown check pill
  const safeBadge = G(fukP);
  E('rect', { x: 166, y: -124, width: 148, height: 52, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: GEO9.good, 'stroke-width': 2 }, safeBadge);
  T(safeBadge, 240, -102, 'M9.0 Shaking:', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(safeBadge, 240, -82, 'Shut down OK ✓', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Meltdown alert badge (shows on 'fukushima2')
  const meltBadge = G(fukP);
  E('rect', { x: 162, y: -124, width: 156, height: 68, rx: 10, fill: 'rgba(239,68,68,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, meltBadge);
  T(meltBadge, 240, -98, '3 MELTDOWNS!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(meltBadge, 240, -78, '20 km exclusion', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(meltBadge, 240, -61, '~150,000+ fled', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  // Dynamic bottom caption
  E('rect', { x: -326, y: 152, width: 652, height: 50, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: GEO9.gold, 'stroke-width': 2 }, fukP);
  const fukFoot = T(fukP, 0, 184, '~14–15 m wave topped the 5.7 m seawall by 9.3 m — flooding basement diesels!', { size: 14.2, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Winter Displacement & Infrastructure Crisis ('shelters') */
  const shP = ep4Panel(d.fg, 710, 412, 'SECONDARY CRISIS: FREEZING SNOW & UTILITY BLACKOUT', GEO9.sky);
  const shStats = [
    { x: -214, big: '450,000+', lbl: 'Displaced', sub: 'into emergency shelters\nin freezing winter snow', col: GEO9.gold },
    { x: 0,    big: '4.4M',     lbl: 'No Electricity', sub: 'homes plunged into\ndarkness & cold', col: GEO9.bad },
    { x: 214,  big: '1.5M',     lbl: 'No Water', sub: 'homes left without\nrunning water', col: GEO9.sky },
  ];
  const shGs = shStats.map(s => {
    const g = G(shP);
    E('rect', { x: s.x - 98, y: -116, width: 196, height: 248, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: s.col, 'stroke-width': 3 }, g);
    T(g, s.x, -48, s.big, { size: 36, weight: 800, anchor: 'middle', fill: s.col });
    T(g, s.x, -6, s.lbl, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, s.x, 42, s.sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });
    return g;
  });
  T(shP, 0, 168, 'Secondary hazards turned survival into a freezing humanitarian emergency!', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  /* 5. Global Economic Shock: US$235B+ ('economy') */
  const ecP = ep4Panel(d.fg, 710, 428, 'GLOBAL ECONOMIC SHOCK: US$235 BILLION+ (WORLD BANK)', GEO9.gold);
  E('rect', { x: -316, y: -124, width: 632, height: 112, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: GEO9.gold, 'stroke-width': 3 }, ecP);
  T(ecP, 0, -76, 'US$235 BILLION+  DIRECT LOSSES', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ecP, 0, -34, 'Costliest natural disaster in world history!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Two knock-on boxes below
  E('rect', { x: -316, y: 8, width: 304, height: 174, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, ecP);
  T(ecP, -164, 44, 'GLOBAL SUPPLY CHAINS', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(ecP, -164, 82, 'Flooded parts factories paused', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ecP, -164, 110, 'Toyota · Sony · Honda', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ecP, -164, 144, 'assembly lines across Europe\n& North America!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });

  E('rect', { x: 12, y: 8, width: 304, height: 174, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, ecP);
  T(ecP, 164, 44, 'NATIONAL ENERGY SHOCK', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ecP, 164, 86, 'Japan shut down its entire', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ecP, 164, 114, 'nuclear power fleet', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ecP, 164, 148, 'for strict safety inspections!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 6. Five Anchor Numbers ('anchors') */
  const ancP = ep4Panel(d.fg, 718, 396, 'MEMORISE JAPAN 2011:  11 – 9 – 40 – 18.5 – 235', GEO9.gold);
  const ancData = [
    { x: -260, top: '11',   mid: 'March 2011', bot: '14:46 local', col: GEO9.sky },
    { x: -130, top: '9.0',  mid: 'Magnitude',  bot: 'Japan Trench', col: '#F97316' },
    { x: 0,    top: '40 m', mid: 'Max wave',   bot: 'Sanriku bays', col: GEO9.bad },
    { x: 130,  top: '18.5k', mid: 'Dead/miss', bot: '>90% drowned', col: '#F43F5E' },
    { x: 260,  top: '$235B', mid: 'Total cost', bot: '+ Fukushima', col: GEO9.gold },
  ];
  const ancGs = ancData.map(a => {
    const g = G(ancP);
    E('rect', { x: a.x - 58, y: -102, width: 116, height: 222, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: a.col, 'stroke-width': 3 }, g);
    T(g, a.x, -38, a.top, { size: 28, weight: 800, anchor: 'middle', fill: a.col });
    T(g, a.x, 18, a.mid, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, a.x, 62, a.bot, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });
  T(ancP, 0, 158, 'Five crisp anchor numbers unlock top-band Year 9 Geography detail!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 7. Exam Separation Takeaway ('separate') */
  const sepC = geo9Card(d.fg,
    '**EXAM CHECK — NEVER MIX PRIMARY & SECONDARY:**\n•  **Primary (Direct):** 40 m tsunami, >90% drowning, **Sendai Airport**, 120,000+ buildings destroyed\n•  **Secondary (Knock-on):** **Fukushima Daiichi** meltdowns, **450,000** in snowy shelters, power cuts, **US$235B+** global car/tech delays!',
    { w: 712, size: 22, stroke: GEO9.good, tab: 'EXAM RULE', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('fukushima1') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('fukushima2') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('shelters') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'sad' } } })
    .shot(at('economy') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('anchors') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('separate') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(ruleP, at('rule') + 0.05, end('rule') + 0.2, 775, 385);
  d.pop(fukP, at('fukushima1') + 0.05, end('fukushima2') + 0.2, 775, 385);
  d.pop(shP, at('shelters') + 0.05, end('shelters') + 0.2, 775, 385);
  d.pop(ecP, at('economy') + 0.05, end('economy') + 0.2, 775, 385);
  d.pop(ancP, at('anchors') + 0.05, end('anchors') + 0.2, 775, 385);
  d.pop(sepC, at('separate') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // Fukushima 2-beat animated cascade
    if (t >= at('fukushima1') && t <= end('fukushima2') + 0.3) {
      const wP = P(t, mid('fukushima1', 0.35), 0.9, easeOut);
      op(fukWave, clamp(wP * 2));
      op(overBadge, P(t, mid('fukushima1', 0.55), 0.3, pop));
      const onMelt = t >= at('fukushima2');
      const mP = P(t, at('fukushima2') + 0.12, 0.7, easeOut);
      op(floodBox, onMelt ? mP : 0);
      op(safeBadge, onMelt ? 0 : 1);
      op(meltBadge, onMelt ? P(t, mid('fukushima2', 0.38), 0.3, pop) : 0);
      op(coreGlow, onMelt ? 0.5 + 0.5 * wave(t, 0.8) : 0);
      cores.forEach(c => attr(c, 'fill', onMelt ? '#EF4444' : '#64748B'));
      setText(fukFoot, onMelt
        ? 'Flooded diesels cut cooling pumps → 3 reactor meltdowns & 20 km evacuation (~150,000+)!'
        : '~14–15 m wave topped the 5.7 m seawall by 9.3 m — flooding basement diesels!');
    }
    // Shelter stats pop sequentially
    if (t >= at('shelters') && t <= end('shelters') + 0.3) {
      shGs.forEach((g, i) => op(g, P(t, mid('shelters', 0.1 + i * 0.24), 0.28, pop)));
    }
    // 5 anchor tiles pop in sequence
    if (t >= at('anchors') && t <= end('anchors') + 0.3) {
      ancGs.forEach((g, i) => op(g, P(t, mid('anchors', 0.04 + i * 0.12), 0.22, pop)));
    }
  };
});
