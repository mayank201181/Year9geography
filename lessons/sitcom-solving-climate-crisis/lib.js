/* Shared episode art primitives for FAULT LINE LIVE Episode 6 (solving-climate-crisis).
   Every top-level name starts with `ep6` so nothing collides with engine/lib.js, kit.js, sitcom.js, or geo9.js. */

function ep6Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: stroke || GEO9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.14)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep6Pill(parent, text, o) {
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

function ep6Turbine(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', { d: 'M-5,68 L-2,-22 L2,-22 L5,68 Z', fill: '#E2E8F0', stroke: '#94A3B8', 'stroke-width': 2 }, inner);
  E('rect', { x: -16, y: 66, width: 32, height: 8, rx: 3, fill: '#64748B' }, inner);
  const rotor = G(inner); tr(rotor, 0, -22);
  for (let i = 0; i < 3; i++) {
    const b = G(rotor);
    b.setAttribute('transform', `rotate(${i * 120})`);
    E('path', { d: 'M0,0 L-5,-14 L-2,-52 L2,-52 L5,-14 Z', fill: '#F8FAFC', stroke: '#38BDF8', 'stroke-width': 1.8 }, b);
  }
  E('circle', { r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, rotor);
  g.upd = (t, sp) => tr(rotor, 0, -22, 1, (t * (sp || 95)) % 360);
  g.upd(0);
  return g;
}

function ep6Solar(parent, w, h) {
  w = w || 120; h = h || 66;
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 7, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, g);
  for (let i = 1; i < 4; i++) {
    const x = -w / 2 + (w * i) / 4;
    E('line', { x1: x, y1: -h / 2, x2: x, y2: h / 2, stroke: '#7DD3FC', 'stroke-width': 1.5, opacity: 0.7 }, g);
  }
  for (let j = 1; j < 3; j++) {
    const y = -h / 2 + (h * j) / 3;
    E('line', { x1: -w / 2, y1: y, x2: w / 2, y2: y, stroke: '#7DD3FC', 'stroke-width': 1.5, opacity: 0.7 }, g);
  }
  E('path', { d: `M${-w / 2 + 8},${-h / 2 + 12} L${-w / 2 + 28},${-h / 2 + 6}`, stroke: '#FFFFFF', 'stroke-width': 3, opacity: 0.35, 'stroke-linecap': 'round' }, g);
  return g;
}

function ep6Tree(parent, s, col) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('rect', { x: -5, y: -14, width: 10, height: 32, rx: 3, fill: '#92400E', stroke: '#451A03', 'stroke-width': 2 }, inner);
  const c = col || '#22C55E';
  E('circle', { cx: -14, cy: -22, r: 16, fill: c, stroke: '#14532D', 'stroke-width': 2 }, inner);
  E('circle', { cx: 14, cy: -22, r: 16, fill: c, stroke: '#14532D', 'stroke-width': 2 }, inner);
  E('circle', { cx: 0, cy: -36, r: 19, fill: '#4ADE80', stroke: '#14532D', 'stroke-width': 2 }, inner);
  g.grow = p => { const k = Math.max(0.01, (s || 1) * clamp(p)); tr(inner, 0, 18 * (1 - clamp(p)), k); op(g, clamp(p * 3)); };
  return g;
}

function ep6Waves(parent, w, amp, col) {
  w = w || 200; amp = amp || 10;
  const g = G(parent);
  const p1 = E('path', { fill: 'none', stroke: col || '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  const p2 = E('path', { fill: 'none', stroke: '#BAE6FD', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: 0.7 }, g);
  g.upd = (t, damp) => {
    const k = damp === undefined ? 1 : damp;
    let d1 = '', d2 = '';
    for (let x = 0; x <= w; x += 8) {
      const f = x / w;
      const a = amp * lerp(1, k, f);
      const y1 = -a * Math.sin((x / 34) - t * 4.2);
      const y2 = 12 - a * 0.7 * Math.sin((x / 28) - t * 3.6 + 1.2);
      d1 += (x ? 'L' : 'M') + x + ',' + y1.toFixed(1);
      d2 += (x ? 'L' : 'M') + x + ',' + y2.toFixed(1);
    }
    p1.setAttribute('d', d1);
    p2.setAttribute('d', d2);
  };
  g.upd(0, 1);
  return g;
}

function ep6Gear(parent, r, col) {
  r = r || 46;
  const g = G(parent), inner = G(g);
  const teeth = 10;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * TAU;
    const a1 = a0 + TAU / (teeth * 4);
    const a2 = a0 + TAU / (teeth * 2);
    const a3 = a0 + (3 * TAU) / (teeth * 4);
    const rOut = r + 10, rIn = r;
    const pts = [
      [Math.cos(a0) * rIn, Math.sin(a0) * rIn],
      [Math.cos(a1) * rOut, Math.sin(a1) * rOut],
      [Math.cos(a2) * rOut, Math.sin(a2) * rOut],
      [Math.cos(a3) * rIn, Math.sin(a3) * rIn],
    ];
    pts.forEach(([x, y], k) => { d += (i === 0 && k === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1); });
  }
  E('path', { d: d + 'Z', fill: col || '#14B8A6', stroke: '#F8FAFC', 'stroke-width': 2.5 }, inner);
  E('circle', { r: r * 0.48, fill: '#0D2030', stroke: '#FFE45C', 'stroke-width': 3 }, inner);
  g.upd = (t, sp) => tr(inner, 0, 0, 1, (t * (sp || 34)) % 360);
  g.upd(0);
  return g;
}

function ep6Bar(parent, w, h, col, track) {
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
