/* Scene 1: Weather, climate & the greenhouse blanket.
   Weather vs 30-year climate -> Venus (465 C, 96% CO2) vs Mercury (430 C) & Earth (-18 -> +15 C) ->
   SHOWPIECE: Animated SW-In / LW-Trap wavelength cross-section ->
   Molecular transparency (99% N2/O2 vs trace H2O/CO2/CH4/N2O) ->
   Natural vs Enhanced greenhouse comparison -> Ozone hole vs climate change separation -> Ryan checklist. */
scene('blanket', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Weather vs Climate ('weather') */
  const wxP = geo9Compare(d.fg,
    { title: 'WEATHER (SHORT-TERM)', col: GEO9.sky,
      body: 'Atmosphere over **hours or days**.\n\nExample: sudden thunderstorm on **Orchard Road**, or one cold winter week in **London**.\n\nDoes NOT prove or disprove climate change!' },
    { title: 'CLIMATE (30+ YEARS)', col: GEO9.gold,
      body: 'Long-term average temperature, rainfall & wind over **at least 30 years**.\n\nClimate change is detected in **multi-decade global trends**!' },
    { w: 720 });

  /* 2. Planetary Puzzle: Venus vs Mercury & Earth ('venus') */
  const venP = ep5Panel(d.fg, 710, 444, 'DISCOVERY: WHY IS VENUS HOTTER THAN MERCURY?', GEO9.gold);
  // Three planets row
  const pl = (cx, r, c1, c2, name, temp, sub, col) => {
    const g = G(venP);
    E('rect', { x: cx - 98, y: -136, width: 196, height: 222, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, g);
    E('circle', { cx, cy: -66, r, fill: ball(c1, c2), stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, cx, -8, name, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, 28, temp, { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, cx, 58, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };
  const pMerc = pl(-216, 26, '#94A3B8', '#475569', 'MERCURY (closest)', '430 °C', 'Almost no air', '#94A3B8');
  const pVen  = pl(0,    34, '#F59E0B', '#B45309', 'VENUS (2× farther!)', '465 °C', '96% CO₂ blanket!', '#FF6B6B');
  const pEar  = pl(216,  32, '#38BDF8', '#0284C7', 'EARTH (150M km)', '+15 °C', 'No air: −18 °C!', '#56D69B');
  E('rect', { x: -314, y: 106, width: 628, height: 86, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: GEO9.teal, 'stroke-width': 2.5 }, venP);
  T(venP, 0, 140, 'NATURAL GREENHOUSE BLANKET ADDS +33 °C TO EARTH!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(venP, 0, 170, 'Lifts global average from a frozen −18 °C to a habitable +15 °C!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3. SHOWPIECE: SW-In, LW-Trap Radiation Physics ('wavelength') */
  const swP = ep5Panel(d.fg, 710, 444, 'THE PHYSICS: SW-IN, LW-TRAP', GEO9.teal);
  const sunG = sun(swP, 26); tr(sunG, -245, -108);
  // GHG atmospheric blanket band
  E('rect', { x: -314, y: -64, width: 628, height: 52, rx: 24, fill: 'rgba(245,183,49,0.22)', stroke: GEO9.gold, 'stroke-width': 2.5 }, swP);
  T(swP, -56, -32, 'GREENHOUSE GAS LAYER (H₂O, CO₂, CH₄, N₂O)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Earth surface bar
  E('rect', { x: -314, y: 132, width: 628, height: 58, rx: 12, fill: '#14532D', stroke: '#22C55E', 'stroke-width': 2.5 }, swP);
  T(swP, 0, 168, 'EARTH’S SURFACE (absorbs sunlight, warms & emits infrared heat)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Animated beams
  const swIn  = ep5WaveBeam(swP, -215, -80, -170, 128, { color: '#FFE45C', amp: 5, cycles: 8, width: 4.5 });
  const lwEsc = ep5WaveBeam(swP, -36, 126, -36, -124, { color: '#56D69B', amp: 8, cycles: 4, width: 3.5 });
  const lwUp  = ep5WaveBeam(swP, 76, 126, 134, -14, { color: '#FF6B6B', amp: 8, cycles: 3.5, width: 4.5 });
  const lwDn  = ep5WaveBeam(swP, 140, -14, 198, 126, { color: '#FF6B6B', amp: 8, cycles: 3.5, width: 4.5 });
  // Labels clear of beams
  T(swP, -252, 46, '1. Short-wave\nsolar IN', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(swP, -98, 46, 'Some IR\nescapes', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(swP, 258, 40, '2. Long-wave IR\nabsorbed &\nre-emitted!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const vibMol = molCO2(swP, 11); tr(vibMol, 212, -38);

  /* 4. Molecular Transparency: 99% vs Trace Gases ('trace') */
  const trP = ep5Panel(d.fg, 710, 434, 'WHY TRACE GASES (<0.1%) CONTROL TEMPERATURE', GEO9.sky);
  // Left: 99% dry air transparent
  E('rect', { x: -318, y: -130, width: 300, height: 294, rx: 14, fill: 'rgba(148,163,184,0.12)', stroke: '#94A3B8', 'stroke-width': 2.5 }, trP);
  T(trP, -168, -94, '99% OF DRY AIR', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(trP, -168, -56, 'N₂ (78%)  +  O₂ (21%)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const o2m = molO2(trP, 15); tr(o2m, -168, 4);
  T(trP, -168, 56, 'Symmetric 2-atom molecules', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(trP, -168, 88, 'Transparent to infrared heat', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(trP, -168, 128, 'Heat passes straight through!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Trace 3+ atom GHGs absorb IR
  E('rect', { x: 18, y: -130, width: 300, height: 294, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, trP);
  T(trP, 168, -94, 'TRACE GHGs (<0.1% DRY)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(trP, 168, -56, 'H₂O · CO₂ · CH₄ · N₂O', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const co2m = molCO2(trP, 13); tr(co2m, 118, 4);
  const h2om = molH2O(trP, 13); tr(h2om, 218, 4);
  T(trP, 168, 56, '3+ atom bonds bend & stretch', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(trP, 168, 88, 'Vibrate at outgoing IR waves!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(trP, 168, 128, 'CO₂: 0.028% → 0.042% matters!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. Natural vs Enhanced Greenhouse ('natural') */
  const natP = geo9Compare(d.fg,
    { title: 'NATURAL GREENHOUSE ✓', col: GEO9.good,
      body: 'Essential for life on Earth!\n\nNormal GHG layer (~**280 ppm** CO₂) adds **+33 °C** of warmth (**−18 °C** → **+15 °C**).\n\nWe NEED this natural blanket!' },
    { title: 'ENHANCED GREENHOUSE ⚠', col: GEO9.bad,
      body: 'Human (**anthropogenic**) extra CO₂, CH₄ & N₂O thicken the blanket (**420+ ppm** CO₂).\n\nTraps extra IR heat in the **troposphere** → **+1.2 °C** & rising!' },
    { w: 720 });

  /* 6. Ozone Hole vs Climate Change ('ozone') */
  const ozP = ep5Panel(d.fg, 710, 434, 'SEPARATE ISSUES: OZONE HOLE vs CLIMATE CHANGE', GEO9.violet);
  E('rect', { x: -316, y: -130, width: 632, height: 120, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: GEO9.violet, 'stroke-width': 2.5 }, ozP);
  T(ozP, -296, -92, 'STRATOSPHERE (HIGH UP) — OZONE DEPLETION', { size: 18, weight: 800, fill: '#C4B5FD' });
  T(ozP, -296, -60, '•  Cause: CFC chemicals thinning protective ozone (O₃)', { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(ozP, -296, -30, '•  Effect: lets in more harmful incoming ULTRAVIOLET (UV) rays', { size: 16.5, weight: 700, fill: '#E9D5FF', font: FB });

  E('rect', { x: -316, y: 12, width: 632, height: 120, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.5 }, ozP);
  T(ozP, -296, 50, 'TROPOSPHERE (LOWER AIR) — ENHANCED GREENHOUSE', { size: 18, weight: 800, fill: '#FCA5A5' });
  T(ozP, -296, 82, '•  Cause: extra human GHGs (CO₂, CH₄, N₂O)', { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(ozP, -296, 112, '•  Effect: traps OUTGOING LONG-WAVE INFRARED (IR) HEAT!', { size: 16.5, weight: 800, fill: '#FFE45C', font: FB });

  const sepStamp = geo9Stamp(d.fg, 'TOTALLY SEPARATE!', '#A78BFA');

  /* 7. Ryan's Locked-in Wrap ('ryanfix') */
  const fixC = geo9Card(d.fg,
    '**RYAN’S GREENHOUSE CHECKLIST — FIXED!**\n•  **Weather** = hours–days · **Climate** = **30+ year** average\n•  **SW-In, LW-Trap**: short-wave solar in, long-wave IR heat trapped\n•  **Natural** (+33 °C) = vital · **Enhanced** = human overheating\n•  **Ozone hole** (CFCs & UV) ≠ climate change (GHGs & IR)!',
    { w: 705, size: 22, stroke: GEO9.good, tab: 'PHYSICS LOCKED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('venus') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('wavelength') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('trace') - 0.05, { set: 'stage', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('natural') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('ozone') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('ryanfix') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(wxP, at('weather') + 0.05, end('weather') + 0.2, 775, 385);
  d.pop(venP, at('venus') + 0.05, end('venus') + 0.2, 775, 385);
  d.pop(swP, at('wavelength') + 0.05, end('wavelength') + 0.2, 775, 385);
  d.pop(trP, at('trace') + 0.05, end('trace') + 0.2, 775, 385);
  d.pop(natP, at('natural') + 0.05, end('natural') + 0.2, 775, 385);
  d.pop(ozP, at('ozone') + 0.05, end('ozone') + 0.2, 775, 385);
  d.pop(fixC, at('ryanfix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    if (t >= at('venus') && t <= end('venus') + 0.3) {
      op(pMerc, P(t, mid('venus', 0.06), 0.25, pop));
      op(pVen,  P(t, mid('venus', 0.25), 0.25, pop));
      op(pEar,  P(t, mid('venus', 0.58), 0.25, pop));
    }
    if (t >= at('wavelength') && t <= end('wavelength') + 0.3) {
      sunG.upd(t);
      swIn.set(P(t, mid('wavelength', 0.16), 0.35, easeOut)); swIn.upd(t);
      lwEsc.set(P(t, mid('wavelength', 0.42), 0.35, easeOut)); lwEsc.upd(t);
      lwUp.set(P(t, mid('wavelength', 0.46), 0.35, easeOut)); lwUp.upd(t);
      lwDn.set(P(t, mid('wavelength', 0.68), 0.35, easeOut)); lwDn.upd(t);
      tr(vibMol, 212 + Math.sin(t * 28) * 3.5, -38 + Math.cos(t * 24) * 2.5);
    }
    if (t >= at('trace') && t <= end('trace') + 0.3) {
      tr(co2m, 118 + Math.sin(t * 22) * 4, 4 + Math.cos(t * 18) * 2);
      tr(h2om, 218 + Math.cos(t * 20) * 3, 4 + Math.sin(t * 24) * 3);
    }
    const ozSt = t >= mid('ozone', 0.55) && t < end('ozone') + 0.2;
    op(sepStamp, ozSt ? 1 : 0);
    if (ozSt) { tr(sepStamp, 775, 558, 0.38); sepStamp.set(P(t, mid('ozone', 0.55), 0.3, linear)); }
  };
});
