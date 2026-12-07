/* Scene 1: Tsunami generation & coastal shoaling.
   Discovery puzzle (deep ship <1 m vs 20-40 m coastal wall, "harbour wave") ->
   SHOWPIECE animated destructive subduction megathrust snapping vertically upward (5-10+ m) ->
   Conservative (sideways) vs Destructive (vertical) comparison ->
   Deep open ocean telemetry (~4,000 m, ~720-800 km/h, 100-200+ km wavelength, ~0.5-1 m height) ->
   SHOWPIECE animated coastal shoaling S-F-W-H cross-section (friction -> compress -> pile to 10-40 m) ->
   Worked Example 1: v = sqrt(g * d) at 4,000 m (200 m/s = 720 km/h, 180 km in 15 min) ->
   Shallow slowdown check at 90 m (30 m/s = 108 km/h) ->
   Animated coastal drawdown beach retreat + wave train warning -> Ryan locks in S-F-W-H. */
scene('shoaling', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle ('puzzle') */
  const puzP = ep4Panel(d.fg, 710, 424, 'DISCOVERY: INVISIBLE AT SEA, 40 m WALL ON SHORE!', GEO9.sky);
  // Left: Deep Pacific ship
  E('rect', { x: -320, y: -124, width: 300, height: 248, rx: 14, fill: '#0C4A6E', stroke: GEO9.sky, 'stroke-width': 2.5 }, puzP);
  T(puzP, -170, -90, 'DEEP PACIFIC OCEAN', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('path', { d: 'M-312,18 Q-240,12 -170,18 Q-100,24 -28,18 L-28,74 L-312,74 Z', fill: 'rgba(56,189,248,0.45)' }, puzP);
  const shipG = G(puzP); tr(shipG, -170, 14);
  E('polygon', { points: '-42,0 42,0 30,18 -30,18', fill: '#E2E8F0', stroke: '#0F172A', 'stroke-width': 2.5 }, shipG);
  E('rect', { x: -16, y: -22, width: 32, height: 22, rx: 3, fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 2 }, shipG);
  T(puzP, -170, 96, 'Rises < 1 m over 15 min', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(puzP, -170, 118, 'Ships barely notice!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: 30 min later at coastal town
  E('rect', { x: 20, y: -124, width: 300, height: 248, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, puzP);
  T(puzP, 170, -90, '30 MIN LATER: COAST', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('path', { d: 'M28,74 L28,-38 Q94,-52 142,-16 L186,34 L186,74 Z', fill: 'rgba(56,189,248,0.75)', stroke: '#7DD3FC', 'stroke-width': 3 }, puzP);
  const h1 = ep4House(puzP, 36, 30, '#E2E8F0'); tr(h1, 224, 74);
  const h2 = ep4House(puzP, 32, 26, '#FDE68A'); tr(h2, 272, 74);
  T(puzP, 170, 96, 'Slams shore 20–40 m tall!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(puzP, 170, 118, 'Entire ocean column moves!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(puzP, 0, 174, 'Japanese “tsunami” = “harbour wave” — NOT a wind wave, NOT a tidal wave!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. SHOWPIECE: Submarine Megathrust Generation ('megathrust') */
  const megaP = ep4Panel(d.fg, 716, 444, '1. GENERATION AT A DESTRUCTIVE SUBDUCTION MARGIN', GEO9.bad);
  // Deep ocean background
  E('rect', { x: -326, y: -136, width: 652, height: 190, rx: 10, fill: '#0C4A6E' }, megaP);
  // Water column bulge that lifts upward on snap
  const seaSurf = E('path', { d: 'M-326,-92 L326,-92 L326,54 L-326,54 Z', fill: 'rgba(56,189,248,0.34)', stroke: '#7DD3FC', 'stroke-width': 3 }, megaP);
  // Mantle
  E('rect', { x: -326, y: 54, width: 652, height: 112, rx: 8, fill: 'rgba(185,28,28,0.34)', stroke: '#F97316', 'stroke-width': 2 }, megaP);
  // Subducting oceanic slab going down right
  E('path', { d: 'M-326,34 L-40,34 L120,162 L66,166 L-64,66 L-326,66 Z', fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, megaP);
  // Overriding slab that bends down then snaps UP
  const overSlab = G(megaP);
  E('path', { d: 'M-52,32 L326,22 L326,76 L-12,76 Z', fill: '#B45309', stroke: '#F5B731', 'stroke-width': 2.5 }, overSlab);
  T(overSlab, 174, 56, 'Overriding Plate snaps UP', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const upArr = arrow(megaP, -18, 22, -18, -76, { color: '#FFE45C', width: 7, head: 16 });
  const megaRings = ep4QuakeRings(megaP, '#FF6B6B', 42); tr(megaRings, -34, 48);
  T(megaP, -212, 18, 'Denser Oceanic Plate', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(megaP, 170, -108, 'WAVE TRAIN radiates outward →', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -326, y: 172, width: 652, height: 38, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: GEO9.bad, 'stroke-width': 2 }, megaP);
  T(megaP, 0, 197, 'Locked megathrust snaps 5–10+ m vertically UP → lifts billions of tonnes of seawater!', { size: 14.2, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. Conservative vs Destructive ('transform') */
  const trP = ep4Panel(d.fg, 710, 420, 'WHY CONSERVATIVE FAULTS RARELY TRIGGER TSUNAMIS', GEO9.gold);
  // Left: Conservative (horizontal slip)
  E('rect', { x: -320, y: -124, width: 300, height: 266, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, trP);
  T(trP, -170, -90, 'CONSERVATIVE (M7.8)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -286, y: -56, width: 108, height: 96, rx: 8, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, trP);
  E('rect', { x: -162, y: -56, width: 108, height: 96, rx: 8, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 2 }, trP);
  arrow(trP, -232, 24, -232, -38, { color: '#FFE45C', width: 5, head: 12 });
  arrow(trP, -108, -38, -108, 24, { color: '#38BDF8', width: 5, head: 12 });
  T(trP, -170, 74, 'Sideways HORIZONTAL slip', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(trP, -170, 102, 'Minimal vertical water lift', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(trP, -170, 128, '→ Rarely causes big tsunami', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Destructive megathrust (vertical lift)
  E('rect', { x: 20, y: -124, width: 300, height: 266, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, trP);
  T(trP, 170, -90, 'DESTRUCTIVE (M7.8–9.0)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 54, y: -56, width: 232, height: 96, rx: 8, fill: '#0C4A6E', stroke: '#7DD3FC', 'stroke-width': 2 }, trP);
  E('rect', { x: 74, y: 8, width: 192, height: 26, rx: 4, fill: '#B45309', stroke: '#F5B731', 'stroke-width': 2 }, trP);
  arrow(trP, 170, 4, 170, -48, { color: '#FFE45C', width: 7, head: 15 });
  T(trP, 170, 74, 'Sudden VERTICAL seabed snap', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(trP, 170, 102, 'Shoves entire ocean column up', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(trP, 170, 128, '→ Catastrophic tsunami!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 4. Deep Open Ocean Telemetry ('deep') */
  const deepP = ep4Panel(d.fg, 710, 420, '2. DEEP OPEN OCEAN (~4,000 m DEEP)', GEO9.sky);
  const dStats = [
    { x: -214, title: 'WAVE SPEED', big: '720–800', unit: 'km/h', note: 'Passenger jetliner pace!', col: GEO9.gold },
    { x: 0,    title: 'WAVELENGTH', big: '100–200+', unit: 'km', note: 'Huge gap between crests', col: GEO9.sky },
    { x: 214,  title: 'WAVE HEIGHT', big: '0.5–1', unit: 'metre', note: 'Barely noticed by ships!', col: GEO9.good },
  ];
  const dBoxes = dStats.map(s => {
    const g = G(deepP);
    E('rect', { x: s.x - 98, y: -116, width: 196, height: 224, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: s.col, 'stroke-width': 3 }, g);
    T(g, s.x, -82, s.title, { size: 17, weight: 800, anchor: 'middle', fill: s.col });
    T(g, s.x, -12, s.big, { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, s.x, 26, s.unit, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, s.x, 76, s.note, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });
  E('rect', { x: -312, y: 128, width: 624, height: 52, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: GEO9.sky, 'stroke-width': 2 }, deepP);
  T(deepP, 0, 161, 'Energy spreads through the FULL 4,000 m ocean depth!', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  /* 5. SHOWPIECE: Coastal Shoaling S-F-W-H ('shoal') */
  const shoalP = ep4Panel(d.fg, 718, 452, '3. COASTAL SHOALING — S-F-W-H IN ACTION', GEO9.bad);
  // Water volume + rising continental shelf cross-section
  E('rect', { x: -326, y: -136, width: 652, height: 256, rx: 10, fill: '#082F49' }, shoalP);
  // Rising seabed on right
  E('path', { d: 'M-326,86 L-30,86 Q95,80 184,18 L326,18 L326,120 L-326,120 Z', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, shoalP);
  // Animated tsunami wave surface compressing & towering right
  const shoalWater = E('path', { d: 'M-326,-10 Q-235,-18 -144,-10 Q-56,-2 26,-12 Q84,-22 126,-62 Q150,-86 170,-42 L192,18 L-326,86 Z', fill: 'rgba(56,189,248,0.68)', stroke: '#7DD3FC', 'stroke-width': 3.5 }, shoalP);
  const shTown1 = ep4House(shoalP, 34, 28, '#E2E8F0'); tr(shTown1, 228, 18);
  const shTown2 = ep4House(shoalP, 32, 34, '#FDE68A'); tr(shTown2, 278, 18);
  // Labels on diagram
  T(shoalP, -214, -76, 'Open Ocean: ~800 km/h', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(shoalP, -214, -52, 'Long λ (100–200 km) · ~1 m', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(shoalP, 134, -104, 'TOWERS 10–40 m!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(shoalP, 206, 68, 'SEABED FRICTION', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(shoalP, 206, 90, 'slows front → 30–50 km/h', { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // S-F-W-H 4 step pills along bottom
  const sfwhItems = [
    ['S', 'Shallower', -244],
    ['F', 'Friction slows', -82],
    ['W', 'λ Compresses', 80],
    ['H', 'Height 10–40 m', 242],
  ];
  const sfwhGs = sfwhItems.map(([k, txt, x]) => {
    const g = G(shoalP);
    E('rect', { x: x - 76, y: 134, width: 152, height: 68, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: GEO9.gold, 'stroke-width': 2.5 }, g);
    T(g, x, 162, k, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, x, 188, txt, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return g;
  });

  /* 6. Worked Example 1: Wave Speed Formula ('formula') */
  const calcP = geo9Steps(d.fg, 'TSUNAMI SPEED FORMULA:  v = √(g × d)   (g ≈ 10 m/s²)', [
    ['STEP 1', 'd = **4,000 m**:  √(10 × 4,000) = **200 m/s**'],
    ['STEP 2', 'To km/h (× 3.6):  200 × 3.6 = **720 km/h**'],
    ['STEP 3', 'Over **180 km**:  180 ÷ 720 = **0.25 hours**'],
    ['ANSWER', 'To min (× 60):  0.25 × 60 = **15 minutes!**'],
  ], { w: 726, stroke: GEO9.gold });

  /* 7. Shallow Speed Check ('shallowcalc') */
  const shCalcP = ep4Panel(d.fg, 710, 412, 'YOUR TURN CHECK: SHALLOW COAST (d = 90 m)', GEO9.teal);
  E('rect', { x: -316, y: -116, width: 632, height: 128, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: GEO9.teal, 'stroke-width': 2.5 }, shCalcP);
  T(shCalcP, 0, -76, 'v = √(10 × 90) = √900 = 30 m/s', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(shCalcP, 0, -34, 'Convert to km/h:   30 × 3.6 = 108 km/h', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(shCalcP, 0, -4, '(Far slower than 200 m/s offshore — trailing water piles skyward!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Speed drop comparison meters
  const mDeep = meter(shCalcP, { w: 460, h: 28, color: GEO9.sky, label: 'Deep Ocean (4,000 m): 200 m/s (720 km/h)' }); tr(mDeep, -230, 62);
  const mShal = meter(shCalcP, { w: 460, h: 28, color: GEO9.bad, label: 'Shallow Coast (90 m): 30 m/s (108 km/h)' }); tr(mShal, -230, 142);

  /* 8. Coastal Drawdown + Wave Train ('drawdown') */
  const ddP = ep4Panel(d.fg, 710, 434, 'NATURAL WARNING: COASTAL DRAWDOWN & WAVE TRAIN', GEO9.bad);
  // Beach cutaway with retreating sea
  E('rect', { x: -316, y: -124, width: 632, height: 196, rx: 14, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2 }, ddP);
  // Exposed mudflat & beach slope
  E('path', { d: 'M-316,46 L60,46 L210,-16 L316,-16 L316,72 L-316,72 Z', fill: '#D97706', stroke: '#FCD34D', 'stroke-width': 2.5 }, ddP);
  // Retreating seawater slab
  const seaRetreat = E('rect', { x: -316, y: -22, width: 320, height: 68, fill: 'rgba(56,189,248,0.72)' }, ddP);
  arrow(ddP, 48, 8, -110, 8, { color: '#FFE45C', width: 6, head: 14 });
  T(ddP, -36, -34, 'TROUGH pulls sea OUT ←', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ddP, 185, 36, 'Exposed mudflats & fish!', { size: 15, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB });
  // Uphill evacuation arrow
  arrow(ddP, 178, -22, 276, -86, { color: '#56D69B', width: 7, head: 16 });
  T(ddP, 232, -96, 'RUN UPHILL NOW!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Warning strip below
  E('rect', { x: -316, y: 90, width: 632, height: 96, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: GEO9.bad, 'stroke-width': 2.5 }, ddP);
  T(ddP, 0, 124, 'NEVER walk onto the bare beach — AND NEVER return after Wave 1!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ddP, 0, 158, 'Tsunamis hit as a WAVE TRAIN over hours — Wave 2 or 3 is often taller!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 9. Ryan locks in S-F-W-H ('sfwh') */
  const cLock = geo9Card(d.fg,
    '**TSUNAMI PHYSICS LOCKED IN:**\n1.  Destructive **vertical megathrust snap** lifts the whole water column\n2.  **S-F-W-H**: Shallower → Friction → Wavelength shrinks → Height towers\n3.  Speed: **v = √(10 × d)** (multiply m/s × 3.6 = km/h)\n4.  **Coastal drawdown** → evacuate uphill & stay for the full **wave train**!',
    { w: 710, size: 22, stroke: GEO9.good, tab: 'SURFBOARD RETIRED!', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('megathrust') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('transform') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('deep') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('shoal') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('shallowcalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('drawdown') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('sfwh') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(megaP, at('megathrust') + 0.05, end('megathrust') + 0.2, 775, 385);
  d.pop(trP, at('transform') + 0.05, end('transform') + 0.2, 775, 385);
  d.pop(deepP, at('deep') + 0.05, end('deep') + 0.2, 775, 385);
  d.pop(shoalP, at('shoal') + 0.05, end('shoal') + 0.2, 775, 385);
  d.pop(calcP, at('formula') + 0.05, end('formula') + 0.2, 775, 385);
  d.pop(shCalcP, at('shallowcalc') + 0.05, end('shallowcalc') + 0.2, 775, 385);
  d.pop(ddP, at('drawdown') + 0.05, end('drawdown') + 0.2, 775, 385);
  d.pop(cLock, at('sfwh') + 0.05, Infinity, 775, 385);
  d.shake(mid('megathrust', 0.42), 8);

  return t => {
    d.upd(t);
    // Gentle bob on deep-ocean ship
    tr(shipG, -170, 14 + Math.sin(t * 2.2) * 3);
    // Megathrust snap animation
    if (t >= at('megathrust') && t <= end('megathrust') + 0.3) {
      const sp = P(t, mid('megathrust', 0.42), 0.35, pop);
      tr(overSlab, 0, -18 * sp);
      upArr.set(sp);
      const bulge = -16 * sp;
      attr(seaSurf, 'd', `M-326,-92 Q-120,-92 -18,${(-92 + bulge).toFixed(1)} Q90,-92 326,-92 L326,54 L-326,54 Z`);
      megaRings.upd(t, 0.85);
    }
    // Deep telemetry boxes pop sequentially
    if (t >= at('deep') && t <= end('deep') + 0.3) {
      dBoxes.forEach((b, i) => op(b, P(t, mid('deep', 0.1 + i * 0.26), 0.28, pop)));
    }
    // Shoaling wave pulse + S-F-W-H steps
    if (t >= at('shoal') && t <= end('shoal') + 0.3) {
      const pulse = 8 * Math.sin(t * 2.5);
      attr(shoalWater, 'd', `M-326,-10 Q-235,-16 -144,-10 Q-56,-4 26,-14 Q84,-24 126,${(-68 - pulse).toFixed(1)} Q150,${(-92 - pulse).toFixed(1)} 170,-42 L192,18 L-326,86 Z`);
      sfwhGs.forEach((g, i) => op(g, P(t, mid('shoal', 0.12 + i * 0.18), 0.24, pop)));
    }
    // Formula step reveal
    if (t >= at('formula') && t <= end('formula') + 0.3) {
      calcP.step(1 + 3.5 * P(t, at('formula') + 0.2, Math.max(1, end('formula') - at('formula') - 0.8), linear));
    }
    // Shallow calc meters
    if (t >= at('shallowcalc') && t <= end('shallowcalc') + 0.3) {
      mDeep.set(P(t, mid('shallowcalc', 0.12), 0.5, easeOut));
      mShal.set(0.15 * P(t, mid('shallowcalc', 0.42), 0.5, easeOut));
    }
    // Drawdown sea retreat
    if (t >= at('drawdown') && t <= end('drawdown') + 0.3) {
      const dr = P(t, mid('drawdown', 0.15), 1.4, ease);
      attr(seaRetreat, 'width', lerp(360, 175, dr));
    }
  };
});
