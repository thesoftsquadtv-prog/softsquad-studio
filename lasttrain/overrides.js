// ===== lasttrain/ — "the last train was running late. the stationmaster waited up" → "it made it in after all ♥" (18 s, not a loop).
// xmasstation storm (bolt 0.39 s, sheet 12.24 s) + a story: 1.6 s the station door opens, the stationmaster (navy coat, peaked
// cap, lit hand lantern) slides into the doorway 1.9 s and walks out to the platform edge 2.6–5.8 s, turns to face down the line
// 6.0 s and swings his lantern 6.3–13.5 s; 6.8 s the signal turns green; 7.2 s a headlight glows in the pines on the left and its
// beam reaches along the rails; 9.6–14.0 s a little two-tone railcar (lit windows, passengers) pulls in along the track and stops;
// caption 2 at 14.4 s.
const ease3=u=>1-Math.pow(1-u,3),ease=u=>u*u*(3-2*u);
const T_SIG=7.05;

function signal(t){const k=clamp((t-T_SIG)/0.4,0,1);
 const lamp=(y,col,a)=>{const hal=X.createRadialGradient(SIG.x,y,1,SIG.x,y,60);hal.addColorStop(0,col.replace('A',0.55*a));hal.addColorStop(1,col.replace('A',0));X.fillStyle=hal;X.fillRect(SIG.x-60,y-60,120,120);X.fillStyle=col.replace('A',0.4+0.6*a);X.beginPath();X.arc(SIG.x,y,8,0,6.28);X.fill();};
 lamp(SIG.y+16,'rgba(255,60,50,A)',1-k);lamp(SIG.y+50,'rgba(80,255,150,A)',k);}
// ---- the station door: opens inward (hinge on the left) 1.6–2.0 s, shuts behind him 3.2–3.6 s
function doorOpen(t){return ease(clamp((t-1.6)/0.4,0,1))*(1-ease(clamp((t-3.2)/0.4,0,1)));}
function doorLive(t){const o=doorOpen(t);if(o<0.01)return;const d=DOOR;X.save();X.beginPath();X.rect(d.x,d.y,d.w,d.h);X.clip();
 // warm waiting room behind: back wall, a notice, the floor, stove glow from the left
 const g=X.createLinearGradient(0,d.y,0,d.y+d.h);g.addColorStop(0,'#c98a4e');g.addColorStop(0.72,'#e0a664');g.addColorStop(0.73,'#7a4a2a');g.addColorStop(1,'#5e381f');X.fillStyle=g;X.fillRect(d.x,d.y,d.w,d.h);
 const sg=X.createRadialGradient(d.x-10,d.y+190,5,d.x-10,d.y+190,150);sg.addColorStop(0,'rgba(255,170,80,.55)');sg.addColorStop(1,'rgba(255,170,80,0)');X.fillStyle=sg;X.fillRect(d.x,d.y,d.w,d.h);
 X.fillStyle='#efe2c4';X.fillRect(d.x+78,d.y+70,34,44);X.fillStyle='rgba(80,60,40,.5)';for(let k=0;k<5;k++)X.fillRect(d.x+83,d.y+78+k*7,24-(k%2)*8,2);
 X.fillStyle='#6b3f22';X.fillRect(d.x+20,d.y+150,56,8);X.fillRect(d.x+24,d.y+158,6,54);X.fillRect(d.x+66,d.y+158,6,54);   // a bench inside
 // the leaf swinging in: a narrowing green slab on the hinge side, its edge lit
 const lw=d.w*(1-o)+12*o;X.fillStyle='#244a35';X.fillRect(d.x,d.y,lw,d.h);X.fillStyle='rgba(255,210,150,.35)';X.fillRect(d.x+lw-4,d.y,4,d.h);
 X.fillStyle='#c9a24a';X.beginPath();X.arc(d.x+lw-9,d.y+175,4,0,6.28);X.fill();
 X.restore();
 // warm spill on the platform in front of the door
 X.save();X.globalAlpha=o;X.globalCompositeOperation='lighter';X.translate(d.x+d.w/2,d.y+d.h+34);X.scale(1,0.3);const sp=X.createRadialGradient(0,0,4,0,0,190);sp.addColorStop(0,'rgba(255,180,100,.32)');sp.addColorStop(1,'rgba(255,180,100,0)');X.fillStyle=sp;X.fillRect(-200,-200,400,400);X.restore();}
const _wreath=wreath;wreath=function(t){if(doorOpen(t)<0.04)_wreath(t);};
// ---- the stationmaster: side view, feet at (x,y), ~86 px tall at s=1; dir 1 = facing left, -1 = facing right; raise 0..1 lifts the lantern
function handLantern(x,y,sw){X.save();X.translate(x,y);X.rotate(sw);
 X.strokeStyle='#2a2116';X.lineWidth=1.4;X.beginPath();X.arc(0,-1,4.5,Math.PI,0);X.stroke();
 X.fillStyle='#ffe3a0';X.fillRect(-3.6,0,7.2,9);X.fillStyle='#fff6d8';X.fillRect(-1.4,2,2.8,5);
 X.fillStyle='#5a4424';X.fillRect(-4.6,-1,9.2,2);X.fillRect(-4.6,9,9.2,2.4);X.fillRect(-4.6,0,1.2,9);X.fillRect(3.4,0,1.2,9);X.restore();}
function lanternGlow(x,y,k,r){X.save();X.globalCompositeOperation='lighter';const g=X.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(255,200,120,${0.55*k})`);g.addColorStop(0.3,`rgba(255,170,90,${0.18*k})`);g.addColorStop(1,'rgba(255,170,90,0)');X.fillStyle=g;X.fillRect(x-r,y-r,r*2,r*2);X.restore();}
function figure(t,x,y,ph,s,walk,dir,raise){X.save();X.translate(x,y);X.scale(s*dir,s);
 const sw=Math.sin(ph)*0.42*walk,bob=Math.abs(Math.cos(ph))*1.6*walk;X.translate(0,-bob);
 X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(2,bob+1,15,3.2,0,0,6.28);X.fill();
 const hip=[1,-36];
 for(const [k,col] of [[-1,'#15171d'],[1,'#22252e']]){const a=sw*k+(1-walk)*0.16*k;const kx=hip[0]+Math.sin(a)*17,ky=hip[1]+Math.cos(a)*17,fx=kx+Math.sin(a*0.6)*17,fy=Math.min(0,ky+17);
  X.strokeStyle=col;X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(hip[0],hip[1]);X.lineTo(kx,ky);X.lineTo(fx,fy-3);X.stroke();
  X.fillStyle='#0f1013';X.beginPath();X.ellipse(fx-3,fy-2.5,6,3.2,0,0,6.28);X.fill();}
 // far arm
 X.strokeStyle='#1b2438';X.lineWidth=6;X.lineCap='round';X.beginPath();X.moveTo(3,-64);X.quadraticCurveTo(8+sw*8,-52,7+sw*12,-42);X.stroke();
 X.fillStyle='#e0b394';X.beginPath();X.arc(7+sw*12,-41,2.8,0,6.28);X.fill();
 // long navy coat, hem stirred by the wind
 const fl=3+gust(t)*5+Math.sin(t*9)*1.2;
 X.fillStyle='#2b3854';X.beginPath();X.moveTo(-6,-70);X.quadraticCurveTo(4,-73,9,-66);X.lineTo(11,-44);X.quadraticCurveTo(13,-30,12,-22);X.quadraticCurveTo(0,-19,-12-fl,-23);X.quadraticCurveTo(-10,-40,-9,-52);X.closePath();X.fill();
 X.fillStyle='#1d273d';X.beginPath();X.moveTo(9,-66);X.lineTo(11,-44);X.quadraticCurveTo(13,-30,12,-22);X.quadraticCurveTo(6,-21,3,-22);X.quadraticCurveTo(6,-44,4,-68);X.closePath();X.fill();
 X.fillStyle='#c9a24a';for(const by of [-60,-50,-40])X.beginPath(),X.arc(-6.5,by,1.1,0,6.28),X.fill();     // brass buttons
 X.fillStyle='rgba(255,200,130,.35)';X.beginPath();X.moveTo(-6,-69);X.quadraticCurveTo(-9,-56,-9,-48);X.lineTo(-7,-48);X.quadraticCurveTo(-7,-58,-4,-69);X.closePath();X.fill();   // lantern-lit front edge
 // head, grey moustache, peaked cap with a gold band
 X.fillStyle='#c99a7c';X.beginPath();X.ellipse(-2,-77,6.6,7.6,0,0,6.28);X.fill();
 X.fillStyle='#ddb08e';X.beginPath();X.ellipse(-5,-76,3.4,5.6,0,0,6.28);X.fill();
 X.fillStyle='#2a1c14';X.beginPath();X.arc(-5.6,-78.2,1.25,0,6.28);X.fill();X.strokeStyle='#8a8580';X.lineWidth=1;X.beginPath();X.moveTo(-8,-81);X.lineTo(-3.5,-81.2);X.stroke();
 X.fillStyle='#c9c4bc';X.beginPath();X.ellipse(-7,-72.5,3.2,1.4,0.2,0,6.28);X.fill();
 X.fillStyle='#8a8580';X.beginPath();X.ellipse(3,-73,2.6,4,0,0,6.28);X.fill();      // grey hair at the back
 X.fillStyle='#1f2a42';X.beginPath();X.moveTo(-7,-81);X.quadraticCurveTo(-8,-89,0,-90);X.quadraticCurveTo(9,-90,9,-81);X.closePath();X.fill();
 X.fillStyle='#c9a24a';X.fillRect(-7,-83,16,2);
 X.fillStyle='#10141f';X.beginPath();X.moveTo(-7,-81.5);X.quadraticCurveTo(-10,-81,-11,-79.6);X.lineTo(-6,-79.8);X.closePath();X.fill();   // short peak
 X.fillStyle='#c99a7c';X.beginPath();X.moveTo(-8,-77);X.quadraticCurveTo(-11,-74.5,-8,-73.5);X.closePath();X.fill();   // nose
 // near arm: low and forward while walking, out then up when raised
 const hx=lerp(-13,-30,raise),hy=lerp(-44,-98,raise),cx=lerp(-8,-30,raise),cy=lerp(-56,-70,raise);
 X.strokeStyle='#33415f';X.lineWidth=6.4;X.lineCap='round';X.beginPath();X.moveTo(-2,-64);X.quadraticCurveTo(cx,cy,hx,hy);X.stroke();
  const lsw=(Math.sin(ph+0.6)*0.25*walk+0.06*Math.sin(t*3))*(1-raise)+raise*0.55*Math.sin((t-6.3)*4.4);handLantern(hx,hy+3,lsw);
 X.fillStyle='#2b2a2e';X.beginPath();X.ellipse(hx,hy,4.4,3.8,0,0,6.28);X.fill();X.strokeStyle='#14141a';X.lineWidth=0.8;X.stroke();
 X.restore();
 return [x+(hx-Math.sin(lsw)*7)*s*dir,y+(hy+8)*s-bob*s];}
const MP0=[DOOR.x+DOOR.w/2,DOOR.y+DOOR.h], MP1=[868,1648];
function master(t){if(t<1.9)return;const ph=t*7.2;
 if(t<2.6){ // slides into the doorway from inside the room (left), clipped to the opening
  const k=ease(clamp((t-1.9)/0.5,0,1));X.save();X.beginPath();X.rect(DOOR.x,DOOR.y,DOOR.w,DOOR.h+2);X.clip();
  const lp=figure(t,lerp(DOOR.x-40,MP0[0],k),MP0[1],ph,2.55,1,-1,0);X.restore();lanternGlow(lp[0],lp[1],1,150);return;}
 const u=clamp((t-2.6)/(5.8-2.6),0,1),walk=t<5.6?1:1-clamp((t-5.6)/0.2,0,1);
 const x=lerp(MP0[0],MP1[0],u),y=lerp(MP0[1],MP1[1],Math.pow(u,0.8)),s=lerp(2.55,2.85,u);
 const dir=t<6.0?-1:1,raise=ease(clamp((t-6.15)/0.35,0,1))*(1-ease(clamp((t-14.6)/0.5,0,1)));
 const lp=figure(t,x,y,ph,s,walk,dir,raise);lanternGlow(lp[0],lp[1],1,170);
 X.save();X.fillStyle='rgba(255,180,100,.14)';X.beginPath();X.ellipse(lp[0],y+4,110,18,0,0,6.28);X.fill();X.restore();}
// ---- the railcar: front at x=F, wheels on the near rail; headlight beam ahead of it
function trainF(t){return lerp(-120,700,ease3(clamp((t-9.6)/4.4,0,1)));}
function headK(t){return clamp((t-7.2)/2.2,0,1);}
const TR={top:1462,body:1490,bot:1790,lamp:1738};
function beam(t,x0,k){if(k<0.01)return;X.save();X.globalCompositeOperation='lighter';
 const g=X.createLinearGradient(x0,0,x0+760,0);g.addColorStop(0,`rgba(255,240,200,${0.30*k})`);g.addColorStop(1,'rgba(255,240,200,0)');X.fillStyle=g;
 X.beginPath();X.moveTo(x0,TR.lamp-8);X.lineTo(x0+760,TR.lamp-70);X.lineTo(x0+760,TR.lamp+110);X.lineTo(x0,TR.lamp+10);X.closePath();X.fill();
 // rails catch it
 for(const ry of [RAILB,RAILF]){const rg=X.createLinearGradient(x0,0,x0+700,0);rg.addColorStop(0,`rgba(255,245,215,${0.85*k})`);rg.addColorStop(1,'rgba(255,245,215,0)');X.fillStyle=rg;X.fillRect(x0,ry-1,700,4);}
 X.restore();}
function train(t){const k=headK(t),F=trainF(t);
 if(t<9.6){ // the headlight still out of sight: a glow growing in the pines on the left + the beam reaching along the rails
  X.save();X.globalCompositeOperation='lighter';const r=80+220*k;const g=X.createRadialGradient(-10,TR.lamp,2,-10,TR.lamp,r);g.addColorStop(0,`rgba(255,240,200,${0.7*k})`);g.addColorStop(1,'rgba(255,240,200,0)');X.fillStyle=g;X.fillRect(-10-r,TR.lamp-r,r*2,r*2);X.restore();
  beam(t,-20,k*0.8);return;}
 const L=1500,x0=F-L;
 // contact shadow on the trackbed
 X.fillStyle='rgba(0,0,0,.45)';X.beginPath();X.ellipse(F-L/2,RAILF-6,L/2+40,26,0,0,6.28);X.fill();
 // wheels + bogies
 const rot=F/31;for(const bx of [F-290,F-1100]){
  for(const wx of [bx-78,bx+78]){X.fillStyle='#1a1b1f';X.beginPath();X.arc(wx,1840,32,0,6.28);X.fill();X.fillStyle='#2c2e34';X.beginPath();X.arc(wx,1840,25,0,6.28);X.fill();X.strokeStyle='rgba(200,205,215,.35)';X.lineWidth=2;X.beginPath();X.arc(wx,1840,31,3.6,5.4);X.stroke();
   X.fillStyle='#55575e';X.beginPath();X.arc(wx,1840,7,0,6.28);X.fill();X.fillStyle='#43454c';X.beginPath();X.arc(wx+Math.cos(rot)*16,1840+Math.sin(rot)*16,4.5,0,6.28);X.fill();}
  X.fillStyle='#2a2c32';X.fillRect(bx-118,1826,236,12);X.fillRect(bx-24,1812,48,30);X.fillStyle='#3a3c44';X.fillRect(bx-118,1826,236,3);}
 X.fillStyle='#3a1219';X.fillRect(x0,1788,L-6,26);X.fillStyle='rgba(0,0,0,.35)';X.fillRect(x0,1806,L-6,8);
 // body: maroon with a cream window band, rounded cab nose, yellow warning panel
 X.save();X.beginPath();X.moveTo(x0,TR.body);X.lineTo(F-70,TR.body);X.quadraticCurveTo(F-4,TR.body+6,F,TR.body+80);X.lineTo(F,TR.bot);X.lineTo(x0,TR.bot);X.closePath();
 const bg=X.createLinearGradient(0,TR.body,0,TR.bot);bg.addColorStop(0,'#7a2a35');bg.addColorStop(0.55,'#6a2230');bg.addColorStop(1,'#4a1722');X.fillStyle=bg;X.fill();X.clip();
 X.fillStyle='#e6d6b4';X.fillRect(x0,1650,L,16);X.fillStyle='#e0b032';X.beginPath();X.moveTo(F-30,1690);X.lineTo(F,1690);X.lineTo(F,TR.bot);X.lineTo(F-30,TR.bot);X.fill();X.strokeStyle='rgba(0,0,0,.35)';X.lineWidth=2;X.beginPath();X.moveTo(F-30,1690);X.lineTo(F-30,TR.bot);X.stroke();
 X.fillStyle='rgba(255,255,255,.06)';X.fillRect(x0,TR.body+6,L,8);
 X.restore();
 // roof
 X.fillStyle='#3a3f48';X.beginPath();X.moveTo(x0,TR.body+2);X.lineTo(x0,TR.top+10);X.quadraticCurveTo(x0,TR.top,x0+20,TR.top);X.lineTo(F-110,TR.top);X.quadraticCurveTo(F-60,TR.top+2,F-40,TR.body+2);X.closePath();X.fill();
 X.fillStyle='rgba(180,190,210,.18)';X.fillRect(x0,TR.top+2,L-120,4);
 // cab windscreen with the driver
 X.fillStyle='#141b26';X.beginPath();X.moveTo(F-112,1522);X.lineTo(F-26,1522);X.quadraticCurveTo(F-8,1540,F-6,1610);X.lineTo(F-112,1610);X.closePath();X.fill();
 X.fillStyle='rgba(120,200,255,.18)';X.fillRect(F-108,1592,92,14);   // dash glow
 X.fillStyle='#1c2638';X.beginPath();X.ellipse(F-70,1604,22,16,0,Math.PI,0);X.fill();X.fillStyle='#8a6a58';X.beginPath();X.ellipse(F-66,1574,11,13,0,0,6.28);X.fill();X.fillStyle='rgba(140,210,255,.35)';X.beginPath();X.ellipse(F-61,1578,6,10,0,0,6.28);X.fill();X.fillStyle='#14182a';X.beginPath();X.ellipse(F-68,1563,12,6,0,Math.PI,0);X.fill();X.fillRect(F-60,1561,14,3);
 X.fillStyle='rgba(255,255,255,.08)';X.beginPath();X.moveTo(F-100,1526);X.lineTo(F-80,1526);X.lineTo(F-108,1600);X.lineTo(F-110,1580);X.fill();
 // door (lit glass) behind the cab
 X.fillStyle='#5a1c28';X.fillRect(F-232,1508,84,278);X.strokeStyle='rgba(0,0,0,.45)';X.lineWidth=2;X.strokeRect(F-232,1508,84,278);X.beginPath();X.moveTo(F-190,1508);X.lineTo(F-190,1786);X.stroke();
 for(const dx of [F-226,F-186]){const gl=X.createLinearGradient(0,1530,0,1640);gl.addColorStop(0,'#ffd99c');gl.addColorStop(1,'#eaa95e');X.fillStyle=gl;X.fillRect(dx,1530,32,104);}
 // passenger windows: warm, a few passengers (head + shoulders)
 const r=rng(77);for(let wx=F-410;wx>x0+20;wx-=150){const gl=X.createLinearGradient(0,1534,0,1640);gl.addColorStop(0,'#ffdca2');gl.addColorStop(1,'#efb06a');X.fillStyle=gl;X.beginPath();X.roundRect(wx,1534,126,104,12);X.fill();
  X.save();X.beginPath();X.roundRect(wx,1534,126,104,12);X.clip();X.fillStyle='rgba(150,90,50,.35)';X.fillRect(wx,1612,126,26);
  const n=r()<0.25?0:(r()<0.6?1:2);for(let p=0;p<n;p++){const px=wx+28+p*60+r()*12,hy=1592+r()*12,col=['#3a2a24','#5a3a2a','#2a2430','#6a4a34'][(r()*4)|0],coat=['#7a4040','#3a5a6a','#556a44','#8a6a3a'][(r()*4)|0],skin=['#d6a684','#a8765a','#e0b89a','#7a5240'][(r()*4)|0],acc=r();
   X.fillStyle=coat;X.beginPath();X.ellipse(px,hy+56,26,30,0,0,6.28);X.fill();X.fillStyle=skin;X.beginPath();X.ellipse(px,hy,12,14,0,0,6.28);X.fill();
   if(acc<0.33){X.fillStyle=['#c8392f','#3a6a9a','#e0b032'][(r()*3)|0];X.beginPath();X.ellipse(px,hy-8,13,9,0,Math.PI,0);X.fill();X.fillRect(px-13,hy-9,26,4);}else{X.fillStyle=col;X.beginPath();X.ellipse(px+1,hy-6,13.5,11,0,Math.PI*0.95,Math.PI*2.05);X.fill();}
   if(acc>0.66){X.fillStyle=['#e6d6b4','#c8392f'][(r()*2)|0];X.fillRect(px-14,hy+16,28,7);}
   X.fillStyle='#2a1c14';X.beginPath();X.arc(px-4,hy+1,1.6,0,6.28);X.arc(px+4,hy+1,1.6,0,6.28);X.fill();X.strokeStyle='rgba(90,40,30,.6)';X.lineWidth=1.2;X.beginPath();X.arc(px,hy+5,3.5,0.3,2.8);X.stroke();}
  X.restore();X.strokeStyle='rgba(30,10,14,.8)';X.lineWidth=3;X.beginPath();X.roundRect(wx,1534,126,104,12);X.stroke();}
 // window glow spilling on the rails below + rain caught by it
 X.save();X.globalCompositeOperation='lighter';const sg=X.createLinearGradient(0,1790,0,1920);sg.addColorStop(0,'rgba(255,190,110,.16)');sg.addColorStop(1,'rgba(255,190,110,0)');X.fillStyle=sg;X.fillRect(x0,1790,L-200,130);X.restore();
 // headlamps + beam ahead
 const dim=1-0.65*clamp((t-14.0)/1.0,0,1);
 X.fillStyle='#8a8c92';X.beginPath();X.arc(F-15,TR.lamp,11,0,6.28);X.fill();X.fillStyle='#fffbe8';X.beginPath();X.arc(F-15,TR.lamp,8,0,6.28);X.fill();
 for(const by of [1772]){X.fillStyle='#202125';X.fillRect(F,by-5,12,10);X.beginPath();X.ellipse(F+14,by,5,11,0,0,6.28);X.fill();X.fillStyle='rgba(200,205,215,.3)';X.fillRect(F+12,by-9,2,8);}
 X.fillStyle='#202125';X.fillRect(F,1792,16,6);X.fillRect(F+12,1788,6,14);
 X.save();X.globalCompositeOperation='lighter';X.globalAlpha=dim;const hg=X.createRadialGradient(F-14,TR.lamp,1,F-14,TR.lamp,80);hg.addColorStop(0,'rgba(255,245,220,.85)');hg.addColorStop(1,'rgba(255,245,220,0)');X.fillStyle=hg;X.fillRect(F-100,TR.lamp-90,180,180);X.restore();
 beam(t,F+16,0.8*dim);
 // rain bouncing off the roof
 {const rr=rng(9);for(let i=0;i<26;i++){const px=x0+rr()*(L-150),ph=(t*3+rr())%1;if(ph<0.25){X.strokeStyle=`rgba(210,220,240,${0.5*(1-ph/0.25)})`;X.lineWidth=1.4;X.beginPath();X.arc(px,TR.top+2,3+ph*24,Math.PI*1.1,Math.PI*1.9);X.stroke();}}}
}
// rain lit inside the headlight beam (brighter short streaks)
function beamRain(t){const F=t<9.6?-20:trainF(t),k=t<9.6?headK(t)*0.8:0.8;if(k<0.02)return;X.save();X.globalCompositeOperation='lighter';X.lineWidth=1.6;
 for(let i=0;i<70;i++){const r=rng(500+i);const px=r()*740,sp=900+r()*500,yy=((r()+t*sp/600)%1);const x=F+px+yy*40,y=TR.lamp-150*px/760+yy*(220+260*px/760)-60;
  const a=k*0.55*(1-px/760);X.strokeStyle=`rgba(255,245,220,${a})`;X.beginPath();X.moveTo(x,y);X.lineTo(x+5,y+26);X.stroke();}X.restore();}
// ---- captions (sharp fades, no blur)
function capBlock(lines,y,a){X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';X.font="italic 500 74px Corm, serif";X.shadowColor='rgba(255,210,160,.5)';X.shadowBlur=28;X.fillStyle='#fbf6ee';
 for(let k=0;k<2;k++){X.fillText(lines[0],540,y);X.fillText(lines[1],540,y+86);X.shadowBlur=0;}X.restore();}
function caption2(t){const a=Math.min(1,0.55+t/0.9)*clamp((5.0-t)/0.4,0,1);if(a>0)capBlock(['the last train was running late.','the stationmaster waited up.'],250,a);
 const b=clamp((t-14.3)/0.3,0,1);if(b>0)capBlock(['it made it in after all.','everyone\u2019s home for new year \u2665'],256-6*b,b);}
draw(0);
