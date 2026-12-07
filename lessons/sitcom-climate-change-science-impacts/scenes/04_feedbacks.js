/* Scene 4: Feedback loops, oceans & extreme weather.
   Albedo puzzle (ice 85% vs dark ocean >90% absorbed) -> SHOWPIECE 1: 4-step Ice-Albedo Loop (Arctic 3-4x) ->
   Worked Arctic math (4.2 C & 75 pp more) -> SHOWPIECE 2: 4-step Permafrost-Methane Loop ->
   Ocean Crisis 1: Coral bleaching (heat stress, Great Barrier Reef) ->
   Ocean Crisis 2: Ocean acidification (CO2 -> H2CO3, pH 8.2->8.1) ->
   Extreme weather (+7% water vapour, cyclones >26.5 C, megafires, biomes) -> Exam checklist. */
scene('feedbacks', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Albedo Discovery Puzzle ('albedo') */
  const albP = ep5Panel(d.fg, 710, 434, 'ALBEDO: BRIGHT ICE vs DARK OCEAN', GEO9.sky);
  // Left: Bright Snow/Ice
  E('rect', { x: -316, y: -124, width: 300, height: 222, rx: 14, fill: 'rgba(224,242,254,0.16)', stroke: '#7DD3FC', 'stroke-width': 2.5 }, albP);
  T(albP, -166, -90, 'FRESH SNOW & SEA ICE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  E('rect', { x: -272, y: 20, width: 212, height: 34, rx: 8, fill: '#F0F9FF', stroke: '#38BDF8', 'stroke-width': 2 }, albP);
  const iceIn  = ep5WaveBeam(albP, -220, -68, -172, 16, { color: '#FFE45C', amp: 4, cycles: 5, width: 4 });
  const iceRef = ep5WaveBeam(albP, -164, 16, -110, -68, { color: '#FFE45C', amp: 4, cycles: 5, width: 4 });
  T(albP, -166, 80, 'Reflects up to 85% (albedo ~0.85)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Dark Open Ocean
  E('rect', { x: 16, y: -124, width: 300, height: 222, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: GEO9.bad, 'stroke-width': 2.5 }, albP);
  T(albP, 166, -90, 'DARK OPEN OCEAN', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 60, y: 20, width: 212, height: 34, rx: 8, fill: '#0F172A', stroke: '#1E40AF', 'stroke-width': 2 }, albP);
  const seaIn = ep5WaveBeam(albP, 146, -68, 166, 20, { color: '#FFE45C', amp: 4, cycles: 5, width: 5 });
  T(albP, 166, 80, 'Absorbs >90% (albedo ~0.06)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  E('rect', { x: -316, y: 116, width: 632, height: 68, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.5 }, albP);
  T(albP, 0, 156, 'POSITIVE FEEDBACK = SELF-AMPLIFYING SPIRAL (NEVER “GOOD”)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Helper to draw a crisp 4-step feedback loop */
  const buildLoop = (title, col, s1, s2, s3, s4, foot) => {
    const p = ep5Panel(d.fg, 710, 444, title, col);
    const ring = ep5SpinRing(p, 58, col, 4); tr(ring, 0, 12);
    const box = (cx, cy, w, h, bc, t1, t2) => {
      const g = G(p);
      E('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 12, fill: 'rgba(15,23,42,0.96)', stroke: bc, 'stroke-width': 2.5 }, g);
      T(g, cx, cy - 6, t1, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      T(g, cx, cy + 18, t2, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
      return g;
    };
    const b1 = box(0, -104, 290, 64, GEO9.bad, s1[0], s1[1]);
    const b2 = box(206, 12, 232, 74, col, s2[0], s2[1]);
    const b3 = box(0, 120, 310, 66, col, s3[0], s3[1]);
    const b4 = box(-206, 12, 232, 74, GEO9.bad, s4[0], s4[1]);
    T(p, 0, 188, foot, { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
    return { p, ring, bs: [b1, b2, b3, b4] };
  };

  /* 2. SHOWPIECE 1: Ice-Albedo Loop ('iceloop') */
  const loop1 = buildLoop(
    'LOOP 1: ICE–ALBEDO POSITIVE FEEDBACK', GEO9.sky,
    ['1. GLOBAL WARMING', 'Initial temperature rise'],
    ['2. ICE & SNOW MELT', 'Bright Arctic ice shrinks'],
    ['3. DARK OCEAN EXPOSED', 'Lower albedo → absorbs extra sun'],
    ['4. EXTRA WARMING', 'Arctic warms 3–4× faster!'],
    'Arctic amplification: Arctic warms 3 to 4 times faster than the global average!'
  );

  /* 3. Worked Example: Arctic Amplification & Albedo Math ('arctcalc') */
  const arcP = geo9Steps(d.fg, 'WORKED EXAMPLE: ARCTIC AMPLIFICATION MATH', [
    ['(a) ARCTIC', 'Global **1.2 °C** × **3.5** = **4.2 °C** Arctic rise!'],
    ['(b) ICE', 'Reflects 85% → absorbs **100 − 85 = 15%**'],
    ['(b) OCEAN', 'Reflects 10% → absorbs **100 − 10 = 90%**'],
    ['EXTRA HEAT', '90 − 15 = **75 percentage points** (**6×** energy!)'],
  ], { w: 720, stroke: GEO9.gold });

  /* 4. SHOWPIECE 2: Permafrost-Methane Loop ('permloop') */
  const loop2 = buildLoop(
    'LOOP 2: PERMAFROST–METHANE POSITIVE FEEDBACK', GEO9.bad,
    ['1. ARCTIC WARMING', 'Siberia, Alaska & N. Canada'],
    ['2. PERMAFROST THAWS', 'Frozen ≥ 2 yrs; 1,400–1,600 Bt C'],
    ['3. MICROBES DECAY CARBON', 'Release CH₄ & CO₂ into air'],
    ['4. THICKER BLANKET', 'Stronger greenhouse → more thaw!'],
    'Permafrost locks 1,400–1,600 billion tonnes of ancient organic carbon!'
  );

  /* 5. Ocean Crisis 1: Coral Bleaching ('bleach') */
  const blcP = ep5Panel(d.fg, 710, 434, 'OCEAN CRISIS 1 — CORAL BLEACHING (HEAT STRESS)', GEO9.rose);
  // Left: Healthy coral vs Right: Bleached coral
  E('rect', { x: -316, y: -124, width: 300, height: 224, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: GEO9.teal, 'stroke-width': 2.5 }, blcP);
  T(blcP, -166, -90, 'HEALTHY CORAL REEF', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const coralH = E('path', { d: 'M-220,46 Q-224,-10 -198,-36 Q-184,-6 -184,20 Q-176,-34 -158,-48 Q-148,-10 -150,22 Q-132,-24 -116,-30 Q-112,12 -118,46 Z', fill: '#FB7185', stroke: '#FDA4AF', 'stroke-width': 3 }, blcP);
  T(blcP, -166, 76, 'Symbiotic zooxanthellae algae\nprovide food & bright colour', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: 16, y: -124, width: 300, height: 224, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, blcP);
  T(blcP, 166, -90, '+1 to +2 °C MARINE HEATWAVE', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const coralB = E('path', { d: 'M112,46 Q108,-10 134,-36 Q148,-6 148,20 Q156,-34 174,-48 Q184,-10 182,22 Q200,-24 216,-30 Q220,12 214,46 Z', fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 3 }, blcP);
  const bDots = [125, 158, 194, 212].map((x, i) => E('circle', { cx: x, cy: -42 - i * 4, r: 5, fill: '#22C55E' }, blcP));
  T(blcP, 166, 76, 'Corals expel algae → turn WHITE\n& starve if heat persists!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -316, y: 118, width: 632, height: 66, rx: 12, fill: 'rgba(240,106,138,0.16)', stroke: GEO9.rose, 'stroke-width': 2 }, blcP);
  T(blcP, 0, 158, 'Australia’s Great Barrier Reef (2,300 km): 5 mass bleachings in 2016–2024!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 6. Ocean Crisis 2: Ocean Acidification ('acid') */
  const acdP = ep5Panel(d.fg, 710, 434, 'OCEAN CRISIS 2 — OCEAN ACIDIFICATION (DISSOLVED CO₂)', GEO9.violet);
  E('rect', { x: -314, y: -124, width: 628, height: 84, rx: 14, fill: 'rgba(167,139,250,0.18)', stroke: GEO9.violet, 'stroke-width': 2.5 }, acdP);
  T(acdP, 0, -88, 'CO₂  +  H₂O   →   H₂CO₃  (CARBONIC ACID)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(acdP, 0, -56, 'Oceans absorb ~25–30% of human CO₂ emissions — “the other CO₂ problem”!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // pH bar drop 8.2 -> 8.1
  E('rect', { x: -314, y: -20, width: 300, height: 184, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: GEO9.sky, 'stroke-width': 2.5 }, acdP);
  T(acdP, -164, 16, 'SURFACE OCEAN pH DROP', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(acdP, -164, 64, '8.2  →  8.1', { size: 32, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(acdP, -164, 102, '~30% INCREASE in acidity!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(acdP, -164, 132, '(Because the pH scale is logarithmic!)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 14, y: -20, width: 300, height: 184, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: GEO9.bad, 'stroke-width': 2.5 }, acdP);
  T(acdP, 164, 16, 'WEAKER SHELLS & REEFS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(acdP, 164, 62, 'Fewer carbonate ions weaken\ncalcium carbonate shells of:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(acdP, 164, 124, 'Corals · Oysters · Pteropods\n& Marine Plankton!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 7. Extreme Weather & Shifting Biomes ('weather') */
  const wx2P = ep5Panel(d.fg, 710, 440, 'EXTREME WEATHER & SHIFTING BIOMES', GEO9.gold);
  const wRow = (y, col, tag, txt) => {
    const g = G(wx2P);
    E('rect', { x: -316, y, width: 632, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -294, y + 34, tag, { size: 17.5, weight: 800, fill: col });
    T(g, -294, y + 68, txt, { size: 14.2, weight: 700, fill: '#FFFFFF', font: FB });
    return g;
  };
  const w1 = wRow(-132, '#38BDF8', 'INTENSIFYING TROPICAL CYCLONES (>26.5 °C SEAS)', 'More evaporation & latent heat → higher peak winds & heavier rain!');
  const w2 = wRow(-20, '#F59E0B', 'CLAUSIUS–CLAPEYRON: +7% WATER VAPOUR PER +1 °C', 'Wetter floods AND drier soils → megafires (Australia 2019–20, Canada 2023)');
  const w3 = wRow(92, '#22C55E', 'SHIFTING BIOMES & BIODIVERSITY LOSS', 'Zones shift poleward & uphill → threatens polar bears, pika & desertification!');

  /* 8. Exam Strategy Card ('loopchain') */
  const chnC = geo9Card(d.fg,
    '**PHYSICAL IMPACTS — TOP-BAND RULES:**\n•  Always trace feedback loops as a **4-step closed circle**\n•  **Coral bleaching** = heat stress · **Acidification** = dissolved CO₂\n•  Hidden link: Arctic sea-ice loss → lower albedo → extra warming\n   → faster **Greenland** land-ice melt → higher global sea levels!',
    { w: 705, size: 21.5, stroke: GEO9.good, tab: 'SYSTEMS LINKED', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('iceloop') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('arctcalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('permloop') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('bleach') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'sad' } } })
    .shot(at('acid') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('weather') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('loopchain') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(albP, at('albedo') + 0.05, end('albedo') + 0.2, 775, 385);
  d.pop(loop1.p, at('iceloop') + 0.05, end('iceloop') + 0.2, 775, 385);
  d.pop(arcP, at('arctcalc') + 0.05, end('arctcalc') + 0.2, 775, 385);
  d.pop(loop2.p, at('permloop') + 0.05, end('permloop') + 0.2, 775, 385);
  d.pop(blcP, at('bleach') + 0.05, end('bleach') + 0.2, 775, 385);
  d.pop(acdP, at('acid') + 0.05, end('acid') + 0.2, 775, 385);
  d.pop(wx2P, at('weather') + 0.05, end('weather') + 0.2, 775, 385);
  d.pop(chnC, at('loopchain') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    if (t >= at('albedo') && t <= end('albedo') + 0.3) {
      iceIn.upd(t); iceRef.upd(t); seaIn.upd(t);
    }
    if (t >= at('iceloop') && t <= end('iceloop') + 0.3) {
      loop1.ring.upd(t);
      loop1.bs.forEach((b, i) => op(b, P(t, mid('iceloop', 0.06 + i * 0.16), 0.25, pop)));
    }
    arcP.step(P(t, mid('arctcalc', 0.06), 0.2, linear) + P(t, mid('arctcalc', 0.28), 0.2, linear) + P(t, mid('arctcalc', 0.54), 0.2, linear) + P(t, mid('arctcalc', 0.78), 0.2, linear));
    if (t >= at('permloop') && t <= end('permloop') + 0.3) {
      loop2.ring.upd(t);
      loop2.bs.forEach((b, i) => op(b, P(t, mid('permloop', 0.06 + i * 0.16), 0.25, pop)));
    }
    if (t >= at('bleach') && t <= end('bleach') + 0.3) {
      const f = P(t, mid('bleach', 0.25), 1.0, easeOut);
      bDots.forEach((dot, i) => { tr(dot, Math.sin(t * 2 + i) * 6, -f * 26); op(dot, clamp(f * 2) * (1 - 0.5 * f)); });
      op(coralH, 1); op(coralB, 1);
    }
    if (t >= at('weather') && t <= end('weather') + 0.3) {
      op(w1, P(t, mid('weather', 0.06), 0.25, pop));
      op(w2, P(t, mid('weather', 0.34), 0.25, pop));
      op(w3, P(t, mid('weather', 0.68), 0.25, pop));
    }
  };
});
