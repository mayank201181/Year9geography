/* Scene 7: Quick-fire quiz + sitcom callback stinger.
   Uses geo9QuizScene (which automatically hides the outro card before sting1),
   plus custom extra() showcase panel for Ryan's fixed Earthquake Booth stamped QUAKE-SAFE APPROVED! */
scene('quiz', S => {
  const { at, mid } = S;

  // Build stinger showcase panel on top of geo9QuizScene
  const stLayer = G(S.root);
  const stPanel = ep2Panel(stLayer, 690, 356, 'RYAN’S FIXED HAZARD SHOWCASE!', GEO9.good);
  tr(stPanel, 760, 415);

  // Left: P-Wave Early Warning Seismograph (replacing crystal ball)
  E('rect', { x: -312, y: -98, width: 192, height: 226, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, stPanel);
  T(stPanel, -216, -70, 'P-WAVE DETECTOR', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const stSeis = ep2Seismograph(stPanel, 162, 84); tr(stSeis, -216, -4);
  T(stPanel, -216, 68, 'Detects AFTER', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(stPanel, -216, 90, 'rupture starts ✓', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Centre: Flexing Timber Ring-Beam + Base-Isolated House
  E('rect', { x: -96, y: -98, width: 192, height: 226, rx: 12, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2 }, stPanel);
  T(stPanel, 0, -70, 'FLEXING HOUSE', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const stHouse = ep2Building(stPanel, 'lic'); tr(stHouse, 0, 12, 0.92);
  T(stPanel, 0, 96, 'Timber ring-beams ✓', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: 72-Hour Whistle Grab-Bag + Focus Underground Tag
  E('rect', { x: 120, y: -98, width: 192, height: 226, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2 }, stPanel);
  T(stPanel, 216, -70, '72-HR GRAB-BAG', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Backpack icon
  E('rect', { x: 176, y: -40, width: 80, height: 84, rx: 16, fill: '#DC2626', stroke: '#FFFFFF', 'stroke-width': 3 }, stPanel);
  E('path', { d: 'M198,-40 Q216,-60 234,-40', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, stPanel);
  E('rect', { x: 192, y: -12, width: 48, height: 34, rx: 6, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 2 }, stPanel);
  T(stPanel, 216, 11, '72h', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stPanel, 216, 68, 'Water + Whistle', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(stPanel, 216, 90, 'Focus = underground ✓', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const okStamp = geo9Stamp(stLayer, 'QUAKE-SAFE APPROVED!', '#56D69B');

  const baseUpd = geo9QuizScene(S, {
    title: 'QUICK-FIRE QUIZ',
    extra: t => {
      const on = t >= at('sting1') - 0.05;
      if (!on) {
        op(stLayer, 0);
        return;
      }
      op(stLayer, 1);
      geo9Pop(stPanel, t, at('sting1'), 760, 415);
      stSeis.upd(t, 0.75, 'pulse');
      stHouse.upd(t, 0.7);
      const stampOn = t >= mid('sting2', 0.45);
      op(okStamp, stampOn ? 1 : 0);
      if (stampOn) {
        tr(okStamp, 760, 548, 0.44);
        okStamp.set(P(t, mid('sting2', 0.45), 0.35, linear));
      }
    },
  });

  // Ensure stLayer sits above geo9QuizScene's layers
  S.root.appendChild(stLayer);
  return baseUpd;
});
