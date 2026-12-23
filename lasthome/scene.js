// Soft Ambience — xmasfarm/ "everyone made it home. let it storm": the farmhouse from farmhouse/ + xmasblizzard/ on a thunderstorm night
// with no snow: slate roof, wet gravel drive + grass, rain in 3 depths, bolt 0.4 s (right, over the barn), sheet flash 12.2 s, coloured
// porch + eave bulbs, lit tree in the living room, upstairs watcher (red jumper, sips her tea ~10 s), barn lantern swinging in the gusts,
// smoke torn off the chimney pot, warm blurred reflections on the wet ground under the real lights only. WK(k) → 20 s seamless loop.
const C=document.getElementById('c');const X=C.getContext('2d');const W=1080,H=1920,S=1440/1080;
const LOOP=20, WK=k=>2*Math.PI*k/LOOP;
const gust=t=>0.55+0.3*Math.sin(WK(1)*t)+0.15*Math.sin(WK(3)*t+1)+0.08*Math.sin(WK(9)*t);
function rng(seed){let s=(seed*2654435761)>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}
const lerp=(a,b,u)=>a+(b-a)*u, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
const SS=S*1.12;function off(){const c=document.createElement('canvas');c.width=W*SS|0;c.height=H*SS|0;const q=c.getContext('2d');q.scale(SS,SS);return [c,q];}
function ell(q,x,y,rx,ry){q.beginPath();q.ellipse(x,y,rx,ry,0,0,Math.PI*2);}

// house geometry
const HX0=150,HX1=690,EAVE=790,RIDGE=610,GROUND=1350,PORCH_TOP=1050,PORCH_FLOOR=1318;
const CG={x:420,peak:560,w:200};                 // centre cross-gable over the door
const CHIM=[[236,520],[606,520]];                // chimney tops (x centre, y top)
const BARN={x0:745,x1:1000,top:1075,ground:1290,peak:905};
const LIGHTS=[];
const FLASH=[[0.39,0.7,985,1],[12.24,0.72,0,0]];
function flashAt(t){let f=0,bolt=null;for(const [lt,a,bx,hasB] of FLASH){for(const L of [lt,lt-LOOP]){const d=t-L;if(d>0&&d<1.2){let v=a*Math.exp(-d*7);if(d>0.16)v+=a*0.7*Math.exp(-(d-0.16)*9);f=Math.max(f,v);if(d<0.32&&hasB)bolt={bx,d,a,seed:lt*10};}}}return {f,bolt};}                                 // [x,y,r,phase] warm glows that flicker
let SKY=null,STATIC=null;

// ---------------- sky + far land ----------------
function skyPaint(q){const g=q.createLinearGradient(0,0,0,1250);g.addColorStop(0,'#0b0f1a');g.addColorStop(0.5,'#171d2c');g.addColorStop(1,'#2c3142');q.fillStyle=g;q.fillRect(0,0,W,1400);
 const r=rng(8);q.save();q.filter='blur(18px)';
 for(let i=0;i<55;i++){const x=r()*(W+300)-150,y=20+Math.pow(r(),1.1)*680,rx=120+r()*220,ry=40+r()*60;const lift=y/700;
  const cg=q.createRadialGradient(x,y+ry*0.4,4,x,y,rx);cg.addColorStop(0,`rgba(${64+lift*36|0},${72+lift*34|0},${92+lift*32|0},.5)`);cg.addColorStop(0.7,`rgba(${38+lift*24|0},${44+lift*24|0},${60+lift*24|0},.3)`);cg.addColorStop(1,'rgba(30,36,50,0)');
  q.fillStyle=cg;ell(q,x,y,rx,ry);q.fill();}
 for(let i=0;i<26;i++){const cx=r()*W,cy=120+r()*560;for(let k=0;k<8;k++){const px=cx+(k-4)*(26+r()*20),py=cy+Math.abs(k-4)*6+r()*10,pr=30+r()*36;const cg=q.createRadialGradient(px,py+pr*0.3,2,px,py,pr);cg.addColorStop(0,'rgba(88,96,118,.26)');cg.addColorStop(1,'rgba(60,66,84,0)');q.fillStyle=cg;q.beginPath();q.arc(px,py,pr,0,6.28);q.fill();}}
 q.restore();
 // far hills (dark wet fields) with a line of pines and one far farm light
 q.fillStyle='#232a33';q.beginPath();q.moveTo(0,1200);for(let x=0;x<=W;x+=20)q.lineTo(x,1150-40*Math.sin(x*0.003+0.6)-16*Math.sin(x*0.011));q.lineTo(W,1400);q.lineTo(0,1400);q.fill();
 const hz=q.createLinearGradient(0,1060,0,1200);hz.addColorStop(0,'rgba(120,130,160,0)');hz.addColorStop(1,'rgba(120,130,160,.16)');q.fillStyle=hz;q.fillRect(0,1060,W,140);
 const pr=rng(4);for(let x=-10;x<W+10;x+=8+pr()*16){const base=1150-40*Math.sin(x*0.003+0.6)-16*Math.sin(x*0.011)+6,h=26+pr()*40;q.fillStyle=`rgba(${18+pr()*8|0},${24+pr()*8|0},${28+pr()*8|0},.95)`;
  q.beginPath();q.moveTo(x,base-h);q.lineTo(x+h*0.22,base);q.lineTo(x-h*0.22,base);q.fill();}
 q.fillStyle='rgba(255,210,150,.9)';q.fillRect(118,1128,4,4);const fl=q.createRadialGradient(120,1130,0,120,1130,18);fl.addColorStop(0,'rgba(255,200,140,.4)');fl.addColorStop(1,'rgba(255,200,140,0)');q.fillStyle=fl;q.fillRect(100,1110,40,40);}

// ---------------- helpers ----------------
function clap(q,x,y,w,h,base,seed){const r=rng(seed);q.fillStyle=base;q.fillRect(x,y,w,h);
 for(let yy=y+14;yy<y+h;yy+=16){q.fillStyle='rgba(60,60,90,.16)';q.fillRect(x,yy,w,2);q.fillStyle='rgba(255,255,255,.10)';q.fillRect(x,yy+2,w,1);}
}
function interior(q,x,y,w,h,kind,seed){const r=rng(seed);
 const g=q.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#ffcf8a');g.addColorStop(1,'#e98f4c');q.fillStyle=g;q.fillRect(x,y,w,h);
 // back wall: wallpaper stripes + a picture or shelf so each room is different
 q.fillStyle='rgba(150,70,40,.12)';for(let xx=x+6;xx<x+w;xx+=12)q.fillRect(xx,y,4,h);
 if(kind=='dining'){ // pendant over a table with candles and a pie, chair backs
  q.strokeStyle='#5a3424';q.lineWidth=2;q.beginPath();q.moveTo(x+w/2,y);q.lineTo(x+w/2,y+h*0.28);q.stroke();
  q.fillStyle='#3d2a22';q.beginPath();q.moveTo(x+w/2-16,y+h*0.36);q.lineTo(x+w/2+16,y+h*0.36);q.lineTo(x+w/2+8,y+h*0.27);q.lineTo(x+w/2-8,y+h*0.27);q.fill();
  const pg=q.createRadialGradient(x+w/2,y+h*0.38,2,x+w/2,y+h*0.38,w*0.7);pg.addColorStop(0,'rgba(255,245,200,.7)');pg.addColorStop(1,'rgba(255,245,200,0)');q.fillStyle=pg;q.fillRect(x,y,w,h);
  q.fillStyle='#6b3a26';q.fillRect(x,y+h*0.72,w,h*0.06);q.fillStyle='#f3e6d0';q.fillRect(x,y+h*0.66,w,h*0.07);   // tablecloth edge + table
  for(const cx of [x+w*0.27,x+w*0.73]){q.fillStyle='#f6efe2';q.fillRect(cx-3.5,y+h*0.5,7,h*0.16);const cg=q.createRadialGradient(cx,y+h*0.46,0,cx,y+h*0.46,22);cg.addColorStop(0,'rgba(255,240,190,.9)');cg.addColorStop(1,'rgba(255,220,150,0)');q.fillStyle=cg;q.fillRect(cx-22,y+h*0.46-22,44,44);q.fillStyle='#fffbe0';q.beginPath();q.moveTo(cx,y+h*0.42);q.quadraticCurveTo(cx+4,y+h*0.47,cx,y+h*0.5);q.quadraticCurveTo(cx-4,y+h*0.47,cx,y+h*0.42);q.fill();}
  q.fillStyle='#b8682e';q.beginPath();q.moveTo(x+w*0.42,y+h*0.66);q.lineTo(x+w*0.58,y+h*0.66);q.lineTo(x+w*0.55,y+h*0.62);q.lineTo(x+w*0.45,y+h*0.62);q.fill();
  q.fillStyle='#5a2e1e';for(const cx of [x+w*0.1,x+w*0.9]){q.beginPath();q.roundRect(cx-10,y+h*0.5,20,h*0.18,[6,6,0,0]);q.fill();q.fillRect(cx-10,y+h*0.66,20,h*0.34);}}
 if(kind=='living'){ // a lit tree in the left of the room, colour bulbs, star on the tip
  {const tx=x+w*0.27,tb=y+h*0.98,th=h*0.62;q.fillStyle='#5a3a26';q.fillRect(tx-5,tb-12,10,12);q.fillStyle='#8a3a2e';q.fillRect(tx-14,tb-8,28,8);
   for(let k=0;k<4;k++){const yy=tb-12-k*th*0.22,ww=w*(0.2-k*0.04);q.fillStyle=k%2?'#21452f':'#2a5538';q.beginPath();q.moveTo(tx-ww,yy);q.quadraticCurveTo(tx,yy+6,tx+ww,yy);q.lineTo(tx+ww*0.25,yy-th*0.3);q.lineTo(tx-ww*0.25,yy-th*0.3);q.closePath();q.fill();}
   q.beginPath();q.moveTo(tx,tb-12-th*0.92);q.lineTo(tx+w*0.06,tb-12-th*0.6);q.lineTo(tx-w*0.06,tb-12-th*0.6);q.fill();
   const C=['#ff5a4a','#ffd25a','#5ab4ff','#7aff8a','#ff9ad8'];for(let i=0;i<16;i++){const u=(i*0.37)%1,k=i%4,yy=tb-18-u*th*0.82,ww=w*0.18*(1-u*0.85);const bx=tx+((i*0.61)%1*2-1)*ww*0.8;const g=q.createRadialGradient(bx,yy,0,bx,yy,7);g.addColorStop(0,C[i%5]);g.addColorStop(1,'rgba(255,220,150,0)');q.fillStyle=g;q.fillRect(bx-7,yy-7,14,14);q.fillStyle='#fff6e0';q.fillRect(bx-1,yy-1,2,2);}
   const sx=tx,sy=tb-12-th*0.94;q.fillStyle='#ffe08a';q.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?3:7;q.lineTo(sx+Math.cos(a)*rr,sy+Math.sin(a)*rr);}q.fill();
   const tg=q.createRadialGradient(tx,tb-th*0.4,2,tx,tb-th*0.4,w*0.5);tg.addColorStop(0,'rgba(255,200,140,.35)');tg.addColorStop(1,'rgba(255,200,140,0)');q.fillStyle=tg;q.fillRect(x,y,w,h);}
  // fireplace glow low on the right
  const fx0=x+w*0.62,fx1=x+w*0.96,fy0=y+h*0.5;q.fillStyle='#6a5c58';q.fillRect(fx0,fy0,fx1-fx0,y+h-fy0);q.fillStyle='#4a3c38';q.fillRect(fx0-4,fy0-6,fx1-fx0+8,7);
  const ox0=fx0+10,ox1=fx1-10,oy0=fy0+14;q.fillStyle='#1c1210';q.beginPath();q.moveTo(ox0,y+h);q.lineTo(ox0,oy0+10);q.quadraticCurveTo((ox0+ox1)/2,oy0-6,ox1,oy0+10);q.lineTo(ox1,y+h);q.fill();
  for(const [dx,hh,c] of [[0.3,0.5,'#ff8a2a'],[0.5,0.7,'#ffb347'],[0.7,0.45,'#ff8a2a'],[0.5,0.35,'#fff1a8']]){const fx=lerp(ox0,ox1,dx),fh=(y+h-oy0)*hh;q.fillStyle=c;q.beginPath();q.moveTo(fx-7,y+h-3);q.quadraticCurveTo(fx-6,y+h-fh*0.6,fx,y+h-fh);q.quadraticCurveTo(fx+6,y+h-fh*0.6,fx+7,y+h-3);q.fill();}
  const fg=q.createRadialGradient((ox0+ox1)/2,y+h,4,(ox0+ox1)/2,y+h,w*0.7);fg.addColorStop(0,'rgba(255,150,60,.55)');fg.addColorStop(1,'rgba(255,150,60,0)');q.fillStyle=fg;q.fillRect(x,y,w,h);
}
 if(kind=='lamp'){ // bedside lamp + headboard
  q.fillStyle='#6b4a3a';q.fillRect(x+w*0.2,y+h*0.66,w*0.62,h*0.34);q.fillStyle='#f4ead8';q.beginPath();q.moveTo(x+w*0.68,y+h*0.42);q.lineTo(x+w*0.86,y+h*0.42);q.lineTo(x+w*0.9,y+h*0.56);q.lineTo(x+w*0.64,y+h*0.56);q.fill();
  q.fillStyle='#8a6a50';q.fillRect(x+w*0.76,y+h*0.56,4,h*0.14);const lg=q.createRadialGradient(x+w*0.77,y+h*0.5,2,x+w*0.77,y+h*0.5,w*0.6);lg.addColorStop(0,'rgba(255,240,200,.6)');lg.addColorStop(1,'rgba(255,240,200,0)');q.fillStyle=lg;q.fillRect(x,y,w,h);}
 if(kind=='shelf'){ // bookshelf with books
  q.fillStyle='#6a4430';q.fillRect(x+w*0.1,y+h*0.3,w*0.8,4);q.fillRect(x+w*0.1,y+h*0.62,w*0.8,4);
  for(const sy of [y+h*0.3,y+h*0.62]){let bx=x+w*0.12;while(bx<x+w*0.86){const bw=4+r()*6,bh=h*(0.12+r()*0.12);q.fillStyle=['#7a3b3b','#3b5a7a','#6a7a3b','#c08a3e','#5a3b6a'][(r()*5)|0];q.fillRect(bx,sy-bh,bw,bh);bx+=bw+1;}}}
}
function sash(q,x,y,w,h,kind,seed,snowSill=false){interior(q,x,y,w,h,kind,seed);
 // white sash frame, mullions, wet sill, dark shutters
 q.fillStyle='#2f3a52';q.fillRect(x-30,y-4,24,h+8);q.fillRect(x+w+6,y-4,24,h+8);
 q.strokeStyle='rgba(0,0,0,.25)';q.lineWidth=1;for(const sx of [x-30,x+w+6])for(let yy=y+8;yy<y+h;yy+=10){q.beginPath();q.moveTo(sx+3,yy);q.lineTo(sx+21,yy);q.stroke();}
 q.strokeStyle='#f2f0ea';q.lineWidth=8;q.strokeRect(x,y,w,h);q.lineWidth=5;q.beginPath();q.moveTo(x,y+h/2);q.lineTo(x+w,y+h/2);q.moveTo(x+w/2,y);q.lineTo(x+w/2,y+h);q.stroke();
 q.fillStyle='#e8e6e0';q.fillRect(x-10,y+h+2,w+20,9);q.fillStyle='rgba(255,255,255,.35)';q.fillRect(x-10,y+h+2,w+20,1.5);q.fillStyle='rgba(20,20,40,.35)';q.fillRect(x-8,y+h+11,w+16,4);
 if(snowSill){q.fillStyle='#f6f8ff';q.beginPath();q.moveTo(x-12,y+h+4);q.bezierCurveTo(x+w*0.2,y+h-6,x+w*0.7,y+h-5,x+w+12,y+h+4);q.lineTo(x+w+12,y+h+6);q.lineTo(x-12,y+h+6);q.fill();}
 q.fillStyle='rgba(255,255,255,.12)';q.fillRect(x+4,y+4,w/2-6,3);
 LIGHTS.push([x+w/2,y+h/2,Math.max(w,h)*1.1,seed%7]);}

// ---------------- the farmhouse ----------------
function farmhouse(q){
 // chimneys: brick, a cap and terracotta pots
 for(const [cx,cy] of CHIM){q.fillStyle='#6a3a30';q.fillRect(cx-22,cy,44,140);q.fillStyle='rgba(0,0,0,.2)';for(let yy=cy+8;yy<cy+140;yy+=10)q.fillRect(cx-22,yy,44,2);
  q.fillStyle='#4a2a24';q.fillRect(cx-26,cy-6,52,10);q.fillStyle='rgba(170,180,210,.25)';q.fillRect(cx-26,cy-6,52,2);
  for(const px of [cx-9,cx+10]){const pg=q.createLinearGradient(px-7,0,px+7,0);pg.addColorStop(0,'#7a3e2c');pg.addColorStop(0.45,'#a65a3e');pg.addColorStop(1,'#5e2e22');q.fillStyle=pg;q.beginPath();q.moveTo(px-7,cy-6);q.lineTo(px-5.5,cy-26);q.lineTo(px+5.5,cy-26);q.lineTo(px+7,cy-6);q.fill();q.fillStyle='#5a2a20';q.fillRect(px-7,cy-29,14,4);q.fillStyle='#1a1010';ell(q,px,cy-29,5,1.4);q.fill();}}
 // main roof: side-gabled, wet slate
 const rf=[[HX0-34,EAVE],[HX0+40,RIDGE],[HX1-40,RIDGE],[HX1+34,EAVE]];
 q.fillStyle='#3a3f52';q.beginPath();rf.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.fill();
 {q.save();q.beginPath();rf.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.closePath();q.clip();
  const sg=q.createLinearGradient(0,RIDGE,0,EAVE);sg.addColorStop(0,'#2a3040');sg.addColorStop(0.5,'#353c50');sg.addColorStop(1,'#2a2f40');q.fillStyle=sg;q.fillRect(HX0-40,RIDGE-10,HX1-HX0+80,EAVE-RIDGE+12);
  const r=rng(19);for(let y=RIDGE+8,row=0;y<EAVE;y+=11,row++){q.fillStyle='rgba(10,12,22,.55)';q.fillRect(HX0-40,y,HX1-HX0+80,1.6);
   for(let x=HX0-40+(row%2)*9;x<HX1+40;x+=18){q.fillStyle='rgba(10,12,22,.35)';q.fillRect(x,y-11,1.2,11);if(r()<0.25){q.fillStyle=`rgba(${r()<0.5?'90,100,130':'20,24,34'},.25)`;q.fillRect(x+1,y-10,17,9);}}}
  // wet sheen: a soft band of sky light across the lower slope
  const wg=q.createLinearGradient(0,RIDGE,0,EAVE);wg.addColorStop(0,'rgba(140,150,190,.10)');wg.addColorStop(0.7,'rgba(140,150,190,.0)');wg.addColorStop(1,'rgba(140,150,190,.10)');q.fillStyle=wg;q.fillRect(HX0-40,RIDGE,HX1-HX0+80,EAVE-RIDGE);q.restore();}
 q.strokeStyle='#22262f';q.lineWidth=7;q.beginPath();q.moveTo(HX0+38,RIDGE+1);q.lineTo(HX1-38,RIDGE+1);q.stroke();
 q.strokeStyle='#e9ecf8';q.lineWidth=6;q.beginPath();q.moveTo(HX0-34,EAVE+1);q.lineTo(HX0+40,RIDGE);q.moveTo(HX1-40,RIDGE);q.lineTo(HX1+34,EAVE+1);q.stroke();   // bargeboards
 q.fillStyle='#e9ecf8';q.fillRect(HX0-34,EAVE-4,HX1-HX0+68,10);q.fillStyle='#4a5060';q.fillRect(HX0-34,EAVE+5,HX1-HX0+68,5);      // eave fascia + gutter
 // walls
 clap(q,HX0,EAVE,HX1-HX0,GROUND-EAVE,'#dcdbe2',3);
 const sh=q.createLinearGradient(0,EAVE,0,EAVE+60);sh.addColorStop(0,'rgba(30,30,60,.4)');sh.addColorStop(1,'rgba(30,30,60,0)');q.fillStyle=sh;q.fillRect(HX0,EAVE,HX1-HX0,60);
 q.fillStyle='#f2f0ea';q.fillRect(HX0-6,EAVE,12,GROUND-EAVE);q.fillRect(HX1-6,EAVE,12,GROUND-EAVE);   // corner boards
 // centre cross-gable with a little arched attic window
 const g0=CG.x-CG.w/2,g1=CG.x+CG.w/2;
 q.save();q.beginPath();q.moveTo(g0,EAVE+8);q.lineTo(CG.x,CG.peak+18);q.lineTo(g1,EAVE+8);q.closePath();q.clip();clap(q,g0,CG.peak,CG.w,EAVE-CG.peak+10,'#dcdbe2',5);q.restore();
 q.lineJoin='round';q.strokeStyle='#3a3f52';q.lineWidth=11;q.beginPath();q.moveTo(g0-22,EAVE+20);q.lineTo(CG.x,CG.peak);q.lineTo(g1+22,EAVE+20);q.stroke();
 q.strokeStyle='#2c3242';q.lineWidth=8;q.lineCap='round';q.beginPath();q.moveTo(g0-24,EAVE+12);q.lineTo(CG.x,CG.peak-6);q.lineTo(g1+24,EAVE+12);q.stroke();q.lineCap='butt';
 q.strokeStyle='#eceae4';q.lineWidth=5;q.beginPath();q.moveTo(g0-14,EAVE+22);q.lineTo(CG.x,CG.peak+10);q.lineTo(g1+14,EAVE+22);q.stroke();
 interior(q,CG.x-24,690,48,58,'attic',21);q.strokeStyle='#f2f0ea';q.lineWidth=5;q.beginPath();q.moveTo(CG.x-24,748);q.lineTo(CG.x-24,712);q.arc(CG.x,712,24,Math.PI,0);q.lineTo(CG.x+24,748);q.closePath();q.stroke();
 q.beginPath();q.moveTo(CG.x,690);q.lineTo(CG.x,748);q.stroke();LIGHTS.push([CG.x,720,60,2]);
 // upstairs windows (the right one is the curtain window — drawn live)
 sash(q,218,830,86,124,'lamp',31);sash(q,377,810,86,124,'shelf',33);
 interior(q,536,830,86,124,'lamp',35);   // live curtains go over this one
 // porch: shed roof (wet metal), posts, railings, floor, lattice, steps
 q.fillStyle='#3a3f52';q.beginPath();q.moveTo(HX0-30,PORCH_TOP+44);q.lineTo(HX0-10,PORCH_TOP);q.lineTo(HX1+10,PORCH_TOP);q.lineTo(HX1+30,PORCH_TOP+44);q.fill();
  {q.save();q.beginPath();q.moveTo(HX0-30,PORCH_TOP+44);q.lineTo(HX0-10,PORCH_TOP);q.lineTo(HX1+10,PORCH_TOP);q.lineTo(HX1+30,PORCH_TOP+44);q.closePath();q.clip();
  for(let x=HX0-30;x<HX1+30;x+=13){q.fillStyle='rgba(10,12,22,.4)';q.fillRect(x,PORCH_TOP,2,44);q.fillStyle='rgba(150,160,200,.12)';q.fillRect(x+3,PORCH_TOP,2,44);}
  const pg=q.createLinearGradient(0,PORCH_TOP,0,PORCH_TOP+44);pg.addColorStop(0,'rgba(150,160,200,.14)');pg.addColorStop(1,'rgba(0,0,0,.1)');q.fillStyle=pg;q.fillRect(HX0-30,PORCH_TOP,HX1-HX0+60,44);q.restore();}
 q.fillStyle='#e9ecf8';q.fillRect(HX0-30,PORCH_TOP+40,HX1-HX0+60,10);
 // under the porch roof: the ground-floor rooms and the door (in shadow except their own light)
 q.fillStyle='rgba(20,20,45,.35)';q.fillRect(HX0,PORCH_TOP+50,HX1-HX0,PORCH_FLOOR-PORCH_TOP-50);
 interior(q,186,1112,170,150,'dining',41);LIGHTS.push([271,1187,190,1]);q.strokeStyle='#f2f0ea';q.lineWidth=8;q.strokeRect(186,1112,170,150);q.lineWidth=5;q.beginPath();q.moveTo(271,1112);q.lineTo(271,1262);q.moveTo(186,1187);q.lineTo(356,1187);q.stroke();
 q.fillStyle='#2f3a52';q.fillRect(156,1108,24,158);
 sash(q,512,1112,128,150,'living',45,false);
 // front door: deep green, half-glass, wreath, warm fanlight
 const dx=388,dy=1100,dw=64,dh=210;q.fillStyle='#ffd08a';q.beginPath();q.arc(dx+dw/2,dy,dw/2,Math.PI,0);q.fill();q.strokeStyle='#f2f0ea';q.lineWidth=5;q.stroke();
 q.fillStyle='#24453a';q.fillRect(dx,dy,dw,dh);interior(q,dx+12,dy+16,dw-24,60,'living',47);q.strokeStyle='#1a3029';q.lineWidth=3;q.strokeRect(dx+12,dy+16,dw-24,60);q.strokeRect(dx+12,dy+96,dw-24,90);
 q.strokeStyle='#f2f0ea';q.lineWidth=7;q.strokeRect(dx-4,dy-2,dw+8,dh+4);
 q.fillStyle='#c9a24a';ell(q,dx+dw-12,dy+122,4,4);q.fill();
 q.strokeStyle='#3d6a3f';q.lineWidth=9;ell(q,dx+dw/2,dy+120,17,17);q.stroke();q.fillStyle='#b23a30';q.fillRect(dx+dw/2-5,dy+132,10,8);
 LIGHTS.push([dx+dw/2,dy,70,4]);
 // porch light by the door (bracket lantern), lighting the door frame
 q.fillStyle='#2a2a2a';q.fillRect(dx+dw+14,dy+40,4,18);q.fillStyle='#1d1d22';q.fillRect(dx+dw+8,dy+56,16,26);q.fillStyle='#ffd58a';q.fillRect(dx+dw+10,dy+59,12,20);q.fillStyle='#fff6dc';q.beginPath();q.moveTo(dx+dw+16,dy+62);q.quadraticCurveTo(dx+dw+19,dy+70,dx+dw+16,dy+73);q.quadraticCurveTo(dx+dw+13,dy+70,dx+dw+16,dy+62);q.fill();LIGHTS.push([dx+dw+16,dy+68,110,5]);
 // posts and railing
 for(const px of [HX0-14,276,368,472,564,HX1+2]){q.fillStyle='#ecebe5';q.fillRect(px,PORCH_TOP+50,14,PORCH_FLOOR-PORCH_TOP-50);q.fillStyle='rgba(0,0,0,.12)';q.fillRect(px+10,PORCH_TOP+50,4,PORCH_FLOOR-PORCH_TOP-50);}
 for(const [a,b] of [[HX0-14,368],[472,HX1+16]]){q.fillStyle='#ecebe5';q.fillRect(a,1252,b-a,8);q.fillRect(a,1304,b-a,6);
  for(let x=a+14;x<b-6;x+=14){q.fillRect(x,1260,5,44);}
  q.fillStyle='rgba(255,255,255,.4)';q.fillRect(a,1252,b-a,1.5);}
 q.fillStyle='#bfbcc4';q.fillRect(HX0-20,PORCH_FLOOR,HX1-HX0+40,12);
 q.fillStyle='#2b2e40';q.fillRect(HX0-14,PORCH_FLOOR+12,HX1-HX0+28,GROUND-PORCH_FLOOR-12);
 q.strokeStyle='rgba(200,200,215,.35)';q.lineWidth=2;for(let x=HX0-10;x<HX1+20;x+=12){q.beginPath();q.moveTo(x,PORCH_FLOOR+12);q.lineTo(x+18,GROUND);q.moveTo(x+18,PORCH_FLOOR+12);q.lineTo(x,GROUND);q.stroke();}
 {const dg=q.createLinearGradient(0,GROUND-4,0,GROUND+26);dg.addColorStop(0,'rgba(8,10,16,.75)');dg.addColorStop(1,'rgba(8,10,16,0)');q.fillStyle=dg;q.fillRect(HX0-40,GROUND-4,HX1-HX0+80,30);
  const r=rng(23);for(const [x0,x1] of [[HX0-40,CG.x-80],[CG.x+80,HX1+40]])for(let x=x0;x<x1;x+=22+r()*10){const h=16+r()*16,w=18+r()*12;for(let k=0;k<5;k++){q.fillStyle=k<3?'#141c18':'#1e2a24';ell(q,x+(r()-0.5)*w*0.8,GROUND-h*0.4+(r()-0.5)*h*0.5,w*0.35,h*0.35);q.fill();}
   q.fillStyle='rgba(150,170,200,.18)';ell(q,x,GROUND-h*0.7,w*0.25,2);q.fill();}}
 for(let i=0;i<3;i++){const sy=PORCH_FLOOR+12+i*18,sw=110+i*16;q.fillStyle='#8a8794';q.fillRect(CG.x-sw/2,sy,sw,6);q.fillStyle='rgba(255,210,150,.25)';q.fillRect(CG.x-sw/2+4,sy,sw-8,1.5);q.fillStyle='#4a4856';q.fillRect(CG.x-sw/2,sy+6,sw,12);}
}

// ---------------- the barn + silo ----------------
function barn(q){const {x0,x1,top,ground,peak}=BARN,cx=(x0+x1)/2,w=x1-x0;
 // gambrel gable wall (red boards) with the roof seen only as thin metal rakes along its edges
 const rp=[[x0-6,top],[x0+22,top-80],[cx,peak],[x1-22,top-80],[x1+6,top]];
 q.save();q.beginPath();rp.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.closePath();q.clip();q.fillStyle='#8a2f2a';q.fillRect(x0-10,peak,w+20,top-peak+4);
 for(let x=x0+2;x<x1;x+=12){q.fillStyle='rgba(0,0,0,.18)';q.fillRect(x,peak,2,top-peak);}q.restore();
 q.lineJoin='round';q.strokeStyle='#45313a';q.lineWidth=14;q.beginPath();rp.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.stroke();
 q.strokeStyle='#5c6274';q.lineWidth=5;q.beginPath();rp.forEach((p,i)=>i?q.lineTo(p[0],p[1]-6):q.moveTo(p[0],p[1]-6));q.stroke();
 q.strokeStyle='rgba(170,180,215,.35)';q.lineWidth=1.5;q.beginPath();rp.forEach((p,i)=>i?q.lineTo(p[0],p[1]-8):q.moveTo(p[0],p[1]-8));q.stroke();
 // red board-and-batten walls with white trim
 q.fillStyle='#8a2f2a';q.fillRect(x0,top-2,w,ground-top+2);for(let x=x0+8;x<x1;x+=12){q.fillStyle='rgba(0,0,0,.18)';q.fillRect(x,top,2,ground-top);}
  q.strokeStyle='#efece6';q.lineWidth=5;q.strokeRect(x0+2,top+2,w-4,ground-top-4);
 // hayloft door + big X-braced doors
 q.fillStyle='#6e241f';q.fillRect(cx-24,top-62,48,50);q.strokeRect(cx-24,top-62,48,50);q.beginPath();q.moveTo(cx-24,top-62);q.lineTo(cx+24,top-12);q.moveTo(cx+24,top-62);q.lineTo(cx-24,top-12);q.stroke();
 const d0=cx-58,d1=cx+58,dt=ground-128;q.fillStyle='#7a2925';q.fillRect(d0,dt,d1-d0,ground-dt);q.strokeRect(d0,dt,d1-d0,ground-dt);q.beginPath();q.moveTo(cx,dt);q.lineTo(cx,ground);
 for(const [a,b] of [[d0,cx],[cx,d1]]){q.moveTo(a,dt);q.lineTo(b,ground);q.moveTo(b,dt);q.lineTo(a,ground);}q.stroke();
 // strap hinges + a handle on the big doors
 q.fillStyle='#1e1a1a';for(const yy of [dt+22,ground-30]){q.fillRect(d0+3,yy,30,4);q.fillRect(d1-33,yy,30,4);for(const hx of [d0+6,d0+28,d1-28,d1-6]){ell(q,hx,yy+2,1.6,1.6);q.fill();}}
 q.fillRect(cx-10,dt+64,3,16);q.fillRect(cx+7,dt+64,3,16);
 // stone foundation under the boards
 {const fr=rng(17);q.fillStyle='#4a4a50';q.fillRect(x0-4,ground-16,w+8,18);for(let row=0;row<2;row++){let xx=x0-4+(row?9:0);while(xx<x1+4){const sw=14+fr()*14;{const v=78+fr()*26|0;q.fillStyle=`rgb(${v},${v},${v+6})`;}q.beginPath();q.roundRect(xx+1,ground-16+row*9+1,Math.min(sw,x1+4-xx)-2,7,2);q.fill();xx+=sw;}}
  q.fillStyle='rgba(170,180,215,.25)';q.fillRect(x0-4,ground-16,w+8,1.5);}
 // lantern bracket over the doors (lantern itself is live)
 q.fillStyle='#222';q.fillRect(cx-3,dt-74,6,10);q.fillRect(cx-3,dt-74,26,4);
 // wet ground at the barn's foot: a dark contact band
 {const dg=q.createLinearGradient(0,ground-4,0,ground+22);dg.addColorStop(0,'rgba(8,10,16,.7)');dg.addColorStop(1,'rgba(8,10,16,0)');q.fillStyle=dg;q.fillRect(x0-20,ground-4,w+40,26);}}

// ---------------- ground, drive, cars, fence ----------------
function car(q,x,y,w,col,seed,facing=1){const h=w*0.32,r=rng(seed);q.save();q.translate(x,y);q.scale(facing,1);
 q.save();q.fillStyle='rgba(4,5,10,.45)';q.filter='blur(6px)';ell(q,0,-2,w*0.56,9);q.fill();q.restore();
 // body
 const bg=q.createLinearGradient(0,-h,0,0);bg.addColorStop(0,col);bg.addColorStop(1,shade(col,0.55));q.fillStyle=bg;
 q.beginPath();q.moveTo(-w/2,-h*0.25);q.quadraticCurveTo(-w/2,-h*0.62,-w*0.42,-h*0.62);q.lineTo(-w*0.24,-h*0.66);q.lineTo(-w*0.12,-h);q.lineTo(w*0.26,-h);q.lineTo(w*0.38,-h*0.64);
 q.quadraticCurveTo(w/2,-h*0.6,w/2,-h*0.28);q.lineTo(w/2,-h*0.12);q.lineTo(-w/2,-h*0.12);q.closePath();q.fill();
 // windows (dark, catching the house's warm light)
 const wg=q.createLinearGradient(-w*0.2,0,w*0.3,0);wg.addColorStop(0,'#1a1e30');wg.addColorStop(1,'#3a3040');q.fillStyle=wg;
 q.beginPath();q.moveTo(-w*0.2,-h*0.66);q.lineTo(-w*0.1,-h*0.93);q.lineTo(w*0.06,-h*0.93);q.lineTo(w*0.06,-h*0.66);q.fill();
 q.beginPath();q.moveTo(w*0.1,-h*0.66);q.lineTo(w*0.1,-h*0.93);q.lineTo(w*0.24,-h*0.93);q.lineTo(w*0.34,-h*0.66);q.fill();

 // rain-wet highlights along the roof line and the shoulder
 q.strokeStyle='rgba(190,200,235,.35)';q.lineWidth=1.6;q.beginPath();q.moveTo(-w*0.1,-h*0.985);q.lineTo(w*0.25,-h*0.985);q.moveTo(-w*0.46,-h*0.6);q.lineTo(-w*0.24,-h*0.645);q.moveTo(w*0.39,-h*0.62);q.lineTo(w*0.48,-h*0.55);q.stroke();
 // wheels, door line, lights
 q.save();q.filter='blur(3px)';q.fillStyle='rgba(4,5,10,.55)';ell(q,0,-h*0.02,w*0.5,h*0.09);q.fill();q.fillStyle='rgba(2,3,6,.85)';for(const wx of [-w*0.3,w*0.3]){ell(q,wx,-h*0.1+w*0.1-1,w*0.12,4);q.fill();}q.restore();
 for(const wx of [-w*0.3,w*0.3]){q.fillStyle='#14151c';ell(q,wx,-h*0.1,w*0.1,w*0.1);q.fill();q.fillStyle='#55596a';ell(q,wx,-h*0.1,w*0.045,w*0.045);q.fill();}
 q.strokeStyle='rgba(0,0,0,.3)';q.lineWidth=1.2;q.beginPath();q.moveTo(w*0.08,-h*0.64);q.lineTo(w*0.08,-h*0.18);q.stroke();
 q.fillStyle='#e8d8b0';q.fillRect(-w*0.5,-h*0.42,6,6);q.fillStyle='#7a1a1a';q.fillRect(w*0.5-5,-h*0.44,5,7);
 // contact shadows on the wet gravel: the body's soft shadow + a dark pad under each tyre (drawn before the wheels below)

 q.restore();}
function shade(hex,k){const n=parseInt(hex.slice(1),16);const f=v=>clamp(Math.round(v*k),0,255);return `rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`;}
function pine(q,x,y,h,dark){const r=rng(x|0);q.fillStyle=dark;
 for(let k=0;k<6;k++){const ty=y-h+h*k*0.16,tw=h*(0.07+k*0.04),th=h*0.24;q.beginPath();q.moveTo(x,ty);q.quadraticCurveTo(x+tw*0.5,ty+th*0.5,x+tw,ty+th);q.quadraticCurveTo(x,ty+th*0.8,x-tw,ty+th);q.quadraticCurveTo(x-tw*0.5,ty+th*0.5,x,ty);q.fill();
  q.strokeStyle='rgba(120,135,165,.18)';q.lineWidth=1.2;q.beginPath();q.moveTo(x+2,ty+3);q.quadraticCurveTo(x+tw*0.5,ty+th*0.5,x+tw,ty+th);q.stroke();}
 q.fillStyle='#1a1410';q.fillRect(x-3,y-h*0.06,6,h*0.06);}
function groundPaint(q){
 // yard: wet winter grass, dark olive, rolling gently; a gravel drive from the bottom right up to the barn yard
 const g=q.createLinearGradient(0,1200,0,H);g.addColorStop(0,'#2f3a34');g.addColorStop(0.4,'#27312c');g.addColorStop(1,'#1b2420');q.fillStyle=g;
 q.beginPath();q.moveTo(0,1230);q.quadraticCurveTo(300,1200,620,1250);q.quadraticCurveTo(860,1280,W,1240);q.lineTo(W,H);q.lineTo(0,H);q.fill();
 const r=rng(77);for(let i=0;i<900;i++){const y=1240+Math.pow(r(),0.8)*(H-1240),x=r()*W,s2=0.5+(y-1240)/500;q.strokeStyle=`rgba(${r()<0.5?'70,86,66':'34,44,36'},.5)`;q.lineWidth=0.8*s2;q.beginPath();q.moveTo(x,y);q.lineTo(x+(r()-0.5)*3*s2,y-(3+r()*5)*s2);q.stroke();}
 // gravel drive: a wide band curving from the bottom right to the yard in front of the barn
 q.save();q.beginPath();q.moveTo(700,1290);q.bezierCurveTo(780,1282,1000,1280,1090,1290);q.lineTo(1090,H);q.lineTo(720,H);q.bezierCurveTo(780,1700,690,1460,640,1350);q.bezierCurveTo(630,1320,660,1296,700,1290);q.closePath();q.clip();
 const dg=q.createLinearGradient(0,1280,0,H);dg.addColorStop(0,'#3a3a40');dg.addColorStop(1,'#26262c');q.fillStyle=dg;q.fillRect(600,1270,500,H);
 for(let i=0;i<2600;i++){const y=1280+Math.pow(r(),0.9)*(H-1280),x=600+r()*500,s2=0.4+(y-1280)/420;q.fillStyle=`rgba(${r()<0.5?'120,118,128':'14,14,18'},${0.35+r()*0.3})`;ell(q,x,y,1.2*s2,0.7*s2);q.fill();}
 // wet sheen: the drive mirrors the dull sky faintly
 const sh=q.createLinearGradient(0,1290,0,H);sh.addColorStop(0,'rgba(120,130,165,.16)');sh.addColorStop(1,'rgba(120,130,165,.04)');q.fillStyle=sh;q.fillRect(600,1270,500,H);
 q.restore();
 // soften the drive's edge into the grass: a blurred grass fringe + tufts along the boundary
 q.save();q.filter='blur(4px)';q.strokeStyle='#2b3631';q.lineWidth=14;q.beginPath();q.moveTo(760,1286);q.lineTo(700,1290);q.bezierCurveTo(660,1296,630,1320,640,1350);q.bezierCurveTo(690,1460,780,1700,720,H);q.stroke();q.restore();
 {const r2=rng(41);for(let i=0;i<220;i++){const u=r2();const bx=u<0.15?lerp(700,760,u/0.15):0;let x,y;if(u<0.15){x=bx;y=1289;}else{const v=(u-0.15)/0.85,p0=[640,1350],p1=[690,1460],p2=[780,1700],p3=[720,H];const m=1-v;x=m*m*m*p0[0]+3*m*m*v*p1[0]+3*m*v*v*p2[0]+v*v*v*p3[0];y=m*m*m*p0[1]+3*m*m*v*p1[1]+3*m*v*v*p2[1]+v*v*v*p3[1];}
  const s2=0.5+(y-1240)/500;q.strokeStyle=`rgba(${r2()<0.5?'70,86,66':'40,52,42'},.8)`;q.lineWidth=1.2*s2;q.beginPath();q.moveTo(x+(r2()-0.5)*8,y+(r2()-0.5)*4);q.lineTo(x+(r2()-0.5)*6*s2,y-(4+r2()*6)*s2);q.stroke();}}
 // mid-distance pines between house and barn, and a pair at the far left
 for(const [x,y,h] of [[712,1250,190],[742,1262,150],[40,1262,230],[96,1270,170]])pine(q,x,y,h,'#141c20');
 // a flagstone path from the steps to the drive
 for(let i=0;i<7;i++){const u=i/6,x=lerp(CG.x,712,u*u*0.85+u*0.15),y=1388+Math.sin(u*Math.PI/2)*95,s2=0.8+u*0.35;const px=x+(i%2?10:-10);q.fillStyle='rgba(8,10,10,.5)';ell(q,px,y+1,27*s2,7.5*s2);q.fill();const sg=q.createLinearGradient(0,y-7*s2,0,y+7*s2);sg.addColorStop(0,'#2a2d30');sg.addColorStop(1,'#1e2124');q.fillStyle=sg;ell(q,px,y,25*s2,6.5*s2);q.fill();
  const hg=q.createRadialGradient(px-4*s2,y-1*s2,0,px-4*s2,y-1*s2,16*s2);hg.addColorStop(0,'rgba(120,130,160,.16)');hg.addColorStop(1,'rgba(120,130,160,0)');q.fillStyle=hg;ell(q,px,y,25*s2,6.5*s2);q.fill();}
}
function mailbox(q){const x=672,y=1790;q.fillStyle='rgba(6,8,14,.45)';q.save();q.filter='blur(4px)';ell(q,x+10,y+4,40,8);q.fill();q.restore();
 q.fillStyle='#5a4638';q.fillRect(x-6,y-120,12,124);q.fillStyle='#3d4250';q.beginPath();q.moveTo(x-44,y-120);q.lineTo(x+40,y-120);q.lineTo(x+40,y-168);q.arc(x-2,y-168,42,0,Math.PI,true);q.closePath();q.fill();
 q.fillStyle='rgba(255,255,255,.1)';q.fillRect(x-40,y-170,8,48);q.fillStyle='#b23a30';q.fillRect(x+40,y-176,5,40);q.fillRect(x+40,y-176,20,12);
 q.strokeStyle='rgba(170,180,215,.35)';q.lineWidth=2;q.beginPath();q.arc(x-2,y-168,41,Math.PI*1.1,Math.PI*1.6);q.stroke();
 q.strokeStyle='#3d6a3f';q.lineWidth=6;ell(q,x-2,y-142,13,13);q.stroke();q.fillStyle='#b23a30';q.fillRect(x-6,y-133,8,6);}
function bigPine(q){const x=40,y=1900,h=700,r=rng(5);
 for(let k=0;k<9;k++){const ty=y-h+k*h*0.105,tw=h*(0.06+k*0.03),th=h*0.16;q.fillStyle=k%2?'#111a1e':'#152025';
  q.beginPath();q.moveTo(x,ty-th*0.4);q.quadraticCurveTo(x+tw*0.5,ty+th*0.3,x+tw,ty+th*0.75);q.quadraticCurveTo(x,ty+th*0.55,x-tw,ty+th*0.75);q.quadraticCurveTo(x-tw*0.5,ty+th*0.3,x,ty-th*0.4);q.fill();
  for(let j=0;j<60;j++){const u=r()*2-1,sx=x+u*tw*0.95,sy=ty+th*(0.05+Math.abs(u)*0.62)+(r()-0.3)*th*0.25;q.strokeStyle=`rgba(${r()<0.6?'34,52,46':'26,40,38'},${0.45+r()*0.3})`;q.lineWidth=1.3;q.beginPath();q.moveTo(sx,sy);q.lineTo(sx+u*6,sy+5+r()*4);q.stroke();}}}
function fence(q){ // split-rail fence across the foreground, rain-wet
 const y=1640,G0=740,G1=1062;for(let x=-30;x<W+60;x+=150){if(x>G0-70&&x<G1+40)continue;q.fillStyle='#4a3a30';q.fillRect(x,y-110,16,140);q.fillStyle='rgba(170,180,215,.3)';q.fillRect(x,y-110,16,2);q.fillRect(x+2,y-108,1.5,130);}
 for(const [ax,bx] of [[-30,G0+8],[G1,W+60]])for(const ry0 of [y-86,y-40]){const yy=x=>ry0+(x+30)/(W+90)*10;q.fillStyle='#6b5444';q.beginPath();q.moveTo(ax,yy(ax));q.lineTo(bx,yy(bx));q.lineTo(bx,yy(bx)+10);q.lineTo(ax,yy(ax)+10);q.fill();
  q.strokeStyle='rgba(170,180,215,.3)';q.lineWidth=1.5;q.beginPath();q.moveTo(ax,yy(ax)+0.8);q.lineTo(bx,yy(bx)+0.8);q.stroke();}
 for(const gx of [G0,G1]){q.fillStyle='#4a3a30';q.fillRect(gx-10,y-124,20,156);q.fillStyle='rgba(170,180,215,.3)';q.fillRect(gx-10,y-124,20,2);}
 const fg=q.createLinearGradient(0,y,0,H);fg.addColorStop(0,'#1e2823');fg.addColorStop(1,'#141b17');q.fillStyle=fg;q.beginPath();q.moveTo(0,y+30);for(let x=0;x<=W;x+=30)q.lineTo(x,y+18-8*Math.abs(Math.sin(x*0.013)));q.lineTo(W,H);q.lineTo(0,H);q.fill();
 const r=rng(31);for(let i=0;i<500;i++){const x=r()*W,yy=y+24+r()*(H-y-24);q.strokeStyle=`rgba(${r()<0.5?'60,76,58':'24,32,26'},.7)`;q.lineWidth=1.6;q.beginPath();q.moveTo(x,yy);q.lineTo(x+(r()-0.5)*6,yy-6-r()*10);q.stroke();}}

let GRND=null,BLDR=null;
function buildStatic(){{const [c,q]=off();skyPaint(q);SKY=c;}
 {const [c,q]=off();groundPaint(q);GRND=c;}
 const [c,q]=off();barn(q);
 for(const [x,y,w,col,s,f] of [[880,1392,250,'#7a2a2a',1,1],[860,1500,300,'#33506e',2,-1]])car(q,x,y,w,col,s,f);
 farmhouse(q);STATIC=c;
 // flash rim: only roof planes, rakes and the wet drive catch the lightning
 {const [c,q]=off();const rf=[[HX0-34,EAVE],[HX0+40,RIDGE],[HX1-40,RIDGE],[HX1+34,EAVE]];q.save();q.beginPath();rf.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.closePath();q.clip();
  const fg=q.createLinearGradient(0,RIDGE,0,EAVE);fg.addColorStop(0,'rgba(150,165,220,.45)');fg.addColorStop(1,'rgba(150,165,220,.08)');q.fillStyle=fg;q.fillRect(HX0-40,RIDGE,HX1-HX0+80,EAVE-RIDGE);q.restore();
  q.strokeStyle='rgba(190,205,255,.85)';q.lineWidth=3;q.beginPath();q.moveTo(HX0+40,RIDGE);q.lineTo(HX1-40,RIDGE);q.stroke();
  const {x0,x1,top,peak}=BARN,cx=(x0+x1)/2;q.lineWidth=3;q.beginPath();q.moveTo(x0-6,top-6);q.lineTo(x0+22,top-86);q.lineTo(cx,peak-6);q.lineTo(x1-22,top-86);q.lineTo(x1+6,top-6);q.stroke();
  q.strokeStyle='rgba(190,205,255,.4)';q.beginPath();q.moveTo(HX0-10,PORCH_TOP);q.lineTo(HX1+10,PORCH_TOP);q.stroke();
  BLDR=c;}}

// ---------------- live layers ----------------
const FLASHX=FLASH;
function scud(t){for(let i=0;i<6;i++){const r=rng(i+60);const y=120+r()*420,rx=180+r()*240,ry=26+r()*34,span=W+rx*2+300;const x=((r()*span-t*span/LOOP*(1+(i%2)))%span+span)%span-rx-150;
 X.save();X.translate(x,y);X.scale(1,ry/rx);const g=X.createRadialGradient(0,0,rx*0.4,0,0,rx*1.15);g.addColorStop(0,`rgba(${56+i*4},${62+i*4},${80+i*4},.42)`);g.addColorStop(1,`rgba(${56+i*4},${62+i*4},${80+i*4},0)`);X.fillStyle=g;X.fillRect(-rx*1.2,-rx*1.2,rx*2.4,rx*2.4);X.restore();}}
function skyLightning(t){const {f,bolt}=flashAt(t);if(f<=0.002)return;
 X.save();X.globalCompositeOperation='lighter';const sg=X.createLinearGradient(0,0,0,700);sg.addColorStop(0,`rgba(110,125,175,${f*0.8})`);sg.addColorStop(1,`rgba(140,150,190,${f*0.5})`);X.fillStyle=sg;X.fillRect(-100,-100,W+200,1350);X.restore();
 if(bolt&&!(bolt.d>0.08&&bolt.d<0.16)){const r=rng(bolt.seed|0);let x=bolt.bx,y=40;const pts=[[x,y]];while(y<560){y=Math.min(560,y+14+r()*26);x+=(r()-0.55)*40;pts.push([x,y]);}
  const br=[];for(let i=3;i<pts.length-4;i+=4){if(r()<0.6){let bx=pts[i][0],by=pts[i][1];const b=[[bx,by]];for(let k=0;k<4;k++){by+=25+r()*25;bx+=(r()-0.3)*50*(r()<0.5?-1:1);b.push([bx,by]);}br.push(b);}}
  const al=(1-bolt.d/0.32);X.save();X.globalCompositeOperation='lighter';X.lineCap='round';X.lineJoin='round';
  for(const [lw,col] of [[22,`rgba(140,160,255,${0.12*al})`],[8,`rgba(190,205,255,${0.42*al})`],[3,`rgba(255,255,255,${0.98*al})`]]){X.strokeStyle=col;X.lineWidth=lw;
   const fade=y=>Math.max(0,Math.min(1,(560-y)/140));
   for(let i=1;i<pts.length;i++){const k=fade(pts[i][1]);if(k<=0)break;X.globalAlpha=k;X.beginPath();X.moveTo(pts[i-1][0],pts[i-1][1]);X.lineTo(pts[i][0],pts[i][1]);X.stroke();}X.globalAlpha=1;
   for(const b of br){X.lineWidth=lw*0.55;for(let i=1;i<b.length;i++){if(fade(b[i][1])<=0)break;X.globalAlpha=fade(b[i][1]);X.beginPath();X.moveTo(b[i-1][0],b[i-1][1]);X.lineTo(b[i][0],b[i][1]);X.stroke();}X.globalAlpha=1;X.lineWidth=lw;}}
  X.restore();}}
const WARMS=[[468,1168,170,1],[872,1110,210,1],[271,1187,170,0.5],[576,1187,170,0.5],[579,892,110,0.35]];
let DR=null;
function rain(t,front){if(!DR){const r=rng(3);DR=[];for(let i=0;i<620;i++)DR.push({x:r(),y:r(),z:r()});}
 const G=gust(t);for(const d of DR){const isF=d.z>0.94;if(isF!==front)continue;const n=d.z<0.5?13:(d.z<0.85?17:22);const span=H+200;
 const y=((d.y*span+t*span*n/LOOP)%span)-100;const sl=0.22+0.12*G;const x=((d.x*(W+500)-(y+100)*sl)%(W+500)+W+500)%(W+500)-250;
 const len=front?60:14+d.z*30,a=front?0.24:0.1+d.z*0.2;let warm=0;
 for(const [lx,ly,lr,k] of WARMS){const dd=Math.hypot(x-lx,y-ly);if(dd<lr)warm=Math.max(warm,(1-dd/lr)*k);}
 X.strokeStyle=warm>0.05?`rgba(255,${215-40*warm|0},${235-110*warm|0},${a+0.3*warm})`:`rgba(200,212,235,${a})`;X.lineWidth=front?2.2:0.9+d.z;X.beginPath();X.moveTo(x,y);X.lineTo(x+len*sl,y-len);X.stroke();}}
// warm reflections on the wet ground: blurred vertical streaks under the real lights only (drawn at 1/8 res, scaled up)
let RFL=null;
function reflections(t){if(!RFL){RFL=document.createElement('canvas');RFL.width=W/8;RFL.height=H/8;}const R=RFL.getContext('2d');R.setTransform(1,0,0,1,0,0);R.clearRect(0,0,RFL.width,RFL.height);R.setTransform(1/8,0,0,1/8,0,0);
 const L=[];
 for(const [x,w,a,c,y0,y1] of L){for(let k=0;k<6;k++){const yy=y0+(y1-y0)*k/6,wob=Math.sin(WK(5)*t+k*1.9+x)*4;const g=R.createLinearGradient(0,yy,0,yy+(y1-y0)/6);g.addColorStop(0,`rgba(${c},${a*(1-k*0.14)})`);g.addColorStop(1,`rgba(${c},${a*(1-(k+1)*0.14)})`);R.fillStyle=g;R.fillRect(x-w/2*(1-k*0.06)+wob,yy,w*(1-k*0.06),(y1-y0)/6+1);}}
 // soft warm light pools on the wet grass in front of the porch (no mirror columns: grass doesn't reflect)
 for(const [x,y,w,a] of [[271,GROUND+40,190,0.2],[576,GROUND+40,170,0.2],[460,GROUND+30,120,0.22]]){R.save();R.translate(x,y);R.scale(1,0.3);const g=R.createRadialGradient(0,0,4,0,0,w);g.addColorStop(0,`rgba(255,185,110,${a})`);g.addColorStop(1,'rgba(255,185,110,0)');R.fillStyle=g;R.fillRect(-w,-w,w*2,w*2);R.restore();}
 X.save();X.globalCompositeOperation='lighter';X.imageSmoothingQuality='high';X.drawImage(RFL,0,0,W,H);X.restore();}
// rain rings on the wet drive and the flagstones
const RIP=(()=>{const r=rng(61),o=[];while(o.length<44){const y=1310+Math.pow(r(),0.75)*590,x=600+r()*480;const xl=y<1420?700:lerp(700,770,(y-1420)/480);if(x<xl||x>1075)continue;o.push([x,y,0.6+r()*0.6,r()]);}return o;})();
function ripples(t){X.strokeStyle='rgba(200,215,240,.22)';X.lineWidth=1.2;for(const [x,y,per,ph] of RIP){const n=Math.round(LOOP/per);const u=((t*n/LOOP)+ph)%1;const s=0.5+(y-1300)/700;
  X.globalAlpha=(1-u)*0.9;X.beginPath();X.ellipse(x,y,(3+u*16)*s,(1+u*4)*s,0,0,6.28);X.stroke();}X.globalAlpha=1;}
function glow(t){X.save();X.globalCompositeOperation='lighter';for(const [x,y,rad,ph] of LIGHTS){const fl=0.85+0.08*Math.sin(WK(40)*t+ph)+0.07*Math.sin(WK(73)*t+ph*2);
 const g=X.createRadialGradient(x,y,2,x,y,rad);g.addColorStop(0,`rgba(255,170,90,${0.16*fl})`);g.addColorStop(1,'rgba(255,170,90,0)');X.fillStyle=g;X.fillRect(x-rad,y-rad,rad*2,rad*2);}X.restore();}
// upstairs right window: curtains tied back, she stands at the lower pane in a red jumper with a mug, watching the storm;
// sips at 9.4-10.9 s, and at the 12.24 s flash her head lifts a little and her eyebrows go up, then a small smile.
const CW={x:536,y:830,w:86,h:124};
function curtainWindow(t){const {x,y,w,h}=CW;const MR=y+h*0.46;const {f}=flashAt(t);
 const sip=Math.sin(Math.PI*clamp((t-9.4)/1.5,0,1)),jolt=Math.exp(-Math.pow((t-12.45)/0.35,2)),smile=clamp((t-12.8)/0.6,0,1)*(1-clamp((t-17)/1.5,0,1));
 const br=0.5*Math.sin(WK(5)*t);  // breathing
 X.save();X.beginPath();X.rect(x+4,MR+3,w-8,y+h-MR-6);X.clip();
 const hx=x+w*0.44,hy=MR+22-jolt*2.5+br*0.4,sx=hx;
 X.fillStyle='#3a241c';X.beginPath();X.ellipse(hx,hy-1,12.5,14,0,0,6.28);X.fill();X.beginPath();X.moveTo(hx-12.5,hy);X.quadraticCurveTo(hx-15,hy+14,hx-14,hy+22);X.lineTo(hx+14,hy+22);X.quadraticCurveTo(hx+15,hy+14,hx+12.5,hy);X.fill();
 // jumper: shoulders + upper chest (red, cable knit), shaded toward the window edge
 const jg=X.createLinearGradient(hx-30,0,hx+30,0);jg.addColorStop(0,'#8e2c28');jg.addColorStop(0.6,'#c24a3e');jg.addColorStop(1,'#a63a32');X.fillStyle=jg;
 X.beginPath();X.moveTo(sx-34,y+h);X.quadraticCurveTo(sx-33,hy+20,sx-14,hy+16+br);X.lineTo(sx+14,hy+16+br);X.quadraticCurveTo(sx+33,hy+20,sx+34,y+h);X.fill();
 X.strokeStyle='rgba(90,20,20,.35)';X.lineWidth=1;for(const dx of [-8,8]){X.beginPath();for(let k=0;k<6;k++){const yy=hy+24+k*5;X.lineTo(sx+dx+(k%2?2:-2),yy);}X.stroke();}
 // neck + collar
 X.fillStyle='#c98e6a';X.fillRect(hx-4.5,hy+8,9,10);X.fillStyle='#a63a32';X.beginPath();X.ellipse(hx,hy+17+br,9,3,0,0,6.28);X.fill();
 // hair behind the head, falling past the shoulders
 for(const d of [-1,1]){X.fillStyle='#3a241c';X.beginPath();X.moveTo(hx+d*12.5,hy-2);X.quadraticCurveTo(hx+d*15,hy+14,hx+d*15,hy+27);X.quadraticCurveTo(hx+d*11.5,hy+25,hx+d*9.5,hy+12);X.lineTo(hx+d*9,hy);X.fill();}
 // face, lit warm from the lamp on her right (screen right)
 const fg=X.createRadialGradient(hx+4,hy-2,1,hx,hy,13);fg.addColorStop(0,'#f2c49e');fg.addColorStop(1,'#cf9a74');X.fillStyle=fg;X.beginPath();X.ellipse(hx,hy+1,9,11,0,0,6.28);X.fill();
 // fringe/parting
 X.fillStyle='#3a241c';X.beginPath();X.moveTo(hx-9.5,hy-1);X.quadraticCurveTo(hx-8,hy-11,hx+1,hy-10.5);X.quadraticCurveTo(hx+8,hy-10,hx+9.5,hy-1);X.quadraticCurveTo(hx+6,hy-7,hx+1,hy-8);X.quadraticCurveTo(hx-5,hy-8,hx-9.5,hy-1);X.fill();
 // eyes (soft cocoa), brows, nose, mouth
 const ey=hy+1-jolt*0.4;X.fillStyle='#4a2c22';for(const ex of [hx-3.6,hx+3.6]){X.beginPath();X.ellipse(ex,ey,1.25,1.5+jolt*0.4,0,0,6.28);X.fill();}
 X.strokeStyle='rgba(58,36,28,.8)';X.lineWidth=0.9;for(const ex of [hx-3.6,hx+3.6]){X.beginPath();X.moveTo(ex-2,ey-3-jolt*1.2);X.quadraticCurveTo(ex,ey-4-jolt*1.4,ex+2,ey-3-jolt*1.2);X.stroke();}
 X.strokeStyle='rgba(150,90,60,.6)';X.lineWidth=0.8;X.beginPath();X.moveTo(hx+0.4,hy+3);X.lineTo(hx+1.2,hy+5.2);X.lineTo(hx,hy+5.6);X.stroke();
 X.fillStyle='rgba(220,120,110,.35)';for(const ex of [hx-5,hx+5]){X.beginPath();X.ellipse(ex,hy+5,2,1.2,0,0,6.28);X.fill();}
 if(sip<0.35){X.strokeStyle='#8a4a3c';X.lineWidth=1;X.beginPath();X.moveTo(hx-2.4,hy+7.6);X.quadraticCurveTo(hx,hy+8.6+smile*1.2,hx+2.4,hy+7.6);X.stroke();}
 // mug in both hands: at the chest, lifted to the lips on the sip (rim below the nose)
 const my=lerp(hy+26,hy+9.5,sip),mx=hx+lerp(1,0.5,sip);X.fillStyle='#e9e2d6';X.fillRect(mx-6,my-4,12,11);if(sip<0.3){X.fillStyle='#7a4a34';X.beginPath();X.ellipse(mx,my-4,6,1.4,0,0,6.28);X.fill();}else{X.fillStyle='#f6f1e8';X.fillRect(mx-6,my-4.6,12,1.4);}X.fillStyle='#d8cfc0';X.fillRect(mx+2,my-4,4,11);
 X.strokeStyle='#e9e2d6';X.lineWidth=1.6;X.beginPath();X.arc(mx+7,my+1.5,3,-1.3,1.3);X.stroke();
 X.fillStyle='#d79c76';for(const [dx,dy] of [[-7,3],[6.5,4]]){X.beginPath();X.ellipse(mx+dx,my+dy,3.2,2.6,0,0,6.28);X.fill();}
 X.fillStyle='#b8423a';for(const dx of [-12,11]){X.beginPath();X.ellipse(mx+dx,my+7,5,4,dx<0?0.5:-0.5,0,6.28);X.fill();}   // cuffs
 // faint steam over the mug when it is low
 if(sip<0.2){X.strokeStyle='rgba(255,240,220,.35)';X.lineWidth=1;X.beginPath();X.moveTo(mx-1,my-6);X.quadraticCurveTo(mx-3+Math.sin(WK(3)*t)*1.5,my-10,mx,my-14);X.stroke();}
 X.restore();
 // curtains tied back at both sides (cream linen with folds), swaying a touch in the draught
 const sw=Math.sin(WK(2)*t)*0.8;
 for(const [x0,dir] of [[x,1],[x+w,-1]]){const cw=w*0.16;X.fillStyle='rgba(245,226,196,.95)';X.beginPath();X.moveTo(x0,y);X.lineTo(x0+dir*cw*1.2,y);X.quadraticCurveTo(x0+dir*(cw*0.5+sw),y+h*0.5,x0+dir*cw*0.45,y+h*0.6);X.quadraticCurveTo(x0+dir*(cw*0.9+sw),y+h*0.8,x0+dir*cw*1.05,y+h);X.lineTo(x0,y+h);X.fill();
  X.strokeStyle='rgba(170,120,80,.35)';X.lineWidth=1;for(const k of [0.35,0.7]){X.beginPath();X.moveTo(x0+dir*cw*k,y+2);X.quadraticCurveTo(x0+dir*cw*0.3*k,y+h*0.55,x0+dir*cw*k,y+h-2);X.stroke();}
  X.fillStyle='#b8423a';X.fillRect(x0+dir*cw*0.55-3,y+h*0.6-2,6,5);}   // tie-back band
 // glass sheen + frame (upper sash has a mullion, the lower sash is one pane) + wet sill
 X.save();X.globalAlpha=0.12+0.25*f;X.fillStyle='#c8d4f0';X.beginPath();X.moveTo(x+w*0.55,y);X.lineTo(x+w*0.75,y);X.lineTo(x+w*0.35,y+h);X.lineTo(x+w*0.18,y+h);X.fill();X.restore();
 X.fillStyle='#2f3a52';X.fillRect(x-30,y-4,24,h+8);X.fillRect(x+w+6,y-4,24,h+8);
 X.strokeStyle='#f2f0ea';X.lineWidth=8;X.strokeRect(x,y,w,h);X.lineWidth=6;X.beginPath();X.moveTo(x,MR);X.lineTo(x+w,MR);X.stroke();X.lineWidth=4;X.beginPath();X.moveTo(x+w/2,y);X.lineTo(x+w/2,MR);X.stroke();
 X.fillStyle='#e8e6e0';X.fillRect(x-10,y+h+2,w+20,9);X.fillStyle='rgba(255,255,255,.35)';X.fillRect(x-10,y+h+2,w+20,1.5);X.fillStyle='rgba(20,20,40,.35)';X.fillRect(x-8,y+h+11,w+16,4);}
// a string of bulbs: swag between hooks, coloured, breathing softly
const BC=[[255,90,74],[255,210,90],[90,170,255],[120,235,140],[255,150,210]];
function bulbRun(t,pts,sag,per,seed){X.strokeStyle='rgba(30,26,30,.9)';X.lineWidth=1.4;
 for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1];X.beginPath();for(let k=0;k<=16;k++){const u=k/16;k?X.lineTo(lerp(ax,bx,u),lerp(ay,by,u)+Math.sin(u*Math.PI)*sag):X.moveTo(ax,ay);}X.stroke();
  for(let k=1;k<per;k++){const u=k/per,x=lerp(ax,bx,u),y=lerp(ay,by,u)+Math.sin(u*Math.PI)*sag+5,tw=0.75+0.25*Math.sin(WK(7+((i*3+k+seed)%5))*t+k*1.7+i);
   const c=BC[(i*7+k+seed)%5];const g=X.createRadialGradient(x,y,0,x,y,15);g.addColorStop(0,`rgba(${c},${0.55*tw})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(x-15,y-15,30,30);
   X.fillStyle=`rgba(${c.map(v=>Math.min(255,v+60))},${0.8+0.2*tw})`;ell(X,x,y,2.3,3.2);X.fill();X.fillStyle='rgba(30,30,30,.9)';X.fillRect(x-1.1,y-5.4,2.2,2.2);}}
 X.fillStyle='#1a1a1e';for(const [px,py] of [pts[0],pts[pts.length-1]]){X.beginPath();X.arc(px,py,2.2,0,6.28);X.fill();}}
function eaveLights(t){const g0=CG.x-CG.w/2,g1=CG.x+CG.w/2,ey=EAVE+11;
 bulbRun(t,[[HX0-26,ey],[HX0+50,ey],[HX0+126,ey],[g0-30,ey]],10,6,0);
 bulbRun(t,[[g1+30,ey],[HX1-126,ey],[HX1-50,ey],[HX1+26,ey]],10,6,2);
 // up the cross-gable's rakes, tight to the bargeboard
 bulbRun(t,[[g0-14,EAVE+26],[CG.x,CG.peak+16]],3,9,1);bulbRun(t,[[CG.x,CG.peak+16],[g1+14,EAVE+26]],3,9,3);}
function porchLamp(t){const x=468,y=1168,fl=0.92+0.06*Math.sin(WK(41)*t);X.save();X.globalCompositeOperation='lighter';const g=X.createRadialGradient(x,y,2,x,y,90);g.addColorStop(0,`rgba(255,200,120,${0.5*fl})`);g.addColorStop(0.3,`rgba(255,180,100,${0.18*fl})`);g.addColorStop(1,'rgba(255,170,90,0)');X.fillStyle=g;X.fillRect(x-90,y-90,180,180);X.restore();}
function porchLights(t){bulbRun(t,[HX0-7,276+7,368+7].map(x=>[x,PORCH_TOP+56]),18,8,4);bulbRun(t,[472+7,564+7,HX1+9].map(x=>[x,PORCH_TOP+56]),18,8,1);}
// barn lantern on its bracket, swaying with the gusts
function barnLantern(t){const cx=(BARN.x0+BARN.x1)/2,dt=BARN.ground-128;const px=cx+20,py=dt-70;const a=0.2*Math.sin(WK(5)*t)*gust(t)+0.05*Math.sin(WK(11)*t);
 const pool=X.createRadialGradient(cx,BARN.ground+6,4,cx,BARN.ground+6,130);pool.addColorStop(0,'rgba(255,190,110,.32)');pool.addColorStop(1,'rgba(255,190,110,0)');X.save();X.translate(cx,BARN.ground+6);X.scale(1,0.25);X.fillStyle=pool;X.beginPath();X.arc(0,0,130,0,6.28);X.fill();X.restore();
 const wg=X.createRadialGradient(px,py+20,2,px,py+20,110);wg.addColorStop(0,'rgba(255,180,100,.22)');wg.addColorStop(1,'rgba(255,180,100,0)');X.fillStyle=wg;X.fillRect(px-110,py-90,220,220);
 X.save();X.translate(px,py);X.rotate(a);X.strokeStyle='#222';X.lineWidth=1.5;X.beginPath();X.moveTo(0,0);X.lineTo(0,10);X.stroke();
 const g=X.createRadialGradient(0,22,2,0,22,70);g.addColorStop(0,'rgba(255,200,120,.55)');g.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=g;X.fillRect(-70,-48,140,140);
 X.fillStyle='#1d1d22';X.beginPath();X.moveTo(-9,11);X.quadraticCurveTo(0,3,9,11);X.fill();X.fillRect(-8,10,16,3);X.fillRect(-7.5,32,15,3);
 const gg=X.createLinearGradient(-6,0,6,0);gg.addColorStop(0,'#e8a050');gg.addColorStop(0.5,'#ffd890');gg.addColorStop(1,'#d88a40');X.fillStyle=gg;X.fillRect(-6,13,12,19);
 const fl=1+0.08*Math.sin(WK(37)*t);X.fillStyle='#fff4d0';X.beginPath();X.moveTo(0,19-2*fl);X.quadraticCurveTo(2.6,25,0,28);X.quadraticCurveTo(-2.6,25,0,19-2*fl);X.fill();X.fillStyle='#3a2a20';X.fillRect(-0.5,28,1,2);
 X.strokeStyle='#1d1d22';X.lineWidth=1;X.strokeRect(-6,13,12,19);X.restore();}
// smoke from the right pot of each chimney, torn sideways by the wind and thinned by the rain
function smoke(t){for(const [cx,cy] of CHIM){const px=cx+10,py=cy-30;for(let i=0;i<30;i++){const p=((t/4+i/30)%1);const G=gust(t-p*2);const sx=px+p*p*(260+300*G)+Math.sin(p*7+i*0.7+WK(1)*t)*8*p,sy=py-p*90+p*p*40;const rr=6+p*42;
 const g=X.createRadialGradient(sx,sy,0,sx,sy,rr);const a=0.26*Math.min(1,0.4+p*5)*(1-p);g.addColorStop(0,`rgba(150,154,170,${a})`);g.addColorStop(1,'rgba(150,154,170,0)');X.fillStyle=g;X.fillRect(sx-rr,sy-rr,rr*2,rr*2);}}}
let FENCE=null;
function grade(t){const {f}=flashAt(t);if(f>0.002){X.fillStyle=`rgba(180,195,255,${f*0.2})`;X.fillRect(0,0,W,H);}
 const v=X.createRadialGradient(W/2,H*0.55,H*0.3,W/2,H*0.55,H*0.85);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(3,5,12,.55)');X.fillStyle=v;X.fillRect(0,0,W,H);
 const q=rng(((t*30)|0)+9);X.globalAlpha=0.035;for(let i=0;i<1400;i++){X.fillStyle=q()>0.5?'#fff':'#000';X.fillRect(q()*W,q()*H,2,2);}X.globalAlpha=1;}
function caption(t){if(t>10.4&&t<11.4)return;const two=t>=11.4;const a=two?clamp((t-11.4)/0.8,0,1):Math.min(1,Math.max(0,(10.4-t)/1.0));
 X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';const x=540+(two?(t-11.4)*4:t*4),y=250;
 X.font="italic 500 76px Corm, serif";X.shadowColor='rgba(255,200,150,.5)';X.shadowBlur=28;X.fillStyle='#fbf7f2';
 const C1=two?['now everyone\u2019s home.','let it storm']:['christmas eve.','the last one\u2019s almost home'];for(let k=0;k<2;k++){X.fillText(C1[0],x,y);X.fillText(C1[1],x,y+88);X.shadowBlur=0;}
 X.restore();}

// ===== lasthome/ — "christmas eve. the last one made it home": a third car pulls into the drive (1.2–5.2 s, headlights on the wet gravel), lights off 6.2 s,
// the front door opens 6.8–7.8 s (warm hall light spills down the steps) and her brother in a green jumper steps into the doorway and waves (7.6–11 s).
const CARX=t=>{const u=clamp((t-1.2)/4.0,0,1);return lerp(1300,850,1-Math.pow(1-u,3));}, CARY=1648, CARW=310;
const lightsOn=t=>t<1.0?0:(t<6.2?1:Math.max(0,1-(t-6.2)/0.15));
const doorOpen=t=>ease((t-8.6)/0.9);

// the last one home: steps out from behind the car's nose at 6.6 s and walks up the path to the steps (6.6–11.2 s), gift bag in hand
function walker(t){if(t<6.6)return;const u=clamp((t-6.8)/4.4,0,1);const P=[[CARX(9)-CARW/2-6,1648],[720,1528],[600,1470],[452,1404]];
 const seg=u*3,i=Math.min(2,Math.floor(seg)),f=seg-i,x=lerp(P[i][0],P[i+1][0],f),y=lerp(P[i][1],P[i+1][1],f);const sc=lerp(1.12,0.98,(1648-y)/244),out=ease((t-6.6)/0.35);
 const walk=u>0&&u<1,ph=(t-6.8)*8,bob=walk?Math.abs(Math.sin(ph))*2.5:0;
 X.save();X.translate(x+(1-out)*30,y-bob);X.scale(sc,sc);
 X.fillStyle='rgba(6,8,14,.35)';ell(X,0,bob+2,20,5);X.fill();
 for(const sd of [-1,1]){const sw=walk?Math.sin(ph+(sd>0?0:Math.PI))*7:0;X.strokeStyle='#22242e';X.lineWidth=8;X.lineCap='round';X.beginPath();X.moveTo(sd*5,-58);X.lineTo(sd*5+sw,-4);X.stroke();X.fillStyle='#15161c';ell(X,sd*5+sw,-2,6,3.5);X.fill();}
 X.fillStyle='#7d2f2c';X.beginPath();X.moveTo(-17,-52);X.lineTo(-15,-112);X.quadraticCurveTo(0,-121,15,-112);X.lineTo(17,-52);X.closePath();X.fill();   // long winter coat (back three-quarter)
 X.fillStyle='rgba(0,0,0,.2)';X.fillRect(2,-112,2,58);
 X.strokeStyle='#6e2826';X.lineWidth=8;X.beginPath();X.moveTo(-14,-106);X.lineTo(-17,-74);X.stroke();X.beginPath();X.moveTo(14,-106);X.lineTo(18,-76);X.stroke();
 // gift bag in the right hand: red with a gold ribbon + tissue
 X.fillStyle='#c23b33';X.fillRect(12,-78,18,20);X.fillStyle='#e2b94e';X.fillRect(20,-78,3,20);X.strokeStyle='#2a1a14';X.lineWidth=1.2;X.beginPath();X.moveTo(15,-78);X.quadraticCurveTo(21,-88,27,-78);X.stroke();X.fillStyle='#f3efe6';X.beginPath();X.moveTo(14,-78);X.lineTo(18,-84);X.lineTo(22,-79);X.lineTo(26,-85);X.lineTo(28,-78);X.fill();
 X.fillStyle='#2c3a5a';X.fillRect(-12,-120,24,7);                                                     // scarf
 X.fillStyle='#3a2418';ell(X,0,-131,10,11.5);X.fill();                                                 // back of the head: dark hair
 X.fillStyle='#2b2f45';X.beginPath();X.ellipse(0,-136,11,8,0,Math.PI,0);X.fill();X.fillRect(-11,-137,22,3);   // knit hat
 X.fillStyle='#e7e2d6';ell(X,0,-146,3.2,3.2);X.fill();
 X.restore();}
function lastCar(t){const x=CARX(t),moving=t>1.2&&t<5.2,bob=moving?Math.sin(t*23)*0.8:(t>5.2&&t<5.6?Math.sin((t-5.2)*18)*1.6*(1-(t-5.2)/0.4):0);
 const h=CARW*0.32,L=lightsOn(t);
 // headlight beams on the rain + the wet gravel (in front = to the left)
 if(L>0){X.save();X.globalCompositeOperation='lighter';
  const fx=x-CARW/2+3,fy=CARY-h*0.39+bob;
  const bg=X.createLinearGradient(fx,0,fx-420,0);bg.addColorStop(0,`rgba(255,240,200,${0.5*L})`);bg.addColorStop(1,'rgba(255,240,200,0)');X.fillStyle=bg;
  X.beginPath();X.moveTo(fx,fy-5);X.lineTo(fx-420,fy-60);X.lineTo(fx-420,fy+70);X.lineTo(fx,fy+6);X.closePath();X.filter='blur(10px)';X.fill();X.filter='none';
  const pg=X.createRadialGradient(fx-150,CARY+8,4,fx-150,CARY+8,190);pg.addColorStop(0,`rgba(255,235,190,${0.45*L})`);pg.addColorStop(1,'rgba(255,235,190,0)');X.fillStyle=pg;X.save();X.translate(fx-150,CARY+8);X.scale(1,0.18);X.translate(-(fx-150),-(CARY+8));X.fillRect(fx-360,CARY-200,420,420);X.restore();
  const gg=X.createRadialGradient(fx,fy,0,fx,fy,26);gg.addColorStop(0,`rgba(255,250,230,${0.95*L})`);gg.addColorStop(1,'rgba(255,240,200,0)');X.fillStyle=gg;X.fillRect(fx-30,fy-30,60,60);
  // streaky reflection of the lamp in the wet drive
  X.filter='blur(3px)';const rg=X.createLinearGradient(0,CARY+4,0,CARY+70);rg.addColorStop(0,`rgba(255,235,190,${0.35*L})`);rg.addColorStop(1,'rgba(255,235,190,0)');X.fillStyle=rg;X.fillRect(fx-5,CARY+4,10,66);X.filter='none';
  X.restore();}
 X.save();X.translate(0,bob);car(X,x,CARY,CARW,'#a9a294',7,1);
 // driver's head in the front window while the lights are on (rain-dark glass)
 if(L>0){X.fillStyle=`rgba(10,11,18,${0.55*L})`;ell(X,x-CARW*0.03,-h*0.76+CARY,8,9);X.fill();X.fillRect(x-CARW*0.03-9,CARY-h*0.72,18,6);}
 // tail light: brighter while braking
 const br=(t>4.0&&t<6.2)?1:0.35;X.globalCompositeOperation='lighter';const tg=X.createRadialGradient(x+CARW/2-3,CARY-h*0.4,0,x+CARW/2-3,CARY-h*0.4,22*br+6);tg.addColorStop(0,`rgba(255,60,50,${0.8*br*Math.max(L,0.0)})`);tg.addColorStop(1,'rgba(255,40,40,0)');X.fillStyle=tg;X.fillRect(x+CARW/2-40,CARY-h*0.4-40,80,80);
 X.restore();}
function frontDoor(t){const o=doorOpen(t);if(o<=0)return;const dx=388,dy=1100,dw=64,dh=210;
 // hall behind the door: warm light, a runner, a staircase hint
 const hg=X.createLinearGradient(0,dy,0,dy+dh);hg.addColorStop(0,'#ffd99a');hg.addColorStop(1,'#e9a95e');X.fillStyle=hg;X.fillRect(dx,dy,dw,dh);
 X.fillStyle='rgba(150,80,40,.35)';X.fillRect(dx+6,dy+40,6,dh-40);X.fillStyle='#b65a3e';X.beginPath();X.moveTo(dx+20,dy+dh);X.lineTo(dx+dw-20,dy+dh);X.lineTo(dx+dw-26,dy+dh-40);X.lineTo(dx+26,dy+dh-40);X.fill();
 // the person: steps in at 7.4 s, waves 7.8–11 s (lit by the hall from behind + the porch lantern on her face)
 const p=ease((t-9.1)/0.45);if(p>0){const fx=dx+dw/2+2+(1-p)*46,fy=dy+dh-2;X.save();X.beginPath();X.rect(dx,dy-dw/2,dw,dh+dw/2);X.clip();X.fillStyle='rgba(120,60,20,.25)';ell(X,fx,fy,18,4);X.fill();
  X.fillStyle='#2b2f45';X.fillRect(fx-11,fy-64,9,64);X.fillRect(fx+2,fy-64,9,64);            // jeans
  X.fillStyle='#2f6b4f';X.beginPath();X.moveTo(fx-17,fy-62);X.lineTo(fx-15,fy-112);X.quadraticCurveTo(fx,fy-122,fx+15,fy-112);X.lineTo(fx+17,fy-62);X.closePath();X.fill();   // green jumper
  X.strokeStyle='rgba(0,0,0,.18)';X.lineWidth=1.5;X.beginPath();X.moveTo(fx-6,fy-70);X.quadraticCurveTo(fx-2,fy-90,fx-8,fy-108);X.moveTo(fx+7,fy-66);X.quadraticCurveTo(fx+4,fy-86,fx+9,fy-104);X.stroke();X.fillStyle='#285c43';X.fillRect(fx-17,fy-66,34,5);                                                 // fair-isle dots
  const wv=t>9.8&&t<12.6?Math.sin((t-9.8)*9)*0.35:0, raise=ease((t-9.6)/0.3)*(1-ease((t-12.6)/0.4));
  X.strokeStyle='#2f6b4f';X.lineWidth=8;X.lineCap='round';X.beginPath();X.moveTo(fx-14,fy-108);X.lineTo(fx-16,fy-76);X.stroke();   // left arm down
  const ang=lerp(0.15,-2.5+wv,raise),ex=fx+14+Math.sin(ang+1.57)*0,ax=fx+14+Math.cos(ang+1.57)*-1;
  X.save();X.translate(fx+13,fy-108);X.rotate(lerp(-0.1,-2.95+wv*0.5,raise));X.beginPath();X.moveTo(0,0);X.lineTo(0,30);X.stroke();X.fillStyle='#a8714f';ell(X,0,34,4.5,5);X.fill();X.restore();
  X.fillStyle='#8f5e40';X.fillRect(fx-3,fy-126,6,7);                                                 // neck
  X.fillStyle='#a8714f';ell(X,fx,fy-136,10,12);X.fill();                                              // lit face
  X.fillStyle='#1d1412';X.beginPath();X.moveTo(fx-10.5,fy-136);X.quadraticCurveTo(fx-12,fy-150,fx,fy-151);X.quadraticCurveTo(fx+12,fy-150,fx+10.5,fy-136);X.quadraticCurveTo(fx+3,fy-143,fx-10.5,fy-136);X.fill();X.fillStyle='#a8714f';ell(X,fx-10.5,fy-135,2.2,3.2);X.fill();ell(X,fx+10.5,fy-135,2.2,3.2);X.fill();   // short hair + ears
  X.fillStyle='#2a1a14';ell(X,fx-4,fy-136,1.4,1.6);X.fill();ell(X,fx+4,fy-136,1.4,1.6);X.fill();
  X.strokeStyle='#4a2418';X.lineWidth=1.3;X.beginPath();X.arc(fx,fy-132,3.5,0.3,2.8);X.stroke();     // smile
  X.restore();}
 // the door leaf swinging in (hinged on the left): foreshortened, darker as it turns away from us
 const lw=dw*(1-o*0.78);X.fillStyle='#24453a';X.beginPath();X.moveTo(dx,dy);X.lineTo(dx+lw,dy+6*o);X.lineTo(dx+lw,dy+dh-6*o);X.lineTo(dx,dy+dh);X.closePath();X.fill();
 X.fillStyle=`rgba(0,0,0,${0.35*o})`;X.fill();
 if(lw>40){X.strokeStyle='#3d6a3f';X.lineWidth=Math.max(2,9*(1-o*0.7));X.save();X.translate(dx+lw/2,dy+120);X.scale(lw/dw,1);ell(X,0,0,17,17);X.restore();X.stroke();}
 X.strokeStyle='#f2f0ea';X.lineWidth=7;X.strokeRect(dx-4,dy-2,dw+8,dh+4);
 // light spilling out over the porch floor, down the steps and onto the path
 X.save();X.globalCompositeOperation='lighter';const sg=X.createLinearGradient(0,dy+dh,0,dy+dh+200);sg.addColorStop(0,`rgba(255,200,120,${0.24*o})`);sg.addColorStop(1,'rgba(255,190,110,0)');X.fillStyle=sg;
 X.filter='blur(18px)';X.beginPath();X.moveTo(dx+4,dy+dh);X.lineTo(dx+dw-4,dy+dh);X.lineTo(dx+dw+50,dy+dh+200);X.lineTo(dx-50,dy+dh+200);X.closePath();X.fill();X.restore();}
window.draw=function(t){if(!STATIC){buildStatic();const [c,q]=off();fence(q);mailbox(q);bigPine(q);FENCE=c;}
 const tc=t-(window.TOFF||0);const {f}=flashAt(t);const z=1.12+0.03*(1-Math.cos(WK(1)*t))/2,Fx=560+16*Math.sin(WK(1)*t),Fy=1290;const ox=S*(Fx-Fx*z),oy=S*(Fy-Fy*z);
 const L=()=>X.setTransform(z/1.12,0,0,z/1.12,ox,oy),A=()=>X.setTransform(S*z,0,0,S*z,ox,oy);
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,1440,2560);
 const zs=1+(z-1)*0.5,oxs=S*(Fx-Fx*zs),oys=S*(Fy-Fy*zs);X.setTransform(zs/1.12,0,0,zs/1.12,oxs,oys);X.drawImage(SKY,0,0);
 A();scud(t);skyLightning(t);
 L();X.drawImage(GRND,0,0);A();reflections(t);ripples(t);
 L();X.drawImage(STATIC,0,0);if(f>0.002){X.save();X.globalAlpha=Math.min(1,f*2.2);X.globalCompositeOperation='lighter';X.drawImage(BLDR,0,0);X.restore();}
 A();smoke(t);curtainWindow(t);frontDoor(t);glow(t);porchLamp(t);eaveLights(t);porchLights(t);barnLantern(t);if(t<7.4)walker(t);lastCar(t);if(t>=7.4)walker(t);rain(t,false);
 L();X.drawImage(FENCE,0,0);
 A();rain(t,true);
 X.setTransform(S,0,0,S,0,0);grade(t);caption(tc);};
draw(0);
