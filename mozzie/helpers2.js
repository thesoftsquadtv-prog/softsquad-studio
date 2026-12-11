const SKIN = '#eee0b4', SKIN_D = '#d6c38f', SHIRT = '#cfdde3', SHORTS = '#8e9883';
const W0 = 1920;
const ctx = document.getElementById('c').getContext('2d');
const INK = '#1d1b1a';
const ss = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
const lerp = (a, b, u) => a + (b - a) * u;
const win = (t, a, b, r = 0.2) => ss((t - a) / r) * (1 - ss((t - b) / r));
const key = (t, ks) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const [t0, v0] = ks[i - 1], [t1, v1] = ks[i]; return lerp(v0, v1, ss((t - t0) / (t1 - t0))); } return ks[ks.length - 1][1]; };

// ---------- hand-drawn line "boil" ----------
let BOIL = 0, HEADP = [300, 1150], BELLY = [500, 1200];
function hash(a, b){ let h = Math.sin(a * 127.1 + b * 311.7 + BOIL * 74.7) * 43758.5453; return h - Math.floor(h); }
let SALT = 0;
// brush line: one confident stroke whose width swells and tapers like an ink brush, with a gentle 3-frame boil
const BRUSH = 1.85;
function sk(pts, w = 3.2, closed = false, amp = 1.7){
  SALT++;
  const n = pts.length; if (n < 2) return;
  const a2 = Math.min(amp, 1.1) * 0.8;
  const q = pts.map((p, i) => [p[0] + (hash(i, SALT) - 0.5) * 2 * a2, p[1] + (hash(i + 31, SALT + 7) - 0.5) * 2 * a2]);
  if (closed) q.push(q[0]);
  const W = w * BRUSH, ph = hash(3, SALT) * 6.28;
  ctx.save(); ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 1; i < q.length; i++){
    const u = i / (q.length - 1);
    let k = 0.82 + 0.28 * Math.sin(u * 5.5 + ph);
    if (!closed) k *= Math.min(1, 0.35 + u * 4, 0.35 + (1 - u) * 4);
    ctx.lineWidth = Math.max(0.8, W * k);
    ctx.beginPath(); ctx.moveTo(q[i - 1][0], q[i - 1][1]); ctx.lineTo(q[i][0], q[i][1]); ctx.stroke();
  }
  ctx.restore();
}
const seg = (a, b, n = 6) => Array.from({length: n + 1}, (_, i) => [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]);
const quad = (a, c, b, n = 10) => Array.from({length: n + 1}, (_, i) => { const u = i / n; return [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]]; });
const circ = (cx, cy, rx, ry = rx, a0 = 0, a1 = Math.PI * 2.04, n = 34) => Array.from({length: n + 1}, (_, i) => { const a = lerp(a0, a1, i / n); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
const polyl = (...pts) => pts.flatMap((p, i) => i ? seg(pts[i - 1], p, 5).slice(1) : [p]);
function fillPts(pts, col, a = 1){ ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.restore(); }
function hatch(x0, y0, x1, y1, step = 16, a = 0.25){ ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip(); ctx.globalAlpha = a;
  for (let x = x0 - (y1 - y0); x < x1; x += step) sk(seg([x, y1], [x + (y1 - y0), y0], 3), 1.6, false, 1.2); ctx.restore(); }

// ---------- room ----------
const BED = {x0: 120, x1: 900, top: 1250, base: 1400};
function room(t, light){
  // paper
  ctx.fillStyle = '#c9cbb5'; ctx.fillRect(-300, -300, W + 600, H + 600);
  // back walls + corner + floor line
  sk(seg([700, -60], [700, 1120], 10), 3);
  sk(seg([700, 1120], [-60, 1310], 8), 3);
  sk(seg([700, 1120], [1140, 1290], 6), 3);
  // floor: boards converging to the corner, a rug, slippers, a glass of water
  fillPts([[-300, 1310], [700, 1120], [1400, 1290], [1400, 2300], [-300, 2300]], '#bdb79f', 1);
  for (let i = -6; i <= 9; i++){ const x = 700 + i * 210; sk(seg([700 + i * 24, 1122 + Math.abs(i) * 2], [x, 2200], 6), 1.6, false, 1.2); }
  const rug = circ(560, 1590, 360, 120); fillPts(rug, '#a89a86', 1); sk(rug, 3); sk(circ(560, 1590, 300, 92), 1.8);
  for (let i = 0; i < 26; i++){ const a = i / 26 * Math.PI * 2; sk(seg([560 + Math.cos(a) * 360, 1590 + Math.sin(a) * 120], [560 + Math.cos(a) * 384, 1590 + Math.sin(a) * 132], 1), 1.5, false, 1); }
  for (const [x, y, r] of [[330, 1520, -0.15], [430, 1545, 0.1]]){ ctx.save(); ctx.translate(x, y); ctx.rotate(r); const sl = circ(0, 0, 56, 22); fillPts(sl, '#e6e2d2', 1); sk(sl, 2.8); sk(quad([-10, -16], [20, -32], [44, -10]), 2.4); ctx.restore(); }
  const gl = [[935, 1112], [965, 1112], [962, 1148], [938, 1148]]; fillPts(gl, '#dfe8e8', 1); sk(polyl(...gl, gl[0]), 2.2); sk(seg([937, 1124], [963, 1124], 2), 1.4);
  // window on the left wall with the moon
  const win0 = [[150, 430], [470, 380], [470, 760], [150, 830]];
  fillPts(win0, light ? '#d8dccb' : '#a9b0a6', 1);
  sk(polyl(...win0, win0[0]), 3.4);
  sk(seg([310, 405], [310, 795], 5), 2.4); sk(seg([150, 630], [470, 570], 5), 2.4);
  sk(circ(400, 470, 30), 2.2); fillPts(circ(400, 470, 30), '#efeedd', 0.9);
  // a framed doodle on the back wall
  sk(polyl([800, 480], [960, 500], [958, 640], [800, 625], [800, 480]), 2.6);
  sk(quad([815, 600], [860, 520], [940, 590]), 2); sk(circ(905, 540, 14), 1.8);
  // nightstand + lamp (right)
  sk(polyl([890, 1150], [1060, 1150], [1060, 1420], [890, 1420], [890, 1150]), 3);
  sk(seg([890, 1260], [1060, 1260], 4), 2.2); sk(circ(975, 1210, 6), 2);
  sk(seg([975, 1150], [975, 1010], 4), 3);
  const shade = [[920, 1010], [1030, 1010], [1005, 930], [945, 930]];
  fillPts(shade, light ? '#f3e6a8' : '#d9d4bf', 1); sk(polyl(...shade, shade[0]), 3);
  // lamp pull-chain
  const pull = (t > 19.55 && t < 19.9) ? 18 * Math.sin((t - 19.55) / 0.35 * Math.PI) : 0;
  sk(seg([1012, 1010], [1012, 1060 + pull], 4), 1.6); sk(circ(1012, 1066 + pull, 5), 1.6);
}
function bed(blanket){
  // headboard (left)
  sk(polyl([BED.x0, BED.top + 40], [BED.x0, 1000], [BED.x0 + 40, 960], [BED.x0 + 80, 1000], [BED.x0 + 80, BED.top]), 3.4);
  // mattress
  const top = [[BED.x0 + 80, BED.top], [BED.x1, BED.top - 20], [BED.x1 + 30, BED.top + 30], [BED.x0 + 60, BED.top + 60]];
  fillPts(top, '#e8e6d8', 1); sk(polyl(...top, top[0]), 3.2);
  const side = [[BED.x0 + 60, BED.top + 60], [BED.x1 + 30, BED.top + 30], [BED.x1 + 30, BED.top + 120], [BED.x0 + 60, BED.top + 150]];
  fillPts(side, '#bcbfa8', 1); sk(polyl(...side, side[0]), 3.2);
  for (const x of [BED.x0 + 70, BED.x1 + 20]) sk(seg([x, BED.top + 140 - (x > 500 ? 30 : 0)], [x, BED.base + 20 - (x > 500 ? 30 : 0)], 3), 3.4);
  // pillow
  const pw = circ(250, 1222, 105, 34);
  fillPts(pw, '#f4f2e6', 1); sk(pw, 3);
  if (blanket === 'on'){
    const b = [[330, 1188], [520, 1150], [760, 1160], [880, 1176], [905, 1205], [900, 1262], [330, 1300], [300, 1240]];
    const curve = quad([330, 1188], [600, 1110], [870, 1176], 14).concat(quad([880, 1176], [930, 1190], [905, 1265], 5)).concat(seg([905, 1265], [330, 1305], 8)).concat(quad([330, 1305], [290, 1250], [330, 1188], 5));
    fillPts(curve, '#9fa78e', 1); sk(curve, 3.2);
    sk(quad([480, 1170], [560, 1215], [640, 1180]), 2); sk(quad([700, 1178], [760, 1220], [820, 1186]), 2);   // folds
    hatch(330, 1250, 905, 1305, 18, 0.25);
  } else if (blanket === 'heap'){
    const c = quad([700, 1210], [780, 1140], [880, 1200], 10).concat(quad([880, 1200], [930, 1240], [880, 1262], 5)).concat(quad([880, 1262], [760, 1290], [690, 1258], 6));
    fillPts(c, '#9fa78e', 1); sk(c, 3); sk(quad([740, 1215], [780, 1245], [830, 1215]), 2);
  }
}

// ---------- the guy (stick body, big expressive head, cowlick) ----------
function head(cx, cy, r, f){
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(f.tilt || 0);
  if (f.sq){ ctx.translate(0, r); ctx.scale(1 - f.sq * 0.5, 1 + f.sq); ctx.translate(0, -r); }
  // jug ears
  for (const sd of [-1, 1]){ const e = circ(sd * r * 0.98, r * 0.05, 24, 30); fillPts(e, SKIN, 1); if (f.red) fillPts(e, '#e2553f', 0.85 * (f.redA === undefined ? 1 : f.redA) * Math.min(1, f.red * 1.4)); if (f.soot) fillPts(e, '#6b5f55', 0.25 * f.soot); sk(e, 3); sk(quad([sd * r * 0.98 - sd * 4, -8], [sd * r * 1.1, 4], [sd * r * 0.98, 16]), 2); }
  // potato head: narrower brow, wide jowly bottom
  const hp = []; for (let i = 0; i <= 40; i++){ const a = i / 40 * Math.PI * 2; const k = 1 + 0.14 * Math.sin(a) - 0.04 * Math.cos(2 * a); hp.push([Math.cos(a) * r * k, Math.sin(a) * r * 0.97 * k]); }
  fillPts(hp, SKIN_D, 1);
  ctx.save(); ctx.beginPath(); hp.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip();
  fillPts(circ(-r * 0.2, -r * 0.16, r * 1.0, r * 0.98), SKIN, 1);
  ctx.globalAlpha = 0.35; fillPts(circ(-r * 0.42, -r * 0.5, r * 0.32, r * 0.2), '#fffbe8', 1);
  // ep2: chilli heat rising from the chin up (f.red 0..1), soot smudges after the fire burp (f.soot 0..1)
  if (f.red){ const ra = f.redA === undefined ? 1 : f.redA; const top = r * 1.1 - f.red * r * 2.3; fillPts([[-r * 1.3, top], [r * 1.3, top - 6], [r * 1.3, r * 1.3], [-r * 1.3, r * 1.3]], '#e2553f', 0.85 * ra);
    fillPts([[-r * 1.3, top - 14], [r * 1.3, top - 20], [r * 1.3, top], [-r * 1.3, top + 6]], '#e2553f', 0.4 * ra); }
  if (f.soot){ ctx.filter = 'blur(4px)'; const bl = []; for (let i = 0; i <= 28; i++){ const a = i / 28 * Math.PI * 2; const k = 0.82 + 0.18 * Math.sin(a * 5 + 1) + 0.08 * Math.sin(a * 11); bl.push([Math.cos(a) * r * 1.05 * k, r * 0.15 + Math.sin(a) * r * 0.85 * k]); } fillPts(bl, '#6b5f55', 0.33 * f.soot);
    for (const [sx, sy, rx, ry] of [[-r * 0.62, r * 0.3, 14, 8], [r * 0.6, r * 0.42, 12, 7], [r * 0.34, -r * 0.62, 11, 6]]) fillPts(circ(sx, sy, rx, ry), '#4a3f38', 0.3 * f.soot); fillPts(circ(4, r * 0.55, 34, 16), '#4a3f38', 0.3 * f.soot); ctx.filter = 'none'; }
  ctx.restore();
  sk(hp, 3.4, true);
  // messy tufts + one stray hair
  if (!f.noHair) for (const [x0, c, x1] of [[-30, [-48, -r * 1.5], -6], [-8, [0, -r * 1.65], 14], [10, [40, -r * 1.45], 30]]) sk(quad([x0, -r * 0.92], c, [x1, -r * 1.25]), 3);
  if (!f.noHair) sk(quad([22, -r * 0.95], [60, -r * 1.35], [44, -r * 1.55]), 1.8);
  // ep6: sweatband round the forehead (clipped to the head) with two knot tails at his left temple
  if (f.band){ ctx.save(); ctx.beginPath(); hp.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip();
    const bt = quad([-r * 1.3, -r * 0.66], [0, -r * 0.8], [r * 1.3, -r * 0.66], 12).concat(quad([r * 1.3, -r * 0.42], [0, -r * 0.56], [-r * 1.3, -r * 0.42], 12));
    fillPts(bt, f.band, 1); fillPts(quad([-r * 1.3, -r * 0.5], [0, -r * 0.64], [r * 1.3, -r * 0.5], 12).concat(quad([r * 1.3, -r * 0.42], [0, -r * 0.56], [-r * 1.3, -r * 0.42], 12)), '#000', 0.14);
    for (const x of [-0.5, -0.15, 0.2, 0.55]) sk(seg([x * r, -r * 0.73 + Math.abs(x) * 10], [x * r + 2, -r * 0.51 + Math.abs(x) * 10], 2), 1.2, false, 0.3);
    ctx.restore(); sk(quad([-r * 1.02, -r * 0.62], [0, -r * 0.8], [r * 1.02, -r * 0.62], 12), 2.4); sk(quad([-r * 1.04, -r * 0.4], [0, -r * 0.56], [r * 1.04, -r * 0.4], 12), 2.4);
    const fl = f.bandFlap || 0;
    for (const [dy, len] of [[-6, 1], [8, 0.8]]){ const tail = [[-r * 1.0, -r * 0.55 + dy * 0.4], [-r * 1.0 - 46 * len, -r * 0.55 + dy + 10 + fl * 12], [-r * 1.0 - 56 * len, -r * 0.55 + dy + 26 - fl * 10], [-r * 1.0 - 4, -r * 0.48 + dy * 0.5]]; fillPts(tail, f.band, 1); sk(polyl(...tail), 2.2); } }
  const lx = (f.look ? f.look[0] : 0) * 9, ly = (f.look ? f.look[1] : 0) * 8;
  const E = [[-r * 0.3, -r * 0.2], [r * 0.3, -r * 0.2]];
  for (let k = 0; k < 2; k++){
    const [ex, ey] = E[k], side = k ? 1 : -1;
    if (f.eyes === 'closed'){ sk(quad([ex - 18, ey], [ex, ey + 12], [ex + 18, ey]), 3); }
    else if (f.eyes === 'spiral'){ const sp = []; for (let i = 0; i < 26; i++){ const a = i * 0.55 + (f.t || 0) * 8 * side, rr = 2 + i * 0.75; sp.push([ex + Math.cos(a) * rr, ey + Math.sin(a) * rr]); } sk(sp, 2.4, false, 0.8); }
    else {
      const wide = f.eyes === 'wide' ? 1.25 : f.eyes === 'tired' ? 1 : 1;
      const rx = 17 * wide, ry = 21 * wide;
      fillPts(circ(ex, ey, rx, ry), '#fbfaf3', 1); sk(circ(ex, ey, rx, ry), 2.8);
      let px = ex + lx, py = ey + ly + 2;
      if (f.eyes === 'cross') px = ex - side * 8, py = ey + 7;
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(px, py, f.eyes === 'wide' ? 6 : 7.5, 0, Math.PI * 2); ctx.fill();
      if (f.eyes === 'tired' || f.eyes === 'squint'){   // heavy lid
        const lid = f.eyes === 'squint' ? 0.62 : 0.45;
        ctx.save(); ctx.beginPath(); circ(ex, ey, rx + 1.5, ry + 1.5).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip();
        fillPts([[ex - rx - 2, ey - ry - 2], [ex + rx + 2, ey - ry - 2], [ex + rx + 2, ey - ry + ry * 2 * lid], [ex - rx - 2, ey - ry + ry * 2 * lid]], f.soot ? '#c4b893' : f.red && (f.redA === undefined || f.redA > 0.5) ? '#e2553f' : SKIN, 1); ctx.restore();
        sk(seg([ex - rx, ey - ry + ry * 2 * lid + (f.eyes === 'squint' ? side * -3 : 0)], [ex + rx, ey - ry + ry * 2 * lid + (f.eyes === 'squint' ? side * 3 : 0)], 3), 3);
      }
    }
    // brows
    const b = f.brow || 0;   // -1 angry, +1 worried/surprised
    const by = ey - 34 - (f.eyes === 'wide' ? 8 : 0);
    sk(seg([ex - 16, by + (side < 0 ? -b * 6 : b * 6) * -1 + (b > 0.5 ? -6 : 0)], [ex + 16, by + (side < 0 ? b * 6 : -b * 6) * -1 + (b > 0.5 ? -6 : 0)], 3), 3);
  }
  // nose (small hook) + mouth
  const nose = circ(4, r * 0.16, 30, 25); fillPts(nose, f.bump ? '#e7a596' : '#efdcca', 1); sk(nose, 3.2);
  ctx.save(); ctx.globalAlpha = 0.5; fillPts(circ(-6, r * 0.08, 8, 6), '#ffffff', 1); ctx.restore();
  sk(quad([-12, r * 0.3], [-6, r * 0.36], [0, r * 0.32]), 1.8); sk(quad([8, r * 0.32], [14, r * 0.36], [20, r * 0.3]), 1.8);
  const m = f.mouth || 'flat', my = r * 0.64;
  const teeth = () => { for (const x of [-7, 7]){ const tq = [[x - 6, my + 1], [x + 6, my + 1], [x + 6, my + 13], [x - 6, my + 13]]; fillPts(tq, '#fffdf4', 1); sk(polyl(...tq, tq[0]), 2, false, 0.6); } };
  if (m === 'snore'){ sk(circ(0, my, 9, 7 + Math.sin((f.t || 0) * 5) * 3), 2.6); }
  else if (m === 'pucker'){ fillPts(circ(10, my - 2, 7, 8), '#3a2a26', 1); sk(circ(10, my - 2, 9, 10), 2.4); }   // whistling (ep4)
  else if (m === 'o'){ fillPts(circ(0, my, 12, 15), '#3a2a26', 1); sk(circ(0, my, 12, 15), 2.6); }
  else if (m === 'grit'){ fillPts([[-24, my - 8], [24, my - 8], [24, my + 8], [-24, my + 8]], '#fbfaf3', 1); sk(polyl([-24, my - 8], [24, my - 8], [24, my + 8], [-24, my + 8], [-24, my - 8]), 2.6); for (const x of [-12, 0, 12]) sk(seg([x, my - 8], [x, my + 8], 2), 1.6); sk(seg([-24, my], [24, my], 3), 1.6); }
  else if (m === 'wobble'){ sk([[-28, my], [-14, my - 6], [0, my + 2], [14, my - 6], [28, my + 1]], 2.8); teeth(); }
  else if (m === 'smile'){ sk(quad([-26, my - 6], [0, my + 14], [26, my - 6]), 2.8); teeth(); }
  else { sk(quad([-24, my + 2], [0, my - 3], [24, my + 2]), 2.8); teeth(); }
  // milk moustache (ep2): a white band with drips over the top lip
  if (f.milk){ const mm = quad([-32, my - 8], [0, my - 22], [32, my - 8], 10); for (let i = 0; i <= 12; i++){ const u = 1 - i / 12; mm.push([lerp(-32, 32, u), my - 6 + Math.sin(u * 19) * 2.5]); } fillPts(mm, '#ffffff', f.milk); sk(mm, 1.3, true, 0.4);
    for (const dx of [-18, 9]){ fillPts(circ(dx, my - 3, 3.5, 5.5), '#ffffff', 0.92 * f.milk); } }
  // cheek slap mark
  if (f.slap){ ctx.save(); ctx.globalAlpha = f.slap; fillPts(circ(-r * 0.55, r * 0.3, 26, 20), '#d77b6e', 0.6); for (let i = 0; i < 4; i++) sk(seg([-r * 0.55 - 18 + i * 11, r * 0.3 - 14], [-r * 0.55 - 14 + i * 11, r * 0.3 + 14], 2), 1.8); ctx.restore(); }
  // nose bump
  if (f.bump){ ctx.save(); ctx.globalAlpha = f.bump * 0.85; fillPts(circ(4, r * 0.16, 30, 25), '#d9604f', 1); sk(circ(4, r * 0.16, 30, 25), 3.2); ctx.restore(); for (const [a, b] of [[-0.9, -1.4], [0.2, -1.6], [1.1, -1.2]]) sk(seg([4 + Math.cos(a - 1.6) * 34, r * 0.16 + Math.sin(a - 1.6) * 30], [4 + Math.cos(a - 1.6) * 50, r * 0.16 + Math.sin(a - 1.6) * 46], 2), 2.4); }
  if (f.sweat){ ctx.save(); ctx.globalAlpha = f.sweat; const s = quad([r * 0.8, -r * 0.6], [r * 0.95, -r * 0.3], [r * 0.82, -r * 0.25]).concat(quad([r * 0.82, -r * 0.25], [r * 0.66, -r * 0.3], [r * 0.8, -r * 0.6])); fillPts(s, '#bfe0f2', 1); sk(s, 2.2); ctx.restore(); }
  ctx.restore();
}
// ---------- body with volume: outlined noodle limbs, bean torso, mitten hands ----------

function jit(pts, amp = 1.4){ SALT++; return pts.map((p, i) => [p[0] + (hash(i, SALT) - 0.5) * 2 * amp, p[1] + (hash(i + 17, SALT + 3) - 0.5) * 2 * amp]); }
function tube(pts, w, fill){
  const q = jit(pts);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
  ctx.strokeStyle = INK; ctx.lineWidth = w + 10; ctx.stroke();
  ctx.strokeStyle = fill; ctx.lineWidth = w; ctx.stroke();
  ctx.restore();
}
function mitt(h, from, open){
  const a = Math.atan2(h[1] - from[1], h[0] - from[0]);
  ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(a);
  const palm = circ(6, 0, 22, 19); fillPts(palm, SKIN, 1); sk(palm, 3);
  // three finger bumps + thumb
  for (let i = -1; i <= 1; i++) sk(quad([18, i * 9 - 4], [30 + (open ? 6 : 0), i * 9], [18, i * 9 + 4]), 2.6, false, 0.8);
  sk(quad([0, -15], [6, -30], [14, -16]), 2.6, false, 0.8);
  ctx.restore();
}
function stick(p){ // p: {neck, hip, arms:[[el,hd],[el,hd]], legs:[[kn,ft],[kn,ft]], bend}
  const [nx, ny] = p.neck, [hx, hy] = p.hip;
  const L = Math.hypot(hx - nx, hy - ny), dx = (hx - nx) / L, dy = (hy - ny) / L, px = -dy, py = dx;
  const at = (u, w) => [nx + dx * L * u + px * w + (p.bend || 0) * Math.sin(u * Math.PI) * px, ny + dy * L * u + py * w + (p.bend || 0) * Math.sin(u * Math.PI) * py];
  const side2 = (u, side, w) => { const a = at(u, w), b = at(u, -w); return (a[0] - b[0]) * side > 0 ? a : b; };
  const sh = (side) => side2(0.1, side, 44);
  // legs (behind the torso): shorts on the thigh, skin below, rounded feet
  for (const [k, f] of p.legs || []){
    const side = f[0] < hx ? -1 : 1, hp = side2(0.97, side, 28);
    tube(quad(hp, k, f, 10), p.legW || 22, p.pants ? (p.shorts || SHORTS) : SKIN);
    const thigh = quad(hp, k, f, 10).slice(0, 4); if (!p.pants) tube(thigh, 40, p.shorts || SHORTS);
    const fs2 = p.foot || 1, foot = circ(f[0] + 26 * fs2, f[1] - 6, 46 * fs2, 18); fillPts(foot, p.shoe || SKIN, 1); sk(foot, 3);
  }
  // far arm behind the body
  const arms = p.arms || [];
  const armDraw = (e, h, side) => {
    const s0 = sh(side);
    tube(quad(s0, e, h, 10), 20, SKIN);
    tube(quad(s0, e, h, 10).slice(0, p.longSleeve ? 9 : 3), p.longSleeve ? 30 : 38, p.shirt || SHIRT);   // short sleeve
    mitt(h, e, p.open);
  };
  if (arms[0]) armDraw(arms[0][0], arms[0][1], arms[0][1][0] < nx ? -1 : 1);
  // torso: a soft bean in a t-shirt, shorts at the bottom
  const tor = [];
  const BW = p.bw || (u => 26 + 82 * Math.pow(Math.sin(Math.min(1, u * 1.05) * Math.PI * 0.5), 1.4));
  for (let i = 0; i <= 10; i++){ const u = i / 10; tor.push(at(u, BW(u))); }
  const bot = []; for (let i = 1; i < 8; i++){ const a = i / 8 * Math.PI; bot.push([hx + dx * 22 * Math.sin(a) + px * Math.cos(a) * BW(1), hy + dy * 22 * Math.sin(a) + py * Math.cos(a) * BW(1)]); }
  const back = []; for (let i = 10; i >= 0; i--){ const u = i / 10; back.push(at(u, -BW(u))); }
  const body = tor.concat(bot, back);
  fillPts(body, p.shirt || SHIRT, 1);
  ctx.save(); ctx.beginPath(); body.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.clip();
  if (!p.noBelly){ const belly = [at(0.66, 100), at(0.66, -100), at(0.84, -100), at(0.84, 100)]; fillPts(belly, SKIN, 1);
  sk(quad(at(0.66, -78), at(0.69, 0), at(0.66, 78), 8), 2.6);
  sk(circ(...at(0.76, 0), 5, 4), 2); }
  if (p.deco) p.deco(at);                                  // belly button
  const sb = [at(0.84, 100), at(0.84, -100), at(1.4, -100), at(1.4, 100)]; fillPts(sb, p.shorts || SHORTS, 1); sk(seg(at(0.84, -80), at(0.84, 80), 6), 2.6);
  ctx.restore();
  sk(body, 3.4, true);
  // collar
  sk(quad(at(0.02, -24), at(0.12, 0), at(0.02, 24), 8), 2.4);
  // neck
  tube(seg(at(-0.08, 0), at(0.04, 0), 2), 26, SKIN);
  if (arms[1]) armDraw(arms[1][0], arms[1][1], arms[1][1][0] < nx ? -1 : 1);
}
function newspaper(x, y, a, len = 190){
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  const r = [[-14, -len], [14, -len], [16, 20], [-16, 20]];
  fillPts(r, '#ecebe0', 1); sk(polyl(...r, r[0]), 3);
  sk(circ(0, -len, 14, 6), 2.4);
  for (let i = 0; i < 6; i++) sk(seg([-9, -len + 30 + i * 24], [9, -len + 26 + i * 24], 2), 1.4, false, 0.8);
  ctx.restore();
}

// ---------- the mosquito ----------
function mozzie(x, y, s, t, opts = {}){
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (opts.flip ? -1 : 1), s);
  // wings (blurred flutter when flying)
  const fl = opts.sit ? 0.15 : Math.sin(t * 90) * 0.5 + 0.5;
  ctx.globalAlpha = opts.sit ? 0.9 : 0.55;
  sk(circ(-4, -10 - fl * 4, 13, 6, 0, Math.PI * 2.04, 14), 1.4, false, 0.5);
  sk(circ(6, -11 + fl * 3, 12, 5, 0, Math.PI * 2.04, 14), 1.4, false, 0.5);
  ctx.globalAlpha = 1;
  // body, head, proboscis, legs
  const bdy = circ(-14, 0, 15, 6, 0, Math.PI * 2.04, 16); fillPts(bdy, '#5c5650', 1); sk(bdy, 2, false, 0.6);
  fillPts(circ(6, -2, 6, 6, 0, Math.PI * 2.04, 12), '#2e2a27', 1);
  sk(seg([11, 0], [26, 6], 2), 1.6, false, 0.4);
  for (const [a, b] of [[[-6, 2], [-16, 16]], [[0, 2], [4, 17]], [[2, 1], [14, 14]]]) sk(seg(a, b, 2), 1.3, false, 0.5);
  if (opts.mask){ fillPts([[2, -6], [12, -6], [12, 1], [2, 1]], '#4a6fa8', 1); }
  if (opts.rub){ const r = Math.sin(t * 22) * 3; sk(seg([4, 3], [14 + r, -2], 2), 1.6, false, 0.4); sk(seg([4, 4], [14 - r, 0], 2), 1.6, false, 0.4); }
  ctx.restore();
}
