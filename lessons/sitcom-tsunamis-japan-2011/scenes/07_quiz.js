/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro (hidden before stinger) +
   stinger: Ryan swaps his surfboard for his upgraded Tsunami Briefing Board
   (S-F-W-H, 11-9-40-18.5-235, Fukushima 9.3 m overtopping, S-net, 4% vs 25% of GDP)
   and Gauge stamps it GEOGRAPHY APPROVED! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -190, width: 696, height: 380, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: GEO9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, 'ROOM G3 · UPGRADED TSUNAMI BRIEFING BOARD!', { size: 22, weight: 800, anchor: 'middle', fill: GEO9.gold, ls: 0.8 });

  const fixList = G(panel);
  const items = [
    ['✓  Shoaling (S-F-W-H)', 'Vertical megathrust · friction slows → 10–40 m wave train!'],
    ['✓  Japan 2011 Anchors', '11 March · M9.0 · 40 m · ~18,500 (>90% drowning) · $235B+'],
    ['✓  Fukushima & S-net', '15 m topped 5.7 m wall (+9.3 m) · 150+ seafloor gauges'],
    ['✓  HIC vs LIC', 'Japan ~4% GDP vs Nepal ~25% GDP · balanced 14 m wall verdict!'],
  ];
  items.forEach(([k, v], i) => {
    const y = -104 + i * 54;
    E('rect', { x: -316, y, width: 632, height: 44, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2 }, fixList);
    T(fixList, -300, y + 28, k + ':', { size: 15, weight: 800, fill: '#56D69B' });
    T(fixList, -96, y + 28, v, { size: 13.5, weight: 700, fill: '#FFFFFF', font: FB });
  });

  const stamp = geo9Stamp(panel, 'GEOGRAPHY APPROVED!', '#22C55E');
  tr(stamp, 0, 142, 0.56);

  const base = geo9QuizScene(S, {
    accent: GEO9.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geo9Pop(panel, t, at('sting1'), 760, 390);
      const stOn = t >= mid('sting2', 0.35);
      op(stamp, stOn ? 1 : 0);
      if (stOn) stamp.set(P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
