/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro (hidden before stinger) +
   stinger: Ryan unveils his redesigned Volcano Safety Guide (steep ash-shedding roofs,
   sabo dams in lahar valleys, 20 km exclusion zone, livestock shelters, S-T-G-T sensors)
   and Plate stamps it GEOGRAPHY APPROVED! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -190, width: 696, height: 380, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: GEO9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, 'ROOM G3 · VOLCANO SAFETY GUIDE UNVEILED!', { size: 22.5, weight: 800, anchor: 'middle', fill: GEO9.gold, ls: 1 });

  const fixList = G(panel);
  const items = [
    ['✓  Steep Reinforced Roofs', 'Sheds dense wet ash (>200 kg/m²) cleanly!'],
    ['✓  20 km Exclusion Zone', 'Hotel moved OUT of pyroclastic flow valley!'],
    ['✓  Sabo Dams & Shelters', 'Slows lahars + livestock evacuation plans!'],
    ['✓  S-T-G-T Sensors Live', 'Shake, Tilt, SO₂ Gas & Thermal alerts online!'],
  ];
  items.forEach(([k, v], i) => {
    const y = -104 + i * 54;
    E('rect', { x: -316, y, width: 632, height: 44, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2 }, fixList);
    T(fixList, -298, y + 28, k + ':', { size: 16.5, weight: 800, fill: '#56D69B' });
    T(fixList, -42, y + 28, v, { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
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
