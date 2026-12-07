/* Shared episode art primitives for FAULT LINE LIVE Episode 7 (consumption-food-water).
   Every top-level name starts with `ep7` so nothing collides with engine/lib.js, kit.js, sitcom.js, or geo9.js. */

function ep7Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: stroke || GEO9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.14)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep7Bar(parent, w, h, col, track) {
  w = w || 260; h = h || 24;
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: w, height: h, rx: h / 2, fill: track || 'rgba(255,255,255,0.1)', stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 1.5 }, g);
  const fill = E('rect', { x: 0, y: 0, width: 0, height: h, rx: h / 2, fill: col || GEO9.good }, g);
  g.set = v => {
    v = clamp(v);
    attr(fill, 'width', v > 0.01 ? Math.max(h, w * v) : 0);
  };
  g.set(0);
  return g;
}

function ep7Globe(parent, r, col) {
  r = r || 28;
  const g = G(parent);
  E('circle', { r, fill: ball(col || '#38BDF8', '#0369A1'), stroke: '#E0F2FE', 'stroke-width': 2 }, g);
  E('path', { d: `M${(-r * 0.55).toFixed(1)},${(-r * 0.25).toFixed(1)} Q${(-r * 0.1).toFixed(1)},${(-r * 0.55).toFixed(1)} ${(r * 0.25).toFixed(1)},${(-r * 0.15).toFixed(1)} Q${(r * 0.05).toFixed(1)},${(r * 0.2).toFixed(1)} ${(-r * 0.45).toFixed(1)},${(r * 0.15).toFixed(1)} Z`, fill: '#22C55E', opacity: 0.9 }, g);
  E('path', { d: `M${(r * 0.1).toFixed(1)},${(r * 0.18).toFixed(1)} Q${(r * 0.48).toFixed(1)},${(r * 0.05).toFixed(1)} ${(r * 0.52).toFixed(1)},${(r * 0.45).toFixed(1)} Q${(r * 0.18).toFixed(1)},${(r * 0.58).toFixed(1)} ${(r * 0.05).toFixed(1)},${(r * 0.35).toFixed(1)} Z`, fill: '#4ADE80', opacity: 0.9 }, g);
  return g;
}

function ep7Drop(parent, s, col) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', { d: 'M0,-22 C12,-4 16,6 16,12 A16,16 0 1 1 -16,12 C-16,6 -12,-4 0,-22 Z', fill: ball(col || '#38BDF8', '#0284C7'), stroke: '#E0F2FE', 'stroke-width': 2 }, inner);
  E('ellipse', { cx: -5, cy: 10, rx: 3, ry: 6, fill: '#FFFFFF', opacity: 0.45 }, inner);
  return g;
}

function ep7Plant(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('line', { x1: 0, y1: 12, x2: 0, y2: -10, stroke: '#4ADE80', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, inner);
  E('path', { d: 'M0,-4 Q-16,-14 -18,-2 Q-12,4 0,-2 Z', fill: '#22C55E', stroke: '#14532D', 'stroke-width': 1.5 }, inner);
  E('path', { d: 'M0,-8 Q16,-18 18,-6 Q12,0 0,-6 Z', fill: '#4ADE80', stroke: '#14532D', 'stroke-width': 1.5 }, inner);
  g.grow = p => { const k = Math.max(0.01, (s || 1) * clamp(p)); tr(inner, 0, 10 * (1 - clamp(p)), k); op(g, clamp(p * 3)); };
  return g;
}

function ep7Ship(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', { d: 'M-52,6 L52,6 L42,24 L-44,24 Z', fill: '#1E3A5F', stroke: '#93C5FD', 'stroke-width': 2 }, inner);
  E('rect', { x: -38, y: -8, width: 22, height: 14, rx: 2, fill: '#22C55E', stroke: '#0F172A', 'stroke-width': 1.5 }, inner);
  E('rect', { x: -14, y: -8, width: 22, height: 14, rx: 2, fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 1.5 }, inner);
  E('rect', { x: 10, y: -8, width: 22, height: 14, rx: 2, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 1.5 }, inner);
  E('rect', { x: -24, y: -22, width: 22, height: 14, rx: 2, fill: '#14B8A6', stroke: '#0F172A', 'stroke-width': 1.5 }, inner);
  E('rect', { x: 28, y: -26, width: 14, height: 32, rx: 2, fill: '#F8FAFC', stroke: '#475569', 'stroke-width': 1.5 }, inner);
  return g;
}

function ep7Plane(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', { d: 'M-46,0 L34,-3 L48,0 L34,5 L-46,4 Z', fill: '#F8FAFC', stroke: '#EF4444', 'stroke-width': 2 }, inner);
  E('path', { d: 'M-8,-2 L-24,-22 L-10,-22 L12,-2 Z', fill: '#FCA5A5', stroke: '#DC2626', 'stroke-width': 1.8 }, inner);
  E('path', { d: 'M-8,4 L-22,22 L-8,22 L12,4 Z', fill: '#FCA5A5', stroke: '#DC2626', 'stroke-width': 1.8 }, inner);
  E('path', { d: 'M-42,-1 L-50,-14 L-38,-14 L-32,-1 Z', fill: '#EF4444' }, inner);
  return g;
}
