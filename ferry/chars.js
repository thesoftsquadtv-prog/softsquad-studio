// Last Ferry Home — character rig (canvas 2D). Every character is drawn from the same
// code every frame, so silhouettes and faces stay identical across shots.
// Coordinates: local units, feet at (0,0), up is negative y; characters face RIGHT by default.
// st = state object (all optional): {dir:1|-1, expr:{...}, talk:0..1, blink:0..1, look:[x,y], tilt, breathe, ...}

const INK = '#3b2a26';
const OW = 3.2;               // outline width (local units)

function P(d){ return new Path2D(d); }
function fs(ctx, path, fill, ow = OW, ink = INK){
  ctx.fillStyle = fill; ctx.fill(path);
  if (ow > 0){ ctx.lineWidth = ow; ctx.strokeStyle = ink; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(path); }
}
function shade(ctx, path, color, alpha){ ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.fill(path); ctx.restore(); }
function ell(cx, cy, rx, ry, rot = 0){ const p = new Path2D(); p.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); return p; }
function lerp(a, b, t){ return a + (b - a) * t; }
function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }

// thick tapered limb along points, with outline, rounded ends
function limb(ctx, pts, w, color, ink = INK){
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = new Path2D(); path.moveTo(pts[0][0], pts[0][1]);
  if (pts.length === 3) path.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
  else for (let i = 1; i < pts.length; i++) path.lineTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = ink; ctx.lineWidth = w + OW * 2; ctx.stroke(path);
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke(path);
  ctx.restore();
}
// mitten hand: circle + finger nubs, angle a (radians) pointing outward
function hand(ctx, x, y, r, a, color, fingers = 3, grip = 0){
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  const p = new Path2D();
  p.ellipse(0, 0, r, r * 0.86, 0, 0, Math.PI * 2);
  fs(ctx, p, color);
  ctx.strokeStyle = INK; ctx.lineWidth = OW * 0.7; ctx.lineCap = 'round';
  for (let i = 1; i < fingers; i++){
    const yy = -r * 0.55 + (r * 1.1) * i / fingers;
    ctx.beginPath(); ctx.moveTo(r * (0.35 + grip * 0.2), yy); ctx.lineTo(r * 0.92, yy * 0.9); ctx.stroke();
  }
  ctx.restore();
}

// ---------- shared eye ----------
// e: {open:0..1, lookX,lookY (-1..1), brow: -1(angry/in-down)..1(worried/in-up), browH (raise), wet:0..1, squint:0..1}
function eye(ctx, x, y, rx, ry, e, side, opts){
  const o = Object.assign({iris: '#6b3e26', irisR: 0.62, lash: false, lid: '#9a9aa8', sclera: '#fffaf2'}, opts || {});
  const open = clamp(e.open == null ? 1 : e.open, 0, 1);
  const lx = clamp(e.lookX || 0, -1, 1), ly = clamp(e.lookY || 0, -1, 1);
  // sclera
  const s = ell(x, y, rx, ry);
  ctx.save();
  fs(ctx, s, o.sclera, OW * 0.8);
  ctx.clip(s);
  // iris + pupil (soft cocoa)
  const ir = rx * o.irisR;
  const ix = x + lx * (rx - ir * 0.75), iy = y + ly * (ry - ir * 0.8) + ry * 0.05;
  const g = ctx.createRadialGradient(ix - ir * 0.2, iy - ir * 0.3, ir * 0.1, ix, iy, ir);
  g.addColorStop(0, shadeHex(o.iris, 1.35)); g.addColorStop(1, o.iris);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ix, iy, ir, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(40,22,14,0.85)'; ctx.beginPath(); ctx.arc(ix, iy, ir * 0.45, 0, Math.PI * 2); ctx.fill();
  // highlights (bigger when wet)
  const wet = e.wet || 0;
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ix - ir * 0.32, iy - ir * 0.36, ir * (0.26 + wet * 0.12), 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(ix + ir * 0.3, iy + ir * 0.32, ir * (0.11 + wet * 0.08), 0, Math.PI * 2); ctx.fill();
  if (wet > 0){ ctx.globalAlpha = wet * 0.55; ctx.fillStyle = '#cfe7ff'; ctx.fillRect(x - rx, y + ry * 0.45, rx * 2, ry); }
  ctx.globalAlpha = 1;
  // upper lid (closes from top), lower lid (squint from bottom)
  const topY = y - ry + (ry * 2) * (1 - open) * 0.98;
  ctx.fillStyle = o.lid;
  ctx.beginPath(); ctx.moveTo(x - rx - 2, y - ry - 2); ctx.lineTo(x + rx + 2, y - ry - 2);
  ctx.lineTo(x + rx + 2, topY + (open < 0.05 ? 0 : ry * 0.12)); ctx.quadraticCurveTo(x, topY - ry * 0.2 * open + ry * 0.25, x - rx - 2, topY + ry * 0.12); ctx.closePath(); ctx.fill();
  const sq = e.squint || 0;
  if (sq > 0){ const by = y + ry - ry * 1.1 * sq; ctx.beginPath(); ctx.moveTo(x - rx - 2, y + ry + 2); ctx.lineTo(x + rx + 2, y + ry + 2); ctx.lineTo(x + rx + 2, by); ctx.quadraticCurveTo(x, by + ry * 0.35 * sq, x - rx - 2, by); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  // lid line
  ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = OW * 1.05; ctx.lineCap = 'round';
  if (open < 0.08){ ctx.beginPath(); ctx.moveTo(x - rx, y + ry * 0.1); ctx.quadraticCurveTo(x, y + ry * 0.55, x + rx, y + ry * 0.1); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(x - rx * 1.02, topY + ry * 0.12); ctx.quadraticCurveTo(x, topY - ry * 0.2 * open + ry * 0.25, x + rx * 1.02, topY + ry * 0.12); ctx.stroke(); }
  if (o.lash){ // two little outer lashes
    const ox = side > 0 ? x + rx : x - rx, d = side > 0 ? 1 : -1, ly2 = (open < 0.08 ? y + ry * 0.1 : topY + ry * 0.1);
    ctx.lineWidth = OW * 0.9;
    ctx.beginPath(); ctx.moveTo(ox - d * 2, ly2); ctx.lineTo(ox + d * rx * 0.38, ly2 - ry * 0.32); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ox - d * rx * 0.25, ly2 - ry * 0.18); ctx.lineTo(ox + d * rx * 0.12, ly2 - ry * 0.52); ctx.stroke();
  }
  ctx.restore();
}
// brow: x,y centre above the eye; w half width; side +1 = right eye (inner end is LEFT for right eye when facing camera)
function brow(ctx, x, y, w, b, side, color, thick){
  // b: -1 angry (inner down), +1 worried (inner up); h raise
  const tilt = (b || 0) * w * 0.7;
  const inner = side > 0 ? -1 : 1; // inner end direction in x
  const xi = x + inner * w, xo = x - inner * w;
  const yi = y - tilt, yo = y + tilt * 0.35;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = thick; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(xi, yi); ctx.quadraticCurveTo(x, Math.min(yi, yo) - w * 0.22, xo, yo); ctx.stroke(); ctx.restore();
}

// hex helpers
function shadeHex(hex, k){
  const n = parseInt(hex.slice(1), 16); let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r = clamp(Math.round(r * k), 0, 255); g = clamp(Math.round(g * k), 0, 255); b = clamp(Math.round(b * k), 0, 255);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

// ============ ELEPHANT (Nia + Tavi share the rig) ============
const NIA = { skin: '#a3a1b3', skinD: '#85839a', inner: '#d9a7b0', shirt: '#c4673a', shirtD: '#a3532c', over: '#2f5f63', overD: '#244b4f', scarf: '#e8b04b', tusk: true, lash: true, h: 1.0, head: 1.0, iris: '#6b3e26' };
const TAVI = { skin: '#9aa3b6', skinD: '#7d869c', inner: '#dfb0b5', shirt: '#e3b341', shirtD: '#c69a2f', stripe: '#fff6df', shorts: '#5b6b3a', shortsD: '#48552d', tusk: false, lash: false, h: 0.8, head: 1.12, iris: '#7a4a2c' };

function elephant(ctx, C, st){
  st = st || {};
  const e = Object.assign({open: 1, lookX: 0.2, lookY: 0, brow: 0, browH: 0, wet: 0, squint: 0}, st.eye || {});
  if (st.blink) e.open = Math.min(e.open, 1 - st.blink);
  const br = st.breathe || 0;
  ctx.save();
  ctx.scale((st.dir || 1) * C.h, C.h);
  // ground shadow
  ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.ellipse(8, 0, 95, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();

  const hs = C.head;               // head scale
  const hx = 12 + (st.headX || 0), hy = -330 + br * 1.5 + (st.headY || 0);
  const tilt = st.tilt || 0;       // head tilt radians
  const shoulderY = -250 + br;

  // ---- far arm (behind body) ----
  const armF = st.armF || {sh: [62, shoulderY + 8], el: [86, -175], hd: [80, -120]};
  limb(ctx, [armF.sh, armF.el, armF.hd], 30, C.skinD);
  hand(ctx, armF.hd[0], armF.hd[1], 15, armF.a == null ? 1.6 : armF.a, C.skinD);

  // ---- legs ----
  const legC = C.over || C.shorts, legCD = C.overD || C.shortsD;
  fs(ctx, P('M-58 -125 L-60 -18 Q-60 0 -40 0 L-14 0 Q2 0 0 -18 L-2 -125 Z'), C.skin);
  fs(ctx, P('M14 -125 L12 -18 Q12 0 32 0 L58 0 Q74 0 72 -18 L70 -125 Z'), C.skinD);
  // toenails
  ctx.save(); ctx.fillStyle = '#efe6d6'; ctx.strokeStyle = INK; ctx.lineWidth = 2;
  for (const [x0] of [[-50], [-36], [-22], [22], [36], [50]]){ ctx.beginPath(); ctx.ellipse(x0 + (x0 > 0 ? 6 : 0), -7, 6, 5, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); }
  ctx.restore();
  if (C.shorts){
    fs(ctx, P('M-64 -175 L-66 -92 Q-40 -84 -6 -92 L4 -120 L14 -92 Q46 -84 78 -92 L76 -175 Z'), C.shorts);
  } else {
    // overall trousers to the shin
    fs(ctx, P('M-64 -175 L-64 -40 Q-36 -32 -4 -40 L4 -120 L12 -40 Q44 -32 76 -40 L76 -175 Z'), C.over);
    shade(ctx, P('M40 -175 L76 -175 L76 -40 Q60 -36 44 -40 Z'), '#000', 0.12);
  }

  // ---- body ----
  const body = P(`M-70 ${shoulderY + 10} Q-92 -170 -70 -150 Q-74 -120 -40 -112 L50 -112 Q86 -120 82 -150 Q98 -180 80 ${shoulderY + 10} Q8 ${shoulderY - 18} -70 ${shoulderY + 10} Z`);
  fs(ctx, body, C.shirt);
  shade(ctx, P(`M40 ${shoulderY} Q98 -190 80 -125 L50 -112 Q60 -170 40 ${shoulderY} Z`), C.shirtD, 0.9);
  if (C.stripe){ ctx.save(); ctx.clip(body); ctx.fillStyle = C.stripe; ctx.fillRect(-100, -205, 200, 14); ctx.restore(); ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = OW; ctx.stroke(body); ctx.restore(); }
  if (C.over){
    // overall bib + straps
    fs(ctx, P('M-44 -112 L-40 -200 Q10 -208 58 -200 L62 -112 Z'), C.over);
    fs(ctx, P('M-40 -200 L-56 -246 L-44 -250 L-26 -202 Z'), C.over);
    fs(ctx, P('M58 -200 L70 -244 L58 -248 L44 -202 Z'), C.overD);
    ctx.save(); ctx.fillStyle = '#d8b25a'; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    for (const [bx, by] of [[-33, -196], [51, -196]]){ ctx.beginPath(); ctx.arc(bx, by, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    // pocket
    fs(ctx, P('M-8 -182 L28 -182 L26 -156 L-6 -156 Z'), C.overD, 2);
  }
  // scarf / neckerchief (Nia)
  if (C.scarf){
    fs(ctx, P(`M-44 ${shoulderY - 2} Q12 ${shoulderY + 24} 66 ${shoulderY - 2} Q12 ${shoulderY + 6} -44 ${shoulderY - 2} Z`), C.scarf);
    fs(ctx, P(`M8 ${shoulderY + 10} L22 ${shoulderY + 44} L30 ${shoulderY + 12} Z`), shadeHex(C.scarf, 0.88), 2.4);
  }

  // ---- head (with ears) ----
  ctx.save();
  ctx.translate(hx, hy); ctx.rotate(tilt); ctx.scale(hs, hs);
  const earF = st.earF || 0;   // ear flap (0..1)
  // far ear (peeks right of the head)
  ctx.save(); ctx.translate(66, -8); ctx.rotate(0.15 + earF * 0.08);
  const farEar = P('M-6 -46 Q52 -64 62 -10 Q66 34 26 52 Q4 58 -6 40 Z');
  fs(ctx, farEar, C.skinD); shade(ctx, P('M4 -34 Q44 -46 50 -10 Q52 22 24 38 Q12 40 6 30 Z'), C.inner, 0.75);
  ctx.restore();
  // near ear (big, left, behind the face)
  ctx.save(); ctx.translate(-50, -6); ctx.rotate(-0.08 - earF * 0.12);
  const nearEar = P('M10 -60 Q-74 -86 -96 -20 Q-108 40 -60 70 Q-26 88 -4 58 Q4 30 10 -60 Z');
  fs(ctx, nearEar, C.skin); shade(ctx, P('M2 -46 Q-60 -66 -80 -18 Q-88 30 -54 54 Q-30 68 -14 46 Z'), C.inner, 0.7);
  ctx.restore();
  // skull
  const skull = P('M-74 -2 Q-80 -78 -8 -84 Q72 -86 78 -6 Q82 40 46 62 Q6 76 -34 64 Q-78 46 -74 -2 Z');
  fs(ctx, skull, C.skin);
  shade(ctx, P('M40 -70 Q80 -50 78 -6 Q82 40 46 62 L34 62 Q66 20 40 -70 Z'), C.skinD, 0.8);
  // forehead wrinkles
  ctx.save(); ctx.strokeStyle = C.skinD; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6, -58); ctx.quadraticCurveTo(10, -64, 26, -58); ctx.stroke(); ctx.restore();

  // eyes (3/4 view: near eye left larger, far eye right)
  const er = C.lash ? 1 : 1.12;
  const eo = {iris: C.iris, lash: C.lash, lid: C.skin};
  eye(ctx, -26, -26, 16 * er, 19 * er, e, -1, eo);
  eye(ctx, 34, -24, 13.5 * er, 17.5 * er, e, 1, Object.assign({}, eo, {lid: C.skinD}));
  const bh = -(e.browH || 0) * 10;
  brow(ctx, -26, -52 + bh, 16, e.brow, -1, '#4a4558', 5);
  brow(ctx, 34, -49 + bh, 13, e.brow, 1, '#4a4558', 4.6);
  // cheeks
  if (st.blush){ ctx.save(); ctx.globalAlpha = 0.35 * st.blush; ctx.fillStyle = '#e88f8f'; ctx.beginPath(); ctx.ellipse(-36, 6, 13, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(46, 8, 10, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }

  // mouth (to the right of the trunk base, 3/4) — drawn before the trunk
  mouthE(ctx, -16, 50, st.mouth || 'neutral', st.talk || 0, C);
  // tusks
  if (C.tusk){ fs(ctx, P('M-42 46 Q-50 62 -40 70 Q-40 58 -34 48 Z'), '#f4ead2', 2.2); fs(ctx, P('M40 46 Q42 62 52 68 Q48 56 48 46 Z'), '#efe4c8', 2.2); }
  // trunk
  trunk(ctx, C, st.trunk || {});
  ctx.restore();   // head

  // ---- near arm (front) ----
  const armN = st.armN || {sh: [-62, shoulderY + 8], el: [-84, -175], hd: [-74, -120]};
  if (C.shirt && armN.sleeve !== false){
    limb(ctx, [armN.sh, [lerp(armN.sh[0], armN.el[0], 0.5), lerp(armN.sh[1], armN.el[1], 0.5)], armN.el], 38, C.shirt);
  }
  limb(ctx, [armN.el, armN.hd], 30, C.skin);
  if (C.shirt){ // sleeve cuff over the elbow
    ctx.save(); ctx.translate(armN.el[0], armN.el[1]); ctx.rotate(Math.atan2(armN.hd[1] - armN.el[1], armN.hd[0] - armN.el[0]));
    fs(ctx, P('M-6 -21 L10 -21 L10 21 L-6 21 Z'), C.shirtD, 2.6); ctx.restore();
  }
  hand(ctx, armN.hd[0], armN.hd[1], 16, armN.a == null ? 1.5 : armN.a, C.skin, 3, armN.grip || 0);
  if (st.prop) st.prop(ctx);
  ctx.restore();
}

function mouthE(ctx, x, y, m, talk, C){
  ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = OW; ctx.lineCap = 'round';
  const t = clamp(talk, 0, 1);
  if (t > 0.05 || m === 'open' || m === 'o'){
    const h = (m === 'o' ? 10 : 4) + t * 12;
    const p = P(`M${x - 13} ${y} Q${x} ${y + h * 1.6} ${x + 13} ${y - 2} Q${x} ${y + 2} ${x - 13} ${y} Z`);
    fs(ctx, p, '#6e3b3b', OW);
    ctx.save(); ctx.clip(p); ctx.fillStyle = '#d97c7c'; ctx.beginPath(); ctx.ellipse(x, y + h * 1.3, 8, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  } else if (m === 'smile'){ ctx.beginPath(); ctx.moveTo(x - 14, y - 4); ctx.quadraticCurveTo(x, y + 10, x + 14, y - 8); ctx.stroke(); }
  else if (m === 'smallsmile'){ ctx.beginPath(); ctx.moveTo(x - 11, y - 1); ctx.quadraticCurveTo(x, y + 6, x + 12, y - 4); ctx.stroke(); }
  else if (m === 'flat'){ ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x + 12, y - 1); ctx.stroke(); }
  else if (m === 'press'){ ctx.beginPath(); ctx.moveTo(x - 11, y + 1); ctx.quadraticCurveTo(x, y - 3, x + 11, y + 1); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 13, y + 3); ctx.lineTo(x - 10, y); ctx.stroke(); }
  else if (m === 'frown'){ ctx.beginPath(); ctx.moveTo(x - 12, y + 3); ctx.quadraticCurveTo(x, y - 5, x + 12, y + 3); ctx.stroke(); }
  else if (m === 'wobble'){ ctx.beginPath(); ctx.moveTo(x - 12, y + 2); ctx.quadraticCurveTo(x - 6, y - 3, x, y + 1); ctx.quadraticCurveTo(x + 6, y + 4, x + 12, y); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(x - 11, y); ctx.quadraticCurveTo(x, y + 3, x + 11, y - 1); ctx.stroke(); }
  ctx.restore();
}

// trunk: cubic S from between the eyes; {curl: -1 tucked .. 0 hanging .. 1 lifted, sway: -1..1}
function trunk(ctx, C, t){
  const curl = t.curl || 0, sway = t.sway || 0;
  const p0 = [5, -2];
  const tip = [30 + sway * 22 + curl * 34, 104 - curl * 70];
  const c1 = [3, 40];
  const c2 = [tip[0] - 26 - curl * 10, tip[1] - 34 + curl * 10];
  const N = 24, L = [], R = [];
  const bz = (u, a, b, c, d) => (1-u)**3*a + 3*(1-u)**2*u*b + 3*(1-u)*u*u*c + u**3*d;
  const dbz = (u, a, b, c, d) => 3*(1-u)**2*(b-a) + 6*(1-u)*u*(c-b) + 3*u*u*(d-c);
  for (let i = 0; i <= N; i++){
    const u = i / N;
    const x = bz(u, p0[0], c1[0], c2[0], tip[0]), y = bz(u, p0[1], c1[1], c2[1], tip[1]);
    const dx = dbz(u, p0[0], c1[0], c2[0], tip[0]), dy = dbz(u, p0[1], c1[1], c2[1], tip[1]);
    const len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
    const w = lerp(25, 10, Math.pow(u, 0.8));
    L.push([x + nx * w, y + ny * w]); R.push([x - nx * w, y - ny * w]);
  }
  const body = new Path2D(); body.moveTo(L[0][0], L[0][1]);
  for (const q of L) body.lineTo(q[0], q[1]);
  const mx = (L[N][0] + R[N][0]) / 2, my = (L[N][1] + R[N][1]) / 2;
  const tx = tip[0] - c2[0], ty = tip[1] - c2[1], tl = Math.hypot(tx, ty) || 1;
  body.quadraticCurveTo(mx + tx / tl * 12, my + ty / tl * 12, R[N][0], R[N][1]);
  for (let i = N; i >= 0; i--) body.lineTo(R[i][0], R[i][1]);
  body.closePath();
  ctx.fillStyle = C.skin; ctx.fill(body);
  // outline only the sides + tip (the base melts into the face)
  const edge = new Path2D(); edge.moveTo(L[3][0], L[3][1]);
  for (let i = 3; i <= N; i++) edge.lineTo(L[i][0], L[i][1]);
  edge.quadraticCurveTo(mx + tx / tl * 12, my + ty / tl * 12, R[N][0], R[N][1]);
  for (let i = N; i >= 3; i--) edge.lineTo(R[i][0], R[i][1]);
  ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = OW; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(edge);
  // soft shade on the far side
  ctx.globalAlpha = 0.5; ctx.strokeStyle = C.skinD; ctx.lineWidth = 6; ctx.beginPath();
  for (let i = 4; i <= N - 2; i++){ const q = [lerp(R[i][0], L[i][0], 0.18), lerp(R[i][1], L[i][1], 0.18)]; i === 4 ? ctx.moveTo(q[0], q[1]) : ctx.lineTo(q[0], q[1]); } ctx.stroke();
  ctx.globalAlpha = 1;
  // wrinkles
  ctx.strokeStyle = C.skinD; ctx.lineWidth = 2;
  for (const i of [9, 12, 15, 18]){ const a = [lerp(L[i][0], R[i][0], 0.15), lerp(L[i][1], R[i][1], 0.15)], b = [lerp(L[i][0], R[i][0], 0.6), lerp(L[i][1], R[i][1], 0.6)]; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0]+b[0])/2, (a[1]+b[1])/2 + 3, b[0], b[1]); ctx.stroke(); }
  ctx.restore();
}

// ============ KITO (weaverbird) ============
const KITO = { body: '#f2c12e', bodyD: '#d8a11c', mask: '#2a1f1a', beak: '#4a3a33', leg: '#d9937a', visor: '#3f8f5a', iris: '#7a4a24' };
function kito(ctx, st){
  st = st || {}; const C = KITO;
  const e = Object.assign({open: 1, lookX: 0.3, lookY: 0, brow: 0, browH: 0, squint: 0}, st.eye || {});
  if (st.blink) e.open = Math.min(e.open, 1 - st.blink);
  const br = st.breathe || 0, s = st.scale || 1;
  ctx.save(); ctx.scale((st.dir || 1) * s, s);
  ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.ellipse(0, 0, 30, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  // legs
  ctx.save(); ctx.strokeStyle = C.leg; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const lx of [-8, 8]){ ctx.beginPath(); ctx.moveTo(lx, -26); ctx.lineTo(lx, -2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(lx - 7, 0); ctx.lineTo(lx + 9, 0); ctx.stroke(); }
  ctx.restore();
  // tail
  fs(ctx, P('M-26 -40 L-50 -26 L-46 -18 L-22 -30 Z'), C.bodyD, 2.6);
  // body (egg)
  const by = -60 + br * 0.5;
  const body = ell(0, by, 34, 38);
  fs(ctx, body, C.body);
  shade(ctx, ell(10, by + 14, 22, 20), '#fff4c8', 0.45);
  // far wing (behind)
  const wF = st.wingF || {a: -0.2};
  ctx.save(); ctx.translate(18, by - 6); ctx.rotate(wF.a);
  fs(ctx, P('M0 0 Q30 4 34 24 Q26 30 22 26 Q24 34 16 34 Q14 40 6 36 Q-4 20 0 0 Z'), C.bodyD, 2.6); ctx.restore();
  // head
  const hy = by - 46 + (st.headY || 0), hx = 6 + (st.headX || 0);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(st.tilt || 0);
  const head = ell(0, 0, 30, 27);
  fs(ctx, head, C.body);
  // black mask (village weaver)
  ctx.save(); ctx.clip(head); ctx.fillStyle = C.mask; ctx.beginPath();
  ctx.moveTo(-2, -26); ctx.quadraticCurveTo(30, -18, 30, 10); ctx.quadraticCurveTo(14, 30, -8, 22); ctx.quadraticCurveTo(-14, 6, -2, -26); ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = OW; ctx.stroke(head); ctx.restore();
  // pencil tucked into the crown feathers (the accountant)
  ctx.save(); ctx.translate(-14, -26); ctx.rotate(-0.5);
  fs(ctx, P('M-22 -4 L18 -4 L18 4 L-22 4 Z'), '#e9a23b', 2.2);
  fs(ctx, P('M18 -4 L28 0 L18 4 Z'), '#f1d6a8', 2.2);
  fs(ctx, P('M-26 -4 L-22 -4 L-22 4 L-26 4 Z'), '#e58a8a', 2.2);
  ctx.restore();
  // crown tuft
  fs(ctx, P('M-6 -26 Q-2 -40 6 -30 Q10 -40 14 -26 Z'), C.body, 2.4);
  // eye: big, warm, on a pale eye-ring so it reads on the black mask
  const ex0 = 4, ey0 = -6;
  ctx.save(); ctx.fillStyle = '#f7e6b8'; ctx.beginPath(); ctx.ellipse(ex0, ey0, 13, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  eye(ctx, ex0, ey0, 10.5, 11.5, e, 1, {iris: C.iris, irisR: 0.64, lid: '#f7e6b8', sclera: '#fffaf2'});
  brow(ctx, ex0 - 2, ey0 - 19 - (e.browH || 0) * 6, 11, e.brow, 1, '#3b2a26', 4.4);
  // beak (upper + lower)
  const open = clamp((st.talk || 0) * 0.7 + (st.beakOpen || 0), 0, 1);
  const grin = st.grin || 0;
  ctx.save(); ctx.translate(24, 6);
  fs(ctx, P(`M0 -8 Q14 -8 26 ${2 - open * 3} Q12 ${2 + open * 2} 0 2 Z`), C.beak, 2.6);
  fs(ctx, P(`M0 3 Q12 ${4 + open * 10} 22 ${4 + open * 8} Q10 ${12 + open * 10} 0 9 Z`), shadeHex(C.beak, 1.25), 2.6);
  ctx.restore();
  // gape smile: warm yellow line from the beak corner back along the cheek, lifting with the grin
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#f6d36b'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(25, 10); ctx.quadraticCurveTo(14, 16 + grin * 2, 4 - grin * 4, 13 - grin * 7); ctx.stroke();
  if (grin > 0.6){ ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(4 - grin * 4, 13 - grin * 7); ctx.lineTo(-1 - grin * 4, 12 - grin * 6); ctx.stroke(); }
  ctx.restore();
  ctx.restore();   // head
  // near wing (front) — doubles as a hand; may hold the ledger
  const wN = st.wingN || {a: 0.3};
  ctx.save(); ctx.translate(-10, by - 8); ctx.rotate(wN.a);
  fs(ctx, P('M0 0 Q32 2 38 26 Q30 32 26 28 Q28 38 18 38 Q16 44 8 40 Q-6 24 0 0 Z'), C.bodyD, 2.6);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(8, 8); ctx.quadraticCurveTo(20, 16, 22, 30); ctx.stroke();
  if (st.ledger){ // tiny ledger held at the wing tip
    ctx.translate(30, 30); ctx.rotate(-wN.a - 0.15);
    fs(ctx, P('M-14 -10 L16 -12 L18 14 L-12 16 Z'), '#8b3a2e', 2.4);
    fs(ctx, P('M-10 -7 L13 -9 L14 11 L-8 12 Z'), '#f6ecd6', 1.4);
    ctx.strokeStyle = '#9aa'; ctx.lineWidth = 1; for (let i = 0; i < 4; i++){ ctx.beginPath(); ctx.moveTo(-7, -3 + i * 4); ctx.lineTo(11, -4 + i * 4); ctx.stroke(); }
  }
  ctx.restore();
  if (st.sweat){ ctx.save(); ctx.globalAlpha = st.sweat; fs(ctx, P('M-16 -150 Q-23 -138 -16 -131 Q-9 -138 -16 -150 Z'), '#bfe3ff', 2); ctx.restore(); }
  ctx.restore();
}

// ============ SEFA (grey heron) ============
const SEFA = { body: '#b9bfc7', bodyD: '#9097a2', neck: '#eef0f2', crest: '#2b2a33', beak: '#e9b53a', leg: '#c9a25a', wrap: '#2f3f7a', wrapP: '#e0a53a', iris: '#8a5a20' };
function sefa(ctx, st){
  st = st || {}; const C = SEFA;
  const e = Object.assign({open: 1, lookX: 0.3, lookY: 0, brow: 0, browH: 0, squint: 0}, st.eye || {});
  if (st.blink) e.open = Math.min(e.open, 1 - st.blink);
  const br = st.breathe || 0, s = st.scale || 1, still = st.still || 0;
  ctx.save(); ctx.scale((st.dir || 1) * s, s);
  ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.ellipse(0, 0, 60, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  // legs (long)
  ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 11; ctx.lineCap = 'round';
  for (const lx of [-14, 14]){ ctx.beginPath(); ctx.moveTo(lx, -150); ctx.lineTo(lx + 2, -4); ctx.stroke(); }
  ctx.strokeStyle = C.leg; ctx.lineWidth = 6;
  for (const lx of [-14, 14]){ ctx.beginPath(); ctx.moveTo(lx, -150); ctx.lineTo(lx + 2, -4); ctx.stroke(); }
  // toes
  ctx.lineWidth = 4; for (const lx of [-14, 14]){ for (const d of [-16, 0, 18]){ ctx.beginPath(); ctx.moveTo(lx + 2, -2); ctx.lineTo(lx + 2 + d, 0); ctx.stroke(); } }
  ctx.restore();
  // body (with wrap)
  const by = -205 + br;
  const body = P(`M-46 ${by - 50} Q-70 ${by + 10} -40 ${by + 60} Q0 ${by + 80} 40 ${by + 56} Q66 ${by + 10} 44 ${by - 50} Q0 ${by - 74} -46 ${by - 50} Z`);
  fs(ctx, body, C.body);
  // tail feathers
  fs(ctx, P(`M-36 ${by + 52} L-58 ${by + 96} L-30 ${by + 70} L-24 ${by + 100} L-10 ${by + 66} Z`), C.bodyD, 2.6);
  // indigo wrap with ochre pattern
  const wrap = P(`M-52 ${by - 30} Q0 ${by - 6} 52 ${by - 30} L48 ${by + 40} Q0 ${by + 62} -46 ${by + 40} Z`);
  fs(ctx, wrap, C.wrap);
  ctx.save(); ctx.clip(wrap); ctx.strokeStyle = C.wrapP; ctx.lineWidth = 3;
  for (let i = -3; i <= 3; i++){ ctx.beginPath(); for (let j = 0; j < 6; j++){ const x = -60 + j * 24, y = by - 10 + i * 16 + (j % 2 ? 6 : -6); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  ctx.restore(); ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = OW; ctx.stroke(wrap); ctx.restore();
  // neck (S-curve), head position
  const nx = 18 + (st.headX || 0) + still * 4, ny = by - 150 + (st.headY || 0);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 30 + OW * 2;
  const neck = new Path2D(); neck.moveTo(4, by - 52); neck.bezierCurveTo(-26, by - 90, 40 + still * 6, by - 110, nx, ny);
  ctx.stroke(neck); ctx.strokeStyle = C.neck; ctx.lineWidth = 30; ctx.stroke(neck);
  // black streak down the front of the neck
  ctx.strokeStyle = '#3a3a44'; ctx.lineWidth = 3; ctx.setLineDash([6, 7]); ctx.beginPath(); ctx.moveTo(12, by - 58); ctx.bezierCurveTo(-12, by - 90, 50, by - 110, nx + 10, ny + 14); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  // wing hands (folded wing tips work as hands)
  const wN = st.wingN || {sh: [-30, by - 30], hd: [-8, by + 30]};
  limb(ctx, [wN.sh, wN.hd], 22, C.bodyD);
  ctx.save(); ctx.translate(wN.hd[0], wN.hd[1]); ctx.rotate(Math.atan2(wN.hd[1] - wN.sh[1], wN.hd[0] - wN.sh[0]) - Math.PI / 2);
  fs(ctx, P('M-12 0 L-14 22 L-6 16 L-2 26 L4 16 L10 22 L12 0 Z'), C.bodyD, 2.4); ctx.restore();
  if (st.prop) st.prop(ctx, wN.hd);
  // head
  ctx.save(); ctx.translate(nx, ny); ctx.rotate((st.tilt || 0)); ctx.scale(1.5, 1.5);
  const head = ell(0, 0, 26, 22);
  fs(ctx, head, C.neck);
  // black crest stripe from the eye back + plume (flattens when still)
  ctx.save(); ctx.clip(head); ctx.fillStyle = C.crest; ctx.beginPath(); ctx.moveTo(14, -10); ctx.quadraticCurveTo(-6, -22, -30, -8); ctx.lineTo(-30, -2); ctx.quadraticCurveTo(-4, -12, 14, -4); ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = OW; ctx.stroke(head); ctx.restore();
  const plumeUp = (1 - still) * (st.plume == null ? 0.3 : st.plume);
  ctx.save(); ctx.strokeStyle = C.crest; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const k of [0, 1]){ ctx.beginPath(); ctx.moveTo(-20, -10 + k * 4); ctx.quadraticCurveTo(-44, -14 - plumeUp * 20 + k * 4, -64, -6 - plumeUp * 26 + k * 6); ctx.stroke(); }
  ctx.restore();
  // eye
  eye(ctx, 6, -4, 10, 11, e, 1, {iris: C.iris, irisR: 0.62, lid: C.neck, lash: true});
  brow(ctx, 6, -19 - (e.browH || 0) * 6, 10, e.brow, 1, C.crest, 3.4);
  // dagger beak (opens to talk)
  const open = clamp((st.talk || 0) * 0.8 + (st.beakOpen || 0), 0, 1);
  fs(ctx, P(`M20 -6 L74 ${-2 - open * 4} L20 2 Z`), C.beak, 2.6);
  fs(ctx, P(`M20 4 L70 ${4 + open * 10} L20 10 Z`), shadeHex(C.beak, 0.85), 2.6);
  // reading glasses perched on the beak base
  if (st.glasses !== false){ ctx.save(); ctx.strokeStyle = '#6b4b2a'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(8, -3, 13, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-5, -5); ctx.lineTo(-24, -8); ctx.stroke(); ctx.restore(); }
  ctx.restore();
  ctx.restore();
}

// ============ BRIDE (young hippo) ============
const BRIDE = { skin: '#b9979c', skinD: '#9b7a80', snout: '#d7b2b4', dress: '#fbf6ee', dressD: '#e6ddcf', veil: 'rgba(255,255,255,0.72)', iris: '#6b3e26' };
function bride(ctx, st){
  st = st || {}; const C = BRIDE;
  const e = Object.assign({open: 1, lookX: 0, lookY: 0.3, brow: 0.6, browH: 0, squint: 0, wet: 0}, st.eye || {});
  if (st.blink) e.open = Math.min(e.open, 1 - st.blink);
  const br = st.breathe || 0, s = st.scale || 1, shrink = st.shrink || 0;
  ctx.save(); ctx.scale((st.dir || 1) * s, s);
  ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.ellipse(0, 0, 90, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  // dress (bell)
  const dy = -150 + br;
  const dress = P(`M-56 ${dy} Q-100 -60 -96 -6 Q0 12 96 -6 Q100 -60 56 ${dy} Q0 ${dy - 14} -56 ${dy} Z`);
  fs(ctx, dress, C.dress);
  shade(ctx, P(`M30 ${dy} Q96 -60 96 -6 Q70 0 50 2 Q76 -70 30 ${dy} Z`), C.dressD, 0.9);
  ctx.save(); ctx.strokeStyle = C.dressD; ctx.lineWidth = 2; for (const x of [-40, -10, 20]){ ctx.beginPath(); ctx.moveTo(x, dy + 10); ctx.quadraticCurveTo(x - 10, -60, x - 18, -4); ctx.stroke(); } ctx.restore();
  // torso/shoulders
  const ty = dy - 60 + shrink * 10;
  fs(ctx, P(`M-62 ${ty + 70} Q-80 ${ty + 10} -40 ${ty - 6} Q0 ${ty - 16} 44 ${ty - 6} Q84 ${ty + 10} 64 ${ty + 70} Z`), C.dress);
  // head
  const hx = 8 + (st.headX || 0), hy = ty - 58 + shrink * 16 + (st.headY || 0);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(st.tilt || 0);
  // veil (behind)
  ctx.save(); ctx.fillStyle = C.veil; ctx.strokeStyle = 'rgba(160,150,150,0.6)'; ctx.lineWidth = 2;
  const veil = P('M-40 -46 Q-110 0 -96 150 Q-60 170 -30 150 Q-40 40 -10 -40 Z'); ctx.fill(veil); ctx.stroke(veil); ctx.restore();
  // ears
  fs(ctx, ell(-36, -58, 10, 12, -0.5), C.skinD); fs(ctx, ell(32, -60, 9, 11, 0.5), C.skinD);
  // head: domed top with eyes, wide rounded muzzle below
  const headP = ell(-2, -30, 44, 38);
  fs(ctx, headP, C.skin);
  shade(ctx, P('M26 -60 Q46 -40 42 -10 L30 -10 Q36 -40 26 -60 Z'), C.skinD, 0.7);
  const snout = P('M-58 14 Q-62 -14 -20 -16 L30 -16 Q70 -14 66 16 Q64 52 4 54 Q-56 52 -58 14 Z');
  fs(ctx, snout, C.snout);
  shade(ctx, P('M40 -12 Q68 -4 66 16 Q64 46 28 52 Q54 30 40 -12 Z'), C.skin, 0.35);
  ctx.save(); ctx.fillStyle = C.skinD; ctx.beginPath(); ctx.ellipse(-20, -4, 6, 4, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(28, -4, 6, 4, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  // mouth line on the snout
  ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = OW; ctx.lineCap = 'round';
  const m = st.mouth || 'worry', t = st.talk || 0;
  if (t > 0.05){ const p = ell(4, 31 + t * 3, 11 + t * 5, 2.5 + t * 9); fs(ctx, p, '#6e3b3b'); ctx.save(); ctx.clip(p); ctx.fillStyle = '#d97c7c'; ctx.beginPath(); ctx.ellipse(4, 31 + t * 9, 8, 4 + t * 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  else if (m === 'smallsmile'){ ctx.beginPath(); ctx.moveTo(-24, 28); ctx.quadraticCurveTo(4, 40, 32, 28); ctx.stroke(); }
  else if (m === 'press'){ ctx.beginPath(); ctx.moveTo(-20, 32); ctx.quadraticCurveTo(4, 28, 28, 32); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-24, 34); ctx.quadraticCurveTo(4, 24, 32, 34); ctx.stroke(); }
  ctx.restore();
  // eyes (set high on the head)
  eye(ctx, -18, -36, 11, 13, e, -1, {iris: C.iris, lid: C.skin, lash: true});
  eye(ctx, 18, -37, 10, 12.5, e, 1, {iris: C.iris, lid: C.skin, lash: true});
  brow(ctx, -18, -54 - (e.browH || 0) * 7, 11, e.brow, -1, '#4f3438', 4.4);
  brow(ctx, 18, -55 - (e.browH || 0) * 7, 10, e.brow, 1, '#4f3438', 4.2);
  // flower crown + veil comb
  for (const [fx, fy, c] of [[-24, -68, '#f3b6c4'], [-10, -72, '#ffffff'], [4, -73, '#f7d48a'], [18, -71, '#f3b6c4']]){ fs(ctx, ell(fx, fy, 7, 6), c, 2); }
  ctx.restore();
  // arms holding the cake (in front of the chest), or not
  const cake = st.cake !== false;
  if (cake){
    const cx = 10 + (st.cakeX || 0), cy = ty + 78 + (st.cakeY || 0);
    // forearms + hands under/around the cake board
    limb(ctx, [[-54, ty + 20], [-60, cy + 20], [cx - 40, cy + 34]], 26, C.skin);
    limb(ctx, [[58, ty + 20], [74, cy + 16], [cx + 44, cy + 34]], 26, C.skinD);
    drawCake(ctx, cx, cy + 34, 1, st.cakeTilt || 0);
    hand(ctx, cx - 44, cy + 32, 13, 0.2, C.skin); hand(ctx, cx + 48, cy + 32, 13, 2.9, C.skinD);
  } else {
    const aN = st.armN || {sh: [-54, ty + 20], hd: [-70, ty + 110]}, aF = st.armF || {sh: [58, ty + 20], hd: [76, ty + 110]};
    limb(ctx, [aF.sh, aF.hd], 26, C.skinD); hand(ctx, aF.hd[0], aF.hd[1], 13, 1.6, C.skinD);
    limb(ctx, [aN.sh, aN.hd], 26, C.skin); hand(ctx, aN.hd[0], aN.hd[1], 13, 1.6, C.skin);
  }
  ctx.restore();
}

// three-tier wedding cake on a board; (x,y) = board centre
function drawCake(ctx, x, y, s, tilt){
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt || 0); ctx.scale(s, s);
  fs(ctx, P('M-62 0 L62 0 L58 9 L-58 9 Z'), '#c9a26a', 2.6); // board
  const tiers = [[-50, -40, 100, 40], [-36, -72, 72, 32], [-24, -98, 48, 26]];
  for (const [tx, ty, w, h] of tiers){
    fs(ctx, P(`M${tx} ${ty + h} L${tx} ${ty + 6} Q${tx} ${ty} ${tx + 6} ${ty} L${tx + w - 6} ${ty} Q${tx + w} ${ty} ${tx + w} ${ty + 6} L${tx + w} ${ty + h} Z`), '#fffaf0', 2.6);
    ctx.save(); ctx.strokeStyle = '#e9d6b8'; ctx.lineWidth = 3; ctx.beginPath();
    for (let i = 0; i <= 8; i++){ const px = tx + w * i / 8; ctx.lineTo(px, ty + 8 + (i % 2) * 5); } ctx.stroke(); ctx.restore();
  }
  for (const [fx, fy, c] of [[-30, -44, '#f3b6c4'], [26, -44, '#f3b6c4'], [-18, -76, '#f7d48a'], [16, -76, '#f7d48a'], [0, -104, '#f3b6c4']]) fs(ctx, ell(fx, fy, 6, 5), c, 1.8);
  ctx.restore();
}

if (typeof module !== 'undefined') module.exports = {};
