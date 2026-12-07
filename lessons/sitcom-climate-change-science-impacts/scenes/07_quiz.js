/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro (hidden before stinger) +
   stinger: Ryan unveils his rebuilt Room G3 Climate Board (SW-In/LW-Trap separated from ozone,
   M-S-V vs F-A-D sorted, thermal expansion + land ice tank, positive feedback = self-amplifying,
   four places mapped) and Biome stamps it CLIMATE CERTIFIED! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -190, width: 696, height: 380, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: GEO9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, 'ROOM G3 · REBUILT CLIMATE BOARD!', { size: 23, weight: 800, anchor: 'middle', fill: GEO9.gold, ls: 1 });

  const fixList = G(panel);
  const items = [
    ['✓  SW-In, LW-Trap & Ozone', 'Greenhouse traps IR · Ozone hole (UV) separate!'],
    ['✓  M-S-V vs F-A-D Sorted', 'Volcanoes cool short-term · Fossil fuels & CO₂ math!'],
    ['✓  Sea Level & Feedbacks', 'Thermal expansion + land ice · Loops self-amplify!'],
    ['✓  Climate Justice Map', 'Maldives, Bangladesh, Sahel & Singapore compared!'],
  ];
  items.forEach(([k, v], i) => {
    const y = -104 + i * 54;
    E('rect', { x: -316, y, width: 632, height: 44, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2 }, fixList);
    T(fixList, -300, y + 28, k + ':', { size: 15.5, weight: 800, fill: '#56D69B' });
    T(fixList, -64, y + 28, v, { size: 14.2, weight: 700, fill: '#FFFFFF', font: FB });
  });

  const stamp = geo9Stamp(panel, 'CLIMATE CERTIFIED!', '#22C55E');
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
