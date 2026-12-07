/* Shared episode art primitives for FAULT LINE LIVE Episode 3 (volcanoes-living-with-risk).
   Every top-level name starts with `ep3` so nothing collides with engine/lib.js, kit.js, sitcom.js, or geo9.js. */

function ep3Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: stroke || GEO9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.14)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep3Pill(parent, text, o) {
  o = o || {};
  return chip(parent, text, {
    size: o.size || 20,
    fill: o.fill || 'rgba(15,23,42,0.92)',
    stroke: o.stroke || GEO9.gold,
    sw: o.sw || 3,
    color: o.color || '#FFFFFF',
    font: o.font || FD,
  });
}

function ep3QuakeRings(parent, col, maxR) {
  const g = G(parent);
  const c = col || '#FF6B6B', mr = maxR || 54;
  const rings = [0, 1, 2].map(() => E('circle', { cx: 0, cy: 0, r: 6, fill: 'none', stroke: c, 'stroke-width': 3 }, g));
  E('circle', { cx: 0, cy: 0, r: 5.5, fill: c }, g);
  g.upd = (t, rate) => {
    const sp = rate === undefined ? 0.65 : rate;
    rings.forEach((el, i) => {
      const f = ((t * sp) + i / 3) % 1;
      attr(el, 'r', 6 + f * (mr - 6));
      el.style.opacity = ((1 - f) * 0.9).toFixed(3);
    });
  };
  g.upd(0);
  return g;
}

function ep3ShieldVolcano(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Broad base ground slab
  E('rect', { x: -128, y: 42, width: 256, height: 22, rx: 4, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, inner);
  // Wide gentle dome (2-10 degrees)
  E('path', { d: 'M-124,42 Q-56,12 -14,-6 L14,-6 Q56,12 124,42 Z', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2.5 }, inner);
  // Cooled lava-only contour stripes
  E('path', { d: 'M-96,34 Q-44,14 -12,4 L12,4 Q44,14 96,34', fill: 'none', stroke: '#64748B', 'stroke-width': 2.5, opacity: 0.7 }, inner);
  E('path', { d: 'M-68,26 Q-32,14 -10,12 L10,12 Q32,14 68,26', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2, opacity: 0.5 }, inner);
  // Magma chamber & conduit
  E('ellipse', { cx: 0, cy: 52, rx: 32, ry: 11, fill: '#EF4444' }, inner);
  E('rect', { x: -7, y: -6, width: 14, height: 58, fill: '#EF4444' }, inner);
  // Runny basaltic lava rivers streaming down both flanks
  const lavaL = E('path', { d: 'M-8,-5 Q-44,8 -102,38', fill: 'none', stroke: '#FF6B35', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, inner);
  const lavaR = E('path', { d: 'M8,-5 Q46,9 106,38', fill: 'none', stroke: '#FF6B35', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, inner);
  const flowL = E('path', { d: 'M-8,-5 Q-44,8 -102,38', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '10 12', 'stroke-linecap': 'round' }, inner);
  const flowR = E('path', { d: 'M8,-5 Q46,9 106,38', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '10 12', 'stroke-linecap': 'round' }, inner);
  // Gentle effusive lava fountain
  const fount = G(inner);
  E('ellipse', { cx: 0, cy: -12, rx: 24, ry: 12, fill: glow('#FF8A3D') }, fount);
  E('path', { d: 'M-6,-6 Q-14,-24 -22,-16 M0,-6 Q0,-30 0,-26 M6,-6 Q14,-24 22,-16', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fount);
  g.upd = t => {
    const k = 0.8 + 0.2 * Math.sin(t * 5);
    lavaL.style.opacity = k.toFixed(3);
    lavaR.style.opacity = (0.8 + 0.2 * Math.cos(t * 4.7)).toFixed(3);
    flowL.setAttribute('stroke-dashoffset', (-t * 28).toFixed(1));
    flowR.setAttribute('stroke-dashoffset', (-t * 28).toFixed(1));
    tr(fount, 0, -Math.abs(Math.sin(t * 5)) * 3, 0.92 + 0.12 * Math.sin(t * 6));
  };
  g.upd(0);
  return g;
}

function ep3CompositeVolcano(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Explosive ash & gas plume
  const plume = G(inner);
  E('path', { d: 'M-12,-66 Q-36,-96 -4,-114 Q36,-96 12,-66 Z', fill: '#94A3B8', opacity: 0.55 }, plume);
  E('circle', { cx: -22, cy: -96, r: 20, fill: '#94A3B8', opacity: 0.72 }, plume);
  E('circle', { cx: 22, cy: -102, r: 22, fill: '#CBD5E1', opacity: 0.65 }, plume);
  E('circle', { cx: 2, cy: -120, r: 18, fill: '#E2E8F0', opacity: 0.58 }, plume);
  // Base slab
  E('rect', { x: -104, y: 42, width: 208, height: 22, rx: 4, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, inner);
  // Steep symmetrical cone (25-35 degrees)
  E('path', { d: 'M-82,42 L-16,-62 L16,-62 L82,42 Z', fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 2.5 }, inner);
  // Alternating ash (dashed light grey) & solidified lava (orange) strata
  E('path', { d: 'M-64,18 L-14,-24 L14,-24 L64,18', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3.5, 'stroke-dasharray': '8 4', opacity: 0.75 }, inner);
  E('path', { d: 'M-50,-4 L-12,-38 L12,-38 L50,-4', fill: 'none', stroke: '#F97316', 'stroke-width': 3.5, opacity: 0.85 }, inner);
  E('path', { d: 'M-34,-28 L-10,-50 L10,-50 L34,-28', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3, 'stroke-dasharray': '6 4', opacity: 0.75 }, inner);
  // Magma chamber, central vent & secondary side vent
  E('ellipse', { cx: 0, cy: 52, rx: 32, ry: 11, fill: '#EF4444' }, inner);
  E('path', { d: 'M-7,52 L-6,-62 L6,-62 L7,52 Z', fill: '#EF4444' }, inner);
  E('path', { d: 'M5,-10 L44,8', stroke: '#EF4444', 'stroke-width': 6, 'stroke-linecap': 'round' }, inner);
  const blast = E('circle', { cx: 0, cy: -66, r: 22, fill: glow('#FF6B35') }, inner);
  g.upd = t => {
    const p = 0.94 + 0.1 * Math.sin(t * 5.5);
    tr(plume, Math.sin(t * 2.2) * 4, -Math.abs(Math.sin(t * 1.8)) * 7, p);
    tr(blast, 0, -66, 0.86 + 0.25 * Math.sin(t * 7.5));
  };
  g.upd(0);
  return g;
}

function ep3Villa(parent, flat, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Main walls
  E('rect', { x: -58, y: -12, width: 116, height: 64, rx: 4, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, inner);
  // Windows & door
  E('rect', { x: -42, y: 4, width: 24, height: 22, rx: 3, fill: '#38BDF8', stroke: '#1E293B', 'stroke-width': 2 }, inner);
  E('rect', { x: 18, y: 4, width: 24, height: 22, rx: 3, fill: '#38BDF8', stroke: '#1E293B', 'stroke-width': 2 }, inner);
  E('rect', { x: -10, y: 18, width: 20, height: 34, rx: 2, fill: '#B45309', stroke: '#1E293B', 'stroke-width': 2 }, inner);
  if (flat) {
    const roof = E('path', { d: 'M-66,-12 L66,-12', fill: 'none', stroke: '#64748B', 'stroke-width': 9, 'stroke-linecap': 'round' }, inner);
    const ashPile = E('path', { d: 'M-62,-16 Q0,-16 62,-16 Z', fill: '#94A3B8', opacity: 0 }, inner);
    const crack = E('path', { d: 'M-6,-10 L4,6 L-4,20', fill: 'none', stroke: '#EF4444', 'stroke-width': 3, opacity: 0 }, inner);
    g.sag = p => {
      p = clamp(p);
      const dip = p * 22;
      attr(roof, 'd', `M-66,-12 Q0,${(-12 + dip).toFixed(1)} 66,-12`);
      attr(ashPile, 'd', `M-62,-16 Q0,${(-44 + dip * 0.6).toFixed(1)} 62,-16 Q0,${(-14 + dip).toFixed(1)} -62,-16 Z`);
      ashPile.style.opacity = clamp(p * 1.4).toFixed(3);
      crack.style.opacity = clamp((p - 0.55) * 2.5).toFixed(3);
    };
    g.sag(0);
  } else {
    // Steep-pitched reinforced roof
    E('polygon', { points: '-68,-10 0,-74 68,-10', fill: '#0F766E', stroke: '#14B8A6', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, inner);
    const slideL = E('circle', { cx: -34, cy: -42, r: 5.5, fill: '#CBD5E1' }, inner);
    const slideR = E('circle', { cx: 34, cy: -42, r: 5.5, fill: '#CBD5E1' }, inner);
    g.shed = t => {
      const f = (t * 0.85) % 1;
      attr(slideL, 'cx', -8 - f * 66); attr(slideL, 'cy', -68 + f * 64);
      attr(slideR, 'cx', 8 + f * 66); attr(slideR, 'cy', -68 + f * 64);
      const a = Math.sin(f * Math.PI);
      slideL.style.opacity = a.toFixed(3);
      slideR.style.opacity = a.toFixed(3);
    };
    g.shed(0);
  }
  return g;
}

function ep3WaveTrace(parent, w, h, col) {
  const g = G(parent);
  E('rect', { x: 0, y: -h / 2, width: w, height: h, rx: 8, fill: '#07131E', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, g);
  E('line', { x1: 8, y1: 0, x2: w - 8, y2: 0, stroke: 'rgba(255,255,255,0.12)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, g);
  const path = E('path', { d: '', fill: 'none', stroke: col || '#38BDF8', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  g.upd = (t, amp) => {
    const a = (amp === undefined ? 0.6 : amp) * (h * 0.42);
    let d = '';
    const steps = 44;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const x = 10 + f * (w - 20);
      const env = Math.sin(f * Math.PI);
      const y = (Math.sin(i * 1.45 - t * 14) * 0.65 + Math.sin(i * 3.1 - t * 23) * 0.35) * a * (0.35 + 0.65 * env);
      d += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1) + ' ';
    }
    attr(path, 'd', d);
  };
  g.upd(0, 0.2);
  return g;
}
