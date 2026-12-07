/* Scene 2: Adaptation — Coasts, Farms & Sponge Cities.
   Locked-in warming puzzle (why stop emissions tonight ≠ seas stop tomorrow) ->
   Hard coastal engineering (sea walls, Marina Barrage, Thames Barrier, Maeslantkering, polders: Netherlands & Pulau Tekong) ->
   Soft engineering (mangroves 50-70% wave energy + blue carbon WIN-WIN; managed retreat Hulhumale ~2 m) ->
   SHOWPIECE: Animated hybrid Coast-to-City cross-section (waves shrink through mangroves before hitting dike!) ->
   Agricultural & water adaptation (Sahel maize, Bangladesh rice, drip irrigation 50-70% water cut, NEWater) ->
   Worked Example 2 (Sahel drip: 12,000 -> 7,200 saved -> 4,800 L/day) ->
   Bangladesh early-warning cyclone revolution (1970 >300,000 -> <100) ->
   Sponge cities & urban cooling (Bishan-Ang Mo Kio 2.7 km canal -> river +40% storage; UHI -2 to -4 C). */
scene('adapt', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle: Locked-In Warming ('locked') */
  const lockP = ep6Panel(d.fg, 710, 444, 'DISCOVERY: IF EMISSIONS STOPPED TONIGHT...', GEO9.gold);
  E('rect', { x: -322, y: -140, width: 644, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.5 }, lockP);
  T(lockP, 0, -104, 'WOULD SEA LEVELS STOP RISING TOMORROW?', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lockP, 0, -64, 'NO!  Existing CO₂ stays aloft for CENTURIES & oceans keep expanding!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Timeline bar
  E('rect', { x: -322, y: -10, width: 310, height: 198, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, lockP);
  T(lockP, -167, 26, 'LOCKED-IN THERMAL LAG', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const lagBar = ep6Bar(lockP, 262, 24, GEO9.sky); tr(lagBar, -298, 50);
  T(lockP, -167, 108, '• CO₂ lingers for centuries', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lockP, -167, 136, '• Deep oceans expand for decades', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lockP, -167, 164, '• Glaciers keep adjusting', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 12, y: -10, width: 310, height: 198, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, lockP);
  T(lockP, 167, 26, 'CLIMATE ADAPTATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lockP, 167, 68, 'Adjusts coasts, farms & cities', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(lockP, 167, 100, 'to reduce harm & build', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lockP, 167, 130, 'RESILIENCE', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lockP, 167, 164, '(Treats symptoms, not cause!)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 2. Hard Coastal Engineering ('hard') */
  const hardP = ep6Panel(d.fg, 710, 444, 'HARD COASTAL ENGINEERING: WALLS, BARRIERS & POLDERS', GEO9.sky);
  E('rect', { x: -322, y: -140, width: 310, height: 222, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: GEO9.sky, 'stroke-width': 2.5 }, hardP);
  T(hardP, -167, -108, 'SEA WALLS & BARRIERS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ['• Marina Barrage (Singapore)', '• Thames Barrier (London)', '• Maeslantkering (Netherlands)', '✓ Instant dense-city safety', '✗ Costly; deflects erosion!'].forEach((s, i) =>
    T(hardP, -306, -68 + i * 32, s, { size: 15.5, weight: i >= 3 ? 800 : 700, fill: i === 3 ? '#56D69B' : i === 4 ? '#FCA5A5' : '#FFFFFF', font: FB }));

  E('rect', { x: 12, y: -140, width: 310, height: 222, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: GEO9.gold, 'stroke-width': 2.5 }, hardP);
  T(hardP, 167, -108, 'POLDERS (DIKES + PUMPS)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Polder mini cross-section
  E('rect', { x: 28, y: -62, width: 78, height: 54, fill: 'rgba(56,189,248,0.55)' }, hardP);
  E('polygon', { points: '104,-8 116,-78 142,-78 156,-8', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, hardP);
  E('rect', { x: 156, y: -26, width: 148, height: 18, fill: '#15803D' }, hardP);
  T(hardP, 67, -30, 'Sea', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hardP, 130, -34, 'Dike', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hardP, 230, -40, 'Low land + pump', { size: 13.5, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  T(hardP, 167, 24, '• Netherlands (~⅓ below sea)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hardP, 167, 50, '  + “Room for the River”', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(hardP, 167, 74, '• Singapore: Pulau Tekong!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -322, y: 100, width: 644, height: 88, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2 }, hardP);
  T(hardP, 0, 132, 'Evaluation: High upfront protection for cities, BUT very expensive to raise,', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hardP, 0, 162, 'disrupts habitats, and can deflect wave erosion onto neighbouring coasts!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 3. Soft Engineering & Managed Retreat ('soft') */
  const softP = ep6Panel(d.fg, 710, 444, 'SOFT ENGINEERING: MANGROVES & MANAGED RETREAT', GEO9.emerald);
  E('rect', { x: -322, y: -140, width: 390, height: 326, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, softP);
  T(softP, -127, -108, 'MANGROVE RESTORATION', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const winPill = ep6Pill(softP, '★ WIN–WIN: ADAPTATION + MITIGATION', { size: 14.5, fill: '#15803D', stroke: '#FFE45C' }); tr(winPill, -127, -64);
  ['• Roots absorb 50–70% of wave energy!', '• Trap sediment to build land upward', '• Create fish nurseries & biodiversity', '• Store “blue carbon” in wet mud', '✗ Needs coastal space & years to grow'].forEach((s, i) =>
    T(softP, -306, -12 + i * 36, s, { size: 16, weight: i === 0 || i === 3 ? 800 : 700, fill: i === 4 ? '#FCA5A5' : '#FFFFFF', font: FB }));

  E('rect', { x: 84, y: -140, width: 238, height: 326, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, softP);
  T(softP, 203, -108, 'MANAGED RETREAT', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(softP, 203, -72, '& RAISED LAND', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Elevated island sketch
  E('rect', { x: 106, y: 18, width: 194, height: 42, fill: 'rgba(56,189,248,0.45)' }, softP);
  E('path', { d: 'M126,34 L142,-14 L264,-14 L280,34 Z', fill: '#D97706', stroke: '#FDE68A', 'stroke-width': 2 }, softP);
  T(softP, 203, 14, '+2 m raised!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(softP, 203, 94, 'Hulhumalé (Maldives)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(softP, 203, 122, 'Artificial ground ~2 m', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(softP, 203, 148, 'above sea level!', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* 4. SHOWPIECE: Hybrid Coastal Defence Cross-Section ('hybrid') */
  const hybP = ep6Panel(d.fg, 710, 444, 'HYBRID DEFENCE: MANGROVES IN FRONT OF A DIKE', GEO9.teal);
  // Sky & water backdrop inside panel
  E('rect', { x: -322, y: -136, width: 644, height: 248, rx: 14, fill: '#0B2942', stroke: '#38BDF8', 'stroke-width': 2 }, hybP);
  // Rising sea left + animated damping waves
  E('rect', { x: -320, y: 12, width: 320, height: 98, fill: 'rgba(14,165,233,0.40)' }, hybP);
  const hybWaves = ep6Waves(hybP, 310, 16, '#38BDF8'); tr(hybWaves, -318, 16);
  // Mangroves zone
  const mTrees = [-108, -72, -38].map(x => { const mt = ep6Tree(hybP, 0.92, '#10B981'); tr(mt, x, 14); return mt; });
  E('path', { d: 'M-126,34 L-114,56 M-104,34 L-100,58 M-80,34 L-72,58 M-52,34 L-44,58 M-30,34 L-22,56', stroke: '#92400E', 'stroke-width': 3.5 }, hybP);
  // Shorter Concrete Dike behind mangroves
  E('polygon', { points: '-8,110 8,-24 44,-24 64,110', fill: '#64748B', stroke: '#E2E8F0', 'stroke-width': 2.5 }, hybP);
  T(hybP, 26, 46, 'Dike', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Protected city & park right
  E('rect', { x: 64, y: 50, width: 256, height: 60, fill: '#1E293B' }, hybP);
  E('rect', { x: 78, y: 38, width: 84, height: 14, rx: 4, fill: '#22C55E' }, hybP);
  E('rect', { x: 184, y: -22, width: 48, height: 72, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, hybP);
  E('rect', { x: 244, y: -42, width: 52, height: 92, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, hybP);
  // Top callout badges
  T(hybP, -238, -104, 'Storm Waves →', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(hybP, -72, -106, 'Mangroves cut', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hybP, -72, -84, '50–70% energy!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hybP, 200, -106, 'Shorter, cheaper dike', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hybP, 200, -84, '+ Safe City!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -322, y: 128, width: 644, height: 64, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: GEO9.good, 'stroke-width': 2.5 }, hybP);
  T(hybP, 0, 166, 'Hybrid = Soft mangroves + Hard dike → cheaper, longer-lasting + blue carbon!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. Farm & Water Adaptation ('farm') */
  const farmP = ep6Panel(d.fg, 710, 444, 'AGRICULTURAL & WATER ADAPTATION', GEO9.emerald);
  E('rect', { x: -322, y: -140, width: 310, height: 326, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: GEO9.gold, 'stroke-width': 2.5 }, farmP);
  T(farmP, -167, -108, 'CLIMATE-SMART CROPS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(farmP, -167, -56, 'Drought-Tolerant', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(farmP, -167, -28, 'Maize & millet in the Sahel', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: -292, y1: 12, x2: -42, y2: 12, stroke: 'rgba(255,255,255,0.15)', 'stroke-width': 2 }, farmP);
  T(farmP, -167, 56, 'Salt-Tolerant', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(farmP, -167, 84, 'Coastal rice in Bangladesh', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(farmP, -167, 144, 'GM & selectively bred varieties', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 12, y: -140, width: 310, height: 326, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: GEO9.sky, 'stroke-width': 2.5 }, farmP);
  T(farmP, 167, -108, 'DRIP IRRIGATION & WATER', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Animated drip pipe
  E('rect', { x: 46, y: -62, width: 242, height: 12, rx: 6, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, farmP);
  const drops = [86, 167, 248].map(x => E('circle', { cx: x, cy: -42, r: 5.5, fill: '#38BDF8' }, farmP));
  E('rect', { x: 46, y: 12, width: 242, height: 14, rx: 4, fill: '#78350F' }, farmP);
  T(farmP, 167, 58, 'Cuts water use 50–70%!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(farmP, 167, 94, 'Pipes water straight to roots', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(farmP, 167, 134, '+ Rainwater · NEWater ·', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(farmP, 167, 160, 'Desalination in cities!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. Worked Example 2: Drip Irrigation ('dripcalc') */
  const dripP = geo9Steps(d.fg, 'WORKED EXAMPLE: SAHEL DRIP IRRIGATION', [
    ['BEFORE', 'Flood channels: **12,000 litres/day**'],
    ['SAVED', '**60%** × 12,000 = **7,200 litres/day saved**'],
    ['NEW USE', '12,000 − 7,200 = **4,800 litres/day**'],
    ['CHECK', 'Remaining **40%** × 12,000 = **4,800 L/day**!'],
  ], { w: 720, stroke: GEO9.sky });

  /* 7. Bangladesh Early-Warning Systems ('warn') */
  const warnP = ep6Panel(d.fg, 710, 444, 'BANGLADESH: EARLY-WARNING CYCLONE REVOLUTION', GEO9.gold);
  // Dramatic bar comparison
  T(warnP, -298, -104, '1970 Cyclone Bhola:', { size: 18, weight: 800, fill: '#FCA5A5' });
  const b1970 = ep6Bar(warnP, 580, 32, GEO9.bad); tr(b1970, -298, -92);
  T(warnP, 266, -70, '300,000+ deaths!', { size: 17, weight: 800, anchor: 'end', fill: '#FFFFFF' });

  T(warnP, -298, -16, 'Modern Comparable Cyclones:', { size: 18, weight: 800, fill: '#56D69B' });
  const bMod = ep6Bar(warnP, 580, 32, GEO9.good); tr(bMod, -298, -4);
  T(warnP, -220, 18, 'Under 100 deaths!', { size: 17, weight: 800, fill: '#FFE45C' });

  E('rect', { x: -316, y: 58, width: 632, height: 126, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, warnP);
  T(warnP, 0, 92, 'HOW LOW-COST ADAPTATION SAVED LIVES:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(warnP, 0, 126, '• Satellites, weather radar & rapid SMS alerts', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(warnP, 0, 158, '• Elevated concrete shelters + 76,000 trained community volunteers!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 8. Sponge Cities & Urban Cooling ('sponge') */
  const spgP = ep6Panel(d.fg, 710, 444, 'SPONGE CITIES & URBAN COOLING', GEO9.teal);
  E('rect', { x: -322, y: -140, width: 310, height: 326, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: GEO9.teal, 'stroke-width': 2.5 }, spgP);
  T(spgP, -167, -108, 'SPONGE CITIES', { size: 19, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  ['• Permeable pavements', '• Rain gardens & bioswales', '• Retention parks absorb rain', 'Bishan–Ang Mo Kio Park:', '2.7 km concrete canal → river', '+40% flood storage capacity!'].forEach((s, i) =>
    T(spgP, -306, -64 + i * 36, s, { size: i >= 3 ? 15.5 : 16, weight: i >= 3 ? 800 : 700, fill: i === 3 ? '#FFE45C' : i === 5 ? '#56D69B' : '#FFFFFF', font: FB }));

  E('rect', { x: 12, y: -140, width: 310, height: 326, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: GEO9.gold, 'stroke-width': 2.5 }, spgP);
  T(spgP, 167, -108, 'URBAN COOLING', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ['• Street shade trees (win–win!)', '• Reflective white roofs', '  (raises urban albedo!)', '• Vertical green facades', '• Breezy wind corridors', 'Cuts Heat Island by 2–4 °C!'].forEach((s, i) =>
    T(spgP, 28, -64 + i * 36, s, { size: 15.5, weight: i === 5 ? 800 : 700, fill: i === 5 ? '#56D69B' : '#FFFFFF', font: FB }));

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('hard') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('soft') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('hybrid') - 0.05, { set: 'stage', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('farm') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('dripcalc') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('warn') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('sponge') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } });

  d.pop(lockP, at('locked') + 0.05, end('locked') + 0.2, 775, 385);
  d.pop(hardP, at('hard') + 0.05, end('hard') + 0.2, 775, 385);
  d.pop(softP, at('soft') + 0.05, end('soft') + 0.2, 775, 385);
  d.pop(hybP, at('hybrid') + 0.05, end('hybrid') + 0.2, 775, 385);
  d.pop(farmP, at('farm') + 0.05, end('farm') + 0.2, 775, 385);
  d.pop(dripP, at('dripcalc') + 0.05, end('dripcalc') + 0.2, 775, 385);
  d.pop(warnP, at('warn') + 0.05, end('warn') + 0.2, 775, 385);
  d.pop(spgP, at('sponge') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    lagBar.set(0.88 * P(t, mid('locked', 0.22), 0.7, easeOut));
    // Hybrid waves damped by 60% as they cross mangroves!
    hybWaves.upd(t, 0.28);
    // Drip irrigation falling droplets
    drops.forEach((dr, i) => {
      const f = ((t * 1.1) + i * 0.33) % 1;
      attr(dr, 'cy', lerp(-46, 10, f));
      dr.style.opacity = Math.sin(f * Math.PI).toFixed(3);
    });
    // Drip calc cascade
    dripP.step(P(t, mid('dripcalc', 0.06), 0.2, linear) + P(t, mid('dripcalc', 0.32), 0.2, linear) + P(t, mid('dripcalc', 0.58), 0.2, linear) + P(t, mid('dripcalc', 0.80), 0.2, linear));
    // Bangladesh bar comparison
    b1970.set(0.96 * P(t, mid('warn', 0.20), 0.5, easeOut));
    bMod.set(0.06 * P(t, mid('warn', 0.55), 0.4, easeOut));
  };
});
