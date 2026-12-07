/* Scene 4: Nepal 2015: immediate vs long-term responses.
   SHOWPIECE 3 aid bottlenecks (single-runway Tribhuvan Airport, landslide-cut roads, scarce helicopters) ->
   Immediate SAR (locals, India Operation Maitri, Singapore SCDF Operation Lionheart & SAF) ->
   Immediate Survival & Digital (DEC >£85M, tents/water/hospitals, Facebook Safety Check, OpenStreetMap) ->
   Long-term Build Back Better (NRA codes, >50,000 masons, staged $3,000 grants) ->
   Evaluated staged grants (Advantage vs Drawback) -> Rebuilding schools, Araniko Highway, Durbar Square & Everest trails ->
   LIC recovery challenges (5+ years) -> Monsoon Clock summary. */
scene('respond', S => {
  const { at, end, mid } = S;
  const d = geo9Director(S);

  d.add('room', geo9Room(d.bg));
  d.add('stage', geo9StageBg(d.bg));
  d.who('ryan'); d.who('ms_das'); d.who('plate'); d.who('biome'); d.who('gauge');

  /* 1. SHOWPIECE: Three Geographic Aid Bottlenecks ('bottleneck') */
  const botP = ep2Panel(d.fg, 710, 444, 'WHY REMOTE VILLAGES WAITED OVER A WEEK', GEO9.bad);
  // Left: Congested single runway
  E('rect', { x: -316, y: -124, width: 198, height: 242, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, botP);
  T(botP, -217, -92, '1. SINGLE RUNWAY', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -294, y: -58, width: 154, height: 28, rx: 4, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, botP);
  E('line', { x1: -284, y1: -44, x2: -150, y2: -44, stroke: '#FFFFFF', 'stroke-width': 2, 'stroke-dasharray': '10 8' }, botP);
  const plane1 = E('polygon', { points: '-260,-50 -244,-44 -260,-38', fill: '#FFE45C' }, botP);
  const plane2 = E('polygon', { points: '-218,-50 -202,-44 -218,-38', fill: '#38BDF8' }, botP);
  T(botP, -217, 16, 'Tribhuvan Airport', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(botP, -217, 46, 'Jammed rapidly with', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(botP, -217, 70, 'relief aircraft!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Middle: Landslide-severed mountain roads
  E('rect', { x: -99, y: -124, width: 198, height: 242, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: GEO9.gold, 'stroke-width': 2.5 }, botP);
  T(botP, 0, -92, '2. CUT ROADS', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M-72,-32 Q-20,-62 28,-22 Q54,-6 74,-34', fill: 'none', stroke: '#94A3B8', 'stroke-width': 8, 'stroke-linecap': 'round' }, botP);
  const rockX = cross(botP, 18, '#EF4444'); tr(rockX, 0, -34);
  T(botP, 0, 16, 'Mountain Highways', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(botP, 0, 46, 'Landslides severed', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(botP, 0, 70, 'steep valley roads!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Scarce helicopters & poor weather
  E('rect', { x: 118, y: -124, width: 198, height: 242, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, botP);
  T(botP, 217, -92, '3. SCARCE CHOPPERS', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const heli = G(botP); tr(heli, 217, -40);
  E('line', { x1: -26, y1: -16, x2: 26, y2: -16, stroke: '#FFE45C', 'stroke-width': 3 }, heli);
  E('rect', { x: -16, y: -8, width: 32, height: 18, rx: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, heli);
  E('line', { x1: -28, y1: 0, x2: -16, y2: 0, stroke: '#CBD5E1', 'stroke-width': 3 }, heli);
  T(botP, 217, 16, 'High Altitude', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(botP, 217, 46, 'Too few helicopters', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(botP, 217, 70, '& poor weather!', { size: 15, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });

  E('rect', { x: -316, y: 136, width: 632, height: 54, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: GEO9.gold, 'stroke-width': 2 }, botP);
  T(botP, 0, 170, 'Indian C-17 planes landed in 6 hrs — terrain & bottlenecks slowed remote aid!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. Immediate Responses — SAR ('imm1') */
  const i1P = geo9Steps(d.fg, 'IMMEDIATE (HOURS–WEEKS): SEARCH & RESCUE', [
    ['LOCALS', 'Nepalese residents, army & police dug by hand'],
    ['INDIA', '**Operation Maitri** landed rescue teams in hours'],
    ['SINGAPORE', '**SCDF 55-strong Lionheart** & **SAF** C-130 teams'],
    ['GLOBAL SAR', 'China, UK, USA & Japan: sniffer dogs & cameras'],
  ], { w: 730, stroke: GEO9.bad });

  /* 3. Immediate Responses — Survival & Digital ('imm2') */
  const i2P = geo9Steps(d.fg, 'IMMEDIATE: SHELTER, WATER & DIGITAL MAPS', [
    ['CHARITIES', 'UK **DEC (>£85M)**, Red Cross, Oxfam & UN'],
    ['SURVIVAL', '**Tents**, tarpaulins, clean water & food rations'],
    ['MEDICAL', 'Mobile **field hospitals** before summer monsoon'],
    ['DIGITAL', '**Facebook Safety Check**, Person Finder & **OSM**'],
  ], { w: 730, stroke: GEO9.teal });

  /* 4. Long-Term — Build Back Better ('long1') */
  const l1P = ep2Panel(d.fg, 710, 434, 'LONG-TERM (MONTHS–YEARS): “BUILD BACK BETTER”', GEO9.emerald);
  // 3 staged grant boxes connected by arrows
  const stages = [
    ['STAGE 1', 'Foundation\ninspected ✓', '#38BDF8'],
    ['STAGE 2', 'Reinforced\nwalls ✓', '#F5B731'],
    ['STAGE 3', 'Safe roof\ncompleted ✓', '#56D69B'],
  ];
  const stNodes = stages.map(([st, desc, col], i) => {
    const g = G(l1P), x = -224 + i * 224;
    E('rect', { x: x - 86, y: -116, width: 172, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, x, -82, st, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(g, x, -46, desc, { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', lh: 24, font: FB });
    return g;
  });
  arrow(l1P, -134, -58, -94, -58, { color: '#FFE45C', width: 4, head: 10 });
  arrow(l1P, 90, -58, 130, -58, { color: '#FFE45C', width: 4, head: 10 });

  E('rect', { x: -312, y: 26, width: 624, height: 158, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: GEO9.good, 'stroke-width': 2.5 }, l1P);
  T(l1P, 0, 62, 'National Reconstruction Authority (NRA) Actions:', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(l1P, 0, 98, '•  Stricter seismic building codes enforced nationwide', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(l1P, 0, 130, '•  >50,000 local masons trained in timber-band masonry', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(l1P, 0, 162, '•  ≈ US$3,000 family housing grants paid in 3 inspected stages!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 5. Worked Evaluation: Staged Grants ('eval') */
  const evP = geo9Compare(d.fg,
    { title: 'ADVANTAGE ✓', col: GEO9.good,
      body: 'Inspecting each stage forced builders to add **corner ties** and **timber/concrete bands** — stopping families rebuilding weak mud-brick traps!' },
    { title: 'DRAWBACK ✗', col: GEO9.bad,
      body: 'Waiting for engineers to reach remote Himalayan valleys delayed payouts — leaving families in **iron shelters** through winters & monsoons!' },
    { w: 720 });

  /* 6. Long-Term Infrastructure & Tourism ('long2') */
  const l2P = geo9Steps(d.fg, 'REBUILDING SCHOOLS, ROADS & HERITAGE', [
    ['SERVICES', 'Rebuilt **>7,000 schools**, clinics, water & power'],
    ['HIGHWAYS', 'Repaired **Araniko Highway** linking to China'],
    ['HERITAGE', 'Restored **Durbar Square** & new **Dharahara Tower**'],
    ['TOURISM', 'Reopened **Everest & Annapurna** trekking trails!'],
  ], { w: 730, stroke: GEO9.sky });

  /* 7. LIC Recovery Challenges ('lic') */
  const licC = geo9Card(d.fg,
    '**WHY LIC RECOVERY TOOK 5+ YEARS (~US$4B PLEDGED):**\n•  Rugged **Himalayan terrain** & fierce annual **monsoon rains**\n•  Low **LIC tax revenue** & heavy reliance on foreign donors\n•  Political disputes over a new constitution & slow grant paperwork\n•  Late-2015 **border fuel blockade** halting rebuilding supplies!',
    { w: 710, size: 22, stroke: GEO9.gold, tab: 'LIC CONSTRAINTS', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* 8. Monsoon Clock Test ('clock') */
  const clkC = geo9Compare(d.fg,
    { title: 'IMMEDIATE (DAYS–WEEKS)', col: GEO9.bad,
      body: 'Save lives before the monsoon:\n• **SAR teams & rescue dogs**\n• **Tents, clean water & rations**\n• **Facebook Safety Check**' },
    { title: 'LONG-TERM (YEARS)', col: GEO9.good,
      body: 'Build Back Better resilience:\n• **Seismic building codes**\n• **50,000+ masons trained**\n• **Schools & Durbar Square**' },
    { w: 720 });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('imm1') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('imm2') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('long1') - 0.05, { set: 'stage', cast: { plate: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { set: 'room', cast: { ms_das: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('long2') - 0.05, { set: 'stage', cast: { biome: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('lic') - 0.05, { set: 'stage', cast: { gauge: { x: 195, y: 465, s: 0.95, mood: 'sad' } } })
    .shot(at('clock') - 0.05, { set: 'room', cast: { ryan: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(botP, at('bottleneck') + 0.05, end('bottleneck') + 0.18, 775, 385);
  d.pop(i1P, at('imm1') + 0.05, end('imm1') + 0.18, 775, 385);
  d.pop(i2P, at('imm2') + 0.05, end('imm2') + 0.18, 775, 385);
  d.pop(l1P, at('long1') + 0.05, end('long1') + 0.18, 775, 385);
  d.pop(evP, at('eval') + 0.05, end('eval') + 0.18, 775, 385);
  d.pop(l2P, at('long2') + 0.05, end('long2') + 0.18, 775, 385);
  d.pop(licC, at('lic') + 0.05, end('lic') + 0.18, 775, 380);
  d.pop(clkC, at('clock') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('bottleneck') && t <= end('bottleneck') + 0.3) {
      tr(plane1, Math.sin(t * 2.5) * 8, 0);
      tr(plane2, Math.cos(t * 2.5) * 6, 0);
      tr(heli, 217, -40 + Math.sin(t * 4) * 5);
    }
    i1P.step(P(t, mid('imm1', 0.06), 0.2, linear) + P(t, mid('imm1', 0.28), 0.2, linear) + P(t, mid('imm1', 0.54), 0.2, linear) + P(t, mid('imm1', 0.76), 0.2, linear));
    i2P.step(P(t, mid('imm2', 0.06), 0.2, linear) + P(t, mid('imm2', 0.28), 0.2, linear) + P(t, mid('imm2', 0.52), 0.2, linear) + P(t, mid('imm2', 0.74), 0.2, linear));
    stNodes.forEach((n, i) => op(n, P(t, mid('long1', 0.12 + i * 0.22), 0.25, pop)));
    l2P.step(P(t, mid('long2', 0.06), 0.2, linear) + P(t, mid('long2', 0.28), 0.2, linear) + P(t, mid('long2', 0.52), 0.2, linear) + P(t, mid('long2', 0.74), 0.2, linear));
  };
});
