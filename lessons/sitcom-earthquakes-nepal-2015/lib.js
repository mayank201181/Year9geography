/* Shared episode art primitives for FAULT LINE LIVE Episode 2 (earthquakes-nepal-2015).
   Every top-level name starts with `ep2` so nothing collides with engine/lib.js, kit.js, sitcom.js, or geo9.js. */

function ep2Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: stroke || GEO9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.14)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep2QuakeRings(parent, col, maxR) {
  const g = G(parent);
  const c = col || '#FF6B6B', mr = maxR || 56;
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

function ep2Seismograph(parent, w, h) {
  w = w || 300; h = h || 120;
  const g = G(parent);
  // Drum background
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill: '#0B1D2C', stroke: '#38BDF8', 'stroke-width': 3 }, g);
  // Grid lines
  for (let i = -1; i <= 1; i++) {
    E('line', { x1: -w / 2 + 12, y1: i * (h * 0.28), x2: w / 2 - 12, y2: i * (h * 0.28), stroke: 'rgba(56,189,248,0.18)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, g);
  }
  const trace = E('path', { d: '', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  // Stylus arm on right
  const stylus = E('line', { x1: w / 2 - 8, y1: 0, x2: w / 2 - 26, y2: 0, stroke: '#EF4444', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  const tip = E('circle', { cx: w / 2 - 26, cy: 0, r: 4.5, fill: '#EF4444' }, g);
  g.upd = (t, amp, mode) => {
    const a = amp === undefined ? 1 : amp;
    const x0 = -w / 2 + 14, x1 = w / 2 - 26, span = x1 - x0;
    const pts = [];
    const steps = 48;
    let lastY = 0;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const x = x0 + f * span;
      let env = 1;
      if (mode === 'pulse') {
        env = f < 0.25 ? 0.15 : f < 0.55 ? 0.45 : 1.0;
      }
      const ph = f * 26 - t * 9;
      const y = (Math.sin(ph) * 0.62 + Math.sin(ph * 2.3 + 1.1) * 0.38) * (h * 0.38) * a * env;
      pts.push(`${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`);
      if (i === steps) lastY = y;
    }
    trace.setAttribute('d', pts.join(' '));
    attr(stylus, 'y2', lastY);
    attr(tip, 'cy', lastY);
  };
  g.upd(0, 0.6);
  return g;
}

function ep2Building(parent, kind, o) {
  o = o || {};
  const g = G(parent);
  const ground = G(g);
  E('rect', { x: -72, y: 58, width: 144, height: 18, rx: 4, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, ground);
  const body = G(g);
  if (kind === 'rigid') {
    // Unreinforced brittle brick tower with crack lines
    E('rect', { x: -42, y: -64, width: 84, height: 122, rx: 4, fill: '#9A3412', stroke: '#FDBA74', 'stroke-width': 2.5 }, body);
    for (let r = 0; r < 3; r++) {
      [-22, 6].forEach(wx => E('rect', { x: wx, y: -50 + r * 32, width: 16, height: 18, rx: 2, fill: '#1E293B' }, body));
    }
    const crack = E('path', { d: 'M-18,-62 L4,-28 L-10,4 L18,36 L4,58', fill: 'none', stroke: '#FEF08A', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, body);
    g.upd = (t, shake) => {
      const sh = shake || 0;
      const gx = Math.sin(t * 28) * 10 * sh;
      tr(ground, gx, 0);
      const tilt = sh > 0.4 ? Math.sin(t * 14) * 7 * sh + (sh > 0.7 ? 10 : 0) : gx * 0.4;
      tr(body, gx * 0.8, 0, 1, tilt);
      op(crack, clamp((sh - 0.25) * 2));
    };
  } else if (kind === 'aseismic') {
    // Base isolation pads + steel frame with diagonal cross-bracing + roof tuned mass damper
    [-28, 0, 28].forEach(px => {
      E('rect', { x: px - 10, y: 46, width: 20, height: 12, rx: 3, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 2 }, g);
    });
    E('rect', { x: -44, y: -74, width: 88, height: 120, rx: 5, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, body);
    [-34, 6].forEach(y => E('line', { x1: -44, y1: y, x2: 44, y2: y, stroke: '#38BDF8', 'stroke-width': 2 }, body));
    // Steel X cross-bracing
    E('path', { d: 'M-44,-34 L44,6 M44,-34 L-44,6 M-44,6 L44,46 M44,6 L-44,46', fill: 'none', stroke: '#F5B731', 'stroke-width': 3 }, body);
    // Tuned mass damper pendulum in top bay
    const damp = G(body); tr(damp, 0, -72);
    E('line', { x1: 0, y1: 0, x2: 0, y2: 20, stroke: '#FFFFFF', 'stroke-width': 2.5 }, damp);
    E('circle', { cx: 0, cy: 23, r: 9, fill: ball('#FFE45C', '#D97706'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, damp);
    g.upd = (t, shake) => {
      const sh = shake || 0;
      const gx = Math.sin(t * 24) * 12 * sh;
      tr(ground, gx, 0);
      // Base isolation decouples upper tower: gentle smooth flex
      const bx = Math.sin(t * 8) * 3.5 * sh;
      tr(body, bx, 0, 1, Math.sin(t * 8) * 1.8 * sh);
      // Damper swings opposite to tower sway
      tr(damp, 0, -72, 1, -Math.sin(t * 8) * 26 * sh);
    };
  } else {
    // Appropriate low-cost LIC Nepal house: horizontal timber ring-beams + lightweight corrugated tin roof
    E('rect', { x: -50, y: -18, width: 100, height: 76, rx: 4, fill: '#92400E', stroke: '#FDE68A', 'stroke-width': 2.5 }, body);
    // Horizontal timber/concrete ring-beams
    E('rect', { x: -53, y: -18, width: 106, height: 9, rx: 2, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 1.5 }, body);
    E('rect', { x: -53, y: 14, width: 106, height: 9, rx: 2, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 1.5 }, body);
    // Corner reinforcement bands
    E('rect', { x: -52, y: -18, width: 8, height: 76, fill: '#D97706' }, body);
    E('rect', { x: 44, y: -18, width: 8, height: 76, fill: '#D97706' }, body);
    // Door + window
    E('rect', { x: -12, y: 26, width: 24, height: 32, rx: 2, fill: '#1E293B' }, body);
    // Lightweight corrugated tin roof
    E('path', { d: 'M-62,-18 L0,-54 L62,-18 Z', fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3, 'stroke-linejoin': 'round' }, body);
    g.upd = (t, shake) => {
      const sh = shake || 0;
      const gx = Math.sin(t * 24) * 8 * sh;
      tr(ground, gx, 0);
      tr(body, gx * 0.35, 0, 1, Math.sin(t * 10) * 2 * sh);
    };
  }
  g.upd(0, 0);
  return g;
}
