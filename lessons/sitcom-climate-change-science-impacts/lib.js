/* Shared episode art primitives for FAULT LINE LIVE Episode 5 (climate-change-science-impacts).
   Every top-level name starts with `ep5` so nothing collides with engine/lib.js, kit.js, sitcom.js, or geo9.js. */

function ep5Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: stroke || GEO9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.14)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep5Pill(parent, text, o) {
  o = o || {};
  return chip(parent, text, {
    size: o.size || 19,
    fill: o.fill || 'rgba(15,23,42,0.92)',
    stroke: o.stroke || GEO9.gold,
    sw: o.sw || 3,
    color: o.color || '#FFFFFF',
    font: o.font || FD,
  });
}

/* Animated wavy radiation arrow from (x1,y1) to (x2,y2).
   o: color, width, amp, cycles, speed. g.upd(t) ripples phase; g.set(p) fades/scales progress. */
function ep5WaveBeam(parent, x1, y1, x2, y2, o) {
  o = o || {};
  const g = G(parent);
  const col = o.color || '#FFE45C', w = o.width || 4, amp = o.amp || 7, cyc = o.cycles || 5, sp = o.speed || 2.6;
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const ang = Math.atan2(dy, dx) * 180 / Math.PI;
  const path = E('path', { fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const hs = o.head || 12;
  const head = E('path', { d: `M0,0 L${-hs},${-hs * 0.58} L${-hs * 0.72},0 L${-hs},${hs * 0.58} Z`, fill: col }, g);
  head.setAttribute('transform', `translate(${x2} ${y2}) rotate(${ang.toFixed(1)})`);
  let prog = 1;
  g.set = p => { prog = clamp(p); op(g, prog); };
  g.upd = t => {
    const endL = Math.max(8, (L - hs * 0.6) * prog);
    const steps = Math.max(18, Math.round(cyc * 10));
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const f = i / steps, s = f * endL;
      const env = Math.sin(f * Math.PI);
      const off = Math.sin(f * cyc * TAU - t * sp * TAU) * amp * (0.35 + 0.65 * env);
      const px = x1 + ux * s + nx * off, py = y1 + uy * s + ny * off;
      d += (i ? 'L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1);
    }
    path.setAttribute('d', d);
    head.style.opacity = clamp((prog - 0.5) * 2).toFixed(3);
  };
  g.upd(0);
  return g;
}

/* Archimedes floating ice-cube glass: melts the cube smoothly while waterline stays completely fixed! */
function ep5IceGlass(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Water fill (fixed level at y = -16)
  E('rect', { x: -46, y: -16, width: 92, height: 76, rx: 6, fill: 'rgba(56,189,248,0.42)' }, inner);
  // Floating ice cube (90% submerged)
  const cube = E('rect', { x: -24, y: -28, width: 48, height: 42, rx: 7, fill: '#E0F2FE', stroke: '#7DD3FC', 'stroke-width': 3 }, inner);
  // Fixed dashed waterline
  E('line', { x1: -56, y1: -16, x2: 56, y2: -16, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, inner);
  // Glass outline
  E('path', { d: 'M-50,-54 L-48,54 Q-48,64 -38,64 L38,64 Q48,64 48,54 L50,-54', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, inner);
  E('line', { x1: 36, y1: -44, x2: 36, y2: 46, stroke: 'rgba(255,255,255,0.28)', 'stroke-width': 5, 'stroke-linecap': 'round' }, inner);
  g.set = m => {
    m = clamp(m);
    const k = Math.max(0.05, 1 - m * 0.85);
    tr(cube, 0, -10, k);
    cube.style.opacity = (1 - m * 0.85).toFixed(3);
  };
  g.set(0);
  return g;
}

/* Clean horizontal bar with percentage/value fill: g.set(0..1) */
function ep5Bar(parent, x, y, w, h, col) {
  const g = G(parent);
  E('rect', { x, y, width: w, height: h, rx: h / 2, fill: 'rgba(255,255,255,0.12)', stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 1.5 }, g);
  const fill = E('rect', { x, y, width: 0, height: h, rx: h / 2, fill: col || GEO9.accent }, g);
  g.set = v => { v = clamp(v); attr(fill, 'width', v > 0 ? Math.max(h, w * v) : 0); };
  g.set(0);
  return g;
}

/* Rotating circular feedback arrow ring: g.upd(t) */
function ep5SpinRing(parent, r, col, n) {
  const g = G(parent), cnt = n || 4, c = col || '#FF6B6B';
  E('circle', { r, fill: 'none', stroke: c, 'stroke-width': 3.5, 'stroke-dasharray': '10 8', opacity: 0.6 }, g);
  const heads = [];
  for (let i = 0; i < cnt; i++) heads.push(E('path', { d: 'M8,0 L-6,-5.5 L-3,0 L-6,5.5 Z', fill: c }, g));
  g.upd = t => {
    heads.forEach((h, i) => {
      const a = t * 0.85 + (i / cnt) * TAU;
      tr(h, Math.cos(a) * r, Math.sin(a) * r, 1.15, (a * 180 / Math.PI) + 90);
    });
  };
  g.upd(0);
  return g;
}
