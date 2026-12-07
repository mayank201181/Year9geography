/* Scene 3: Nepal 2015 (Gorkha): causes, primary & secondary effects.
   Nepal M7.8 vs Japan M9.0 (63x less energy) mystery ->
   SHOWPIECE Indian-Eurasian collision margin & shallow 8-15 km focus cross-section ->
   Epicentre Barpak + M7.3 aftershock -> Kathmandu soft lake-bed clay & LIC vulnerability + Saturday timing ->
   Primary effects panel -> Secondary slope hazards -> Secondary economic GDP 25-35% calculation ->
   Direct Shaking Test sorter -> Ryan anchor facts. */
scene('nepal', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Mystery ('puzzle') */
  const puzP = ep2Panel(d.fg, 710, 410, 'CASE STUDY MYSTERY: ENERGY vs VULNERABILITY', GEO9.gold);
  E('rect', { x: -316, y: -116, width: 294, height: 152, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, puzP);
  T(puzP, -169, -76, 'JAPAN 2011 · M9.0', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(puzP, -169, -34, '≈ 63× MORE ENERGY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, -169, 4, 'High-Income Country (HIC)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 22, y: -116, width: 294, height: 152, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, puzP);
  T(puzP, 169, -76, 'NEPAL 2015 · M7.8', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(puzP, 169, -34, '600-yr temples crumbled', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(puzP, 169, 4, 'in 60 seconds! (LIC)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -316, y: 56, width: 632, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, puzP);
  T(puzP, 0, 100, 'WHY WAS NEPAL SO DEVASTATED?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 0, 138, 'Physical triggers (shallow focus + soft clay) + Human LIC vulnerability!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2. SHOWPIECE: Indian-Eurasian Collision Margin ('cause') */
  const cauP = ep2Panel(d.fg, 710, 444, '25 APRIL 2015 (11:56 AM) — COLLISION MARGIN', GEO9.bad);
  // Mountain profile & colliding plates
  E('path', { d: 'M-312,18 L-90,18 L-10,-28 L86,-92 L170,-42 L250,-84 L312,-58 L312,120 L-312,120 Z', fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 2.5 }, cauP);
  // Snow peaks
  E('path', { d: 'M56,-72 L86,-92 L116,-70 L86,-58 Z', fill: '#F8FAFC' }, cauP);
  E('path', { d: 'M222,-66 L250,-84 L278,-68 L250,-56 Z', fill: '#F8FAFC' }, cauP);
  // Main Himalayan Thrust fault
  E('path', { d: 'M-220,118 L180,-32', stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, cauP);
  T(cauP, 118, 22, 'Main Himalayan Thrust', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Collision arrow
  const indArr = arrow(cauP, -280, 68, -110, 68, { color: '#FFE45C', width: 6, head: 14 });
  T(cauP, -195, 102, 'Indian Plate (~4.5 cm/yr N)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cauP, 175, -106, 'Eurasian Plate (Himalayas)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const cRings = ep2QuakeRings(cauP, '#FF6B6B', 50); tr(cRings, -46, 52);
  E('rect', { x: -312, y: 138, width: 624, height: 54, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, cauP);
  T(cauP, 0, 172, 'Two continental plates collide → powerful quakes & NO active volcanoes!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const noVolc = geo9Stamp(d.fg, 'NO VOLCANOES!', '#EF4444');

  /* 3. Epicentre, Shallow Focus & Aftershock ('shallow') */
  const shP = geo9Steps(d.fg, 'NEPAL 2015 (GORKHA) FACT FILE', [
    ['MAGNITUDE', '**M7.8** (Moment Magnitude Scale)'],
    ['EPICENTRE', '**Barpak, Gorkha District** (~80 km NW of Kathmandu)'],
    ['FOCUS DEPTH', 'Very shallow: **8–15 km** (USGS **8.2 km**)'],
    ['AFTERSHOCK', 'Major **M7.3** quake struck on **12 May 2015**!'],
  ], { w: 720, stroke: GEO9.gold });

  /* 4. Kathmandu Lake-Bed Clay & LIC Vulnerability + Saturday Timing ('vuln') */
  const vuP = ep2Panel(d.fg, 710, 444, 'WHY KATHMANDU SHOOK LIKE JELLY (AND WHAT SAVED LIVES)', GEO9.teal);
  // Bowl of soft lake-bed clay wobbling
  E('path', { d: 'M-292,-12 L-220,44 L220,44 L292,-12 L310,-12 L310,74 L-310,74 L-310,-12 Z', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, vuP);
  const clayBowl = E('path', { d: 'M-282,-12 L-216,40 L216,40 L282,-12 Z', fill: '#B45309', stroke: '#F59E0B', 'stroke-width': 2.5 }, vuP);
  T(vuP, 0, 22, 'Soft ancient lake-bed clay — amplifies seismic waves!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  const kB1 = ep2Building(vuP, 'rigid'); tr(kB1, -130, -64, 0.52);
  const kB2 = ep2Building(vuP, 'rigid'); tr(kB2, 0, -64, 0.56);
  const kB3 = ep2Building(vuP, 'rigid'); tr(kB3, 130, -64, 0.52);
  T(vuP, 0, -114, 'Dense LIC unreinforced brick / mud-mortar homes (weak seismic codes)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Saturday timing silver lining
  E('rect', { x: -312, y: 94, width: 624, height: 96, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, vuP);
  T(vuP, 0, 130, 'SATURDAY 11:56 AM TIMING SAVED TENS OF THOUSANDS:', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vuP, 0, 162, 'Saturday = Nepal’s school holiday (7,000+ schools empty!) & farmers outdoors!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 5. Primary Effects ('primary') */
  const prP = geo9Steps(d.fg, 'PRIMARY EFFECTS (DIRECT GROUND SHAKING)', [
    ['CASUALTIES', '**~9,000 killed** (~8,964) & **~22,000 injured**'],
    ['HOMELESS', '**~3.5 million** (**>600,000** homes destroyed)'],
    ['HERITAGE', '**UNESCO Durbar Square** & **Dharahara Tower** fell'],
    ['SERVICES', '**>7,000 schools**, **1,000+ clinics**, power & water cut'],
  ], { w: 730, stroke: GEO9.bad });

  /* 6. Secondary Effects — Slope Hazards ('sec1') */
  const s1P = geo9Steps(d.fg, 'SECONDARY EFFECTS — AVALANCHES & LANDSLIDES', [
    ['EVEREST', 'Base Camp avalanches killed **~19–22 climbers**'],
    ['LANGTANG', 'Ice-rock avalanche buried village (**250+** dead)'],
    ['ROADS', 'Thousands of **landslides** cut off remote villages'],
    ['RIVER DAM', 'Landslide dammed **Kali Gandaki River** (flood risk)'],
  ], { w: 730, stroke: GEO9.gold });

  /* 7. Secondary Effects — Economic GDP Shock ('sec2') */
  const s2P = ep2Panel(d.fg, 710, 444, 'SECONDARY ECONOMIC SHOCK — GDP PROPORTION', GEO9.gold);
  // Worked calculation bar
  E('rect', { x: -312, y: -124, width: 624, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, s2P);
  T(s2P, 0, -88, 'WORKED EXAMPLE: ECONOMIC LOSS AS % OF NEPAL’S GDP', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(s2P, 0, -44, 'US$5 billion  ÷  US$20 billion  ×  100  =  25% of GDP!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // GDP visual bar (25-35% red slice)
  E('rect', { x: -290, y: 12, width: 580, height: 42, rx: 10, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2.5 }, s2P);
  const gdpFill = E('rect', { x: -290, y: 12, width: 0, height: 42, rx: 10, fill: '#EF4444' }, s2P);
  T(s2P, 0, 39, '25% to 35% of an entire year’s national output wiped out!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Knock-on human impacts
  E('rect', { x: -312, y: 78, width: 624, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.sky, 'stroke-width': 2 }, s2P);
  T(s2P, 0, 114, '•  Tourism slump (~800,000 visitors/yr vital to Nepalese jobs)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(s2P, 0, 146, '•  Buried rice harvests before monsoon → food & water shortages', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(s2P, 0, 176, '•  Crowded tent camps → sanitation & disease risks!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 8. Direct Shaking Test ('test') */
  const tstC = geo9Compare(d.fg,
    { title: 'PRIMARY (IN 60 SECS)', col: GEO9.bad,
      body: 'Broken directly by ground shaking:\n• **Dharahara Tower** collapse\n• **>600,000 homes** destroyed\n• **~9,000 dead** & **3.5M homeless**' },
    { title: 'SECONDARY (KNOCK-ON)', col: GEO9.gold,
      body: 'Triggered afterward by shaking:\n• **Everest & Langtang avalanches**\n• **Landslides** blocking roads\n• **~$5B loss** & tourism slump' },
    { w: 720 });

  /* 9. Ryan's Anchor Facts ('ryan1') */
  const anC = geo9Card(d.fg,
    '**NEPAL 2015 EXAM ANCHOR FACTS:**\n•  **25 April 2015** · **Indian–Eurasian collision** (~4.5 cm/yr)\n•  **M7.8** · **Shallow focus (8–15 km)** · **Barpak, Gorkha**\n•  **~9,000 dead**, **3.5M homeless**, **Everest/Langtang**, **~$5B (~25–35% GDP)**!',
    { w: 710, size: 22, stroke: GEO9.good, tab: 'CASE STUDY LOCKED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('cause') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('shallow') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('vuln') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'sad' } } })
    .shot(at('primary') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'sad' } } })
    .shot(at('sec1') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('sec2') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('test') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('ryan1') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.18, 775, 385);
  d.pop(cauP, at('cause') + 0.05, end('cause') + 0.18, 775, 385);
  d.pop(shP, at('shallow') + 0.05, end('shallow') + 0.18, 775, 385);
  d.pop(vuP, at('vuln') + 0.05, end('vuln') + 0.18, 775, 385);
  d.pop(prP, at('primary') + 0.05, end('primary') + 0.18, 775, 385);
  d.pop(s1P, at('sec1') + 0.05, end('sec1') + 0.18, 775, 385);
  d.pop(s2P, at('sec2') + 0.05, end('sec2') + 0.18, 775, 385);
  d.pop(tstC, at('test') + 0.05, end('test') + 0.18, 775, 385);
  d.pop(anC, at('ryan1') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    cRings.upd(t, 0.85);
    indArr.set(P(t, mid('cause', 0.20), 0.55, easeOut));
    const nvOn = t >= mid('cause', 0.72) && t < end('cause') + 0.15;
    op(noVolc, nvOn ? 1 : 0);
    if (nvOn) { tr(noVolc, 610, 325, 0.36); noVolc.set(P(t, mid('cause', 0.72), 0.28, linear)); }
    shP.step(P(t, mid('shallow', 0.06), 0.2, linear) + P(t, mid('shallow', 0.26), 0.2, linear) + P(t, mid('shallow', 0.50), 0.2, linear) + P(t, mid('shallow', 0.74), 0.2, linear));
    if (t >= at('vuln') && t <= end('vuln') + 0.3) {
      const w = P(t, mid('vuln', 0.12), 0.4, easeOut);
      tr(clayBowl, Math.sin(t * 16) * 5 * w, 0);
      kB1.upd(t, w * 0.85); kB2.upd(t, w); kB3.upd(t, w * 0.85);
    }
    prP.step(P(t, mid('primary', 0.06), 0.2, linear) + P(t, mid('primary', 0.28), 0.2, linear) + P(t, mid('primary', 0.52), 0.2, linear) + P(t, mid('primary', 0.74), 0.2, linear));
    s1P.step(P(t, mid('sec1', 0.06), 0.2, linear) + P(t, mid('sec1', 0.28), 0.2, linear) + P(t, mid('sec1', 0.52), 0.2, linear) + P(t, mid('sec1', 0.74), 0.2, linear));
    if (t >= at('sec2') && t <= end('sec2') + 0.3) {
      attr(gdpFill, 'width', lerp(0, 174, P(t, mid('sec2', 0.28), 0.6, easeOut)));
    }
  };
});
