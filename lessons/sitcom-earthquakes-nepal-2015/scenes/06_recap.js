/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   Final bell -> 4 Memory Hooks badge grid -> 6 Exam Trap cards (Never Write X / Write Instead ✓). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  const cIntro = geo9Card(d.fg,
    '**FINAL BELL IN ROOM G3!**\n4 Golden Memory Hooks + 6 Year 9 Geography Exam Traps to Dodge!',
    { w: 700, size: 26, stroke: GEO9.gold, tab: 'SAVE YOURSELF SOME MARKS', tabCol: '#B45309', boldFill: '#FFE45C' });

  const hooksP = geo9Steps(d.fg, 'FOUR GOLDEN MEMORY HOOKS', [
    ['F vs E', '**F** = Fault below (Focus) · **E** = Earth’s surface'],
    ['LOG SCALE', '**10× Shake, 32× Energy (+1.0)** · **100×, 1,000× (+2.0)**'],
    ['SAFETY', '**Drop, Cover, Hold On!** under a sturdy desk'],
    ['THE 3 Ps', '**Predict** (limited), **Protect** (build), **Prepare** (drill)'],
  ], { w: 730, stroke: GEO9.gold });

  const makeTrap = (num, title, wrong, right) => {
    const p = ep2Panel(d.fg, 710, 396, `EXAM TRAP ${num} — ${title}`, GEO9.bad);
    E('rect', { x: -316, y: -110, width: 632, height: 112, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, p);
    tr(cross(p, 16, '#EF4444'), -282, -54);
    T(p, -248, -76, 'NEVER WRITE:', { size: 17, weight: 800, fill: '#FCA5A5' });
    geo9Wrap(wrong, 19, 540, FB, 700).forEach((ln, k) => T(p, -248, -46 + k * 25, ln, { size: 19, weight: 700, fill: '#FFFFFF', font: FB }));

    E('rect', { x: -316, y: 20, width: 632, height: 142, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, p);
    tr(tick(p, 16, '#56D69B'), -282, 90);
    T(p, -248, 54, 'WRITE INSTEAD:', { size: 17, weight: 800, fill: '#56D69B' });
    geo9Wrap(right, 19, 540, FB, 700).forEach((ln, k) => T(p, -248, 84 + k * 26, ln, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return p;
  };

  const t1 = makeTrap(1, 'FOCUS vs EPICENTRE',
    '“The epicentre is the underground point where the quake starts.”',
    'The **focus (hypocentre)** is underground where rock ruptures; the **epicentre** sits on Earth’s surface directly above it.');
  const t2 = makeTrap(2, 'LOGARITHMIC MAGNITUDE & MERCALLI',
    '“An M7.0 quake is just slightly bigger than an M6.0 quake.”',
    '**Logarithmic!** +1.0 = **10×** wave amplitude & **≈ 32×** energy (+2.0 = **100×** & **1,000×**). **Mercalli (I–XII)** varies by soil, distance & buildings!');
  const t3 = makeTrap(3, 'NEPAL MARGIN & AVALANCHES',
    '“Nepal had volcanoes, and Everest avalanches were primary effects.”',
    'Nepal 2015 was a **continental collision margin** (**NO volcanoes**) — Everest & Langtang avalanches were **secondary effects**!');
  const t4 = makeTrap(4, 'IMMEDIATE vs LONG-TERM RESPONSES',
    '“Emergency tents are long-term, and many people died in Nepal.”',
    '**Immediate (hours–weeks)**: SAR, tents, water. **Long-term (years)**: codes, **50,000+ masons**, schools. Always cite exact stats (**M7.8, ~9,000 dead**)!');
  const t5 = makeTrap(5, 'PREDICTION vs EARLY WARNING',
    '“Seismometers and Early Warning predict exact earthquake dates.”',
    'Exact prediction is **impossible**! **EEW** detects fast **P-waves** **after** rupture starts — giving 5–60 seconds before S-waves!');
  const t6 = makeTrap(6, 'ASEISMIC FLEX & LIC APPROPRIATE TECH',
    '“Make towers 100% rigid — and put $50M dampers in rural Nepal.”',
    'Safe towers **flex and absorb** energy! Rural Nepal needs **low-cost LIC retrofits**: **timber ring-beams**, lightweight roofs & mason training!');

  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(cIntro, at('intro') + 0.05, end('intro') + 0.18, 775, 380);
  d.pop(hooksP, at('hooks') + 0.05, end('hooks') + 0.18, 775, 385);
  d.pop(t1, at('t1') + 0.05, end('t1') + 0.18, 775, 385);
  d.pop(t2, at('t2') + 0.05, end('t2') + 0.18, 775, 385);
  d.pop(t3, at('t3') + 0.05, end('t3') + 0.18, 775, 385);
  d.pop(t4, at('t4') + 0.05, end('t4') + 0.18, 775, 385);
  d.pop(t5, at('t5') + 0.05, end('t5') + 0.18, 775, 385);
  d.pop(t6, at('t6') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    hooksP.step(P(t, mid('hooks', 0.05), 0.2, linear) + P(t, mid('hooks', 0.28), 0.2, linear) + P(t, mid('hooks', 0.54), 0.2, linear) + P(t, mid('hooks', 0.76), 0.2, linear));
  };
});
