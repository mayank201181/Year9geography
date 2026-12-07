/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro (hidden before stinger) +
   stinger: Ryan unveils his fixed Mount Everest diorama (zero volcanoes on Everest,
   trench & composite volcanoes moved to Andes, San Andreas volcano-free, stationary Hawaii plume)
   and Plate stamps it GEOGRAPHY APPROVED! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -190, width: 696, height: 380, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: GEO9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, 'ROOM G3 · FIXED DIORAMA UNVEILED!', { size: 23, weight: 800, anchor: 'middle', fill: GEO9.gold, ls: 1 });

  const fixList = G(panel);
  const items = [
    ['✓  Mount Everest', 'Pure collision fold mountains — ZERO volcanoes!'],
    ['✓  Andes (Nazca)', 'Ocean trench + explosive composite volcanoes!'],
    ['✓  San Andreas & Hawaii', 'Fault volcano-free · stationary Hawaii plume!'],
    ['✓  Mantle & Engines', 'Warm-toffee silicate rock + SLAB PULL labelled!'],
  ];
  items.forEach(([k, v], i) => {
    const y = -108 + i * 52;
    E('rect', { x: -316, y, width: 632, height: 42, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2 }, fixList);
    T(fixList, -300, y + 27, k + ':', { size: 15.5, weight: 800, fill: '#56D69B' });
    T(fixList, -88, y + 27, v, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
  });

  const stamp = geo9Stamp(panel, 'GEOGRAPHY APPROVED!', '#22C55E');
  tr(stamp, 0, 134, 0.48);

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
