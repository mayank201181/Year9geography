/* Scene 3: Ice cores, T-E-A & rising sea levels.
   Discovery puzzle (thermometers 1850 / satellites 1970s -> proxies) -> Direct records (+1.2 C, shrinking cryosphere) ->
   SHOWPIECE 1: Sea-level rise tank (thermal expansion 40-50% + melting land ice 50-60%) ->
   Archimedes floating sea-ice glass -> SHOWPIECE 2: 800,000-year Antarctic ice-core CO2 graph ->
   Tree rings & Kyoto cherry blossom phenology -> T-E-A climate graph framework -> Worked sea-level math (200%, 22.5 cm). */
scene('evidence', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle: Direct vs Proxy Records ('puzzle') */
  const puzP = ep5Panel(d.fg, 710, 430, 'HOW DO WE READ 800,000 YEARS OF CLIMATE?', GEO9.gold);
  E('rect', { x: -316, y: -124, width: 300, height: 176, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, puzP);
  T(puzP, -166, -88, 'DIRECT RECORDS', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(puzP, -166, -50, 'Thermometers: since ~1850', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(puzP, -166, -20, 'Satellites: since 1970s', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(puzP, -166, 22, 'Covers last ~175 years!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 16, y: -124, width: 300, height: 176, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, puzP);
  T(puzP, 166, -88, 'CLIMATE PROXIES', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(puzP, 166, -50, 'Nature’s indirect archives:', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(puzP, 166, -20, 'Ice cores · Tree rings · Blooms', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(puzP, 166, 22, 'Reaches 800,000+ years back!', { size: 16, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  E('rect', { x: -316, y: 74, width: 632, height: 102, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, puzP);
  T(puzP, 0, 114, 'MULTIPLE INDEPENDENT LINES OF EVIDENCE!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 0, 148, 'Thermometers, satellites, ice cores, tree rings & diaries ALL point to warming!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2. Direct Instrumental & Satellite Dashboard ('direct') */
  const dirP = ep5Panel(d.fg, 710, 440, 'DIRECT INSTRUMENTAL & SATELLITE EVIDENCE', GEO9.sky);
  const dCard = (y, col, tag, big, sub) => {
    const g = G(dirP);
    E('rect', { x: -316, y, width: 632, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -294, y + 34, tag, { size: 18, weight: 800, fill: col });
    T(g, 296, y + 40, big, { size: 24, weight: 800, anchor: 'end', fill: '#FFE45C' });
    T(g, -294, y + 70, sub, { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });
    return g;
  };
  const d1 = dCard(-132, '#FF6B6B', 'GLOBAL TEMPERATURE', '~+1.2 °C', 'Land stations, ships, ocean Argo floats & satellites since 1850–1900');
  const d2 = dCard(-20, '#38BDF8', 'SHRINKING ARCTIC SEA ICE', '−12 to −13% / decade', 'Satellite measurements of late-summer extent since 1979');
  const d3 = dCard(92, '#56D69B', 'RETREATING LAND ICE', 'ACCELERATING LOSS', 'Mountain glaciers (Alps, Andes, Himalayas) + Greenland & Antarctica');

  /* 3. SHOWPIECE 1: Sea-Level Rise Dual Engines ('sealevel') */
  const slrP = ep5Panel(d.fg, 710, 444, 'WHY GLOBAL SEA LEVELS RISE (20–24 cm SINCE 1900)', GEO9.teal);
  // Left water tank animation
  E('rect', { x: -314, y: -124, width: 224, height: 244, rx: 12, fill: '#0B2230', stroke: '#38BDF8', 'stroke-width': 2.5 }, slrP);
  const seaFill = E('rect', { x: -310, y: 12, width: 216, height: 104, rx: 8, fill: 'rgba(56,189,248,0.55)' }, slrP);
  E('line', { x1: -314, y1: 12, x2: -90, y2: 12, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, slrP);
  T(slrP, -202, -96, 'RATE MORE THAN', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(slrP, -202, -72, 'DOUBLED!', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(slrP, -202, -38, '1.4 → >3.6–4.5 mm/yr', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(slrP, -202, 84, '+20 to +24 cm\nsince 1900', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right: Two mechanisms
  E('rect', { x: -68, y: -124, width: 382, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, slrP);
  T(slrP, -48, -90, '1. THERMAL EXPANSION (~40–50%)', { size: 17.5, weight: 800, fill: '#FFE45C' });
  T(slrP, -48, -58, 'Oceans absorb >90% of excess heat;', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(slrP, -48, -32, 'warmer water molecules expand in volume!', { size: 15.5, weight: 700, fill: '#FDE68A', font: FB });

  E('rect', { x: -68, y: 8, width: 382, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, slrP);
  T(slrP, -48, 42, '2. MELTING LAND ICE (~50–60%)', { size: 17.5, weight: 800, fill: '#FCA5A5' });
  T(slrP, -48, 74, 'Mountain glaciers, Greenland & Antarctica', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(slrP, -48, 100, 'add brand-new meltwater into the sea!', { size: 15.5, weight: 700, fill: '#FECACA', font: FB });

  T(slrP, 0, 168, 'Exam tip: ALWAYS name BOTH thermal expansion AND melting land ice!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 4. Archimedes Floating Sea Ice Glass ('floating') */
  const fltP = ep5Panel(d.fg, 710, 420, 'ARCHIMEDES’ PRINCIPLE: FLOATING SEA ICE', GEO9.sky);
  const fGlass = ep5IceGlass(fltP, 1.45); tr(fGlass, -180, 10);
  E('rect', { x: -40, y: -112, width: 356, height: 244, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, fltP);
  T(fltP, 138, -74, 'FLOATING ARCTIC SEA ICE', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fltP, 138, -30, 'Already displaces a weight of\nwater equal to its own mass!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fltP, 138, 44, 'NO direct sea-level rise\nwhen it melts!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fltP, 138, 106, '(Still speeds warming via lower albedo!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 5. SHOWPIECE 2: 800,000-Year Antarctic Ice-Core CO2 Graph ('icecore') */
  const iceP = ep5Panel(d.fg, 710, 444, 'ANTARCTIC ICE CORES — 800,000-YEAR CO₂ RECORD', GEO9.teal);
  E('rect', { x: -314, y: -130, width: 628, height: 248, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#475569', 'stroke-width': 2 }, iceP);
  // Natural band
  E('rect', { x: -242, y: -12, width: 492, height: 84, fill: 'rgba(56,189,248,0.18)' }, iceP);
  T(iceP, 4, -22, 'Natural glacial–interglacial ceiling: 180–280 ppm', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  E('line', { x1: -242, y1: 92, x2: 280, y2: 92, stroke: '#94A3B8', 'stroke-width': 2 }, iceP);
  E('line', { x1: -242, y1: -108, x2: -242, y2: 92, stroke: '#94A3B8', 'stroke-width': 2 }, iceP);
  T(iceP, -252, 74, '180', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(iceP, -252, -6, '280', { size: 14, weight: 700, anchor: 'end', fill: '#38BDF8', font: FB });
  T(iceP, -252, -88, '420+', { size: 15, weight: 800, anchor: 'end', fill: '#FF6B6B', font: FB });
  T(iceP, -238, 110, '800k yrs ago', { size: 13.5, weight: 700, fill: '#94A3B8', font: FB });
  T(iceP, 12, 110, '400k yrs ago', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(iceP, 268, 110, 'Today', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
  const icPath = E('path', {
    d: 'M-238,40 L-198,-6 L-156,64 L-112,-10 L-72,58 L-28,-2 L18,68 L62,-12 L106,62 L152,-8 L196,64 L236,-10 L254,-92',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.8, pathLength: 1, 'stroke-dasharray': '1 1',
  }, iceP);
  const icDot = E('circle', { cx: 254, cy: -92, r: 7, fill: '#FF6B6B', stroke: '#FFE45C', 'stroke-width': 2.5 }, iceP);
  T(iceP, 238, -90, '420+ ppm!', { size: 16, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  T(iceP, 0, 152, '3 km deep cores (EPICA Dome C, Vostok): trapped air bubbles + oxygen isotopes!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(iceP, 0, 180, 'CO₂ & temperature move in tight lockstep across 8 ice-age cycles!', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. Tree Rings & Kyoto Phenology ('proxies') */
  const prxP = ep5Panel(d.fg, 710, 434, 'MORE PROXIES: TREE RINGS & PHENOLOGY', GEO9.emerald);
  // Left: Tree rings
  E('rect', { x: -316, y: -124, width: 300, height: 288, rx: 14, fill: 'rgba(180,83,9,0.16)', stroke: GEO9.gold, 'stroke-width': 2.5 }, prxP);
  T(prxP, -166, -90, 'DENDROCHRONOLOGY', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [54, 42, 34, 22, 11].forEach((r, i) => E('circle', { cx: -166, cy: -8, r, fill: 'none', stroke: i % 2 ? '#F59E0B' : '#FDE68A', 'stroke-width': i === 1 ? 5 : 2.5 }, prxP));
  T(prxP, -166, 84, 'Wide ring = warm & wet', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(prxP, -166, 114, 'Narrow ring = cold / drought', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(prxP, -166, 144, '(Spans thousands of years)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Kyoto Phenology
  E('rect', { x: 16, y: -124, width: 300, height: 288, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: GEO9.rose, 'stroke-width': 2.5 }, prxP);
  T(prxP, 166, -90, 'PHENOLOGY (TIMING)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(prxP, 166, -44, 'Kyoto Cherry Blossoms', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(prxP, 166, -12, '1,200-yr diaries (since 812 CE)', { size: 15, weight: 700, anchor: 'middle', fill: '#FBCFE8', font: FB });
  E('rect', { x: 46, y: 12, width: 240, height: 58, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: GEO9.rose, 'stroke-width': 2 }, prxP);
  T(prxP, 166, 48, 'Mid-April  →  Late March!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prxP, 166, 108, 'Plus earlier bird migrations', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(prxP, 166, 136, '& poleward / uphill species shifts!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 7. T-E-A Climate Graph Framework ('tea') */
  const teaP = geo9Steps(d.fg, 'DESCRIBING CLIMATE GRAPHS WITH T-E-A', [
    ['T  TREND', 'Direction & pace (**faster after 1980**)'],
    ['E  EVIDENCE', '2 values + units (**−0.1 °C → +1.2 °C**)'],
    ['A  ANOMALY', 'Dip (**1945–70**) or **2016 El Niño** spike'],
    ['AVOID', 'Never write vague “it goes up”!'],
  ], { w: 720, stroke: GEO9.gold });

  /* 8. Worked Example: Accelerating Sea-Level Rise ('slrcalc') */
  const slcP = geo9Steps(d.fg, 'WORKED EXAMPLE: SEA-LEVEL RISE MATH', [
    ['(a) CHANGE', '4.5 − 1.5 = **3.0 mm/yr** faster'],
    ['(a) PERCENT', '(3.0 ÷ **1.5**) × 100 = **200% increase** (tripled!)'],
    ['(b) 50 YRS', '4.5 mm/yr × 50 yrs = **225 mm**'],
    ['CONVERT cm', '225 ÷ 10 = **22.5 cm** total rise!'],
  ], { w: 720, stroke: GEO9.good });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('direct') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('sealevel') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('floating') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('icecore') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('proxies') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('tea') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('slrcalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(dirP, at('direct') + 0.05, end('direct') + 0.2, 775, 385);
  d.pop(slrP, at('sealevel') + 0.05, end('sealevel') + 0.2, 775, 385);
  d.pop(fltP, at('floating') + 0.05, end('floating') + 0.2, 775, 385);
  d.pop(iceP, at('icecore') + 0.05, end('icecore') + 0.2, 775, 385);
  d.pop(prxP, at('proxies') + 0.05, end('proxies') + 0.2, 775, 385);
  d.pop(teaP, at('tea') + 0.05, end('tea') + 0.2, 775, 385);
  d.pop(slcP, at('slrcalc') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('direct') && t <= end('direct') + 0.3) {
      op(d1, P(t, mid('direct', 0.06), 0.25, pop));
      op(d2, P(t, mid('direct', 0.38), 0.25, pop));
      op(d3, P(t, mid('direct', 0.68), 0.25, pop));
    }
    if (t >= at('sealevel') && t <= end('sealevel') + 0.3) {
      const rise = P(t, mid('sealevel', 0.12), 1.4, ease);
      attr(seaFill, 'y', lerp(36, -12, rise));
      attr(seaFill, 'height', lerp(80, 128, rise));
    }
    if (t >= at('floating') && t <= end('floating') + 0.3) {
      fGlass.set(P(t, mid('floating', 0.22), 2.2, ease));
    }
    if (t >= at('icecore') && t <= end('icecore') + 0.3) {
      const p = P(t, mid('icecore', 0.14), 1.4, easeOut);
      icPath.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      op(icDot, P(t, mid('icecore', 0.72), 0.25, pop));
    }
    teaP.step(P(t, mid('tea', 0.08), 0.2, linear) + P(t, mid('tea', 0.34), 0.2, linear) + P(t, mid('tea', 0.62), 0.2, linear) + P(t, mid('tea', 0.84), 0.2, linear));
    slcP.step(P(t, mid('slrcalc', 0.06), 0.2, linear) + P(t, mid('slrcalc', 0.28), 0.2, linear) + P(t, mid('slrcalc', 0.56), 0.2, linear) + P(t, mid('slrcalc', 0.78), 0.2, linear));
  };
});
