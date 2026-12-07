/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro (hidden before sting1) +
   stinger: Ryan unveils his Slow-Fashion Capsule Shirt (thrifted at Cloop in Singapore,
   worn 60 times for $0.80/wear, Fairtrade, tracked on a TEA graph)
   and Gauge stamps it GEO-SKILLS PRO! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -190, width: 696, height: 380, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: GEO9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, 'ROOM G3 · SLOW-FASHION CAPSULE SHIRT!', { size: 22.5, weight: 800, anchor: 'middle', fill: GEO9.gold, ls: 1 });

  const shirt = ep8Shirt(panel, 0.90, '#22C55E', '80¢'); tr(shirt, -270, -10);

  const fixList = G(panel);
  const items = [
    ['✓  Pre-Loved Thrift', 'Cloop SG swap (off Semakau Landfill!)'],
    ['✓  60 Wears = $0.80', 'Nearly 4× cheaper per wear!'],
    ['✓  Fairtrade & Open', 'Verified fair pay — zero greenwashing!'],
    ['✓  TEA & N-O-O Pro', 'Balanced PEEL & always divide by Old!'],
  ];
  items.forEach(([k, v], i) => {
    const y = -104 + i * 52;
    E('rect', { x: -206, y, width: 528, height: 42, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2 }, fixList);
    T(fixList, -194, y + 27, k + ':', { size: 14.5, weight: 800, fill: '#56D69B' });
    T(fixList, -22, y + 27, v, { size: 13.8, weight: 700, fill: '#FFFFFF', font: FB });
  });

  const stamp = geo9Stamp(panel, 'GEO-SKILLS PRO!', '#22C55E');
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
