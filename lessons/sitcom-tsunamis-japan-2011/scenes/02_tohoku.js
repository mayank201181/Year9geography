/* Scene 2: Japan 2011 (Tohoku): tectonic cause & primary impacts.
   Discovery puzzle (Tokyo skyscrapers swayed safely; >90% drowned) ->
   SHOWPIECE Japan Trench subduction margin (11 March 2011, 14:46, Pacific under Okhotsk/Eurasian, 500 km rupture 70-130 km E of Sendai) ->
   M9.0 uplift (7-10 m seafloor snap up, 1 m eastern Honshu subsidence) ->
   Primary impacts dashboard (~18,500 dead/missing, 6,000+ injured, 120,000+ buildings destroyed, Minamisanriku & Rikuzentakata) ->
   Flat Sendai plain surge (10-15 m, 10 km inland, Sendai Airport submerged) ->
   SHOWPIECE narrow V-shaped Sanriku bays (rias like Miyako funnelling waves to 38-40.5 m over 10 m seawalls) ->
   1,000-year geological sand-layer blind spot (built for M8, hit by rare M9). */
scene('tohoku', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. Discovery Puzzle ('puzzle') */
  const puzP = ep4Panel(d.fg, 710, 424, 'JAPAN 2011 PUZZLE: BUILDINGS STOOD — WHY ~18,500 DIED?', GEO9.gold);
  // Left: Swaying Tokyo towers
  E('rect', { x: -320, y: -124, width: 298, height: 266, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, puzP);
  T(puzP, -171, -90, 'M9.0 SHAKING: SURVIVED', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tA = ep4Skyscraper(puzP, 50, 124, '#1E3A5F'); tr(tA, -214, 72);
  const tB = ep4Skyscraper(puzP, 46, 104, '#334155'); tr(tB, -126, 72);
  E('line', { x1: -294, y1: 72, x2: -46, y2: 72, stroke: '#94A3B8', 'stroke-width': 3 }, puzP);
  T(puzP, -171, 104, 'Strict aseismic skyscrapers', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(puzP, -171, 128, 'swayed safely without falling!', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Giant tsunami drowning stat
  E('rect', { x: 22, y: -124, width: 298, height: 266, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2.5 }, puzP);
  T(puzP, 171, -90, 'THE REAL KILLER: TSUNAMI', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(puzP, 171, -2, '>90%', { size: 74, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 171, 42, 'OF ~18,500 DEATHS', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(puzP, 171, 82, 'caused by DROWNING in', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(puzP, 171, 108, '15–40 m waves overtopping', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(puzP, 171, 132, '10-metre seawalls!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2-3. SHOWPIECE: Japan Trench Subduction & M9.0 Uplift ('cause' & 'uplift') */
  const causeP = ep4Panel(d.fg, 718, 452, '11 MARCH 2011 · 14:46 · JAPAN TRENCH MEGATHRUST (M9.0)', GEO9.bad);
  // Ocean on right (Pacific Plate subducting westward -> left!)
  E('rect', { x: -326, y: -136, width: 652, height: 176, rx: 10, fill: '#0C4A6E' }, causeP);
  E('rect', { x: -326, y: 40, width: 652, height: 126, rx: 8, fill: 'rgba(185,28,28,0.34)', stroke: '#F97316', 'stroke-width': 2 }, causeP);
  // Overriding Okhotsk / Honshu plate on left
  const honshuG = G(causeP);
  E('path', { d: 'M-326,-48 L-156,-48 L-112,-84 L-40,-42 L68,26 L68,68 L-326,68 Z', fill: '#B45309', stroke: '#F5B731', 'stroke-width': 2.5 }, honshuG);
  T(honshuG, -214, -18, 'Okhotsk Microplate', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(honshuG, -214, 4, '(N. American / Eurasian)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(honshuG, -152, -94, 'Honshu / Sendai', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Subducting Pacific Plate diving westward from right to left
  E('path', { d: 'M326,24 L74,24 L-96,158 L-40,164 L96,58 L326,58 Z', fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, causeP);
  arrow(causeP, 294, 42, 168, 42, { color: '#FFFFFF', width: 5, head: 13 });
  T(causeP, 224, 12, 'Pacific Plate (~8–9 cm/yr)', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(causeP, 136, -24, 'Japan Trench', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Rupture zone quake rings
  const jpRings = ep4QuakeRings(causeP, '#FF6B6B', 42); tr(jpRings, 26, 38);
  // Uplift arrow & subsidence arrow (animate on 'uplift')
  const upG = G(causeP);
  arrow(upG, 36, 16, 36, -82, { color: '#FFE45C', width: 7, head: 16 });
  T(upG, 184, -92, 'Seafloor snapped UP 7–10 m!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(upG, -228, -86, -228, -54, { color: '#FCA5A5', width: 5, head: 12 });
  T(upG, -226, -102, 'Coast sank ~1 m ↓', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Bottom dynamic summary strip
  E('rect', { x: -326, y: 172, width: 652, height: 38, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: GEO9.gold, 'stroke-width': 2 }, causeP);
  const causeFoot = T(causeP, 0, 197, '~500 km shallow rupture (24–30 km deep), 70–130 km east of Sendai!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Primary Impacts Dashboard ('primary') */
  const primP = ep4Panel(d.fg, 710, 428, 'PRIMARY IMPACTS (WAVES ARRIVED IN 15–30 MINUTES)', GEO9.bad);
  const pTiles = [
    { x: -162, y: -56, big: '~18,500', sub: 'Dead or missing', det: '(~15,900 dead · ~2,500 missing)', col: GEO9.bad },
    { x: 162,  y: -56, big: '6,000+',  sub: 'People injured', det: '>90% died by tsunami drowning', col: GEO9.gold },
    { x: -162, y: 104, big: '120,000+', sub: 'Buildings destroyed', det: '(1 million+ buildings damaged)', col: GEO9.sky },
    { x: 162,  y: 104, big: 'TOWNS WIPED', sub: 'Minamisanriku &', det: 'Rikuzentakata flattened!', col: '#F97316' },
  ];
  const pTileGs = pTiles.map(ti => {
    const g = G(primP);
    E('rect', { x: ti.x - 150, y: ti.y - 68, width: 300, height: 142, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: ti.col, 'stroke-width': 2.8 }, g);
    T(g, ti.x, ti.y - 16, ti.big, { size: 32, weight: 800, anchor: 'middle', fill: ti.col });
    T(g, ti.x, ti.y + 18, ti.sub, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, ti.x, ti.y + 46, ti.det, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  /* 5. Flat Sendai Plain Surge ('sendai') */
  const sendP = ep4Panel(d.fg, 710, 420, 'FLAT SENDAI PLAIN: 10–15 m SURGE REACHES 10 km INLAND', GEO9.sky);
  E('rect', { x: -316, y: -120, width: 632, height: 224, rx: 14, fill: '#0F172A', stroke: GEO9.sky, 'stroke-width': 2.5 }, sendP);
  // Flat coastal plain + Sendai Airport runway
  E('rect', { x: -120, y: 34, width: 436, height: 70, fill: '#334155' }, sendP);
  E('line', { x1: 60, y1: 52, x2: 280, y2: 52, stroke: '#F8FAFC', 'stroke-width': 5, 'stroke-dasharray': '18 12' }, sendP);
  T(sendP, 175, 22, 'SENDAI AIRPORT (Submerged!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated inland surge wall
  const sendSurge = E('path', { d: 'M-316,-30 L-100,-30 Q-60,-28 -44,34 L-316,34 Z', fill: 'rgba(56,189,248,0.72)', stroke: '#7DD3FC', 'stroke-width': 3 }, sendP);
  // 10 km ruler
  arrow(sendP, -110, -78, 286, -78, { color: '#FFE45C', width: 5, head: 13 });
  T(sendP, 88, -92, 'UP TO 10 km INLAND · 10–15 m HIGH', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -316, y: 122, width: 632, height: 64, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: GEO9.bad, 'stroke-width': 2 }, sendP);
  T(sendP, 0, 161, 'Roads, railways, ports, farmland, and Sendai Airport swept underwater!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 6. SHOWPIECE: Narrow V-Shaped Sanriku Bays / Rias ('rias') */
  const riaP = ep4Panel(d.fg, 718, 444, 'WHY SANRIKU REACHED 38–40.5 m: V-SHAPED BAYS (RIAS)', GEO9.gold);
  // Left: Wide open Sendai coast (10-15 m)
  E('rect', { x: -324, y: -126, width: 300, height: 266, rx: 14, fill: '#0C4A6E', stroke: GEO9.sky, 'stroke-width': 2.5 }, riaP);
  T(riaP, -174, -92, 'WIDE FLAT SENDAI COAST', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: -78, y: -64, width: 46, height: 158, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, riaP);
  arrow(riaP, -286, -24, -104, -24, { color: '#7DD3FC', width: 5, head: 12 });
  arrow(riaP, -286, 16, -104, 16, { color: '#7DD3FC', width: 5, head: 12 });
  arrow(riaP, -286, 56, -104, 56, { color: '#7DD3FC', width: 5, head: 12 });
  T(riaP, -174, 122, 'Energy spreads wide → 10–15 m', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Right: Narrow V-shaped Sanriku Ria (Miyako) funnelling to 40 m!
  E('rect', { x: 24, y: -126, width: 300, height: 266, rx: 14, fill: '#0C4A6E', stroke: GEO9.bad, 'stroke-width': 2.5 }, riaP);
  T(riaP, 174, -92, 'SANRIKU V-BAY (MIYAKO)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Steep V-shaped valley walls
  E('polygon', { points: '94,-64 316,-64 316,0 246,8', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, riaP);
  E('polygon', { points: '94,94 316,94 316,30 246,22', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, riaP);
  // Converging arrows squeezing into apex
  const rArr1 = arrow(riaP, 54, -36, 224, 6, { color: '#FFE45C', width: 5, head: 12 });
  const rArr2 = arrow(riaP, 54, 15, 232, 15, { color: '#EF4444', width: 6, head: 14 });
  const rArr3 = arrow(riaP, 54, 66, 224, 24, { color: '#FFE45C', width: 5, head: 12 });
  const riaBurst = ep4QuakeRings(riaP, '#FFE45C', 32); tr(riaBurst, 248, 15);
  T(riaP, 174, 122, 'Funnelled sideways → 38–40.5 m!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -324, y: 156, width: 648, height: 48, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: GEO9.bad, 'stroke-width': 2 }, riaP);
  T(riaP, 0, 187, 'Funnelling compressed water sideways & vertically — overtopping 10 m seawalls!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 7. 1,000-Year Geological Blind Spot ('blindspot') */
  const blP = geo9Card(d.fg,
    '**WHY WORLD-CLASS 6–10 m SEAWALLS STILL FAILED:**\n•  Engineers built for recent historical averages (**M8** quakes → **6–10 m**)\n•  Coastal eastern Honshu sank **~1 m**, lowering walls right before impact\n•  Geological **sand layers** proved rare **M9 megathrusts** strike Tōhoku roughly once every **1,000 years**!',
    { w: 712, size: 22.5, stroke: GEO9.gold, tab: 'GEOLOGICAL BLIND SPOT', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('cause') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('uplift') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('primary') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'sad' } } })
    .shot(at('sendai') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('rias') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('blindspot') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(causeP, at('cause') + 0.05, end('uplift') + 0.2, 775, 385);
  d.pop(primP, at('primary') + 0.05, end('primary') + 0.2, 775, 385);
  d.pop(sendP, at('sendai') + 0.05, end('sendai') + 0.2, 775, 385);
  d.pop(riaP, at('rias') + 0.05, end('rias') + 0.2, 775, 385);
  d.pop(blP, at('blindspot') + 0.05, Infinity, 775, 385);
  d.shake(at('uplift') + 0.1, 8);

  return t => {
    d.upd(t);
    tA.sway(t, 5);
    tB.sway(t + 0.6, 4.2);
    // Japan Trench cause -> uplift beat
    if (t >= at('cause') && t <= end('uplift') + 0.3) {
      jpRings.upd(t, 0.85);
      const onUp = t >= at('uplift');
      const upP = P(t, at('uplift') + 0.08, 0.45, pop);
      op(upG, upP);
      tr(honshuG, 0, onUp ? 8 * clamp(upP) : 0);
      setText(causeFoot, onUp
        ? 'M9.0! Seafloor snapped UP 7–10 m · Coastal eastern Honshu sank ~1 m!'
        : '~500 km shallow rupture (24–30 km deep), 70–130 km east of Sendai!');
    }
    // Primary 4 tiles pop in sequence
    if (t >= at('primary') && t <= end('primary') + 0.3) {
      pTileGs.forEach((g, i) => op(g, P(t, mid('primary', 0.08 + i * 0.2), 0.25, pop)));
    }
    // Sendai surge slides inland toward Sendai Airport
    if (t >= at('sendai') && t <= end('sendai') + 0.3) {
      const sp = P(t, mid('sendai', 0.12), 1.6, easeOut);
      const xEdge = lerp(-120, 235, sp);
      attr(sendSurge, 'd', `M-316,-30 L${(xEdge - 40).toFixed(1)},-30 Q${xEdge.toFixed(1)},-28 ${(xEdge + 18).toFixed(1)},34 L-316,34 Z`);
    }
    // Sanriku V-bay funnel arrows + burst
    if (t >= at('rias') && t <= end('rias') + 0.3) {
      const rp = P(t, mid('rias', 0.18), 0.6, easeOut);
      rArr1.set(rp); rArr2.set(rp); rArr3.set(rp);
      riaBurst.upd(t, 0.9);
    }
  };
});
