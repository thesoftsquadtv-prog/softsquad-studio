// LAST FERRY HOME — ep.1 "One Way" — scene test: EXT. FERRY LANDING — LATE AFTERNOON
// Rough animatic. Everything is keyed to global time T (seconds); shots only choose the camera.
const FPS = 24, DUR = 75.5, W = 1920, H = 1080;

// ---------- timing helpers ----------
const ss = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
// keyed tracks: list of [t, {param: value}] — each param eases between the keys that define it
function KS(T, list){
  const out = {}, names = new Set();
  for (const [, o] of list) for (const k in o) names.add(k);
  for (const k of names){
    let prev = null, next = null;
    for (const [t, o] of list){ if (!(k in o)) continue; if (t <= T) prev = [t, o[k]]; else { next = [t, o[k]]; break; } }
    if (!prev) out[k] = next[1];
    else if (!next || typeof prev[1] !== 'number') out[k] = prev[1];
    else { // hold until the next key's "ramp" start: ramps last min(0.35s, gap)
      const ramp = Math.min(next[0] - prev[0], next[2] || 0.35);
      const u = ss((T - (next[0] - ramp)) / ramp);
      out[k] = prev[1] + (next[1] - prev[1]) * u;
    }
  }
  return out;
}
// lines: [name, who, start]
const LINES = [
  ['sefa1', 'sefa', 4.9], ['kito1', 'kito', 6.8], ['bride1', 'bride', 10.1], ['kito2', 'kito', 13.2],
  ['bride2a', 'bride', 22.8], ['bride2b', 'bride', 25.0], ['sefa2', 'sefa', 30.4],
  ['sefa3a', 'sefa', 39.3], ['sefa3b', 'sefa', 40.6], ['nia1', 'nia', 45.4], ['sefa4', 'sefa', 48.3],
  ['tavi1', 'tavi', 63.6], ['tavi2', 'tavi', 65.35],
];
function talkOf(who, T){
  for (const [n, w, t0] of LINES){
    if (w !== who) continue;
    const env = ENV[n], i = Math.floor((T - t0) * FPS);
    if (i >= 0 && i < env.length){ const a = env[i], b = env[Math.min(env.length - 1, i + 1)]; return clamp((a + b) / 2 * 0.95, 0, 1); }
  }
  return 0;
}
// blinks at given times (0.16 s each)
function blinkAt(T, times){ for (const t of times){ const u = (T - t) / 0.16; if (u >= 0 && u <= 1) return Math.sin(u * Math.PI); } return 0; }
const breathe = (T, ph, per = 3.6) => Math.sin((T / per + ph) * Math.PI * 2) * 2;

// ---------- world layout ----------
const GROUND = 900;   // dock line at the hut
const POS = { sefa: [372, 902], kitoCrate: [690, 905], bride: [880, 962], tavi: [1125, 968], bench: [1255, 950], nia: [1430, 978] };
const S = { sefa: 0.95, kito: 0.92, bride: 0.9, tavi: 0.95, nia: 0.95 };
const DOOR = { x0: 452, x1: 582, y0: 598, y1: 902 };

// ---------- set ----------
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function drawSky(ctx, T){
  const g = ctx.createLinearGradient(0, -400, 0, 760);
  g.addColorStop(0, '#d9a77c'); g.addColorStop(0.45, '#f1c592'); g.addColorStop(0.8, '#fadcab'); g.addColorStop(1, '#fde8c4');
  ctx.fillStyle = g; ctx.fillRect(-1200, -600, 5000, 1400);
  // sun + glow (low, right)
  const sx = 2010, sy = 600;
  let gl = ctx.createRadialGradient(sx, sy, 10, sx, sy, 900);
  gl.addColorStop(0, 'rgba(255,240,200,0.95)'); gl.addColorStop(0.08, 'rgba(255,226,170,0.7)'); gl.addColorStop(0.4, 'rgba(255,200,140,0.22)'); gl.addColorStop(1, 'rgba(255,200,140,0)');
  ctx.fillStyle = gl; ctx.fillRect(-1200, -600, 5000, 1400);
  ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.arc(sx, sy, 46, 0, Math.PI * 2); ctx.fill();
  // soft clouds, drifting slowly
  ctx.save(); ctx.filter = 'blur(10px)';
  for (const [x, y, w, a] of [[300, 120, 520, 0.5], [1150, 40, 640, 0.45], [1750, 230, 420, 0.55], [2350, 110, 520, 0.4]]){
    const xx = x + T * 3;
    ctx.fillStyle = `rgba(255,235,205,${a})`;
    ctx.beginPath(); ctx.ellipse(xx, y, w / 2, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(xx + w * 0.12, y - 20, w / 4, 24, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // birds far off (first half)
  if (T < 45){ ctx.save(); ctx.strokeStyle = 'rgba(110,80,70,0.55)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    for (const [x0, y0, ph] of [[1300, 300, 0], [1350, 280, 1.3], [1270, 270, 2.1]]){
      const x = x0 + T * 14, y = y0 + Math.sin(T * 0.7 + ph) * 8, f = Math.sin(T * 7 + ph) * 5;
      ctx.beginPath(); ctx.moveTo(x - 9, y - f); ctx.quadraticCurveTo(x - 4, y - 3, x, y); ctx.quadraticCurveTo(x + 4, y - 3, x + 9, y - f); ctx.stroke(); }
    ctx.restore(); }
}
function drawFar(ctx, T){
  // far bank: hazy hills + trees
  ctx.fillStyle = '#c99d8a';
  ctx.beginPath(); ctx.moveTo(-1200, 700);
  for (let x = -1200; x <= 3800; x += 100) ctx.lineTo(x, 652 - Math.sin(x * 0.0021) * 34 - Math.sin(x * 0.0063 + 1) * 12);
  ctx.lineTo(3800, 760); ctx.lineTo(-1200, 760); ctx.fill();
  ctx.fillStyle = '#b88b7d';
  for (let x = -1100; x < 3800; x += 46){
    const h = 26 + ((x * 7919) % 23), y = 690 - Math.sin(x * 0.0021) * 20;
    ctx.beginPath(); ctx.ellipse(x, y - h * 0.4, 22, h * 0.7, 0, 0, Math.PI * 2); ctx.fill();
  }
  // far village roofs + warm windows on the far bank
  for (const [x, w] of [[1580, 46], [1650, 36], [2240, 54], [2310, 40]]){
    ctx.fillStyle = '#a77c70'; ctx.fillRect(x, 676, w, 22); ctx.beginPath(); ctx.moveTo(x - 4, 678); ctx.lineTo(x + w / 2, 660); ctx.lineTo(x + w + 4, 678); ctx.fill();
    ctx.fillStyle = 'rgba(255,214,140,0.8)'; ctx.fillRect(x + 8, 684, 6, 6);
  }
  // river
  const g = ctx.createLinearGradient(0, 690, 0, 905);
  g.addColorStop(0, '#f3cf9e'); g.addColorStop(0.3, '#c9a58a'); g.addColorStop(1, '#6f7c80');
  ctx.fillStyle = g; ctx.fillRect(-1200, 700, 5000, 220);
  // sun glitter column + gentle ripple lines
  ctx.save();
  for (let i = 0; i < 70; i++){
    const y = 708 + (i * i * 0.04) + i * 1.9, ph = i * 1.7;
    const x = 2010 + Math.sin(T * 1.3 + ph) * (14 + i * 1.2) + Math.sin(i * 2.3) * 30;
    const w = 30 + i * 2.2 + Math.sin(T * 2.1 + ph) * 10;
    ctx.fillStyle = `rgba(255,236,190,${0.55 - i * 0.006})`; ctx.fillRect(x - w / 2, y, w, 2.2);
  }
  ctx.strokeStyle = 'rgba(255,230,190,0.25)'; ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++){
    const y = 720 + i * 13, x = ((i * 397 + T * 20) % 2600) - 600;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 120 + i * 8, y); ctx.stroke();
  }
  ctx.restore();
}
function drawFerry(ctx, T){
  const rock = Math.sin(T * 2 * Math.PI / 4.4) * 3, tilt = Math.sin(T * 2 * Math.PI / 4.4 + 0.8) * 0.006;
  ctx.save(); ctx.translate(2050, 860 + rock); ctx.rotate(tilt);
  // canopy posts + striped awning
  ctx.strokeStyle = '#5a3a28'; ctx.lineWidth = 8;
  for (const x of [-380, -60, 260]){ ctx.beginPath(); ctx.moveTo(x, -40); ctx.lineTo(x, -230); ctx.stroke(); }
  for (let i = 0; i < 9; i++){ ctx.fillStyle = i % 2 ? '#f3e6c8' : '#2f6f72'; ctx.beginPath(); ctx.moveTo(-410 + i * 75, -230); ctx.lineTo(-410 + (i + 1) * 75, -230); ctx.lineTo(-410 + (i + 1) * 75, -205); ctx.quadraticCurveTo(-410 + i * 75 + 37, -190, -410 + i * 75, -205); ctx.fill(); }
  fs(ctx, P('M-420 -244 L290 -244 L300 -228 L-430 -228 Z'), '#2f6f72', 3);
  // hull
  fs(ctx, P('M-460 -50 L340 -50 Q380 -50 400 -20 L420 40 L-470 40 Q-490 -10 -460 -50 Z'), '#b5523a', 3.4);
  ctx.save(); ctx.clip(P('M-460 -50 L340 -50 Q380 -50 400 -20 L420 40 L-470 40 Q-490 -10 -460 -50 Z'));
  ctx.fillStyle = '#f0dcb4'; ctx.fillRect(-500, -38, 1000, 10); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-500, 8, 1000, 40);
  ctx.restore();
  // rail + benches on deck
  ctx.strokeStyle = '#5a3a28'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-450, -88); ctx.lineTo(330, -88); ctx.stroke();
  for (let x = -440; x <= 320; x += 55){ ctx.beginPath(); ctx.moveTo(x, -88); ctx.lineTo(x, -50); ctx.stroke(); }
  // lifebuoy
  ctx.lineWidth = 12; ctx.strokeStyle = '#f2ead8'; ctx.beginPath(); ctx.arc(120, -72, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#d0533b'; ctx.setLineDash([10, 11]); ctx.beginPath(); ctx.arc(120, -72, 20, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  // lamp on the bow post
  ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(-380, -252, 9, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // waterline ripples
  ctx.strokeStyle = 'rgba(255,235,200,0.45)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 6; i++){ const x = 1600 + i * 140 + Math.sin(T * 1.6 + i) * 10; ctx.beginPath(); ctx.moveTo(x, 905 + rock * 0.4); ctx.lineTo(x + 70, 905 + rock * 0.4); ctx.stroke(); }
}
function drawBank(ctx, T){
  // left bank rising up to the village (the wedding is up there)
  fs(ctx, P('M-1200 300 L120 300 Q300 320 430 905 L-1200 905 Z'), '#9c7a52', 0);
  const g = ctx.createLinearGradient(0, 300, 0, 900); g.addColorStop(0, 'rgba(120,150,70,0.9)'); g.addColorStop(1, 'rgba(120,150,70,0)');
  ctx.fillStyle = g; ctx.fill(P('M-1200 300 L120 300 Q300 320 430 905 L-1200 905 Z'));
  // grass tufts on the bank top
  ctx.fillStyle = '#8aa35a'; ctx.fillRect(-1200, 288, 1330, 18);
  // stone steps going up the bank
  for (let i = 0; i < 12; i++){
    const u = i / 12, x = 300 - u * 210, y = 900 - u * 590;
    fs(ctx, P(`M${x - 150} ${y - 48} L${x + 60} ${y - 48} L${x + 70} ${y} L${x - 160} ${y} Z`), i % 2 ? '#cbb08c' : '#c3a682', 2.6);
    ctx.fillStyle = 'rgba(255,240,210,0.35)'; ctx.fillRect(x - 150, y - 48, 210, 7);
  }
  // rail posts + rope along the steps
  ctx.strokeStyle = '#5d4030'; ctx.lineWidth = 7;
  const rp = [];
  for (let i = 0; i <= 4; i++){ const u = i / 4, x = 410 - u * 230, y = 860 - u * 560; rp.push([x, y - 70]); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 76); ctx.stroke(); }
  ctx.strokeStyle = '#c9a36a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(rp[0][0], rp[0][1]);
  for (let i = 1; i < rp.length; i++) ctx.quadraticCurveTo((rp[i - 1][0] + rp[i][0]) / 2, (rp[i - 1][1] + rp[i][1]) / 2 + 16, rp[i][0], rp[i][1]); ctx.stroke();
  // up top: the corner of the hall, bunting, a lantern
  fs(ctx, P('M-520 120 L-120 120 L-120 300 L-520 300 Z'), '#e7c79a', 3);
  fs(ctx, P('M-560 126 L-320 30 L-80 126 Z'), '#a5513a', 3);
  for (const [x, y] of [[-470, 170], [-330, 170], [-200, 170]]){ ctx.fillStyle = '#ffd98a'; ctx.fillRect(x, y, 56, 70); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(x, y, 56, 70); ctx.beginPath(); ctx.moveTo(x + 28, y); ctx.lineTo(x + 28, y + 70); ctx.stroke(); }
  // bunting strings between two poles
  ctx.strokeStyle = '#5d4030'; ctx.lineWidth = 6;
  for (const x of [-100, 190]){ ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 120); ctx.stroke(); }
  const cols = ['#e8b04b', '#f3b6c4', '#ffffff', '#2f6f72', '#d0533b'];
  for (let r = 0; r < 2; r++){
    const y0 = 128 + r * 46, sag = 30;
    ctx.strokeStyle = '#7a5a40'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-100, y0); ctx.quadraticCurveTo(45, y0 + sag * 2, 190, y0); ctx.stroke();
    for (let i = 1; i < 9; i++){
      const u = i / 9, x = -100 + 290 * u, y = y0 + 4 * sag * u * (1 - u) * 1.0, sw = Math.sin(T * 2.4 + i + r) * 0.12;
      ctx.save(); ctx.translate(x, y); ctx.rotate(sw); ctx.fillStyle = cols[(i + r * 2) % 5];
      ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(0, 20); ctx.closePath(); ctx.fill(); ctx.restore();
    }
  }
}
function drawHut(ctx, T, doorOpen){
  // back wall
  const wall = P('M300 470 L1010 470 L1010 902 L300 902 Z');
  fs(ctx, wall, '#d9a866', 3.4);
  ctx.save(); ctx.clip(wall);
  ctx.strokeStyle = 'rgba(120,70,30,0.35)'; ctx.lineWidth = 2;
  for (let x = 300; x < 1010; x += 34){ ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x, 902); ctx.stroke(); }
  // warm sun on the right part of the wall, shade under the roof
  let g = ctx.createLinearGradient(300, 0, 1010, 0); g.addColorStop(0, 'rgba(120,60,30,0.18)'); g.addColorStop(1, 'rgba(255,220,150,0.22)');
  ctx.fillStyle = g; ctx.fillRect(300, 470, 710, 432);
  g = ctx.createLinearGradient(0, 470, 0, 560); g.addColorStop(0, 'rgba(80,40,20,0.35)'); g.addColorStop(1, 'rgba(80,40,20,0)');
  ctx.fillStyle = g; ctx.fillRect(300, 470, 710, 90);
  ctx.restore();
  // teal skirting
  fs(ctx, P('M300 862 L1010 862 L1010 902 L300 902 Z'), '#2f6f72', 3);
  // door: frame, interior, panel (hinge on the right, opens inward)
  const { x0, x1, y0, y1 } = DOOR;
  fs(ctx, P(`M${x0 - 14} ${y0 - 14} L${x1 + 14} ${y0 - 14} L${x1 + 14} ${y1} L${x0 - 14} ${y1} Z`), '#2f6f72', 3);
  // interior: warm lamp, a chair
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  g = ctx.createRadialGradient(x0 + 40, y0 + 120, 10, x0 + 40, y0 + 120, 260); g.addColorStop(0, '#f6c77c'); g.addColorStop(1, '#5a3424');
  ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  fs(ctx, P(`M${x0 + 20} ${y0 + 190} L${x0 + 90} ${y0 + 190} L${x0 + 90} ${y0 + 205} L${x0 + 20} ${y0 + 205} Z`), '#8a4f2e', 2.4);
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 + 26, y0 + 205); ctx.lineTo(x0 + 26, y0 + 300); ctx.moveTo(x0 + 84, y0 + 205); ctx.lineTo(x0 + 84, y0 + 300); ctx.moveTo(x0 + 84, y0 + 190); ctx.lineTo(x0 + 84, y0 + 110); ctx.stroke();
  ctx.fillStyle = '#ffe7b0'; ctx.beginPath(); ctx.arc(x0 + 40, y0 + 92, 10, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // panel: closed = full rect; opening inward = narrowing toward the right jamb
  const w = (x1 - x0) * (1 - 0.82 * doorOpen);
  const px0 = x1 - w, skew = 26 * doorOpen;
  const panel = P(`M${px0} ${y0 + skew} L${x1} ${y0} L${x1} ${y1} L${px0} ${y1 - skew * 0.6} Z`);
  fs(ctx, panel, doorOpen > 0.02 ? '#3b8285' : '#3b8285', 3);
  ctx.save(); ctx.clip(panel); ctx.strokeStyle = 'rgba(20,50,50,0.35)'; ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++){ ctx.beginPath(); ctx.moveTo(px0 + w * i / 4, y0); ctx.lineTo(px0 + w * i / 4, y1); ctx.stroke(); }
  if (doorOpen > 0.02){ ctx.fillStyle = `rgba(0,0,0,${0.25 * doorOpen})`; ctx.fillRect(px0, y0, w, y1 - y0); }
  ctx.restore();
  // handle (on the left edge of the panel)
  ctx.fillStyle = '#e2b85a'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px0 + 16, 760, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // sign above the door
  fs(ctx, P('M432 540 L602 540 L602 576 L432 576 Z'), '#f3e3bf', 2.6);
  ctx.fillStyle = '#7a3a28'; ctx.font = 'bold 22px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('LANDING', 517, 566);
  // ticket window with propped shutter
  fs(ctx, P('M690 610 L900 610 L900 740 L690 740 Z'), '#5a3424', 3);
  ctx.save(); ctx.beginPath(); ctx.rect(690, 610, 210, 130); ctx.clip();
  g = ctx.createLinearGradient(0, 610, 0, 740); g.addColorStop(0, '#7b4a30'); g.addColorStop(1, '#3e2418'); ctx.fillStyle = g; ctx.fillRect(690, 610, 210, 130);
  // tickets pinned inside
  for (const [x, y, c] of [[720, 640, '#f7e7c2'], [752, 646, '#f3b6c4'], [784, 638, '#f7e7c2'], [840, 650, '#cfe1d8']]){ ctx.fillStyle = c; ctx.fillRect(x, y, 22, 30); }
  ctx.restore();
  fs(ctx, P('M676 598 L914 598 L904 574 L686 574 Z'), '#2f6f72', 3);   // shutter propped up
  fs(ctx, P('M680 740 L910 740 L914 756 L676 756 Z'), '#8a5634', 3);  // counter
  ctx.fillStyle = '#7a3a28'; ctx.font = 'bold 20px Georgia, serif'; ctx.fillText('TICKETS', 795, 594);
  // crossings chalkboard (the crossings joke)
  fs(ctx, P('M922 600 L996 600 L996 720 L922 720 Z'), '#3c4a44', 3);
  ctx.fillStyle = '#efe8d6'; ctx.font = '13px Georgia'; ctx.fillText('CROSSINGS', 959, 620);
  ctx.strokeStyle = 'rgba(240,235,220,0.85)'; ctx.lineWidth = 2;
  for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++){ const bx = 932 + k * 30, by = 634 + r * 20;
    for (let i = 0; i < 4; i++){ ctx.beginPath(); ctx.moveTo(bx + i * 5, by); ctx.lineTo(bx + i * 5, by + 14); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(bx - 2, by + 12); ctx.lineTo(bx + 19, by + 2); ctx.stroke(); }
  // roof: corrugated tin, overhang
  const roof = P('M262 480 L1046 480 L1030 430 L282 430 Z');
  fs(ctx, roof, '#b8603f', 3.4);
  ctx.save(); ctx.clip(roof); ctx.strokeStyle = 'rgba(70,30,20,0.35)'; ctx.lineWidth = 3;
  for (let x = 270; x < 1050; x += 16){ ctx.beginPath(); ctx.moveTo(x, 430); ctx.lineTo(x - 2, 480); ctx.stroke(); }
  ctx.restore();
  fs(ctx, P('M262 480 L1046 480 L1046 490 L262 490 Z'), '#8f4630', 2.4);
  // lantern hanging by the door on a bracket (lit softly)
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(612, 560); ctx.lineTo(650, 560); ctx.moveTo(646, 560); ctx.lineTo(646, 580); ctx.stroke();
  const sw = Math.sin(T * 1.9) * 0.05;
  ctx.save(); ctx.translate(646, 580); ctx.rotate(sw);
  fs(ctx, P('M-12 0 L12 0 L14 34 L-14 34 Z'), '#ffd98a', 2.4); fs(ctx, P('M-16 -6 L16 -6 L12 2 L-12 2 Z'), '#3b2a26', 0);
  ctx.restore();
}
function drawDock(ctx, T){
  // planks running left-right, receding a little (lighter far, warmer near)
  const g = ctx.createLinearGradient(0, 880, 0, 1300); g.addColorStop(0, '#c99b66'); g.addColorStop(1, '#a6764a');
  ctx.fillStyle = g; ctx.fillRect(-1200, 900, 5000, 600);
  // the dock's back edge where it meets the water (right of the hut)
  fs(ctx, P('M1010 892 L3800 892 L3800 906 L1010 906 Z'), '#8d6440', 0);
  ctx.strokeStyle = 'rgba(90,55,30,0.45)'; ctx.lineWidth = 2;
  let y = 906, h = 10;
  while (y < 1500){ ctx.beginPath(); ctx.moveTo(-1200, y); ctx.lineTo(3800, y); ctx.stroke();
    // seams staggered
    for (let x = ((y * 37) % 300) - 1200; x < 3800; x += 300){ ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke(); }
    y += h; h *= 1.16; }
  // warm sun streak across the dock
  ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#ffe2a8'; ctx.filter = 'blur(40px)';
  ctx.beginPath(); ctx.moveTo(1050, 906); ctx.lineTo(3800, 906); ctx.lineTo(3800, 1500); ctx.lineTo(600, 1500); ctx.fill(); ctx.restore();
  // pilings / bollards with rope to the ferry
  for (const x of [1560, 2480]){
    fs(ctx, P(`M${x - 20} 830 L${x + 20} 830 L${x + 20} 912 L${x - 20} 912 Z`), '#6e4a30', 3);
    fs(ctx, ell(x, 830, 20, 7), '#8a6040', 3);
  }
  ctx.strokeStyle = '#c9a36a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1560, 846); ctx.quadraticCurveTo(1640, 880, 1700, 820 + Math.sin(T * 2 * Math.PI / 4.4) * 3); ctx.stroke();
}
function drawBench(ctx, T){
  const [bx] = POS.bench;
  // back rest
  fs(ctx, P(`M${bx - 100} 786 L${bx + 100} 786 L${bx + 100} 808 L${bx - 100} 808 Z`), '#9a6a40', 3);
  for (const dx of [-92, 86]){ ctx.strokeStyle = INK; ctx.lineWidth = 3; fs(ctx, P(`M${bx + dx} 808 L${bx + dx + 8} 808 L${bx + dx + 8} 858 L${bx + dx} 858 Z`), '#7e5432', 2.4); }
  // seat (top surface + front edge)
  fs(ctx, P(`M${bx - 108} 852 L${bx + 108} 852 L${bx + 116} 866 L${bx - 116} 866 Z`), '#b58252', 3);
  fs(ctx, P(`M${bx - 116} 866 L${bx + 116} 866 L${bx + 116} 878 L${bx - 116} 878 Z`), '#8f6038', 3);
  for (const dx of [-104, 92]) fs(ctx, P(`M${bx + dx} 878 L${bx + dx + 12} 878 L${bx + dx + 12} 950 L${bx + dx} 950 Z`), '#7e5432', 2.6);
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.ellipse(bx - 60, 952, 170, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function drawCrate(ctx){
  const [cx] = POS.kitoCrate;
  fs(ctx, P(`M${cx - 52} 820 L${cx + 52} 820 L${cx + 52} 905 L${cx - 52} 905 Z`), '#b8895a', 3);
  ctx.strokeStyle = 'rgba(90,55,30,0.6)'; ctx.lineWidth = 2.4;
  for (const y of [846, 874]){ ctx.beginPath(); ctx.moveTo(cx - 52, y); ctx.lineTo(cx + 52, y); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(cx - 52, 820); ctx.lineTo(cx + 52, 905); ctx.stroke();
  ctx.fillStyle = '#7a3a28'; ctx.font = 'bold 12px Georgia'; ctx.textAlign = 'center'; ctx.fillText('ACCOUNTS', cx, 864);
}
// long late-sun shadow stretching left from a character's feet
function longShadow(ctx, x, y, w, len){
  ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#3a2010';
  ctx.beginPath(); ctx.ellipse(x - len / 2, y + 2, len / 2 + w / 2, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

// ---------- characters over time ----------
function sefaState(T){
  const k = KS(T, [
    [0, {lx: .55, ly: .1, open: .78, brow: -.35, browH: 0, plume: .55, tilt: 0, headX: 0}],
    [4.7, {lx: .6, brow: -.45, open: .82}],
    [5.3, {browH: .45, brow: 0}],
    [6.4, {browH: 0, brow: -.3}],
    [8.2, {open: .62, brow: -.55, plume: .75}],                   // skeptical at "handling the refund"
    [10.0, {lx: .75, ly: .25, open: .75, brow: .1, plume: .5}],      // looks at the bride
    [15.2, {lx: .6, ly: .1, open: .62, brow: -.2}],                  // deadpan: does not agree with Kito
    [23.2, {lx: .7, ly: .3, open: .7, brow: .45, plume: .2}],       // softens for the bride
    [25.6, {tilt: .06}],
    [29.4, {lx: .45, ly: .2, tilt: .1}],                           // reaches for her door
    [30.4, {lx: .75, ly: .3, brow: .5, open: .68, plume: .05}],     // kind
    [36.6, {lx: .3, ly: .3}],                                      // watches the bride go in
    [39.2, {lx: .9, ly: .15, browH: .45, brow: 0, open: .85, tilt: 0, plume: .4}], // "Oh, Tavi."
    [41.0, {browH: .15, open: .8}],
    [45.4, {lx: 1, ly: -.05, browH: .25}],                         // looks at Nia
    [48.3, {lx: 1, ly: -.1, browH: 0, brow: 0, open: .82, plume: .35}], // straight at Nia, matter-of-fact
    [59.75, {lx: 1, ly: -.1}],
    [60.15, {lx: .65, ly: .55, open: .9, brow: .25, browH: .2}],     // hears the board, looks at Tavi
  ]);
  const still = ss((T - 60.55) / 0.5);
  const talk = talkOf('sefa', T);
  const blink = T < 60.4 ? blinkAt(T, [3.2, 7.4, 12.9, 18.0, 22.1, 27.3, 34.4, 38.1, 44.95, 47.6, 52.8, 57.2]) : 0;
  // wing reaches for the door 29.4–30.3, gestures "on the inside" at 42.4
  const reach = ss((T - 29.4) / 0.4) * (1 - ss((T - 31.0) / 0.6));
  const ges = ss((T - 42.2) / 0.3) * (1 - ss((T - 43.4) / 0.4));
  const by = -205;
  const wingN = {sh: [-30, by - 30], hd: [-8 + reach * 110 + ges * 60, by + 30 - reach * 6 - ges * 40]};
  return {dir: 1, eye: {open: k.open, lookX: k.lx, lookY: k.ly, brow: k.brow, browH: k.browH}, plume: k.plume * (1 - still), still,
    tilt: k.tilt, talk, blink, breathe: breathe(T, .3) * (1 - still * 0.7), wingN};
}
function kitoState(T){
  const k = KS(T, [
    [0, {lx: .35, ly: .2, grin: .6, open: .95, brow: 0, browH: .1, squint: .15, wing: .3, tilt: 0, sweat: 0}],
    [5.2, {lx: -.85, ly: 0}],                                   // to Sefa
    [6.8, {grin: .85, browH: .5, squint: .2}],
    [8.1, {lx: .7, ly: .25, wing: -.35}],                       // to the bride: "I'm handling the refund"
    [9.4, {wing: .2, grin: .7, browH: .2}],
    [13.2, {grin: 1, squint: .45, browH: .65, lx: .75, ly: .3}],   // "more crossings that way!"
    [14.8, {squint: .25}],
    [15.3, {lx: .55, ly: .35, browH: .6, squint: .3, tilt: .06}],  // looks to the bride: agree?
    [16.4, {lx: 1, ly: -.15, browH: .55, tilt: .02}],             // looks to Tavi: agree?
    [17.6, {lx: .15, ly: .1, squint: 0, browH: .3, brow: .35, tilt: 0}], // nobody does. the smile stays up
    [18.1, {sweat: .7}],
    [18.75, {grin: 1}],
    [19.25, {grin: .25, ly: .75, lx: .5, wing: -.1, brow: .2, sweat: .4}],  // sags; busies himself with the ledger
    [22.6, {ly: .5, lx: .9, sweat: 0, browH: .2}],
    [30.4, {lx: -.8, ly: 0}],
    [33.6, {lx: .9, ly: .1}],
    [36.6, {lx: -.7, ly: .1}],
    [39.3, {lx: .9, ly: -.1}],
    [48.3, {lx: 1, ly: -.25, browH: .5, grin: .1, open: 1}],
    [50.6, {lx: .9, ly: 0, ly2: 0}],
  ]);
  return {dir: 1, eye: {open: k.open, lookX: k.lx, lookY: k.ly, brow: k.brow, browH: k.browH, squint: k.squint},
    grin: k.grin, sweat: k.sweat, tilt: k.tilt, talk: talkOf('kito', T), ledger: true, wingN: {a: k.wing},
    blink: blinkAt(T, [2.4, 11.8, 21.0, 26.6, 34.9, 41.3, 47.5, 55.7, 61.9, 69.4]), breathe: breathe(T, .7, 2.4)};
}
function brideState(T){
  const k = KS(T, [
    [0, {lx: .45, ly: .3, open: 1, brow: .7, browH: .1, wet: 0, tilt: 0, headY: 0, headX: 0, shrink: .1, mouth: 'worry'}],
    [7.0, {lx: .55, ly: .2}],                                  // watches Kito
    [10.1, {lx: .3, ly: .1, brow: .8, browH: .2}],             // "He told me..."
    [12.7, {lx: .2, ly: .55, open: .82, shrink: .25, mouth: 'press'}],    // down at the cake
    [13.6, {lx: .6, ly: .2, open: 1}],                                  // glances at Kito
    [14.4, {lx: .2, ly: .55, open: .82}],                                 // down again — no agreement from her
    [19.8, {lx: .5, ly: .5, open: .95, brow: .85, shrink: .55}],          // (turned to Tavi) holds on
    [22.8, {lx: .1, ly: .6, brow: .9, open: .8}],             // "Give me a second." to the cake
    [24.35, {lx: -1, ly: -1, open: 1, ss: 0.18}],              // eyes go to the steps first...
    [25.25, {tilt: -.16, headY: -8, headX: -5, lx: -.9, ly: -.8, brow: .95, wet: .45}], // ...then the head
    [27.2, {lx: -.85, ly: -.7}],
    [29.9, {lx: -.85, ly: .05, tilt: -.04, headY: -2, headX: -3}],   // the door creaks: Sefa
    [32.6, {brow: .45, open: .8, shrink: .3, mouth: 'smallsmile', wet: .3}],
    [33.9, {lx: .6, ly: .3, tilt: 0, headY: 0, headX: 0}],      // looks at Tavi
    [35.6, {open: .7, brow: .35, mouth: 'smallsmile'}],
    [36.4, {lx: .8, ly: 0}],
  ]);
  // walking off to the office: turn at 36.5, walk 36.6–38.9
  const walk = ss((T - 36.6) / 2.3);
  const dir = T < 19.6 ? -1 : T < 36.5 ? 1 : -1;
  const x = POS.bride[0] + (DOOR.x0 + 70 - POS.bride[0]) * walk;
  const y = POS.bride[1] + (DOOR.y1 + 4 - POS.bride[1]) * ss((T - 37.9) / 1.0);
  const bob = walk > 0 && walk < 1 ? Math.abs(Math.sin((T - 36.6) * Math.PI * 1.9)) * 7 : 0;
  return {x, y: y - bob, dir, walk,
    st: {dir, eye: {open: k.open, lookX: k.lx, lookY: k.ly, brow: k.brow, browH: k.browH, wet: k.wet}, tilt: k.tilt, headY: k.headY, headX: k.headX,
      shrink: k.shrink, mouth: k.mouth, talk: talkOf('bride', T), blink: blinkAt(T, [2.0, 6.1, 9.4, 15.9, 18.2, 21.6, 28.6, 31.8, 35.0]), breathe: breathe(T, .1, 3.0) * 1.4}};
}
function taviState(T){
  const k = KS(T, [
    [0, {lx: .45, ly: .2, open: 1, brow: .1, browH: .25, mouth: 'smallsmile', tilt: 0, headY: 0, curl: 0, sway: 0}],
    [7.0, {lx: .55, ly: .55}],
    [13.4, {mouth: 'flat', browH: .1}],
    [16.5, {lx: .75, ly: .75, mouth: 'flat', brow: .15, browH: 0}],    // Kito looks at him: flat, no agreement
    [18.2, {lx: .5, ly: .55}],
    [19.5, {mouth: 'smile', browH: .4, lx: .6, ly: .6, curl: .15}],      // steps in to help
    [20.5, {mouth: 'o', browH: .55, ly: .7}],                            // she keeps hold
    [21.4, {mouth: 'smallsmile', browH: .2, brow: .35, lx: .6, ly: .2, curl: 0}],
    [25.2, {lx: .7, ly: -.3}],
    [27.5, {lx: .6, ly: .2}],
    [30.4, {lx: .9, ly: .1}],
    [34.2, {lx: .5, ly: .85, brow: .2, browH: .2, mouth: 'press', curl: -.2, headY: 5}],   // takes the weight, careful
    [35.5, {lx: .55, ly: .15, mouth: 'smallsmile', headY: 0}],
    [36.6, {lx: .9, ly: .1}],
    [39.3, {lx: .9, ly: -.05, browH: .3, mouth: 'flat'}],                // "Oh, Tavi."
    [41.0, {lx: .8, ly: .1, browH: .1}],
    [43.0, {ly: .45, lx: .5, brow: .3, browH: 0}],                        // he knows what she's getting at
    [45.4, {ly: .8, lx: .3, brow: .35}],                                  // down at the cake while Nia asks
    // (turned to Nia during Sefa's close-up)
    [48.4, {lx: .9, ly: -.25, brow: .35, open: .92, mouth: 'flat'}],     // already looking at her
    [56.3, {lx: .5, ly: .7}],                                              // after her nod: down to the cake
    [57.6, {lx: .6, ly: .9, headY: 10, curl: -.15}],                       // sets it down
    [59.6, {headY: 6}],
    [62.6, {lx: .55, ly: .95, brow: .45}],
    [63.6, {lx: .5, ly: .9, brow: .5, mouth: 'flat'}],
    [65.2, {lx: .95, ly: -.3, headY: -2, brow: .55, open: .95, curl: 0}], // looks up at Nia: "on the way back"
    [66.8, {mouth: 'press', brow: .6, open: .9}],
    [69.5, {brow: .65}],
  ]);
  // position: steps in to reach 19.4–20.2, back again 23.2–24.0; in again for the handoff 33.8–34.3; back to his spot 39.5–40.6
  const xin = 1078;
  const inW = ss((T - 19.4) / 0.8) * (1 - ss((T - 23.2) / 0.8)) + ss((T - 33.6) / 0.6) * (1 - ss((T - 39.5) / 1.1));
  let x = POS.tavi[0] + (xin - POS.tavi[0]) * inW;
  const dir = T < 49.5 ? -1 : 1;
  if (dir === 1) x = POS.tavi[0] - 30;
  const walking = (T > 19.4 && T < 20.2) || (T > 23.2 && T < 24.0) || (T > 33.6 && T < 34.2) || (T > 39.5 && T < 40.6);
  const bob = walking ? Math.abs(Math.sin(T * Math.PI * 2.4)) * 5 : 0;
  return {x, y: POS.tavi[1] - bob, dir,
    st: {dir, eye: {open: k.open, lookX: k.lx, lookY: k.ly, brow: k.brow, browH: k.browH}, mouth: k.mouth, tilt: k.tilt, headY: k.headY,
      trunk: {curl: k.curl, sway: k.sway}, talk: talkOf('tavi', T),
      blink: blinkAt(T, [3.1, 8.6, 14.2, 17.9, 23.9, 29.0, 37.4, 42.2, 47.1, 54.1, 60.8, 64.0, 68.3]) , breathe: breathe(T, .5, 3.2)}};
}
function niaState(T){
  const k = KS(T, [
    [0, {lx: .45, ly: .15, open: .6, brow: 0, browH: 0, mouth: 'flat', tilt: 0, headY: 0, curl: 0, sway: 0, earF: 0}],
    [7.0, {lx: .55, ly: .3}],
    [13.9, {lx: .25, ly: -.75, open: .55, ss: .25}],                  // tiny eye-roll at "more crossings"
    [14.9, {lx: .55, ly: .3, open: .5}],
    [16.3, {open: .45, mouth: 'flat'}],                                 // lids lower while Kito waits
    [20.0, {lx: .6, ly: .35, open: .55}],
    [25.4, {lx: .5, ly: -.2}],
    [29.8, {lx: .9, ly: .05}],
    [33.8, {lx: .6, ly: .3}],
    [36.8, {lx: .9, ly: .1}],
    [40.9, {open: .72, brow: -.15, lx: 1, ly: .05}],                    // "...if you're running the boat tomorrow"
    [41.6, {earF: .25}],
    [45.4, {brow: -.25, open: .7, browH: .15}],                         // "Why would he be running it tomorrow?"
    [48.6, {open: .62, brow: 0}],
    [49.2, {open: .86, browH: .35, brow: .2, earF: .45, mouth: 'flat'}], // the ticket. small: not the full "caught"
    [50.5, {curl: .45, sway: -.5}],                                     // trunk goes to her neckerchief — a small job
    [51.6, {lx: .85, ly: .3, curl: .3}],                                 // looks at Tavi: he's already looking at her
    [53.0, {mouth: 'open', browH: .3}],                                  // starts to speak...
    [53.45, {mouth: 'press', browH: .2}],                                // ...stops
    [54.2, {brow: .5, browH: .2, open: .7}],                             // realises he's waiting for her to say it
    [54.6, {headY: 0, tilt: 0}],
    [55.0, {headY: 9, tilt: .07, open: .5, ly: .55}],                    // small nod
    [55.6, {headY: 1, tilt: .02, open: .6, ly: .35}],
    [62.4, {lx: .8, ly: .55}],
    [65.4, {lx: .85, ly: .3, open: .65, brow: .55}],
  ]);
  const talk = talkOf('nia', T) + (T > 53.0 && T < 53.4 ? 0.22 * Math.sin((T - 53.0) / 0.4 * Math.PI) : 0);
  const trunkFidget = T > 50.5 ? Math.sin(T * 2.3) * 0.08 : 0;
  return {x: POS.nia[0], y: POS.nia[1], dir: -1,
    st: {dir: -1, eye: {open: k.open, lookX: k.lx, lookY: k.ly, brow: k.brow, browH: k.browH}, mouth: k.mouth === 'open' ? 'neutral' : k.mouth,
      tilt: k.tilt, headY: k.headY, earF: k.earF, trunk: {curl: k.curl + trunkFidget, sway: k.sway}, talk,
      blink: blinkAt(T, [1.4, 5.8, 10.4, 16.0, 21.7, 26.9, 31.6, 36.0, 43.1, 47.9, 52.2, 57.9, 63.2, 70.6]), breathe: breathe(T, .9, 3.8)}};
}

// cake: who carries it, as a world position for the board centre
function cakeWorld(T, B, Tv){
  // bride anchor: in front of her chest
  const bA = [B.x + B.dir * 0.9 * 10, B.y - 0.9 * 98 - (B.st.shrink || 0) * 8];
  if (T > 20.3 && T < 23.4){ const p = ss((T - 20.3) / 0.4) * (1 - ss((T - 23.0) / 0.4)); bA[0] -= 10 * p * B.dir; bA[1] -= 4 * p; } // pulls it back
  // Tavi anchor: in front of his belly
  const sc = S.tavi * TAVI.h;
  const tA = [Tv.x + Tv.dir * sc * 118, Tv.y - sc * 182 + (Tv.st.headY || 0) * 0.4];
  const w1 = ss((T - 34.3) / 1.0);
  let p = [bA[0] + (tA[0] - bA[0]) * w1, bA[1] + (tA[1] - bA[1]) * w1];
  if (w1 > 0 && w1 < 1) p[1] += Math.sin(w1 * Math.PI) * 6;   // the weight dips as it changes hands
  // set on the bench
  const bench = [POS.bench[0] - 50, 851];
  const w2 = ss((T - 57.7) / 1.65);
  p = [p[0] + (bench[0] - p[0]) * w2, p[1] + (bench[1] - p[1]) * w2];
  // straightening the board 62.4–63.4
  let tilt = T > 59.3 ? 0.035 * (1 - ss((T - 62.5) / 0.8)) : 0;
  if (T > 59.3) p[0] += 4 * (1 - ss((T - 62.5) / 0.8));
  return {x: p[0], y: p[1], tilt, owner: w1 < 0.5 ? 'bride' : 'tavi', w1, w2};
}
const toL = (cx, cy, dir, s, wx, wy) => [(wx - cx) / (dir * s), (wy - cy) / s];

function drawCharacters(ctx, T){
  const Sf = sefaState(T), K = kitoState(T), B = brideState(T), Tv = taviState(T), N = niaState(T);
  const cake = cakeWorld(T, B, Tv);
  const half = 56;   // board half width (world)
  const ends = [[cake.x - half + 6, cake.y + 4], [cake.x + half - 6, cake.y + 4]];
  // bride arms: to the board ends while she holds it; down when she lets go
  const bs = S.bride, bLet = ss((T - 35.3) / 0.5);
  const bTy = -150 - 60 + (B.st.shrink || 0) * 10;
  const bArm = (side) => {
    const sh = [side * 56, bTy + 20];
    const near = B.dir > 0 ? ends[0] : ends[1], far = B.dir > 0 ? ends[1] : ends[0];
    const tgt = toL(B.x, B.y, B.dir, bs, ...(side < 0 ? near : far));
    const rest = [side * 70, bTy + 112];
    return {sh, hd: [tgt[0] + (rest[0] - tgt[0]) * bLet, tgt[1] + (rest[1] - tgt[1]) * bLet]};
  };
  B.st.cake = false; B.st.armN = bArm(-1); B.st.armF = bArm(1);
  if (B.walk > 0){ const sw = Math.sin((T - 36.6) * Math.PI * 1.9) * 10; B.st.armN = {sh: [-56, bTy + 20], hd: [-64 + sw, bTy + 110]}; B.st.armF = {sh: [56, bTy + 20], hd: [70 - sw, bTy + 110]}; }
  // Tavi arms: reach 20.0–23.4, handoff from 34.0, carry, set down, rest on the board
  const ts = S.tavi * TAVI.h, ty0 = -242 + (Tv.st.breathe || 0);
  const restN = {sh: [-62, ty0], el: [-84, -175], hd: [-74, -120]}, restF = {sh: [62, ty0], el: [86, -175], hd: [80, -120]};
  const reach = ss((T - 19.9) / 0.6) * (1 - ss((T - 23.2) / 0.7));
  const hold = ss((T - 33.9) / 0.45) * (T < 49.4 ? 1 : 1) ;
  const tEnd = Tv.dir < 0 ? [ends[1], ends[0]] : [ends[0], ends[1]];  // [nearer to him, farther]
  const lN = toL(Tv.x, Tv.y, Tv.dir, ts, ...tEnd[0]), lF = toL(Tv.x, Tv.y, Tv.dir, ts, ...tEnd[1]);
  const mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  let aF = restF, aN = restN;
  const g = Math.max(reach * 0.9, hold);
  const off = T > 49.5 ? 1 : 0;   // after the turn he holds the cake on his front side
  const fT = mix(lN, lF, hold);
  const onB = ss((T - 59.2) / 0.5);   // once it's down, his hands rest on the board's edges
  const hy = (y) => y + 4 - onB * 12;
  aF = {sh: restF.sh, el: mix(restF.el, [Math.min(fT[0] - 40, 120), -150], g), hd: mix(restF.hd, [fT[0] + 4, hold > 0 ? hy(fT[1]) : fT[1] + 4], g), a: 0.2};
  aN = {sh: restN.sh, el: mix(restN.el, [-36, -146], hold), hd: mix(restN.hd, [lN[0], hy(lN[1])], hold), a: 0.2};
  Tv.st.armF = aF; Tv.st.armN = aN;

  // depth order: Sefa (902), crate+Kito (905), bench (950), bride (962), Tavi (968), Nia (978)
  // Sefa
  longShadow(ctx, POS.sefa[0], POS.sefa[1], 60, 220);
  ctx.save(); ctx.translate(POS.sefa[0], POS.sefa[1]); ctx.scale(S.sefa, S.sefa); sefa(ctx, Sf); ctx.restore();
  // crate + Kito
  drawCrate(ctx); longShadow(ctx, POS.kitoCrate[0], 905, 100, 260);
  ctx.save(); ctx.translate(POS.kitoCrate[0], 820); ctx.scale(S.kito, S.kito); kito(ctx, K); ctx.restore();
  drawBench(ctx, T);
  const drawCake = () => { drawCakeW(ctx, cake); };
  // bride (clipped at the door as she goes in)
  const bridePass = () => {
    ctx.save();
    if (B.walk > 0.75){ ctx.beginPath(); ctx.rect(DOOR.x0, -2000, 5000, DOOR.y1 + 2000 + 200); ctx.clip(); }
    if (T < 39.2){ longShadow(ctx, B.x, B.y, 120, 260);
      ctx.translate(B.x, B.y); ctx.scale(bs, bs); bride(ctx, B.st); }
    ctx.restore();
  };
  const taviPass = () => { longShadow(ctx, Tv.x, Tv.y, 140, 300); ctx.save(); ctx.translate(Tv.x, Tv.y); ctx.scale(S.tavi, S.tavi); elephant(ctx, TAVI, Tv.st); ctx.restore(); };
  if (cake.w1 < 0.5){ bridePass(); drawCake(); handsOn(ctx, ends, BRIDE.skin, BRIDE.skinD, 13 * bs, 1 - bLet); taviPass(); if (reach > 0.5 && hold < 0.5) handsOn(ctx, [null, Tv.dir < 0 ? ends[1] : ends[0]], TAVI.skin, TAVI.skinD, 16 * ts, 1); }
  else { bridePass(); taviPass(); drawCake(); handsOn(ctx, ends.map(e => [e[0], e[1] - ss((T - 59.2) / 0.5) * 12]), TAVI.skin, TAVI.skinD, 16 * ts, 1); }
  // Nia
  longShadow(ctx, N.x, N.y, 150, 320);
  ctx.save(); ctx.translate(N.x, N.y); ctx.scale(S.nia, S.nia); elephant(ctx, NIA, N.st); ctx.restore();
  return {Sf, K, B, Tv, N, cake};
}
function drawCakeW(ctx, c){ drawCake(ctx, c.x, c.y, 0.9, c.tilt); }
// grips drawn over the board ends so the hold reads
function handsOn(ctx, ends, c1, c2, r, a){
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.5);
  if (ends[0]) hand(ctx, ends[0][0], ends[0][1] + 6, r, 0.3, c1);
  if (ends[1]) hand(ctx, ends[1][0], ends[1][1] + 6, r, 2.85, c2);
  ctx.restore();
}

// ---------- shots ----------
// [start, end, label, from {x,y,z}, to {x,y,z}]
const SHOTS = [
  [0.0, 4.5, 'WIDE — the landing', [1180, 640, .86], [1170, 645, .9]],
  [4.5, 6.5, 'MS Sefa', [470, 640, 1.9], [468, 636, 1.95]],
  [6.5, 9.8, 'MS Kito', [735, 728, 3.3], [735, 724, 3.45]],
  [9.8, 13.0, 'MCU bride', [880, 760, 2.4], [878, 755, 2.55]],
  [13.0, 15.0, 'MS Kito', [728, 722, 3.7], [728, 720, 3.85]],
  [15.0, 17.6, '3-shot: Kito looks for someone to agree', [880, 705, 1.35], [880, 705, 1.38]],
  [17.6, 19.4, 'MCU Kito: the smile stays up', [722, 716, 4.1], [722, 716, 4.25]],
  [19.4, 22.5, '2-shot: Tavi reaches, she holds on', [960, 735, 2.0], [955, 735, 2.05]],
  [22.5, 27.5, 'MCU bride: "my mother\'s up there"', [878, 748, 2.6], [874, 742, 2.75]],
  [27.5, 29.5, 'INSERT the steps up to the wedding', [120, 380, 1.5], [110, 340, 1.6]],
  [29.5, 33.5, 'MS Sefa opens the office door', [470, 660, 1.7], [472, 656, 1.75]],
  [33.5, 39.0, 'MS handoff', [900, 765, 1.75], [860, 765, 1.75]],
  [39.0, 45.0, 'MS Sefa: "Oh, Tavi..."', [430, 650, 1.95], [432, 646, 2.05]],
  [45.0, 48.0, '2-shot Tavi + Nia', [1235, 700, 1.75], [1235, 698, 1.8]],
  [48.0, 51.2, 'MCU Sefa: the ticket', [440, 585, 3.3], [440, 583, 3.45]],
  [51.2, 57.0, '2-shot: she looks at him; small nod', [1230, 680, 2.05], [1232, 680, 2.2]],
  [57.0, 59.8, 'MS Tavi sets the cake on the bench', [1180, 810, 2.25], [1185, 812, 2.3]],
  [59.8, 62.2, 'MCU Sefa goes still', [440, 583, 3.5], [440, 583, 3.5]],
  [62.2, 70.0, 'MS→MCU Tavi: "on the way back"', [1125, 720, 2.2], [1120, 712, 2.75]],
  [70.0, 75.5, 'WIDE — the landing', [1180, 645, .9], [1180, 640, .86]],
];
function shotAt(T){ for (let i = 0; i < SHOTS.length; i++) if (T < SHOTS[i][1]) return i; return SHOTS.length - 1; }

function render(ctx, T){
  const i = shotAt(T), [t0, t1, , a, b] = SHOTS[i];
  const u = ss((T - t0) / (t1 - t0)) * 0.6 + ((T - t0) / (t1 - t0)) * 0.4;
  const cx = a[0] + (b[0] - a[0]) * u, cy = a[1] + (b[1] - a[1]) * u, z = a[2] + (b[2] - a[2]) * u;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-cx, -cy);
  drawSky(ctx, T); drawFar(ctx, T); drawFerry(ctx, T); drawBank(ctx, T);
  const doorOpen = ss((T - 29.7) / 0.7);
  drawHut(ctx, T, doorOpen); drawDock(ctx, T);
  drawCharacters(ctx, T);
  // foreground: a mooring post + rope coil (wides only, for depth)
  if (z < 1.2){ fs(ctx, P('M2140 990 L2190 990 L2190 1300 L2140 1300 Z'), '#5e3e28', 3); fs(ctx, ell(2165, 990, 25, 9), '#7c5438', 3);
    ctx.strokeStyle = '#c9a36a'; ctx.lineWidth = 7; for (let r = 0; r < 3; r++){ ctx.beginPath(); ctx.ellipse(160, 1150, 70 - r * 16, 22 - r * 5, 0, 0, Math.PI * 2); ctx.stroke(); } }
  ctx.restore();
  // grade: warm from the sun side, soft vignette (screen space)
  ctx.save(); ctx.globalCompositeOperation = 'soft-light';
  const sx = W / 2 + (2010 - cx) * z, sy = H / 2 + (600 - cy) * z;
  let g = ctx.createRadialGradient(sx, sy, 50, sx, sy, 2600); g.addColorStop(0, 'rgba(255,190,110,0.55)'); g.addColorStop(1, 'rgba(255,190,110,0.05)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); g = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); g.addColorStop(0, 'rgba(40,20,10,0)'); g.addColorStop(1, 'rgba(40,20,10,0.32)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  // fade in / out
  const fade = Math.max(1 - T / 0.8, ss((T - 74.0) / 1.5));
  if (fade > 0){ ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(0, 0, W, H); }
}
