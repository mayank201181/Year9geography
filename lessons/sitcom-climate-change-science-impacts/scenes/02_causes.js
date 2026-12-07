/* Scene 2: Natural vs human causes & CO2 math.
   M-S-V vs F-A-D framework -> SHOWPIECE 1: Milankovitch cycles (eccentricity, obliquity, precession) ->
   Solar output (11-yr sunspots, flat since 1978) -> Volcanoes (Pinatubo 1991 SO2 cooling, <1% human CO2) ->
   Fossil fuels (>75% GHGs, Mauna Loa Keeling Curve 280->420+ ppm) -> Agriculture potency bars (CH4, N2O) ->
   Deforestation double blow -> SHOWPIECE 2: Worked Example CO2 % increase (420-280)/280 = 50% -> Exam strategy. */
scene('causes', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. M-S-V vs F-A-D Overview ('msvfad') */
  const ovP = geo9Compare(d.fg,
    { title: 'NATURAL: M – S – V', col: GEO9.sky,
      body: '**M**ilankovitch orbital cycles (26k–100k yrs)\n\n**S**olar output variation (11-yr sunspots)\n\n**V**olcanic eruptions (short-term cooling!)\n\nCannot explain rapid warming since **1750**!' },
    { title: 'HUMAN (SINCE 1750): F – A – D', col: GEO9.bad,
      body: '**F**ossil fuels → **CO₂** (>75% of GHGs)\n\n**A**griculture & livestock → **CH₄** & **N₂O**\n\n**D**eforestation → releases CO₂ + removes sink!' },
    { w: 720 });

  /* 2. SHOWPIECE 1: Milankovitch Orbital Cycles ('milan') */
  const milP = ep5Panel(d.fg, 710, 444, 'NATURAL M — MILANKOVITCH ORBITAL CYCLES', GEO9.sky);
  const mCard = (cx, title, yrs, desc) => {
    E('rect', { x: cx - 102, y: -134, width: 204, height: 266, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, milP);
    T(milP, cx, -100, title, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(milP, cx, 78, yrs, { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(milP, cx, 108, desc, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  };
  mCard(-218, '1. ECCENTRICITY', '~100,000 yrs', 'Orbit stretches oval');
  mCard(0,    '2. OBLIQUITY',    '~41,000 yrs',  'Axial tilt shifts');
  mCard(218,  '3. PRECESSION',   '~26,000 yrs',  'Spin axis wobbles');

  // Animated icons inside the 3 cards
  E('circle', { cx: -218, cy: -14, r: 13, fill: '#FFE45C' }, milP);
  const orb = E('ellipse', { cx: -218, cy: -14, rx: 64, ry: 40, fill: 'none', stroke: '#7DD3FC', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, milP);
  const orbE = E('circle', { cx: -154, cy: -14, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, milP);

  const tiltG = G(milP); tr(tiltG, 0, -14);
  E('circle', { r: 34, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 2 }, tiltG);
  E('line', { x1: 0, y1: -54, x2: 0, y2: 54, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, tiltG);

  const precG = G(milP); tr(precG, 218, -14);
  E('ellipse', { cx: 0, cy: -42, rx: 28, ry: 9, fill: 'none', stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, precG);
  E('circle', { r: 32, fill: ball('#22C55E', '#15803D'), stroke: '#FFFFFF', 'stroke-width': 2 }, precG);
  const wobAxis = E('line', { x1: 0, y1: -48, x2: 0, y2: 48, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, precG);

  E('rect', { x: -320, y: 146, width: 640, height: 50, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2 }, milP);
  T(milP, 0, 177, 'Drives ice ages over millennia — TOO SLOW for rapid warming since 1750!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. Natural S — Solar Output ('solar') */
  const solP = ep5Panel(d.fg, 710, 424, 'NATURAL S — SOLAR OUTPUT VARIATION', GEO9.gold);
  const solSun = sun(solP, 34); tr(solSun, -230, -34);
  T(solP, -230, 56, '11-yr sunspots', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(solP, -230, 82, '& Maunder Minimum', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Mini comparison graph: Solar flat vs Temp rising since 1978
  E('rect', { x: -110, y: -120, width: 424, height: 226, rx: 14, fill: 'rgba(15,23,42,0.86)', stroke: '#475569', 'stroke-width': 2 }, solP);
  T(solP, 102, -92, 'SATELLITE DATA SINCE 1978', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -72, y1: 68, x2: 280, y2: 68, stroke: '#64748B', 'stroke-width': 2 }, solP);
  E('line', { x1: -72, y1: -64, x2: -72, y2: 68, stroke: '#64748B', 'stroke-width': 2 }, solP);
  const solLine = E('path', { d: 'M-66,18 L-10,12 L48,22 L106,15 L164,25 L222,22 L274,28', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1' }, solP);
  const tmpLine = E('path', { d: 'M-66,52 L-10,38 L48,22 L106,6 L164,-12 L222,-30 L274,-52', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, solP);
  T(solP, 200, 48, 'Solar energy: flat/dipping', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(solP, 118, -36, 'Earth temp: RISING ↑', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(solP, 0, 148, 'The Sun did NOT brighten since 1978 — solar output cannot explain warming!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 4. Natural V — Volcanic Eruptions ('volc') */
  const volP = ep5Panel(d.fg, 710, 434, 'NATURAL V — WHY VOLCANOES DON’T CAUSE WARMING', GEO9.bad);
  E('rect', { x: -316, y: -126, width: 300, height: 244, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, volP);
  T(volP, -166, -92, '1. SHORT-TERM COOLING', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(volP, -166, -60, 'Mount Pinatubo (1991)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(volP, -166, -24, 'SO₂ forms reflective\nstratospheric sulphate\naerosols → bounces sun', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(volP, -166, 78, '~0.5 °C COOLER (1–3 yrs)!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: 16, y: -126, width: 300, height: 244, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, volP);
  T(volP, 166, -92, '2. TINY CO₂ SCALE (<1%)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(volP, 40, -40, 'All volcanoes: 0.2–0.3 Bt/yr', { size: 15, weight: 800, fill: '#CBD5E1', font: FB });
  const vBar = ep5Bar(volP, 40, -28, 250, 18, '#38BDF8');
  T(volP, 40, 26, 'Human fossil fuels: ~37 Bt/yr', { size: 15, weight: 800, fill: '#FFE45C', font: FB });
  const hBar = ep5Bar(volP, 40, 38, 250, 24, '#EF4444');
  T(volP, 166, 94, 'Volcanoes = <1% of human CO₂!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  T(volP, 0, 164, 'Two marks: (1) SO₂ sulphate cooling AND (2) <1% of human annual CO₂!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. Human F — Fossil Fuels & Keeling Curve ('fossil') */
  const fosP = ep5Panel(d.fg, 710, 440, 'HUMAN F — FOSSIL FUELS (>75% OF EMISSIONS)', GEO9.bad);
  E('rect', { x: -314, y: -128, width: 628, height: 236, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#475569', 'stroke-width': 2 }, fosP);
  T(fosP, 0, -98, 'MAUNA LOA KEELING CURVE (HAWAII, SINCE 1958)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -252, y1: 78, x2: 280, y2: 78, stroke: '#94A3B8', 'stroke-width': 2 }, fosP);
  E('line', { x1: -252, y1: -72, x2: -252, y2: 78, stroke: '#94A3B8', 'stroke-width': 2 }, fosP);
  T(fosP, -262, 68, '280', { size: 14.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(fosP, -262, 24, '315', { size: 14.5, weight: 700, anchor: 'end', fill: '#38BDF8', font: FB });
  T(fosP, -262, -52, '420+', { size: 15, weight: 800, anchor: 'end', fill: '#FF6B6B', font: FB });
  T(fosP, -242, 98, '1750 (~280 ppm)', { size: 14, weight: 700, fill: '#94A3B8', font: FB });
  T(fosP, -40, 98, '1958 (315 ppm)', { size: 14, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(fosP, 266, 98, 'Today (420+ ppm)', { size: 14.5, weight: 800, anchor: 'end', fill: '#FCA5A5', font: FB });
  const keel = E('path', { d: 'M-248,66 L-44,24 L-10,16 L6,20 L38,6 L54,10 L86,-6 L102,-2 L134,-18 L150,-14 L182,-30 L198,-26 L230,-44 L246,-40 L274,-58', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, fosP);
  T(fosP, 0, 146, 'Coal, oil & gas (power, factories, cement, cars, planes) release ancient buried CO₂!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fosP, 0, 176, 'Yearly sawtooth = Northern Hemisphere forests breathing CO₂ in & out!', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. Human A — Agriculture Potency Bars ('ag') */
  const agP = ep5Panel(d.fg, 710, 434, 'HUMAN A — AGRICULTURE & POTENT GASES', GEO9.gold);
  T(agP, -304, -104, 'CO₂ baseline (1× warming power over 100 yrs)', { size: 16.5, weight: 800, fill: '#CBD5E1', font: FB });
  const bCO2 = ep5Bar(agP, -304, -92, 608, 22, '#94A3B8');
  T(agP, -304, -30, 'Methane CH₄ (cattle, sheep, rice paddies): 28–30× (100 yrs) · ~80× (20 yrs)!', { size: 14.5, weight: 800, fill: '#FFE45C', font: FB });
  const bCH4 = ep5Bar(agP, -304, -16, 608, 26, '#F59E0B');
  T(agP, -304, 52, 'Nitrous oxide N₂O (nitrogen fertilisers): ~273× stronger than CO₂!', { size: 15, weight: 800, fill: '#FCA5A5', font: FB });
  const bN2O = ep5Bar(agP, -304, 66, 608, 28, '#EF4444');
  E('rect', { x: -304, y: 120, width: 608, height: 64, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2 }, agP);
  T(agP, 0, 158, 'Smaller volumes than CO₂, yet far more heat-trapping per tonne!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 7. Human D — Deforestation Double Blow ('deforest') */
  const defP = ep5Panel(d.fg, 710, 434, 'HUMAN D — DEFORESTATION’S DOUBLE BLOW', GEO9.emerald);
  T(defP, 0, -108, 'Clearing Amazon & Southeast Asian peat forests (ranching, palm oil, timber):', { size: 16.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -316, y: -78, width: 300, height: 196, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.5 }, defP);
  T(defP, -166, -40, 'BLOW 1: ADDS CO₂ ↑', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(defP, -166, 12, 'Burning or rotting trees\nreleases stored carbon\ndirectly into the air!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 16, y: -78, width: 300, height: 196, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, defP);
  T(defP, 166, -40, 'BLOW 2: LOSES SINK ✗', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(defP, 166, 12, 'Destroys a living carbon\nsink that absorbed CO₂\nvia photosynthesis!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(defP, 0, 164, 'Always explain BOTH halves of the double blow for full marks!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 8. SHOWPIECE 2: Worked Example CO2 % Increase ('co2calc') */
  const calcP = geo9Steps(d.fg, 'WORKED EXAMPLE: CO₂ PERCENTAGE INCREASE', [
    ['1. CHANGE', '420 ppm (2024) − 280 ppm (1750) = **140 ppm**'],
    ['2. DIVIDE', 'Divide by **ORIGINAL** 280:  **140 ÷ 280 = 0.5**'],
    ['3. PERCENT', 'Multiply by 100:  **0.5 × 100 = 50% increase**!'],
    ['TRAP CHECK', 'NEVER divide by the new number (420)!'],
  ], { w: 720, stroke: GEO9.gold });

  /* 9. Exam Strategy ('pair') */
  const pairC = geo9Card(d.fg,
    '**M-S-V vs F-A-D EXAM CHECKLIST:**\n•  Check **timescale & direction** to rule out natural **M-S-V**\n•  Pair every human driver with its exact gas:\n   **Fossil fuels → CO₂** · **Cattle/rice → CH₄** · **Fertilisers → N₂O**\n•  **Deforestation** = releases CO₂ + removes carbon sink!',
    { w: 705, size: 22, stroke: GEO9.good, tab: 'CAUSES MASTERED', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('milan') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('solar') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('volc') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('fossil') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('ag') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('deforest') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'annoyed' } } })
    .shot(at('co2calc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('pair') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } });

  d.pop(ovP, at('msvfad') + 0.05, end('msvfad') + 0.2, 775, 385);
  d.pop(milP, at('milan') + 0.05, end('milan') + 0.2, 775, 385);
  d.pop(solP, at('solar') + 0.05, end('solar') + 0.2, 775, 385);
  d.pop(volP, at('volc') + 0.05, end('volc') + 0.2, 775, 385);
  d.pop(fosP, at('fossil') + 0.05, end('fossil') + 0.2, 775, 385);
  d.pop(agP, at('ag') + 0.05, end('ag') + 0.2, 775, 385);
  d.pop(defP, at('deforest') + 0.05, end('deforest') + 0.2, 775, 385);
  d.pop(calcP, at('co2calc') + 0.05, end('co2calc') + 0.2, 775, 385);
  d.pop(pairC, at('pair') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    if (t >= at('milan') && t <= end('milan') + 0.3) {
      const a = t * 1.4;
      attr(orb, 'rx', 58 + 10 * Math.sin(t * 1.2));
      attr(orbE, 'cx', -218 + Math.cos(a) * (58 + 10 * Math.sin(t * 1.2)));
      attr(orbE, 'cy', -14 + Math.sin(a) * 40);
      tr(tiltG, 0, -14, 1, 18 + 8 * Math.sin(t * 1.8));
      tr(wobAxis, 0, 0, 1, Math.sin(t * 2.4) * 24);
    }
    if (t >= at('solar') && t <= end('solar') + 0.3) {
      solSun.upd(t);
      const p = P(t, mid('solar', 0.32), 0.8, easeOut);
      solLine.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      tmpLine.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
    }
    if (t >= at('volc') && t <= end('volc') + 0.3) {
      const p = P(t, mid('volc', 0.45), 0.7, easeOut);
      vBar.set(0.06 * p); hBar.set(0.96 * p);
    }
    if (t >= at('fossil') && t <= end('fossil') + 0.3) {
      keel.setAttribute('stroke-dashoffset', (1 - P(t, mid('fossil', 0.2), 1.1, easeOut)).toFixed(4));
    }
    if (t >= at('ag') && t <= end('ag') + 0.3) {
      bCO2.set(0.08 * P(t, mid('ag', 0.08), 0.4, easeOut));
      bCH4.set(0.42 * P(t, mid('ag', 0.25), 0.5, easeOut));
      bN2O.set(0.96 * P(t, mid('ag', 0.58), 0.5, easeOut));
    }
    calcP.step(P(t, mid('co2calc', 0.08), 0.2, linear) + P(t, mid('co2calc', 0.32), 0.2, linear) + P(t, mid('co2calc', 0.58), 0.2, linear) + P(t, mid('co2calc', 0.8), 0.2, linear));
  };
});
