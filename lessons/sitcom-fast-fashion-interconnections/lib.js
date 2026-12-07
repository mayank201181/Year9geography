/* Shared episode art primitives for FAULT LINE LIVE Episode 8 (fast-fashion-interconnections).
   Every top-level name starts with `ep8` so nothing collides with engine/lib.js, kit.js, sitcom.js, or geo9.js. */

function ep8Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: stroke || GEO9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.14)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep8Bar(parent, w, h, col, track) {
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

function ep8Shirt(parent, s, col, label) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', {
    d: 'M-22,-32 L-46,-14 L-34,4 L-22,-4 L-22,36 L22,36 L22,-4 L34,4 L46,-14 L22,-32 Q0,-20 -22,-32 Z',
    fill: col || '#38BDF8', stroke: '#F8FAFC', 'stroke-width': 2.5, 'stroke-linejoin': 'round'
  }, inner);
  E('path', { d: 'M-14,-31 Q0,-20 14,-31', fill: 'none', stroke: '#0F172A', 'stroke-width': 2.5 }, inner);
  if (label) T(inner, 0, 12, label, { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  return g;
}

function ep8Ship(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', { d: 'M-56,6 L56,6 L44,26 L-46,26 Z', fill: '#1E3A5F', stroke: '#93C5FD', 'stroke-width': 2 }, inner);
  E('rect', { x: -40, y: -8, width: 22, height: 14, rx: 2, fill: '#22C55E', stroke: '#0F172A', 'stroke-width': 1.5 }, inner);
  E('rect', { x: -16, y: -8, width: 22, height: 14, rx: 2, fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 1.5 }, inner);
  E('rect', { x: 8, y: -8, width: 22, height: 14, rx: 2, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 1.5 }, inner);
  E('rect', { x: -28, y: -22, width: 22, height: 14, rx: 2, fill: '#14B8A6', stroke: '#0F172A', 'stroke-width': 1.5 }, inner);
  E('rect', { x: -4, y: -22, width: 22, height: 14, rx: 2, fill: '#F06A8A', stroke: '#0F172A', 'stroke-width': 1.5 }, inner);
  E('rect', { x: 32, y: -26, width: 14, height: 32, rx: 2, fill: '#F8FAFC', stroke: '#475569', 'stroke-width': 1.5 }, inner);
  return g;
}

function ep8Drop(parent, s, col) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', { d: 'M0,-22 C12,-4 16,6 16,12 A16,16 0 1 1 -16,12 C-16,6 -12,-4 0,-22 Z', fill: ball(col || '#38BDF8', '#0284C7'), stroke: '#E0F2FE', 'stroke-width': 2 }, inner);
  E('ellipse', { cx: -5, cy: 10, rx: 3, ry: 6, fill: '#FFFFFF', opacity: 0.45 }, inner);
  return g;
}

function ep8Factory(parent, s, col) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('rect', { x: -34, y: -22, width: 68, height: 48, rx: 4, fill: col || '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, inner);
  E('rect', { x: 16, y: -42, width: 12, height: 22, rx: 2, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 1.8 }, inner);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      E('rect', { x: -24 + c * 18, y: -12 + r * 16, width: 12, height: 10, rx: 2, fill: '#FDE68A', opacity: 0.85 }, inner);
    }
  }
  return g;
}

function ep8Tag(parent, txt, col) {
  const g = G(parent);
  E('path', { d: 'M-46,-18 L28,-18 L46,0 L28,18 L-46,18 Z', fill: col || '#F5B731', stroke: '#0F172A', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
  E('circle', { cx: 30, cy: 0, r: 4, fill: '#0F172A' }, g);
  T(g, -10, 6, txt, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  return g;
}
