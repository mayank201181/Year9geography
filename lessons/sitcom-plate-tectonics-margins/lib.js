/* Shared episode art primitives for FAULT LINE LIVE Episode 1 (plate-tectonics-margins).
   Every top-level name starts with `ep1` so nothing collides with engine/lib.js, kit.js, sitcom.js, or geo9.js. */

function ep1Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: stroke || GEO9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.14)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep1Pill(parent, text, o) {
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

function ep1QuakeRings(parent, col, maxR) {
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

function ep1Volcano(parent, kind, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  if (kind === 'shield') {
    // Broad, low-angle basaltic shield volcano with runny lava
    E('path', { d: 'M-96,38 Q-44,12 -14,-8 L14,-8 Q44,12 96,38 Z', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2.5 }, inner);
    E('path', { d: 'M-12,-8 L-3,-36 L3,-36 L12,-8 Z', fill: '#EF4444', opacity: 0.75 }, inner);
    const lavaL = E('path', { d: 'M-10,-6 Q-40,8 -74,34', fill: 'none', stroke: '#FF6B35', 'stroke-width': 5, 'stroke-linecap': 'round' }, inner);
    const lavaR = E('path', { d: 'M10,-6 Q42,10 78,34', fill: 'none', stroke: '#FF6B35', 'stroke-width': 5, 'stroke-linecap': 'round' }, inner);
    const glowTop = E('ellipse', { cx: 0, cy: -10, rx: 22, ry: 10, fill: glow('#FF8A3D') }, inner);
    g.erupt = t => {
      const k = 0.75 + 0.25 * Math.sin(t * 5);
      lavaL.style.opacity = k.toFixed(3);
      lavaR.style.opacity = (0.7 + 0.3 * Math.cos(t * 4.5)).toFixed(3);
      tr(glowTop, 0, -10, 0.9 + 0.2 * Math.sin(t * 6));
    };
  } else {
    // Steep-sided composite volcano (stratovolcano) with ash/lava layers & explosive plume
    const plume = G(inner);
    E('circle', { cx: 0, cy: -86, r: 22, fill: '#94A3B8', opacity: 0.75 }, plume);
    E('circle', { cx: -22, cy: -98, r: 17, fill: '#CBD5E1', opacity: 0.65 }, plume);
    E('circle', { cx: 24, cy: -102, r: 19, fill: '#94A3B8', opacity: 0.65 }, plume);
    E('circle', { cx: 4, cy: -116, r: 16, fill: '#E2E8F0', opacity: 0.55 }, plume);
    E('path', { d: 'M-64,42 L-16,-48 L16,-48 L64,42 Z', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, inner);
    // Alternating ash/lava strata lines
    E('path', { d: 'M-48,14 L-12,-24 L12,-24 L48,14', fill: 'none', stroke: '#F97316', 'stroke-width': 3, opacity: 0.7 }, inner);
    E('path', { d: 'M-34,-12 L-8,-36 L8,-36 L34,-12', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 2.5, opacity: 0.65 }, inner);
    // Central magma pipe
    E('path', { d: 'M-7,42 L-5,-48 L5,-48 L7,42 Z', fill: '#EF4444' }, inner);
    const blast = E('circle', { cx: 0, cy: -54, r: 18, fill: glow('#FF6B35') }, inner);
    g.erupt = t => {
      const p = 0.92 + 0.14 * Math.sin(t * 6);
      tr(plume, Math.sin(t * 2.5) * 4, -Math.abs(Math.sin(t * 2)) * 8, p);
      tr(blast, 0, -54, 0.85 + 0.3 * Math.sin(t * 8));
    };
  }
  g.erupt(0);
  return g;
}

function ep1ConvectionCell(parent, rx, ry, dir, col) {
  const g = G(parent);
  const c = col || '#FF6B35';
  E('ellipse', { cx: 0, cy: 0, rx, ry, fill: 'none', stroke: c, 'stroke-width': 3.5, 'stroke-dasharray': '10 8', opacity: 0.72 }, g);
  const n = 4;
  const heads = [];
  for (let i = 0; i < n; i++) {
    heads.push(E('path', { d: 'M7,0 L-6,-5.5 L-3,0 L-6,5.5 Z', fill: '#FFE45C' }, g));
  }
  g.upd = t => {
    heads.forEach((h, i) => {
      const a = (dir || 1) * (t * 0.9 + (i / n) * TAU);
      const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
      const dx = -Math.sin(a) * rx * (dir || 1), dy = Math.cos(a) * ry * (dir || 1);
      const deg = Math.atan2(dy, dx) * 180 / Math.PI;
      tr(h, x, y, 1.15, deg);
    });
  };
  g.upd(0);
  return g;
}
