function garyHead(cx, cy, f){
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(f.tilt || 0);
  for (const sd of [-1, 1]){ const e = circ(sd * 60, 0, 14, 24); fillPts(e, SKIN, 1); sk(e, 2.8); }
  const hp = []; for (let i = 0; i <= 40; i++){ const a = i / 40 * Math.PI * 2; hp.push([Math.cos(a) * (62 - 8 * Math.max(0, Math.sin(a))), Math.sin(a) * 104 + Math.max(0, Math.sin(a)) * 18]); }
  fillPts(hp, SKIN, 1); sk(hp, 3.4);
  // comb-over: three long strands across a bald top
  for (const k of [0, 1, 2]) sk(quad([-54, -60 + k * 6], [-10, -118 + k * 8], [44, -86 + k * 7]), 2.4);
  // stubble
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 60; i++){ const a = 0.25 + hash(i, 9) * 2.6, rr = 50 + hash(i, 4) * 50; const x = Math.cos(a) * rr * 0.62, y = 30 + Math.sin(a) * rr * 0.9; if (y > 34) { ctx.fillStyle = INK; ctx.fillRect(x, y, 2.2, 2.2); } } ctx.restore();
  const wide = f.eyes === 'wide';
  for (const sd of [-1, 1]){
    const ex = sd * 24, ey = -18, rx = wide ? 18 : 15, ry = wide ? 22 : 15;
    if (f.eyes === 'closed'){ sk(quad([ex - 16, ey], [ex, ey + 10], [ex + 16, ey]), 3); sk(quad([ex - 16, ey + 16], [ex, ey + 24], [ex + 16, ey + 16]), 1.8); continue; }
    fillPts(circ(ex, ey, rx, ry), '#fbfaf3', 1); sk(circ(ex, ey, rx, ry), 2.6);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ex + (wide ? 0 : 2), ey + (wide ? 0 : 3), wide ? 4 : 6, 0, Math.PI * 2); ctx.fill();
    if (!wide){ fillPts([[ex - rx - 2, ey - ry - 2], [ex + rx + 2, ey - ry - 2], [ex + rx + 2, ey - 2], [ex - rx - 2, ey - 2]], SKIN, 1); sk(seg([ex - rx, ey - 2], [ex + rx, ey - 2], 3), 3); }
    sk(quad([ex - 16, ey + ry + 4], [ex, ey + ry + 12], [ex + 16, ey + ry + 4]), 1.8);      // bags
    sk(quad([ex - 12, ey + ry + 10], [ex, ey + ry + 18], [ex + 12, ey + ry + 10]), 1.4);
  }
  // unibrow
  const bh = wide ? -22 : -(f.browUp || 0) * 16; sk(quad([-44, -46 + bh], [0, -40 + bh + (wide ? -8 : 6)], [44, -46 + bh]), 6);
  // long nose
  sk(quad([2, -12], [18, 28], [-2, 34]), 2.8);
  // mouth
  if (wide){ const m = circ(0, 74, 16, 30); fillPts(m, '#3a2a26', 1); sk(m, 2.8); }
  else if ((f.talk || 0) > 0.05){ const m = circ(0, 72, 12, 3 + f.talk * 12); fillPts(m, '#3a2a26', 1); sk(m, 2.6); }
  else sk(seg([-14, 70], [12, 72], 3), 2.8);
  ctx.restore();
}

function kevHead(cx, cy, f){
  ctx.save(); ctx.translate(cx, cy);
  for (const sd of [-1, 1]){ const e = circ(sd * 84, 6, 16, 20); fillPts(e, SKIN, 1); sk(e, 2.8); }
  const h = polyl([-78, -70], [78, -74], [82, 60], [60, 86], [-60, 86], [-82, 58], [-78, -70]);
  fillPts(h, SKIN, 1); sk(h, 3.4, true);
  // helmet side-part hair
  const hair = polyl([-84, -10], [-86, -84], [-20, -104], [40, -100], [88, -80], [86, -30], [60, -62], [-30, -64], [-60, -40], [-84, -10]);
  fillPts(hair, '#5b4a3c', 1); sk(hair, 3, true); sk(quad([-30, -100], [-26, -82], [-30, -64]), 2.2);
  const shock = f.eyes === 'wide';
  for (const sd of [-1, 1]){
    const ex = sd * 40, ey = -8;
    fillPts(circ(ex, ey, 38, 38), '#eef3f3', 1);
    fillPts(circ(ex, ey, 26, 28), '#fbfaf3', 1); sk(circ(ex, ey, 26, 28), 2.2);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ex + (shock ? 0 : -sd * 4), ey + 2, shock ? 4 : 13, 0, Math.PI * 2); ctx.fill();
    if (!shock){ ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex - sd * 4 - 4, ey - 3, 4, 0, Math.PI * 2); ctx.fill(); }
    sk(circ(ex, ey, 38, 38), 4.2);
  }
  sk(seg([-4, -10], [4, -10], 2), 4);
  sk(quad([0, 22], [-12, 36], [6, 40]), 2.6);
  if (shock){ sk([[-36, 62], [-20, 54], [-4, 64], [12, 54], [28, 62], [40, 56]], 3); for (let i = 0; i < 3; i++){ const sw = quad([92, -40 + i * 26], [104, -26 + i * 26], [94, -16 + i * 26]); sk(sw, 2); } }
  else { const m = quad([-40, 50], [0, 80 + (f.talk || 0) * 26], [40, 50], 12); fillPts(m, '#3a2a26', 1); sk(m.concat([[-40, 50]]), 3);
    for (const x of [-15, 9]){ const t = [[x - 9, 52], [x + 6, 52], [x + 6, 64], [x - 9, 64]]; fillPts(t, '#fffdf4', 1); } }   // gap between the front teeth
  ctx.restore();
}
