/* Shared episode art primitives for FAULT LINE LIVE Episode 4 (tsunamis-japan-2011).
   Every top-level name starts with `ep4` so nothing collides with engine/lib.js, kit.js, sitcom.js, or geo9.js. */

function ep4Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: stroke || GEO9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.14)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep4QuakeRings(parent, col, maxR) {
  const g = G(parent);
  const c = col || '#FF6B6B', mr = maxR || 50;
  const rings = [0, 1, 2].map(() => E('circle', { cx: 0, cy: 0, r: 6, fill: 'none', stroke: c, 'stroke-width': 3 }, g));
  E('circle', { cx: 0, cy: 0, r: 5.5, fill: c }, g);
  g.upd = (t, rate) => {
    const sp = rate === undefined ? 0.7 : rate;
    rings.forEach((el, i) => {
      const f = ((t * sp) + i / 3) % 1;
      attr(el, 'r', 6 + f * (mr - 6));
      el.style.opacity = ((1 - f) * 0.9).toFixed(3);
    });
  };
  g.upd(0);
  return g;
}

function ep4Skyscraper(parent, w, h, col) {
  const g = G(parent), body = G(g);
  E('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 4, fill: col || '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, body);
  const cols = Math.max(2, Math.floor(w / 18)), rows = Math.max(3, Math.floor(h / 22));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      E('rect', {
        x: -w / 2 + 6 + c * ((w - 12) / cols),
        y: -h + 8 + r * ((h - 14) / rows),
        width: Math.max(5, (w - 12) / cols - 5),
        height: 9,
        rx: 1.5,
        fill: '#7DD3FC',
        opacity: 0.72,
      }, body);
    }
  }
  g.sway = (t, amp) => {
    const deg = Math.sin(t * 7.5) * (amp === undefined ? 4.5 : amp);
    body.setAttribute('transform', `rotate(${deg.toFixed(2)} 0 0)`);
  };
  g.sway(0, 0);
  return g;
}

function ep4House(parent, w, h, col) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 2, fill: col || '#CBD5E1', stroke: '#1E293B', 'stroke-width': 2 }, g);
  E('polygon', { points: `${-w / 2 - 4},${-h} 0,${-h - 14} ${w / 2 + 4},${-h}`, fill: '#EA580C', stroke: '#1E293B', 'stroke-width': 2 }, g);
  E('rect', { x: -w * 0.18, y: -h * 0.55, width: w * 0.36, height: h * 0.55, fill: '#334155' }, g);
  return g;
}

function ep4Surfboard(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', { d: 'M0,-62 C20,-34 22,22 10,60 L-10,60 C-22,22 -20,-34 0,-62 Z', fill: '#F59E0B', stroke: '#1E293B', 'stroke-width': 3.5 }, inner);
  E('line', { x1: 0, y1: -58, x2: 0, y2: 58, stroke: '#FFFBEB', 'stroke-width': 4 }, inner);
  E('path', { d: 'M-15,-14 L15,-14 M-17,6 L17,6', stroke: '#0EA5E9', 'stroke-width': 6 }, inner);
  return g;
}

function ep4Train(parent, w) {
  w = w || 130;
  const g = G(parent);
  // Shinkansen bullet train nose pointing right
  E('path', { d: `M${-w / 2},12 L${-w / 2},-14 L${w * 0.22},-14 Q${w * 0.44},-12 ${w / 2},6 Q${w * 0.46},12 ${w * 0.32},12 Z`, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
  E('rect', { x: -w / 2 + 4, y: -2, width: w * 0.84, height: 6, rx: 2, fill: '#0284C7' }, g);
  for (let i = 0; i < 4; i++) {
    E('rect', { x: -w / 2 + 12 + i * 20, y: -10, width: 12, height: 6, rx: 2, fill: '#1E293B' }, g);
  }
  E('path', { d: `M${w * 0.24},-10 L${w * 0.36},-3 L${w * 0.24},-3 Z`, fill: '#1E293B' }, g);
  return g;
}
