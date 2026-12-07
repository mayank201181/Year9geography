/* Scene 4: Japan 2011: immediate & long-term responses.
   Discovery puzzle (27 Shinkansen bullet trains at 270 km/h -> 0 deaths!) ->
   SHOWPIECE animated P-wave vs S-wave rail-braking race (P-waves 6-8 km/s -> light-speed radio/fibre alert -> JMA SMS & UrEDAS brakes beat S-waves 3.5-4.5 km/s by 15-60 s) ->
   Community drills ("Miracle of Kamaishi" 99.8% of ~3,000 pupils + ancient carved tsunami stone quote) ->
   Immediate search, rescue & containment (100,000 SDF troops in 48 h, 20+ nations, 2,000+ shelters, Fukushima seawater cooling) ->
   Long-term 14 m seawalls (~400 km, 12.5-14.7 m) + balanced PRO vs CON evaluation ->
   Hillside relocation & land-use zoning (Rikuzentakata, Minamisanriku, +10 m ground, red-zone housing ban) ->
   SHOWPIECE S-net seafloor fibre observatory (150+ gauges, 5,500 km cable fixing 3-6 m underestimate) + nuclear/renewables/LNG trade-off ->
   Time-horizon sorter (Immediate vs Long-term). */
scene('responses', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Shinkansen Discovery Puzzle ('puzzle') */
  const puzP = ep4Panel(d.fg, 710, 412, 'RESPONSE PUZZLE: 27 BULLET TRAINS AT 270 km/h', GEO9.gold);
  E('rect', { x: -316, y: -116, width: 632, height: 152, rx: 14, fill: '#0F172A', stroke: GEO9.sky, 'stroke-width': 2.5 }, puzP);
  // Railway track
  E('line', { x1: -296, y1: -10, x2: 296, y2: -10, stroke: '#94A3B8', 'stroke-width': 6 }, puzP);
  const trPuz = ep4Train(puzP, 156); tr(trPuz, -130, -24);
  T(puzP, 0, -76, '11 March 2011 · 14:46 · 27 Shinkansen at up to 270 km/h', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Big ZERO DEATHS badge
  const zeroBox = G(puzP);
  E('rect', { x: -240, y: 58, width: 480, height: 118, rx: 16, fill: 'rgba(34,197,94,0.18)', stroke: GEO9.good, 'stroke-width': 3.5 }, zeroBox);
  T(zeroBox, 0, 114, 'ZERO PASSENGER DEATHS!', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(zeroBox, 0, 152, 'Not a single derailment during an M9.0 earthquake!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2. SHOWPIECE: P-Wave vs S-Wave Braking Race ('pwaves') */
  const pwP = ep4Panel(d.fg, 718, 444, 'IMMEDIATE: P-WAVE EARLY WARNING & SHINKANSEN BRAKING', GEO9.teal);
  E('rect', { x: -326, y: -132, width: 652, height: 248, rx: 12, fill: '#0F172A', stroke: GEO9.teal, 'stroke-width': 2 }, pwP);
  // Epicentre on left, coastal sensor middle, Shinkansen on right
  const epDot = ep4QuakeRings(pwP, '#FF6B6B', 34); tr(epDot, -264, -18);
  T(pwP, -264, 48, 'Epicentre', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Coastal sensor tower
  E('rect', { x: -64, y: -50, width: 20, height: 74, rx: 4, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, pwP);
  T(pwP, -54, 48, 'Coastal Sensor', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // P-wave fast bar vs S-wave slower bar
  const pBar = E('rect', { x: -242, y: -44, width: 0, height: 14, rx: 7, fill: '#56D69B' }, pwP);
  const sBar = E('rect', { x: -242, y: -12, width: 0, height: 14, rx: 7, fill: '#EF4444' }, pwP);
  T(pwP, -162, -54, 'Fast P-waves (~6–8 km/s)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(pwP, -168, 22, 'Slow S-waves (~3.5–4.5)', { size: 13, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Light-speed electronic signal line to Shinkansen + SMS
  const sigLine = E('path', { d: 'M-42,-34 L168,-34', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-dasharray': '10 6', pathLength: 1 }, pwP);
  T(pwP, 64, -50, 'Radio/Fibre (~300,000 km/s)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(pwP, 64, -8, '15–60 s warning!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Shinkansen stopping on right
  E('line', { x1: 112, y1: 18, x2: 304, y2: 18, stroke: '#94A3B8', 'stroke-width': 4 }, pwP);
  const trStop = ep4Train(pwP, 118); tr(trStop, 212, 6);
  const brakeTag = G(pwP);
  E('rect', { x: 142, y: -112, width: 158, height: 42, rx: 10, fill: 'rgba(34,197,94,0.9)', stroke: '#FFFFFF', 'stroke-width': 2 }, brakeTag);
  T(brakeTag, 221, -85, 'AUTO-BRAKED ✓', { size: 16.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(pwP, 0, 92, 'JMA broadcast instant SMS, TV & coastal sirens · UrEDAS halted all 27 trains!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Bottom legend
  E('rect', { x: -326, y: 134, width: 652, height: 64, rx: 12, fill: 'rgba(20,184,166,0.16)', stroke: GEO9.teal, 'stroke-width': 2 }, pwP);
  T(pwP, 0, 173, 'Electronic signals travel near light speed — beating destructive S-waves!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. Miracle of Kamaishi & Ancient Tsunami Stones ('kamaishi') */
  const kamP = ep4Panel(d.fg, 710, 424, 'COMMUNITY DRILLS & CENTURIES-OLD TSUNAMI STONES', GEO9.emerald);
  // Left: Miracle of Kamaishi
  E('rect', { x: -320, y: -124, width: 302, height: 294, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, kamP);
  T(kamP, -169, -88, '“MIRACLE OF KAMAISHI”', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kamP, -169, -14, '99.8%', { size: 60, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kamP, -169, 26, 'of ~3,000 pupils survived!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kamP, -169, 68, 'Annual drills taught older kids\nto lead younger pupils uphill\nimmediately — even when\ntheir schools were flattened!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });

  // Right: Ancient carved stone tablet
  E('rect', { x: 18, y: -124, width: 302, height: 294, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: GEO9.gold, 'stroke-width': 2.5 }, kamP);
  T(kamP, 169, -88, 'ANCIENT TSUNAMI STONES', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M108,58 L116,-54 Q169,-68 222,-54 L230,58 Z', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 3 }, kamP);
  T(kamP, 169, -22, '“Do not build\nyour homes\nbelow this point!”', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB, lh: 20 });
  T(kamP, 169, 98, 'Hillside villages that obeyed\nthe ancient carved warnings\nsurvived 2011 unscathed!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  /* 4. Immediate Rescue & Containment ('rescue') */
  const resP = ep4Panel(d.fg, 710, 424, 'IMMEDIATE RESPONSES (SECONDS TO WEEKS)', GEO9.bad);
  const rCards = [
    { x: -162, y: -56, big: '100,000', sub: 'SDF Troops', det: 'Deployed within 48 hours', col: GEO9.gold },
    { x: 162,  y: -56, big: '20+ Nations', sub: 'Rescue Aid', det: 'UK · USA · China · Singapore', col: GEO9.sky },
    { x: -162, y: 102, big: '2,000+', sub: 'Heated Shelters', det: 'Food, blankets & medical teams', col: GEO9.good },
    { x: 162,  y: 102, big: '20 km Zone', sub: 'Fukushima Cooling', det: 'Crews pumped seawater onto cores', col: GEO9.bad },
  ];
  const rCardGs = rCards.map(c => {
    const g = G(resP);
    E('rect', { x: c.x - 150, y: c.y - 66, width: 300, height: 138, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: c.col, 'stroke-width': 2.8 }, g);
    T(g, c.x, c.y - 16, c.big, { size: 32, weight: 800, anchor: 'middle', fill: c.col });
    T(g, c.x, c.y + 18, c.sub, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, c.x, c.y + 46, c.det, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  /* 5. Long-Term: 14 m Seawalls Balanced Evaluation ('seawalls') */
  const wallP = ep4Panel(d.fg, 716, 434, 'LONG-TERM: ~400 km OF TALLER SEAWALLS (12.5–14.7 m)', GEO9.gold);
  T(wallP, 0, -130, '+ Coastal pine forests & elevated coastal highways as 2nd-line flood barriers', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // PRO box
  E('rect', { x: -324, y: -108, width: 308, height: 274, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: GEO9.good, 'stroke-width': 2.8 }, wallP);
  T(wallP, -170, -72, '✓  ARGUMENTS FOR', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(wallP, -170, -24, '•  Completely blocks frequent\n   moderate tsunamis', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
  T(wallP, -170, 56, '•  Buys vital extra evacuation\n   minutes even during extreme\n   megathrust surges', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 24 });

  // CON box
  E('rect', { x: 16, y: -108, width: 308, height: 274, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: GEO9.bad, 'stroke-width': 2.8 }, wallP);
  T(wallP, 170, -72, '✗  CRITICISMS AGAINST', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wallP, 170, -24, '•  Extraordinarily expensive\n   (tens of billions of dollars)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
  T(wallP, 170, 44, '•  Blocks ocean views — harms\n   fisheries, ecosystems & tourism', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 24 });
  T(wallP, 170, 114, '•  Risks FALSE SECURITY if a\n   25–40 m wave overtops it!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 24 });

  /* 6. Hillside Relocation & Land-Use Zoning ('relocate') */
  const relP = ep4Panel(d.fg, 710, 424, 'LONG-TERM: RELOCATING TOWNS ONTO HIGHER GROUND', GEO9.good);
  // Cutaway showing low red zone (ports/parks) vs safe hillside terrace (homes!)
  E('rect', { x: -316, y: -120, width: 632, height: 224, rx: 14, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2 }, relP);
  // Sea on left, flat red zone middle, raised terrace + hillside right
  E('path', { d: 'M-316,104 L-168,104 L-168,54 L60,54 L140,-24 L316,-24 L316,104 Z', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, relP);
  // Red zone highlight
  E('rect', { x: -164, y: 12, width: 218, height: 42, fill: 'rgba(239,68,68,0.28)', stroke: GEO9.bad, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, relP);
  T(relP, -55, 38, 'RED ZONE: Parks & Ports', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(relP, -55, -10, 'NO HOUSES ALLOWED ✗', { size: 16, weight: 800, anchor: 'middle', fill: '#EF4444' });
  // Safe hillside homes
  const rh1 = ep4House(relP, 34, 28, '#56D69B'); tr(rh1, 186, -24);
  const rh2 = ep4House(relP, 34, 28, '#FFE45C'); tr(rh2, 236, -24);
  const rh3 = ep4House(relP, 34, 28, '#7DD3FC'); tr(rh3, 286, -24);
  T(relP, 234, -84, 'SAFE HILLSIDE HOMES ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(relP, 48, 28, 138, -42, { color: '#56D69B', width: 6, head: 14 });
  E('rect', { x: -316, y: 120, width: 632, height: 64, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: GEO9.good, 'stroke-width': 2 }, relP);
  T(relP, 0, 159, 'Rikuzentakata & Minamisanriku raised ground 10+ m & moved homes uphill!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 7. SHOWPIECE: S-net Seafloor Observatory & Energy Overhaul ('snet') */
  const snetP = ep4Panel(d.fg, 718, 444, 'LONG-TERM: S-NET SEAFLOOR SENSORS & ENERGY SHIFT', GEO9.sky);
  // Ocean cutaway with glowing fibre-optic seafloor cable & pressure nodes
  E('rect', { x: -324, y: -128, width: 648, height: 174, rx: 14, fill: '#082F49', stroke: GEO9.sky, 'stroke-width': 2.5 }, snetP);
  E('path', { d: 'M-324,18 L324,18 L324,46 L-324,46 Z', fill: '#334155' }, snetP);
  const cable = E('path', { d: 'M-276,18 Q-120,26 40,18 Q180,10 284,18', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, snetP);
  const nodes = [-240, -120, 0, 120, 240].map(x => {
    const g = G(snetP); tr(g, x, 18);
    E('circle', { r: 16, fill: glow('#38BDF8') }, g);
    E('circle', { r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, g);
    return g;
  });
  T(snetP, 0, -92, 'S-NET: 150+ SEAFLOOR PRESSURE GAUGES · 5,500 km FIBRE CABLE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(snetP, 0, -54, 'Measures real-time wave height directly on the Japan Trench —', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(snetP, 0, -28, 'fixing 2011’s initial 3–6 m underestimate for the first 20 minutes!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Energy overhaul bottom box
  E('rect', { x: -324, y: 66, width: 648, height: 132, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, snetP);
  T(snetP, 0, 100, 'NUCLEAR SAFETY OVERHAUL & ENERGY TRADE-OFF', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(snetP, 0, 134, '•  Reactors paused → strict rules (elevated backup diesels, taller walls)', { size: 14.2, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(snetP, 0, 164, '•  Solar & wind grew — yet LNG imports briefly raised bills & CO₂!', { size: 14.2, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 8. Time-Horizon Sorter ('sort') */
  const sortP = geo9Compare(d.fg,
    { title: 'IMMEDIATE (Seconds–Weeks)', col: GEO9.bad,
      body: 'Saving lives & urgent shelter:\n\n•  **P-wave** SMS alerts & **27 Shinkansen** auto-braked\n•  **Kamaishi** uphill drills\n•  **100,000 SDF** troops & aid' },
    { title: 'LONG-TERM (Months–Years)', col: GEO9.good,
      body: 'Rebuilding safer for decades:\n\n•  ~400 km taller **14 m seawalls**\n•  **Hillside relocation** & zoning\n•  **150+ S-net** gauges & energy shift' },
    { w: 720 });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('pwaves') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('kamaishi') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('rescue') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('seawalls') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('relocate') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('snet') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('sort') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(pwP, at('pwaves') + 0.05, end('pwaves') + 0.2, 775, 385);
  d.pop(kamP, at('kamaishi') + 0.05, end('kamaishi') + 0.2, 775, 385);
  d.pop(resP, at('rescue') + 0.05, end('rescue') + 0.2, 775, 385);
  d.pop(wallP, at('seawalls') + 0.05, end('seawalls') + 0.2, 775, 385);
  d.pop(relP, at('relocate') + 0.05, end('relocate') + 0.2, 775, 385);
  d.pop(snetP, at('snet') + 0.05, end('snet') + 0.2, 775, 385);
  d.pop(sortP, at('sort') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // Shinkansen zooms and halts on puzzle
    if (t >= at('puzzle') && t <= end('puzzle') + 0.3) {
      const tp = P(t, at('puzzle') + 0.1, 1.4, easeOut);
      tr(trPuz, lerp(-180, 120, tp), -24);
      op(zeroBox, P(t, mid('puzzle', 0.58), 0.3, pop));
    }
    // P-wave vs S-wave braking race
    if (t >= at('pwaves') && t <= end('pwaves') + 0.3) {
      epDot.upd(t, 0.9);
      const pp = P(t, mid('pwaves', 0.08), 0.9, easeOut);
      const sp = P(t, mid('pwaves', 0.08), 2.2, linear);
      attr(pBar, 'width', 164 * pp);
      attr(sBar, 'width', 164 * clamp(sp * 0.72));
      const sigP = P(t, mid('pwaves', 0.32), 0.35, easeOut);
      sigLine.setAttribute('stroke-dashoffset', (1 - sigP).toFixed(4));
      op(brakeTag, P(t, mid('pwaves', 0.52), 0.28, pop));
    }
    // Rescue cards pop in sequence
    if (t >= at('rescue') && t <= end('rescue') + 0.3) {
      rCardGs.forEach((g, i) => op(g, P(t, mid('rescue', 0.08 + i * 0.19), 0.26, pop)));
    }
    // S-net nodes pulse along cable
    if (t >= at('snet') && t <= end('snet') + 0.3) {
      nodes.forEach((n, i) => tr(n, -240 + i * 120, 18, 0.88 + 0.22 * wave(t, 1.4, i * 0.2)));
    }
  };
});
