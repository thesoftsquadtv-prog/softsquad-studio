// Soft Ambience — xmasharbour/: harbour/ at Christmas — "even the boats got lights. let it storm". Every boat is dressed overall with
// coloured bulbs along its stays (reflected in the water), fairy lights under the terrace eaves, and a lobster-pot Christmas tree with lights
// and a star on the near quay. Built on:
// "all the boats are in. let it storm". A small fishing harbour on a stormy December night, seen from the
// near quay: a terrace of harbour houses across the water (pub with a lit bay window and a swinging sign, varied lit
// rooms), the harbour light blinking green on the breakwater, three fishing boats moored and riding the swell, the
// nearest one with a hanging lamp swinging in its wheelhouse; long broken reflections of every light in the water, rain
// rings on the harbour, a bollard with the mooring rope, lobster pots and a lamp post on the wet quay.
// Story: at 8.4 s a light comes on upstairs in the harbourmaster's house (someone checking the boats) and its
// reflection appears in the water. Lightning at 0.45 s (bolt, right, behind the hill) and a sheet flash at 12.3 s.
// Every motion repeats every LOOP (20 s) → seamless. Needs lib.js (rng, WK, gust, off, lerp, shade, roof, stones).
const HZ=905;                // harbour water surface (far side)
const GQ=880;                // far quay ground line (house fronts stand on it)
const NQ=1650;               // near quay front edge
const FLASH=[[0.45,0.26,872],[12.3,0.18,300]];
const T_LIGHT=-5;   // lastboat: the harbourmaster is already at her lit window, watching for the last boat           // harbourmaster's upstairs light comes on
let SKY=null,CL=null,FAR=null,NEAR=null,WAT=null;
const LITW=[];               // lit windows [x,y,w,h,col,id] for reflections
function flashAt(t){let f=0,bolt=null;for(const [lt,a,bx] of FLASH){const d=t-lt;if(d>0&&d<1.2){let v=a*Math.exp(-d*7);if(d>0.16)v+=a*0.7*Math.exp(-(d-0.16)*9);f=Math.max(f,v);if(d<0.32&&lt<1)bolt={bx,d,a,seed:lt*10};}}return {f,bolt};}
// ---------- sky ----------
function skyPaint(q){const g=q.createLinearGradient(0,0,0,HZ);g.addColorStop(0,'#0a0f1b');g.addColorStop(0.55,'#18202f');g.addColorStop(1,'#343a4b');q.fillStyle=g;q.fillRect(0,0,W,HZ+40);
 const h=q.createLinearGradient(0,560,0,800);h.addColorStop(0,'rgba(120,110,110,0)');h.addColorStop(1,'rgba(150,120,100,.22)');q.fillStyle=h;q.fillRect(0,560,W,260);}  // town glow on the low cloud
function cloudPaint(q){const r=rng(18);q.filter='blur(16px)';
 for(let i=0;i<64;i++){const x=r()*(W+300)-150,y=30+Math.pow(r(),1.2)*620,rx=120+r()*220,ry=40+r()*60;const lift=y/650;
  const g=q.createRadialGradient(x,y+ry*0.4,4,x,y,rx);g.addColorStop(0,`rgba(${66+lift*44|0},${72+lift*40|0},${90+lift*34|0},.55)`);g.addColorStop(0.7,`rgba(${40+lift*30|0},${46+lift*28|0},${62+lift*26|0},.35)`);g.addColorStop(1,'rgba(30,36,50,0)');
  q.fillStyle=g;q.beginPath();q.ellipse(x,y,rx,ry,0,0,6.28);q.fill();}
 for(let i=0;i<30;i++){const cx=r()*W,cy=180+r()*460;for(let k=0;k<9;k++){const px=cx+(k-4)*(26+r()*20),py=cy+Math.abs(k-4)*6+r()*10,pr=30+r()*36;const g=q.createRadialGradient(px,py+pr*0.3,2,px,py,pr);g.addColorStop(0,'rgba(96,96,112,.30)');g.addColorStop(1,'rgba(60,66,84,0)');q.fillStyle=g;q.beginPath();q.arc(px,py,pr,0,6.28);q.fill();}}
 q.filter='none';}
// ---------- far side: hill, terrace, quay wall, breakwater ----------
const TERR=[ // x, w, facade h, wall, roof kind, windows [floor rows][cols] ('L'=lamp,'B'=blind,'S'=shelf,'C'=curtains,'D'=dark,'P'=pub bay,'H'=harbourmaster upstairs)
 {x:-30,w:150,h:200,wall:'#4f6178',roof:'side',chim:0.8,win:[['L','D'],['D','door']]},
 {x:120,w:136,h:236,wall:'#86705a',roof:'gable',chim:0.25,win:[['D','H'],['S','door']],hm:true},
 {x:256,w:176,h:206,wall:'#5c4a5e',roof:'side',chim:0.15,win:[['C','D','B'],['P','P','door']],pub:true},
 {x:432,w:128,h:248,wall:'#4d6656',roof:'gable',chim:0.72,win:[['D','L'],['door','S']]},
 {x:560,w:150,h:212,wall:'#8b5a54',roof:'side',chim:0.85,win:[['B','D'],['L','door']]},
 {x:710,w:116,h:190,wall:'#a39a87',roof:'side',chim:0.3,win:[['D','C'],['door','D']]},
];
function hillPaint(q){q.fillStyle='#161b26';q.beginPath();q.moveTo(0,700);for(let x=0;x<=W;x+=20)q.lineTo(x,640+Math.sin(x*0.006+1)*36+Math.sin(x*0.019)*10);q.lineTo(W,GQ);q.lineTo(0,GQ);q.fill();

 q.fillStyle='#10141d';q.beginPath();q.moveTo(0,760);for(let x=0;x<=W;x+=20)q.lineTo(x,730+Math.sin(x*0.009+3)*22+Math.sin(x*0.03)*6);q.lineTo(W,GQ);q.lineTo(0,GQ);q.fill();}
function interior(q,x,y,w,h,kind,seed){const r=rng(seed);
 const g=q.createLinearGradient(0,y,0,y+h);
 if(kind==='D'){g.addColorStop(0,'#232a38');g.addColorStop(1,'#141924');q.fillStyle=g;q.fillRect(x,y,w,h);q.fillStyle='rgba(150,165,195,.18)';q.beginPath();q.moveTo(x,y+h*0.3);q.lineTo(x+w*0.6,y);q.lineTo(x+w,y);q.lineTo(x,y+h*0.7);q.fill();return false;}
 g.addColorStop(0,'#ffd696');g.addColorStop(1,'#e8914f');q.fillStyle=g;q.fillRect(x,y,w,h);
 if(kind==='L'){q.fillStyle='rgba(120,60,30,.55)';q.fillRect(x+w*0.55,y+h*0.62,w*0.3,h*0.38);q.fillStyle='#fff3d0';q.beginPath();q.moveTo(x+w*0.58,y+h*0.62);q.lineTo(x+w*0.82,y+h*0.62);q.lineTo(x+w*0.76,y+h*0.44);q.lineTo(x+w*0.64,y+h*0.44);q.fill();}
 if(kind==='B'){q.fillStyle='#e9d8b8';q.fillRect(x,y,w,h*0.45);q.strokeStyle='rgba(120,90,60,.35)';q.lineWidth=1;for(let k=1;k<6;k++){q.beginPath();q.moveTo(x,y+k*h*0.08);q.lineTo(x+w,y+k*h*0.08);q.stroke();}q.fillStyle='#8a6a4a';q.fillRect(x+w*0.45,y+h*0.45,w*0.1,3);}
 if(kind==='S'){for(let k=0;k<5;k++){q.fillStyle=['#a24e3a','#5d6f9a','#c2843a','#4f7a52','#8a5a86'][k];q.globalAlpha=0.6;q.fillRect(x+3+k*(w-6)/5,y+h*0.5-8-r()*6,(w-6)/6,8+r()*6);}q.globalAlpha=1;q.fillStyle='rgba(110,55,30,.6)';q.fillRect(x,y+h*0.5,w,3);
  q.fillStyle='rgba(70,110,60,.75)';for(let k=0;k<4;k++){q.beginPath();q.ellipse(x+w*0.3+(r()-0.5)*8,y+h*0.82-k*4,5,3,r()*3,0,6.28);q.fill();}}
 if(kind==='C'){q.fillStyle='rgba(170,60,60,.75)';q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+w*0.3,y+h*0.5,x+w*0.12,y+h);q.lineTo(x,y+h);q.fill();q.beginPath();q.moveTo(x+w,y);q.quadraticCurveTo(x+w*0.7,y+h*0.5,x+w*0.88,y+h);q.lineTo(x+w,y+h);q.fill();}
 return true;}
function sash(q,x,y,w,h){q.strokeStyle='#e8e2d6';q.lineWidth=3;q.strokeRect(x,y,w,h);q.lineWidth=2;q.beginPath();q.moveTo(x,y+h/2);q.lineTo(x+w,y+h/2);q.moveTo(x+w/2,y);q.lineTo(x+w/2,y+h);q.stroke();
 q.fillStyle='#d8d0c2';q.fillRect(x-4,y+h,w+8,4);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x-4,y+h+4,w+8,2);}
function housePaint(q,o,i){const {x,w,h}=o,top=GQ-h,r=rng(40+i);
 // facade: plaster with a faint vertical shading + speckle
 const g=q.createLinearGradient(0,top,0,GQ);g.addColorStop(0,shade(o.wall,0.92));g.addColorStop(1,shade(o.wall,0.62));q.fillStyle=g;q.fillRect(x,top,w,h);
 for(let k=0;k<160;k++){q.fillStyle=r()>0.5?'rgba(255,255,255,.035)':'rgba(0,0,0,.06)';q.fillRect(x+r()*w,top+r()*h,2+r()*5,1+r()*3);}
 q.fillStyle='rgba(0,0,0,.25)';q.fillRect(x+w-3,top,3,h);   // party-wall line
 q.fillStyle=shade(o.wall,0.5);q.fillRect(x,GQ-14,w,14);    // plinth
 // roof
 if(o.roof==='side'){const rh=58;slate(q,[[x-4,top+2],[x+8,top-rh],[x+w-8,top-rh],[x+w+4,top+2]],60+i);q.fillStyle='#2a2e35';q.fillRect(x+6,top-rh-4,w-12,6);
  q.fillStyle=shade(o.wall,0.7);q.fillRect(x-4,top-2,w+8,7);}
 else{const rh=86;slate(q,[[x-8,top+4],[x+w/2,top-rh],[x+w+8,top+4]],60+i);q.strokeStyle='#d9d1c1';q.lineWidth=5;q.beginPath();q.moveTo(x-8,top+4);q.lineTo(x+w/2,top-rh);q.lineTo(x+w+8,top+4);q.stroke();}
 // chimney stack with two pots
 const cx=x+w*o.chim,ry=o.roof==='side'?top-58:top-86*(1-Math.abs(o.chim-0.5)*2);
 q.fillStyle=shade(o.wall,0.55);q.fillRect(cx-14,ry-46,28,52);q.fillStyle='#2a2e35';q.fillRect(cx-17,ry-50,34,6);
 q.fillStyle='#7a4a36';q.fillRect(cx-11,ry-62,8,13);q.fillRect(cx+3,ry-60,8,11);CHIM.push([cx-7,ry-62],[cx+7,ry-60]);
 // windows: rows from the top floor down
 const rows=o.win.length,fh=(h-30)/rows;
 o.win.forEach((row,ri)=>{const cols=row.length,cw=w/cols;row.forEach((k,ci)=>{
  const wx=x+ci*cw+cw/2-15,wy=top+16+ri*fh+(fh-46)/2,ww=30,wh=44;
  if(k==='door'){const dy=GQ-60;q.fillStyle=['#2f4f6a','#7a2f2a','#2f5a44','#3a3550'][i%4];q.fillRect(wx-1,dy,32,60);q.fillStyle='rgba(255,210,140,.75)';q.beginPath();q.arc(wx+15,dy,15,Math.PI,0);q.fill();q.strokeStyle='#e8e2d6';q.lineWidth=2.5;q.beginPath();q.arc(wx+15,dy,15,Math.PI,0);q.moveTo(wx+15,dy);q.lineTo(wx+15,dy-15);q.stroke();
   q.fillStyle='#d9b36a';q.beginPath();q.arc(wx+25,dy+32,2.2,0,6.28);q.fill();q.fillStyle='#55595f';q.fillRect(wx-5,GQ-3,40,4);LITW.push([wx+5,dy-14,20,12,'#ffc98a',0.6]);return;}
  if(k==='P'){if(ci===0){const bx=x+10,by=GQ-78,bw=w*2/3-14,bh=58;interior(q,bx,by,bw,bh,'L',90);
    // pub bay: warm room, figures at a table, bottles on a shelf, small-paned glass
    q.fillStyle='rgba(90,40,25,.55)';q.fillRect(bx,by+bh*0.28,bw,3);for(let k2=0;k2<9;k2++){q.fillStyle=['#2f5a3a','#6a3020','#8a6a2a'][k2%3];q.globalAlpha=0.7;q.fillRect(bx+6+k2*8,by+bh*0.28-10,4,10);}q.globalAlpha=1;
    for(const [fx,fc] of [[bx+bw*0.62,'#3a4a6a'],[bx+bw*0.8,'#6a3a3a']]){q.fillStyle='rgba(60,30,25,.75)';q.beginPath();q.arc(fx,by+bh*0.5,5,0,6.28);q.fill();q.fillStyle=fc;q.fillRect(fx-7,by+bh*0.58,14,bh*0.42);}
    q.fillStyle='rgba(80,40,25,.8)';q.fillRect(bx+bw*0.55,by+bh*0.76,bw*0.4,4);
    q.strokeStyle='#efe6d4';q.lineWidth=3;q.strokeRect(bx,by,bw,bh);q.lineWidth=1.6;for(let k2=1;k2<5;k2++){q.beginPath();q.moveTo(bx+k2*bw/5,by);q.lineTo(bx+k2*bw/5,by+bh);q.stroke();}q.beginPath();q.moveTo(bx,by+bh/2);q.lineTo(bx+bw,by+bh/2);q.stroke();
    q.fillStyle='#2a2430';q.fillRect(bx-6,by-16,bw+12,13);q.fillStyle='#e8c46a';q.font='600 9px serif';q.textAlign='center';q.textBaseline='middle';q.fillText('THE ANCHOR',bx+bw/2,by-9.5);
    q.fillStyle='#d8d0c2';q.fillRect(bx-4,by+bh,bw+8,4);LITW.push([bx,by,bw,bh,'#ffc27a',1]);window.SIGN={x:x+w-10,y:by-30};}
   return;}
  if(k==='H'){window.HMW={x:wx,y:wy,w:ww,h:wh};interior(q,wx,wy,ww,wh,'D',7);sash(q,wx,wy,ww,wh);return;}
  const lit=interior(q,wx,wy,ww,wh,k,i*10+ri*3+ci);sash(q,wx,wy,ww,wh);if(lit)LITW.push([wx,wy,ww,wh,'#ffc27a',1]);});});
 if(o.hm){q.fillStyle='#e8e2d6';q.fillRect(x+16,GQ-112,w-32,12);q.fillStyle='#2a2e35';q.font='600 8px serif';q.textAlign='center';q.textBaseline='middle';q.fillText('HARBOURMASTER',x+w/2,GQ-105.5);}}
const CHIM=[];
function slate(q,pts,seed){const r=rng(seed);q.save();q.beginPath();pts.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();q.clip();
 const ys=pts.map(p=>p[1]),xs=pts.map(p=>p[0]);const y0=Math.min(...ys),y1=Math.max(...ys),x0=Math.min(...xs),x1=Math.max(...xs);
 q.fillStyle='#262b34';q.fillRect(x0,y0,x1-x0,y1-y0);
 for(let py=y0;py<y1;py+=7){const o=((py-y0)/7|0)%2?6:0;for(let px=x0-12+o;px<x1+12;px+=12){const v=0.85+r()*0.3;q.fillStyle=`rgb(${52*v|0},${58*v|0},${70*v|0})`;q.fillRect(px+0.5,py+0.5,11,6);}
  q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x0,py+6,x1-x0,1);}
 const sh=q.createLinearGradient(0,y0,0,y1);sh.addColorStop(0,'rgba(150,165,200,.16)');sh.addColorStop(1,'rgba(150,165,200,0)');q.fillStyle=sh;q.fillRect(x0,y0,x1-x0,y1-y0);
 q.restore();}
function farPaint(q){hillPaint(q);
 // breakwater running out to the right with the harbour light tower at its end
 q.fillStyle='#2b2f37';q.beginPath();q.moveTo(810,GQ-6);q.lineTo(W+20,GQ-14);q.lineTo(W+20,HZ+2);q.lineTo(810,HZ+2);q.fill();
 q.save();q.beginPath();q.moveTo(810,GQ-6);q.lineTo(W+20,GQ-14);q.lineTo(W+20,HZ+2);q.lineTo(810,HZ+2);q.clip();stones(q,800,GQ-20,300,40,9);q.fillStyle='rgba(10,14,24,.45)';q.fillRect(800,GQ-20,300,40);q.restore();
 const TX=1002;q.fillStyle='#d9d6cf';q.beginPath();q.moveTo(TX-13,GQ-12);q.lineTo(TX-9,GQ-86);q.lineTo(TX+9,GQ-86);q.lineTo(TX+13,GQ-12);q.fill();
 q.fillStyle='#2b6a4a';q.fillRect(TX-11,GQ-40,22,9);q.fillStyle='rgba(0,0,0,.3)';q.beginPath();q.moveTo(TX+2,GQ-12);q.lineTo(TX+2,GQ-86);q.lineTo(TX+9,GQ-86);q.lineTo(TX+13,GQ-12);q.fill();
 q.fillStyle='#22262e';q.fillRect(TX-13,GQ-92,26,6);q.fillStyle='#2b3a33';q.fillRect(TX-8,GQ-108,16,16);q.fillStyle='#22262e';q.beginPath();q.moveTo(TX-11,GQ-108);q.lineTo(TX,GQ-120);q.lineTo(TX+11,GQ-108);q.fill();
 window.HL={x:TX,y:GQ-100};
 TERR.forEach((o,i)=>housePaint(q,o,i));
 // far quay: road strip in front of the houses, iron railing posts, then the stone quay wall down to the water
 q.fillStyle='#262a31';q.fillRect(-20,GQ,830,8);
 q.save();q.beginPath();q.rect(-20,GQ+8,830,HZ-GQ-6);q.clip();stones(q,-30,GQ+6,850,30,4);q.fillStyle='rgba(8,12,22,.4)';q.fillRect(-30,GQ,860,40);q.restore();
 q.fillStyle='rgba(20,26,40,.6)';q.fillRect(-20,HZ-4,830,4);
 
 // window light pools on the far quay road
 for(const [x,y,w,h] of LITW){if(y<GQ-100)continue;const pg=q.createRadialGradient(x+w/2,GQ+2,1,x+w/2,GQ+2,w*1.2);pg.addColorStop(0,'rgba(255,190,110,.35)');pg.addColorStop(1,'rgba(255,190,110,0)');q.fillStyle=pg;q.fillRect(x-w,GQ-6,w*3,14);}}
// ---------- water ----------
function waterPaint(q){const g=q.createLinearGradient(0,HZ,0,NQ+40);g.addColorStop(0,'#1d2330');g.addColorStop(0.3,'#141a26');g.addColorStop(1,'#0b0f17');q.fillStyle=g;q.fillRect(-20,HZ,W+40,NQ-HZ+60);
 // the reflected sky glow: lighter near the far quay
 const r=rng(12);for(let i=0;i<300;i++){const y=HZ+2+Math.pow(r(),1.6)*(NQ-HZ),k=(y-HZ)/(NQ-HZ);q.fillStyle=r()>0.5?`rgba(80,90,115,${0.10+0.12*(1-k)})`:'rgba(4,6,12,.28)';q.fillRect(r()*W-20,y,16+k*200*r(),1+k*4);}}
// broken reflections of every lit window: dashes that stretch toward us and wobble with the swell
let RFC=null,RFX=null;
function reflections(t){if(!RFC){[RFC,RFX]=off(1440,2560);}const X0=X;RFX.setTransform(1,0,0,1,0,0);RFX.clearRect(0,0,1440,2560);RFX.setTransform(X0.getTransform());X=RFX;X.save();X.beginPath();X.rect(-40,HZ,W+80,NQ-HZ);X.clip();X.globalCompositeOperation='lighter';
 const hm=clamp((t-T_LIGHT)/0.25,0,1);const L=[...LITW];if(hm>0&&window.HMW){const w=window.HMW;L.push([w.x,w.y,w.w,w.h,'#ffc27a',hm]);}
 for(const [x,y,w,h,col,a0] of L){const hgt=HZ-(y+h),y0=HZ+hgt*0.92,len=(h+30)*2.4;const seed=(x*7+y)|0;const r=rng(seed);
  for(let k=0;k<24;k++){const u=k/24,yy=y0+u*len,ph=r()*6.28;const wob=Math.sin(WK(3)*t+yy*0.06+ph)*(3+u*8)+Math.sin(WK(7)*t+yy*0.11)*2;
   const ww=w*(0.5+0.7*r())*(0.7+0.3*Math.sin(WK(4)*t+ph)),a=a0*(0.42-0.36*u)*(0.55+0.45*Math.sin(WK(5)*t+k*1.7));if(a<=0)continue;
   X.fillStyle=`rgba(255,${185+((u*30)|0)},110,${a})`;X.fillRect(x+w/2-ww/2+wob,yy,ww,2+u*4);}}
 // the harbour light's green streak while it is lit
 const hl=hlAt(t);if(hl>0.01){const {x}=window.HL;for(let k=0;k<20;k++){const u=k/20,yy=HZ+8+u*230;const wob=Math.sin(WK(3)*t+yy*0.07)*(2+u*7);X.fillStyle=`rgba(90,255,150,${hl*0.5*(1-u)})`;X.fillRect(x-4+wob-u*6,yy,8+u*12,2+u*3);}}
 // lightning on the water
 X.restore();X=X0;X.save();X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='lighter';X.filter='blur(2.2px)';X.drawImage(RFC,0,0);X.filter='none';X.globalAlpha=0.55;X.drawImage(RFC,0,0);X.restore();
 const {f}=flashAt(t);if(f>0.002){X.save();X.globalCompositeOperation='lighter';const lg=X.createLinearGradient(0,HZ,0,HZ+400);lg.addColorStop(0,`rgba(150,165,220,${f*0.8})`);lg.addColorStop(1,'rgba(150,165,220,0)');X.fillStyle=lg;X.fillRect(-40,HZ,W+80,400);X.restore();}}
// swell glints + rain rings on the water
function waterAnim(t){const r=rng(31);for(let i=0;i<150;i++){const y=HZ+4+Math.pow(r(),1.5)*(NQ-HZ-4),k=(y-HZ)/(NQ-HZ);const x0=r()*W,ph=r()*6.28,sp=1+(i%3);
 const x=((x0+t*W/LOOP*sp*0.12)%W+W)%W;const a=Math.max(0,Math.sin(WK(2+(i%4))*t+ph));X.fillStyle=`rgba(140,155,185,${0.12*a*(1-k*0.4)})`;X.fillRect(x,y,8+k*70,1+k*2.5);}
 const q=rng(99);for(let i=0;i<70;i++){const x=q()*W,y=HZ+10+Math.pow(q(),1.3)*(NQ-HZ-20),k=(y-HZ)/(NQ-HZ),ph=q();const p=((t*(0.9+q()*0.6)/1+ph)%1);
  X.strokeStyle=`rgba(200,210,235,${(1-p)*0.35})`;X.lineWidth=0.8+k;X.beginPath();X.ellipse(x,y,2+p*(6+k*22),0.6+p*(1.5+k*5),0,0,6.28);X.stroke();}}
// ---------- boats ----------
const BOATS=[ // x, y (waterline), scale, hull, cab lit, dir (+1 bow right), phase
 {x:300,y:1002,s:0.62,hull:'#2c4a6e',lit:false,dir:1,ph:0.3},
 {x:700,y:1090,s:0.9,hull:'#7a2c2a',lit:false,dir:-1,ph:1.9},
 {x:470,y:1430,s:1.9,hull:'#2f5a4a',lit:true,dir:1,ph:4.1,near:true},
 {x:1015,y:1205,s:1.05,hull:'#8a5a22',lit:true,dir:-1,ph:2.6,seed:913,last:true},   // lastboat: the last boat in, sailing from the harbour mouth (right) to its berth
];
const ARR0=0.0,ARR1=9.4,BX0=1015,BX1=850;   // arrival: from just inside the frame edge to its berth, easing to a stop
const arrU=t=>{const u=clamp((t-ARR0)/(ARR1-ARR0),0,1);return 1-Math.pow(1-u,2.4);};
const arrV=t=>{const u=clamp((t-ARR0)/(ARR1-ARR0),0,1);return Math.pow(1-u,1.4)*(u<1?1:0);};   // 1 at full speed → 0 moored
function lastBoatMove(t){const b=BOATS[3];b.x=lerp(BX0,BX1,arrU(t));b.ph=2.6+0.35*arrV(t)*Math.sin(t*2.2);}
// bow wave + a V of foam spreading behind the stern (right, she's heading left) while she still has way on
function wake(t){const b=BOATS[3],v=arrV(t);const {bob}=boatPose(b,t);const yw=b.y+bob*0.5+12*b.s;
 // mooring buoy she comes alongside (in the water from frame 0, bobbing)
 {const bx=BX1-118*b.s,by=b.y+10+Math.sin(WK(3)*t+1)*2.5;X.fillStyle='rgba(0,0,0,.25)';X.beginPath();X.ellipse(bx,by+9,15,3.5,0,0,6.28);X.fill();
  X.fillStyle='#e0672e';X.beginPath();X.arc(bx,by,11,Math.PI,0);X.lineTo(bx+11,by+5);X.lineTo(bx-11,by+5);X.closePath();X.fill();X.fillStyle='#f1efe6';X.fillRect(bx-11,by-3,22,4);
  X.strokeStyle='rgba(20,18,18,.8)';X.lineWidth=1.2;X.beginPath();X.arc(bx,by-12,3,0,6.28);X.stroke();
  for(let k=0;k<3;k++){const w=(26+k*10)*(0.9+0.1*Math.sin(WK(4)*t+k));X.fillStyle=`rgba(180,190,215,${0.16-k*0.04})`;X.fillRect(bx-w/2,by+7+k*3,w,1.4);}
  // once she's in: a line from her bow to the buoy, sagging into the water
  const r=clamp((t-ARR1-0.2)/0.6,0,1);if(r>0){const sx=b.x-88*b.s,sy=b.y+bob-26*b.s;X.strokeStyle=`rgba(60,48,36,${0.9*r})`;X.lineWidth=2;X.beginPath();X.moveTo(sx,sy);X.quadraticCurveTo((sx+bx)/2,by+8,bx,by-4);X.stroke();}}
 if(v<0.02)return;X.save();
 // V of broken ripples spreading out behind the stern (she is heading left)
 for(let k=0;k<30;k++){const u=k/30,d=u*560*v+16;const sx=b.x+96*b.s+d,spread=6+u*120*v,al=0.55*v*(1-u);
  for(const sg of [-1,1]){const y=yw+sg*spread*0.2+1;X.fillStyle=`rgba(215,225,240,${al*(k%2?0.7:1)})`;X.fillRect(sx+Math.sin(WK(5)*t+k*1.3)*5,y,10+u*22,2+u*1.5);}}
 // churned white water right behind the stern
 {const cx0=b.x+104*b.s;X.save();X.filter='blur(3px)';for(let k=0;k<6;k++){const px=cx0+k*14+Math.sin(t*9+k)*4,py=yw+Math.sin(t*7+k*2)*2;X.fillStyle=`rgba(230,236,245,${0.5*v*(1-k/6)})`;X.beginPath();X.ellipse(px,py,12-k,3,0,0,6.28);X.fill();}X.restore();}
 // bow wave: a white curl at the stem, peeling back along both sides
 {const sx=b.x-96*b.s,sy=yw-4;X.strokeStyle=`rgba(240,244,250,${0.85*v})`;X.lineWidth=3;X.lineCap='round';
  X.beginPath();X.moveTo(sx-6,sy+2);X.quadraticCurveTo(sx+10,sy-8,sx+40,sy-2);X.stroke();
  X.lineWidth=2;X.beginPath();X.moveTo(sx-4,sy+5);X.quadraticCurveTo(sx+24,sy+10,sx+70,sy+6);X.stroke();
  X.fillStyle=`rgba(240,244,250,${0.5*v})`;for(let k=0;k<5;k++){X.beginPath();X.arc(sx-8+k*7+Math.sin(t*11+k)*2,sy-2-Math.abs(Math.sin(t*8+k))*5,1.6,0,6.28);X.fill();}}
 X.restore();}

function boatPose(b,t){const bob=Math.sin(WK(3)*t+b.ph)*3.5*b.s+Math.sin(WK(7)*t+b.ph*2)*1.2*b.s,rot=Math.sin(WK(2)*t+b.ph+0.6)*0.05+Math.sin(WK(5)*t+b.ph)*0.02;return {bob,rot};}
function boatShape(b,t,refl){const {bob,rot}=boatPose(b,t);X.save();X.translate(b.x,b.y+bob);if(refl){X.translate(0,24*b.s);X.scale(1,-1);}X.rotate(rot*(refl?-1:1));X.scale(b.s*b.dir,b.s);
 // hull: sheer rising to the bow (right), rounded stern, dark below a white gunwale stripe
 X.fillStyle=b.hull;X.beginPath();X.moveTo(-100,-20);X.quadraticCurveTo(0,-14,96,-34);X.quadraticCurveTo(86,-6,70,10);X.lineTo(-84,12);X.quadraticCurveTo(-102,4,-100,-20);X.fill();
 X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.moveTo(-90,2);X.lineTo(80,2);X.lineTo(70,10);X.lineTo(-84,12);X.fill();
 X.fillStyle='#e8e4da';X.beginPath();X.moveTo(-100,-20);X.quadraticCurveTo(0,-14,96,-34);X.lineTo(95,-29);X.quadraticCurveTo(0,-9,-100,-15);X.fill();
 X.fillStyle='rgba(255,255,255,.08)';X.fillRect(-90,-12,170,4);
 if(refl){X.restore();return;}
 // wheelhouse aft of midships, windows lit or dark
 X.fillStyle='#e8e4da';X.fillRect(-62,-62,46,44);X.fillStyle='#c9c4b8';X.fillRect(-62,-20,46,4);X.fillStyle='#3a3f47';X.fillRect(-66,-66,54,6);
 for(let k=0;k<2;k++){const wx=-57+k*21,wy=-54;if(b.lit){const g=X.createLinearGradient(0,wy,0,wy+18);g.addColorStop(0,'#ffe0a0');g.addColorStop(1,'#f0a060');X.fillStyle=g;}else X.fillStyle='#262c38';X.fillRect(wx,wy,16,18);}
 // gear on deck: net drum, a couple of fish boxes, orange fenders hanging over the side
 X.fillStyle='#4a4f58';X.beginPath();X.arc(26,-28,10,0,6.28);X.fill();X.fillStyle='#2d6a8a';X.fillRect(40,-38,16,9);X.fillStyle='#c94a2e';X.fillRect(56,-40,14,9);
 X.fillStyle='#e8692e';for(const fx of [-40,10,52]){X.beginPath();X.ellipse(fx,-6,4,8,0,0,6.28);X.fill();X.strokeStyle='#e8e4da';X.lineWidth=1;X.beginPath();X.moveTo(fx,-14);X.lineTo(fx,-20);X.stroke();}
 // mast + derrick + stays, masthead lamp
 X.strokeStyle='#202429';X.lineWidth=Math.max(3,2.6/b.s);X.beginPath();X.moveTo(-6,-20);X.lineTo(-6,-128);X.stroke();X.lineWidth=2;X.beginPath();X.moveTo(-6,-112);X.lineTo(44,-36);X.stroke();
 X.lineWidth=0.9;X.strokeStyle='rgba(30,34,40,.9)';X.beginPath();X.moveTo(-6,-126);X.lineTo(92,-34);X.moveTo(-6,-126);X.lineTo(-98,-20);X.stroke();
 X.fillStyle='#fff2cf';X.beginPath();X.arc(-6,-131,2.6,0,6.28);X.fill();X.restore();}
function boatLights(b,t){const {bob,rot}=boatPose(b,t);X.save();X.translate(b.x,b.y+bob);X.rotate(rot);X.scale(b.s*b.dir,b.s);
 const g=X.createRadialGradient(-6,-131,1,-6,-131,22);g.addColorStop(0,'rgba(255,225,160,.85)');g.addColorStop(1,'rgba(255,225,160,0)');X.fillStyle=g;X.fillRect(-30,-155,48,48);
 if(b.near){ // the oil lamp hanging inside the wheelhouse swings as the boat rolls (pendulum lags the roll)
  const sw=-rot*2.4+Math.sin(WK(2)*t+b.ph-0.4)*0.10;X.save();X.beginPath();X.rect(-57,-54,37,18);X.clip();
  X.save();X.translate(-38,-56);X.rotate(sw);X.strokeStyle='#3a2a1e';X.lineWidth=0.9;X.beginPath();X.moveTo(0,0);X.lineTo(0,8);X.stroke();X.fillStyle='#fff4d0';X.beginPath();X.ellipse(0,11,2.6,3.6,0,0,6.28);X.fill();
  const lg=X.createRadialGradient(0,11,0,0,11,12);lg.addColorStop(0,'rgba(255,240,200,.9)');lg.addColorStop(1,'rgba(255,240,200,0)');X.fillStyle=lg;X.fillRect(-12,-1,24,24);X.restore();X.restore();
  X.strokeStyle='#e8e4da';X.lineWidth=2;X.beginPath();X.moveTo(-36.5,-54);X.lineTo(-36.5,-36);X.stroke();
  const wg=X.createRadialGradient(-39,-45,2,-39,-45,60);wg.addColorStop(0,'rgba(255,190,110,.20)');wg.addColorStop(1,'rgba(255,190,110,0)');X.fillStyle=wg;X.fillRect(-100,-105,120,120);}
 X.restore();}
function boatReflection(b,t){X.save();X.globalAlpha=0.2;X.filter='blur(5px) brightness(0.45)';boatShape(b,t,true);X.restore();
 // masthead + cabin light streaks
 const {bob}=boatPose(b,t);X.save();X.globalCompositeOperation='lighter';const mx=b.x+(-6)*b.s*b.dir;
 for(let k=0;k<12;k++){const u=k/12,yy=b.y+14*b.s+u*120*b.s;X.fillStyle=`rgba(255,215,150,${0.35*(1-u)})`;X.fillRect(mx-3+Math.sin(WK(3)*t+yy*0.08)*(2+u*6),yy,6+u*6,2);}
 if(b.lit){const cx=b.x+(-38)*b.s*b.dir;for(let k=0;k<14;k++){const u=k/14,yy=b.y+12*b.s+u*150*b.s;X.fillStyle=`rgba(255,190,110,${0.4*(1-u)})`;X.fillRect(cx-12*b.s+Math.sin(WK(3)*t+yy*0.07)*(3+u*8),yy,24*b.s*(1-u*0.4),2+u*2);}}
 X.restore();
 // waterline ripple
 for(let k=0;k<4;k++){const w=(150+k*30)*b.s*(0.85+0.15*Math.sin(WK(4)*t+k));X.fillStyle=`rgba(180,190,215,${0.14-k*0.03})`;X.fillRect(b.x-w/2+Math.sin(WK(3)*t+k*1.7)*5,b.y+bob*0.5+10*b.s+k*4*b.s,w,1.5);}}
// mooring rope from the near boat's bow to the bollard: slack sag that tightens a little as the boat surges away
const BOL={x:410,y:1752};
function rope(t){const b=BOATS[2];const {bob,rot}=boatPose(b,t);const bx=b.x+(-92)*b.s*b.dir*Math.cos(rot),by=b.y+bob+(-18)*b.s;  // stern cleat
 const tight=0.5+0.5*Math.sin(WK(3)*t+b.ph+Math.PI);const wx=lerp(bx,BOL.x,0.5)-14,wy=NQ-70+tight*-40;   // where the slack dips to the water
 const seg=(x0,y0,cx,cy,x1,y1,w0,w1)=>{for(let k=0;k<12;k++){const u0=k/12,u1=(k+1)/12;const P=u=>[(1-u)*(1-u)*x0+2*u*(1-u)*cx+u*u*x1,(1-u)*(1-u)*y0+2*u*(1-u)*cy+u*u*y1];const p0=P(u0),p1=P(u1);
  X.strokeStyle='#4f402e';X.lineWidth=lerp(w0,w1,u0);X.lineCap='round';X.beginPath();X.moveTo(p0[0],p0[1]);X.lineTo(p1[0],p1[1]);X.stroke();
  X.strokeStyle='rgba(255,225,180,.16)';X.lineWidth=lerp(w0,w1,u0)*0.35;X.beginPath();X.moveTo(p0[0],p0[1]-1);X.lineTo(p1[0],p1[1]-1);X.stroke();}};
 seg(bx,by,lerp(bx,wx,0.4),lerp(by,wy,0.5)+14,wx,wy,3,4.6);
 // ring where it meets the water
 X.strokeStyle='rgba(200,210,235,.25)';X.lineWidth=1.2;X.beginPath();X.ellipse(wx,wy+2,10+4*Math.sin(WK(4)*t),2.5,0,0,6.28);X.stroke();
 seg(wx,wy,lerp(wx,BOL.x,0.6),NQ-8,BOL.x+2,BOL.y-38,4.6,7);}
// ---------- near quay ----------
function nearPaint(q){
 // granite coping along the edge, then wet setts running toward us
 const r=rng(71);q.fillStyle='#14171d';q.fillRect(-20,NQ-6,W+40,H-NQ+10);
 for(let x=-20;x<W+20;){const w=90+r()*70;q.fillStyle=['#5b5f66','#52575e','#62666c'][(r()*3)|0];q.beginPath();q.roundRect(x+2,NQ-4,w-4,30,5);q.fill();q.fillStyle='rgba(255,255,255,.10)';q.fillRect(x+6,NQ-2,w-12,4);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x+2,NQ+22,w-4,4);x+=w;}
 {const VX=540,VY=NQ-620;const sc=y=>(y-VY)/(1920-VY);let y=NQ+26;for(let row=0;y<1960;row++){const hh=10+sc(y)*26;const off=(row%2)*0.5;
  for(let k=-30;k<30;k++){const w0=(k+off)*44,w1=(k+off+1)*44;const xa=VX+w0*sc(y)*1.4,xb=VX+w1*sc(y)*1.4,xc=VX+w1*sc(y+hh)*1.4,xd=VX+w0*sc(y+hh)*1.4;if(xb<-40||xa>W+40)continue;
   const v=0.85+r()*0.3;q.fillStyle=`rgb(${40*v|0},${44*v|0},${52*v|0})`;q.beginPath();q.moveTo(xa+1.5,y+1);q.lineTo(xb-1.5,y+1);q.lineTo(xc-1.5,y+hh-1);q.lineTo(xd+1.5,y+hh-1);q.closePath();q.fill();
   q.fillStyle=`rgba(160,175,210,${0.04+r()*0.06})`;q.fillRect(xa+3,y+2,Math.max(0,xb-xa-6),1.5);}
  y+=hh;}}
 // standing water sheen in the hollows (mirrors the sky)
 for(const [x,y,rx,ry] of [[140,1860,90,11]]){const g=q.createRadialGradient(x,y,2,x,y,rx);g.addColorStop(0,'rgba(80,92,120,.45)');g.addColorStop(1,'rgba(80,92,120,0)');q.save();q.translate(x,y);q.scale(1,ry/rx);q.translate(-x,-y);q.fillStyle=g;q.fillRect(x-rx,y-rx,rx*2,rx*2);q.restore();}
 // lobster pots stacked by the right edge, a coil of rope, a fish box
 const pot=(x,y,s)=>{q.save();q.translate(x,y);q.scale(s,s);q.fillStyle='#22302c';q.beginPath();q.moveTo(-38,-4);q.quadraticCurveTo(-38,-58,0,-60);q.quadraticCurveTo(38,-58,38,-4);q.fill();q.fillStyle='#6b5038';q.fillRect(-42,-10,84,10);q.fillStyle='rgba(255,220,170,.18)';q.fillRect(-42,-10,84,2.5);q.strokeStyle='#8a9a86';q.lineWidth=3.4;q.beginPath();q.moveTo(-38,-4);q.quadraticCurveTo(-38,-58,0,-60);q.quadraticCurveTo(38,-58,38,-4);q.stroke();
  q.beginPath();q.moveTo(-20,-6);q.quadraticCurveTo(-20,-52,0,-54);q.quadraticCurveTo(20,-52,20,-6);q.stroke();q.lineWidth=1;q.strokeStyle='rgba(140,160,140,.6)';for(let k=-30;k<=30;k+=8){q.beginPath();q.moveTo(k,-4);q.lineTo(k*0.9,-50+Math.abs(k)*0.5);q.stroke();}
  q.restore();};
 q.fillStyle='rgba(0,0,0,.5)';q.beginPath();q.ellipse(745,1786,120,16,0,0,6.28);q.fill();
 // lobster pots stacked into a Christmas tree (4-3-2-1), each row resting on the one below
 {const c=POTREE.x,b=POTREE.y,s=1.0,dx=82,dy=56;q.fillStyle='rgba(0,0,0,.5)';q.beginPath();q.ellipse(c+6,b+2,200,20,0,0,6.28);q.fill();
  [4,3,2,1].forEach((n,row)=>{for(let k=0;k<n;k++)pot(c+(k-(n-1)/2)*dx,b-row*dy,s);});}
 q.save();q.translate(-360,30);q.fillStyle='rgba(0,0,0,.45)';q.fillRect(554,1806,96,8);q.fillStyle='#1d4f6e';q.fillRect(550,1772,92,36);q.fillStyle='#163d55';q.fillRect(550,1772,92,7);q.fillStyle='rgba(0,0,0,.4)';q.fillRect(558,1784,22,8);q.fillRect(612,1784,22,8);q.restore();
 // bollard
 const {x,y}=BOL;q.fillStyle='rgba(0,0,0,.5)';q.beginPath();q.ellipse(x+8,y+4,40,10,0,0,6.28);q.fill();
 const bg=q.createLinearGradient(x-24,0,x+24,0);bg.addColorStop(0,'#1a1d22');bg.addColorStop(0.35,'#3c424b');bg.addColorStop(1,'#121418');q.fillStyle=bg;
 q.beginPath();q.moveTo(x-20,y);q.lineTo(x-16,y-44);q.quadraticCurveTo(x-30,y-50,x-26,y-62);q.quadraticCurveTo(x,y-74,x+26,y-62);q.quadraticCurveTo(x+30,y-50,x+16,y-44);q.lineTo(x+20,y);q.closePath();q.fill();
 q.fillStyle='rgba(200,210,235,.18)';q.beginPath();q.ellipse(x-6,y-64,12,3.5,0,0,6.28);q.fill();
 // the rope's loop round the bollard neck
 q.strokeStyle='#5a4a36';q.lineWidth=5;q.beginPath();q.ellipse(x,y-38,19,6,0,0,6.28);q.stroke();q.strokeStyle='rgba(255,230,190,.2)';q.lineWidth=1.5;q.beginPath();q.ellipse(x,y-39,19,6,0,Math.PI,6.28);q.stroke();}
// lamp post on the near quay: the lantern hangs from the bracket arm and swings with the gusts; warm pool on the wet setts
const POST={x:950,y:1830};
const POTREE={x:740,y:1772};
function lampPost(t){const {x,y}=POST;const G=gust(t);const a=0.05*G*Math.sin(WK(3)*t)+0.08*(G-0.55);
 const hx=x-74,hy=y-330;
 X.save();X.translate(hx,y-10);X.scale(1,0.3);const pl=X.createRadialGradient(0,0,10,0,0,260);pl.addColorStop(0,'rgba(255,190,110,.38)');pl.addColorStop(1,'rgba(255,190,110,0)');X.fillStyle=pl;X.fillRect(-260,-260,520,520);X.restore();
 // streaky reflection of the lantern in the wet setts
 X.save();X.globalCompositeOperation='lighter';for(let k=0;k<10;k++){const yy=y-150+k*14;X.fillStyle=`rgba(255,200,130,${0.16*(1-k/10)})`;X.fillRect(hx-6+Math.sin(k*2.3)*4,yy+150-40,12-k*0.6,6);}X.restore();
 X.fillStyle='rgba(0,0,0,.45)';X.beginPath();X.ellipse(x+6,y+4,24,6,0,0,6.28);X.fill();
 X.fillStyle='#1b1c20';X.fillRect(x-7,y-340,14,342);X.fillRect(x-14,y-10,28,12);X.fillRect(x-10,y-120,20,10);
 X.strokeStyle='#1b1c20';X.lineWidth=6;X.beginPath();X.moveTo(x,y-332);X.lineTo(x-84,y-332);X.stroke();X.lineWidth=3;X.beginPath();X.moveTo(x,y-300);X.quadraticCurveTo(x-34,y-302,x-56,y-330);X.stroke();
 X.save();X.translate(hx,hy);X.rotate(a);
 X.strokeStyle='#1b1c20';X.lineWidth=2.5;X.beginPath();X.moveTo(0,0);X.lineTo(0,14);X.stroke();
 X.fillStyle='#1b1c20';X.beginPath();X.moveTo(-18,28);X.lineTo(18,28);X.lineTo(10,14);X.lineTo(-10,14);X.fill();
 const fl=0.9+0.1*Math.sin(WK(61)*t);X.fillStyle=`rgba(255,${205+20*fl|0},140,1)`;X.beginPath();X.roundRect(-13,29,26,38,4);X.fill();X.fillStyle='#fff3d0';X.beginPath();X.ellipse(0,49,3.2,6.5*fl,0,0,6.28);X.fill();
 X.strokeStyle='#1b1c20';X.lineWidth=3;X.strokeRect(-13,29,26,38);X.lineWidth=1.2;X.beginPath();X.moveTo(-6,29);X.lineTo(-6,67);X.moveTo(6,29);X.lineTo(6,67);X.stroke();X.fillRect(-16,66,32,5);  // thin glazing bars (a thick centre bar read as a pause icon)
 const gl=X.createRadialGradient(0,48,3,0,48,130);gl.addColorStop(0,'rgba(255,200,120,.45)');gl.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=gl;X.fillRect(-130,-82,260,260);
 X.restore();}
// pub sign swinging on its bracket
function pubSign(t){const S0=window.SIGN;if(!S0)return;const G=gust(t);const a=0.12*G*Math.sin(WK(3)*t+0.8)+0.1*(G-0.55);
 X.strokeStyle='#15181e';X.lineWidth=2.5;X.beginPath();X.moveTo(S0.x+12,S0.y);X.lineTo(S0.x-14,S0.y);X.stroke();
 X.save();X.translate(S0.x-2,S0.y);X.rotate(a);X.strokeStyle='#15181e';X.lineWidth=1;X.beginPath();X.moveTo(-7,0);X.lineTo(-7,5);X.moveTo(7,0);X.lineTo(7,5);X.stroke();
 X.fillStyle='#2a3a52';X.beginPath();X.roundRect(-11,5,22,24,3);X.fill();X.strokeStyle='#d9b36a';X.lineWidth=1.4;X.beginPath();X.roundRect(-11,5,22,24,3);X.stroke();
 // a little gold anchor
 X.beginPath();X.moveTo(0,10);X.lineTo(0,24);X.moveTo(-4,13);X.lineTo(4,13);X.moveTo(-6,20);X.quadraticCurveTo(-5,25,0,25);X.quadraticCurveTo(5,25,6,20);X.stroke();X.beginPath();X.arc(0,9,1.6,0,6.28);X.stroke();X.restore();}
// harbour light: green, flashes 2 s on / 2 s off (5 cycles per loop)
const hlAt=t=>{const p=((t/4)%1);return p<0.5?clamp(p/0.05,0,1)*clamp((0.5-p)/0.05,0,1):0;};
function harbourLight(t){const a=hlAt(t);const {x,y}=window.HL;X.fillStyle=`rgba(${60+a*120|0},${90+a*165|0},${80+a*90|0},1)`;X.fillRect(x-5,y-6,10,11);
 if(a>0.01){X.save();X.globalCompositeOperation='lighter';const g=X.createRadialGradient(x,y,1,x,y,60);g.addColorStop(0,`rgba(140,255,180,${0.75*a})`);g.addColorStop(1,'rgba(140,255,180,0)');X.fillStyle=g;X.fillRect(x-60,y-60,120,120);X.restore();}}
// the harbourmaster's upstairs light comes on at 8.4 s: a lamp, a figure's shoulder at the glass, light on the sill
function harbourmaster(t){const w=window.HMW;const a=clamp((t-T_LIGHT)/0.25,0,1)*clamp((LOOP-0.6-t)/0.5,0,1);if(a<=0)return;
 X.save();X.globalAlpha=a;X.beginPath();X.rect(w.x,w.y,w.w,w.h);X.clip();const g=X.createLinearGradient(0,w.y,0,w.y+w.h);g.addColorStop(0,'#ffd696');g.addColorStop(1,'#e8914f');X.fillStyle=g;X.fillRect(w.x,w.y,w.w,w.h);
 X.fillStyle='#fff3d0';X.beginPath();X.moveTo(w.x+4,w.y+w.h*0.6);X.lineTo(w.x+13,w.y+w.h*0.6);X.lineTo(w.x+11,w.y+w.h*0.44);X.lineTo(w.x+6,w.y+w.h*0.44);X.fill();
 // someone at the window looking out at the boats: head + shoulders in the right half, lit from the lamp
 const ap=clamp((t-T_LIGHT-0.9)/1.2,0,1);if(ap>0){X.globalAlpha=a*ap;X.fillStyle='#3a2c2a';X.beginPath();X.arc(w.x+w.w*0.68,w.y+w.h*0.5,4.6,0,6.28);X.fill();X.fillStyle='#d9a07a';X.beginPath();X.arc(w.x+w.w*0.68-1.6,w.y+w.h*0.52,3.2,0,6.28);X.fill();
  {const wv=clamp((t-9.6)/0.25,0,1)*clamp((11.6-t)/0.3,0,1);if(wv>0){const hx=w.x+w.w*0.68-11+Math.sin((t-9.6)*12)*2.5,hy=w.y+w.h*0.38;X.strokeStyle='#2f4a6a';X.lineWidth=3;X.beginPath();X.moveTo(w.x+w.w*0.68-6,w.y+w.h*0.72);X.lineTo(hx,hy+3);X.stroke();X.fillStyle='#e2ab84';X.beginPath();X.arc(hx,hy,2.4,0,6.28);X.fill();}}   // she waves when the boat is in
  X.fillStyle='#2f4a6a';X.beginPath();X.moveTo(w.x+w.w*0.68-9,w.y+w.h);X.quadraticCurveTo(w.x+w.w*0.68-8,w.y+w.h*0.64,w.x+w.w*0.68,w.y+w.h*0.63);X.quadraticCurveTo(w.x+w.w*0.68+8,w.y+w.h*0.64,w.x+w.w*0.68+9,w.y+w.h);X.fill();}
 X.restore();X.save();X.globalAlpha=a;X.strokeStyle='#e8e2d6';X.lineWidth=2;X.beginPath();X.moveTo(w.x,w.y+w.h/2);X.lineTo(w.x+w.w,w.y+w.h/2);X.moveTo(w.x+w.w/2,w.y);X.lineTo(w.x+w.w/2,w.y+w.h);X.stroke();
 const gl=X.createRadialGradient(w.x+w.w/2,w.y+w.h/2,2,w.x+w.w/2,w.y+w.h/2,55);gl.addColorStop(0,'rgba(255,190,110,.25)');gl.addColorStop(1,'rgba(255,190,110,0)');X.fillStyle=gl;X.fillRect(w.x-40,w.y-40,w.w+80,w.h+80);X.restore();}
function glowWin(t){X.save();X.globalCompositeOperation='lighter';for(const [x,y,w,h,c,a0] of LITW){const fl=0.9+0.06*Math.sin(WK(31)*t+x)+0.04*Math.sin(WK(57)*t+y);const g=X.createRadialGradient(x+w/2,y+h/2,2,x+w/2,y+h/2,Math.max(w,h)*1.3);g.addColorStop(0,`rgba(255,170,90,${0.16*fl*a0})`);g.addColorStop(1,'rgba(255,170,90,0)');X.fillStyle=g;X.fillRect(x-w,y-h,w*3,h*3);}X.restore();}
function smoke(t){for(const [cx,cy] of CHIM){for(let i=0;i<22;i++){const p=((t/2.5+i/22)%1);const G=gust(t-p*2);const sx=cx-p*(120+60*G)+Math.sin(p*7+i*0.9)*20*p,sy=cy-p*150+p*p*50;const rr=(10+p*70)*(0.7+0.5*Math.abs(Math.sin(i*1.9)));
 const g=X.createRadialGradient(sx,sy,0,sx,sy,rr);g.addColorStop(0,`rgba(160,160,172,${(1-p)*0.10})`);g.addColorStop(1,'rgba(165,165,175,0)');X.fillStyle=g;X.fillRect(sx-rr,sy-rr,rr*2,rr*2);}}}
function scud(t){for(let i=0;i<7;i++){const r=rng(i+60);const y=160+r()*480,rx=180+r()*240,ry=26+r()*34,span=W+rx*2+300;const x=((r()*span-t*span/LOOP*(1+(i%2)))%span+span)%span-rx-150;
 X.save();X.filter='blur(18px)';X.fillStyle=`rgba(${60+i*4},${64+i*4},${80+i*4},.42)`;X.beginPath();X.ellipse(x,y,rx,ry,0,0,6.28);X.fill();X.restore();}}
// lightning: bolt behind the hill on the right (ends at the hill line, well below the caption); sky lights up
function skyLightning(t){const {f,bolt}=flashAt(t);if(f<=0.002)return;
 X.save();X.globalCompositeOperation='lighter';X.fillStyle=`rgba(110,125,175,${f*0.9})`;X.fillRect(-100,-100,W+200,GQ+100);X.restore();
 if(bolt&&!(bolt.d>0.08&&bolt.d<0.16)){const r=rng(bolt.seed|0);let x=bolt.bx,y=420;const pts=[[x,y]];while(y<700){y=Math.min(700,y+14+r()*24);x+=(r()-0.5)*40+(r()<0.15?(r()-0.5)*50:0);pts.push([x,y]);}
  const br=[];for(let i=2;i<pts.length-3;i+=3){if(r()<0.6){let bx=pts[i][0],by=pts[i][1];const b=[[bx,by]];for(let k=0;k<3;k++){by+=22+r()*22;bx+=(r()-0.3)*50*(r()<0.5?-1:1);b.push([bx,Math.min(by,690)]);}br.push(b);}}
  const al=(1-bolt.d/0.32);X.save();X.globalCompositeOperation='lighter';X.lineCap='round';X.lineJoin='round';
  // fade the bolt in from the cloud base so it never starts as a hard tip
  const fg=X.createLinearGradient(0,420,0,500);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(1,'rgba(0,0,0,1)');
  for(const [lw,col] of [[12,`rgba(140,160,255,${0.14*al})`],[5,`rgba(190,205,255,${0.4*al})`],[1.8,`rgba(255,255,255,${0.95*al})`]]){X.strokeStyle=col;X.lineWidth=lw;
   X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();for(const b of br){X.lineWidth=lw*0.55;X.beginPath();b.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();X.lineWidth=lw;}}
  X.restore();}}
const RR=rng(77);const DR=[...Array(760)].map(()=>({x:RR(),y:RR(),z:RR()}));
function rain(t,front){for(const d of DR){const isF=d.z>0.93;if(isF!==front)continue;const n=d.z<0.5?13:(d.z<0.85?17:22);const span=H+200;
 const y=((d.y*span+t*span*n/LOOP)%span)-100;const x=((d.x*(W+500)-(y+100)*0.28)%(W+500)+W+500)%(W+500)-250;
 const len=front?60:14+d.z*30,a=front?0.26:0.11+d.z*0.2;X.strokeStyle=`rgba(205,215,235,${a})`;X.lineWidth=front?2.4:0.9+d.z;X.beginPath();X.moveTo(x,y);X.lineTo(x+len*0.28,y-len);X.stroke();}}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function grade(t){const {f}=flashAt(t);if(f>0.002){X.fillStyle=`rgba(180,195,255,${f*0.3})`;X.fillRect(0,0,W,H);}
 const v=X.createRadialGradient(W/2,H*0.5,H*0.3,W/2,H*0.5,H*0.85);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(4,6,14,.6)');X.fillStyle=v;X.fillRect(0,0,W,H);
 const q=rng(((t*30)|0)+9);X.globalAlpha=0.04;for(let i=0;i<1500;i++){X.fillStyle=q()>0.5?'#fff':'#000';X.fillRect(q()*W,q()*H,2,2);}X.globalAlpha=1;}
function capDraw(L,x,y,a){X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';X.font="italic 500 76px Corm, serif";X.shadowColor='rgba(255,220,170,.5)';X.shadowBlur=28;X.fillStyle='#fbf6ee';
 for(let k=0;k<2;k++){X.fillText(L[0],x,y);X.fillText(L[1],x,y+88);X.shadowBlur=0;}X.restore();}
function caption(t){const a=Math.min(1,0.45+t/1.0)*Math.max(0,Math.min(1,(5.6-t)/1.0));if(a>0)capDraw(['one boat still out','on christmas night'],540+t*5,250,a);
 const b=clamp((t-9.9)/0.9,0,1);if(b>0)capDraw(['the last boat made it in.','now let it storm'],540+(t-9.9)*4,250,b);}
function buildStatic(){const SS=S*1.1;const mk=f=>{const [c,q]=off(1584,2816);q.scale(SS,SS);f(q);return c;};
 SKY=mk(skyPaint);CL=mk(cloudPaint);FAR=mk(farPaint);WAT=mk(waterPaint);NEAR=mk(nearPaint);}
window.draw=function(t){if(!STATIC_OK){buildStatic();STATIC_OK=true;}
 const tc=t-(window.TOFF||0);const z=1.1+0.03*(1-Math.cos(WK(1)*t))/2,Fx=540+14*Math.sin(WK(1)*t),Fy=1200;const ox=S*(Fx-Fx*z),oy=S*(Fy-Fy*z);
 const L=()=>X.setTransform(z/1.1,0,0,z/1.1,ox,oy),A=()=>X.setTransform(S*z,0,0,S*z,ox,oy);
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,1440,2560);L();X.drawImage(SKY,0,0);X.drawImage(CL,0,0);
 A();{const {f}=flashAt(t);if(f>0.002){X.save();X.globalAlpha=Math.min(1,f*4);X.globalCompositeOperation='lighter';L();X.drawImage(CL,0,0);X.restore();A();}}
 scud(t);skyLightning(t);smoke(t);
 L();X.drawImage(FAR,0,0);
 {const {f}=flashAt(t);if(f>0.002){X.save();X.globalAlpha=Math.min(1,f*2.2);X.globalCompositeOperation='lighter';X.drawImage(FAR,0,0);X.restore();}}  // flash lights only the hill + houses (a rect left a seam across the sky)
 A();
 glowWin(t);harbourmaster(t);harbourLight(t);eaveLights(t);pubSign(t);
 L();X.drawImage(WAT,0,0);
 A();reflections(t);waterAnim(t);
 lastBoatMove(t);for(const b of BOATS){boatReflection(b,t);boatBulbRefl(b,t);}wake(t);for(const b of BOATS){boatShape(b,t,false);boatLights(b,t);boatBulbs(b,t);}
 rain(t,false);
 L();X.drawImage(NEAR,0,0);
 A();rope(t);potTree(t);lampPost(t);rain(t,true);
 X.setTransform(S,0,0,S,0,0);grade(t);caption(tc);};

// ---------- Christmas lights ----------
const BC=['255,214,140','255,120,110','140,220,150','255,200,90','150,190,255'];
function bulb(x,y,c,tw,rad,sz){sz=sz||1;const g=X.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,`rgba(${c},${0.55*tw})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(x-rad,y-rad,rad*2,rad*2);
 X.fillStyle=`rgba(${c},${0.75+0.25*tw})`;X.beginPath();X.ellipse(x,y,2.3*sz,3.2*sz,0,0,6.28);X.fill();X.fillStyle='rgba(255,255,255,.7)';X.beginPath();X.arc(x-0.6*sz,y-1*sz,0.9*sz,0,6.28);X.fill();}
function string(t,pts,seed,rad,every,sz,lw){const r=rng(seed);X.strokeStyle='rgba(16,14,14,.9)';X.lineWidth=lw||1.3;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();
 pts.forEach((p,i)=>{const c=BC[(r()*BC.length)|0],k=1+((r()*3)|0),ph=r()*6.28;if(i%every)return;bulb(p[0],p[1]+2.5*(sz||1),c,0.72+0.28*Math.sin(WK(k)*t+ph),rad,sz);});}
// boat dressed overall: bulbs along both stays from the masthead (local boat coords, so they bob and roll with it)
const STAYS=[[[-6,-124],[90,-36]],[[-6,-124],[-96,-22]]];
function stayPts(){const P=[];for(const [a,b] of STAYS){for(let i=1;i<=11;i++){const u=i/12;P.push([lerp(a[0],b[0],u),lerp(a[1],b[1],u)+Math.sin(u*Math.PI)*3]);}}return P;}
function boatBulbs(b,t){const {bob,rot}=boatPose(b,t);X.save();X.translate(b.x,b.y+bob);X.rotate(rot);X.scale(b.s*b.dir,b.s);
 const P=stayPts(),r=rng(5+((b.seed||b.x)|0));P.forEach((p,i)=>{const c=BC[(r()*BC.length)|0],k=1+((r()*3)|0),ph=r()*6.28;bulb(p[0],p[1]+2,c,0.75+0.25*Math.sin(WK(k)*t+ph),9/Math.sqrt(b.s),0.75/Math.sqrt(b.s));});X.restore();}
function boatBulbRefl(b,t){const {bob,rot}=boatPose(b,t);const P=stayPts(),r=rng(5+((b.seed||b.x)|0));const yw=b.y+bob+14*b.s,cr=Math.cos(rot),sr=Math.sin(rot);
 X.save();X.globalCompositeOperation='lighter';
 P.forEach((p,i)=>{const c=BC[(r()*BC.length)|0];r();r();const lx=p[0]*b.s*b.dir,ly=p[1]*b.s;const wx=b.x+lx*cr-ly*sr,wy=b.y+bob+lx*sr+ly*cr;const ry=2*yw-wy;
  const wob=Math.sin(WK(3)*t+ry*0.07)*(2+(ry-yw)*0.03);for(let k=0;k<3;k++){X.fillStyle=`rgba(${c},${0.16-k*0.045})`;X.fillRect(wx-3+wob+k*1.5,ry+k*5*b.s,6,3*b.s);}});
 X.restore();}
// fairy lights under the terrace eaves (sagging between hooks)
function eaveLights(t){TERR.forEach((o,i)=>{if(o.x+o.w<-10)return;const x0=Math.max(o.x+6,-10),x1=o.x+o.w-6,y=GQ-o.h+8,n=Math.round((x1-x0)/6);const pts=[];
 for(let k=0;k<=n;k++){const u=k/n,s2=(u*3)%1;pts.push([lerp(x0,x1,u),y+Math.sin(s2*Math.PI)*6]);}string(t,pts,20+i,9,3,0.7,1);});}
// lights wound zig-zag over the lobster-pot tree + a star on the top pot
function potTree(t){const c=POTREE.x,b=POTREE.y,dy=56;const pts=[];
 const rows=[[-150,b-6],[150,b-28],[-114,b-dy-10],[114,b-dy-32],[-78,b-2*dy-12],[78,b-2*dy-36],[-38,b-3*dy-16],[33,b-3*dy-42]];
 for(let k=rows.length-1;k>0;k--){const [x0,y0]=rows[k],[x1,y1]=rows[k-1];for(let i=0;i<14;i++){const u=i/14;pts.push([c+lerp(x0,x1,u),lerp(y0,y1,u)+Math.sin(u*Math.PI)*8]);}}
 // warm pool on the wet setts
 const pg=X.createRadialGradient(c,b,4,c,b,190);pg.addColorStop(0,'rgba(255,200,130,.20)');pg.addColorStop(1,'rgba(255,200,130,0)');X.save();X.translate(c,b);X.scale(1,0.28);X.translate(-c,-b);X.fillStyle=pg;X.fillRect(c-190,b-190,380,380);X.restore();
 string(t,pts,77,18,2,1.4,1.7);
 // star: five points, sitting on the top pot's crown, soft glow
 const sx=c,sy=b-3*dy-70,tw=0.85+0.15*Math.sin(WK(2)*t);const g=X.createRadialGradient(sx,sy,0,sx,sy,48);g.addColorStop(0,`rgba(255,220,140,${0.45*tw})`);g.addColorStop(1,'rgba(255,220,140,0)');X.fillStyle=g;X.fillRect(sx-48,sy-48,96,96);
 X.fillStyle='#ffd77a';X.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?7:17;X.lineTo(sx+Math.cos(a)*rr,sy+Math.sin(a)*rr);}X.closePath();X.fill();
 X.fillStyle='rgba(255,250,220,.8)';X.beginPath();X.arc(sx-2,sy-2,3,0,6.28);X.fill();
 X.strokeStyle='#3a3020';X.lineWidth=2;X.beginPath();X.moveTo(sx,sy+15);X.lineTo(sx,sy+22);X.stroke();}
let STATIC_OK=false;
draw(0);
