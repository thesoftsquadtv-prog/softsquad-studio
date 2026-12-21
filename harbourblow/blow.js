// ===== harbourblow/ — Soft Ambience "snowed in at the harbour. nobody's going out tonight" (22 Dec):
// xmasharbour/ (fishing harbour, boats dressed in Christmas bulbs, lobster-pot tree, terrace with eave lights) in a BLIZZARD.
// THUNDERSNOW: lightning kept (bolt 0.45 s behind the hill, sheet 12.3 s) but no rain/rain rings; the flash lights the snow veils. Snow on everything: front-on terrace roofs fully white with one continuous
// eave lip, chimney stacks redrawn over the snow with capped tops + pots, sills, doorsteps, the far quay road, breakwater + harbour
// light, a snowy hill behind; boats with snow on wheelhouse roofs, foredeck gear and net drums; the near quay buried (coping capped,
// soft drifts, warm pools from the lamp + pot tree), a cap on every lobster pot, the bollard, the fish box, the lamp. Wind-driven
// snow right->left in 3 depths (flakes warm near lights), veils + gust wash, haze over the far side, spindrift, smoke torn left.
// Every motion in whole WK cycles -> 20 s seamless.
window.CAP=['thundersnow over the harbour.','nobody\u2019s going out tonight'];
function wind(t){return 0.6+0.4*Math.sin(WK(1)*t-1.2)+0.18*Math.sin(WK(3)*t+0.4);}
function ell(q,x,y,rx,ry){q.beginPath();q.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),0,0,6.28);}

// hazy snow sky
skyPaint=function(q){const g=q.createLinearGradient(0,0,0,HZ+20);g.addColorStop(0,'#141a28');g.addColorStop(0.45,'#252d3f');g.addColorStop(0.85,'#3c4457');g.addColorStop(1,'#4f586b');q.fillStyle=g;q.fillRect(0,0,W,HZ+40);};
// snowy hills behind the town
hillPaint=function(q){const r=rng(14);
 const P1=new Path2D();P1.moveTo(0,700);for(let x=0;x<=W;x+=20)P1.lineTo(x,640+Math.sin(x*0.006+1)*36+Math.sin(x*0.019)*10);P1.lineTo(W,GQ);P1.lineTo(0,GQ);P1.closePath();
 let g=q.createLinearGradient(0,600,0,GQ);g.addColorStop(0,'#6d7689');g.addColorStop(1,'#535c70');q.fillStyle=g;q.fill(P1);
 const P2=new Path2D();P2.moveTo(0,760);for(let x=0;x<=W;x+=20)P2.lineTo(x,730+Math.sin(x*0.009+3)*22+Math.sin(x*0.03)*6);P2.lineTo(W,GQ);P2.lineTo(0,GQ);P2.closePath();
 g=q.createLinearGradient(0,700,0,GQ);g.addColorStop(0,'#8a93a6');g.addColorStop(1,'#646d81');q.fillStyle=g;q.fill(P2);
 q.save();q.clip(P2);q.filter='blur(10px)';for(let i=0;i<14;i++){const x=r()*W,y=740+r()*120;q.fillStyle='rgba(200,208,224,.18)';ell(q,x,y,80+r()*120,10+r()*10);q.fill();}q.filter='none';
q.restore();};
function snowCapQ(q,x0,y0,x1,y1,th,seed){const r=rng(seed);q.fillStyle='#dde3ee';q.beginPath();q.moveTo(x0-1,y0+1);const n=8;for(let i=0;i<=n;i++){const u=i/n;q.lineTo(lerp(x0,x1,u),lerp(y0,y1,u)-th*(0.55+0.45*Math.sin(u*Math.PI))-r()*th*0.25);}q.lineTo(x1+1,y1+1);q.closePath();q.fill();
 q.fillStyle='rgba(120,132,160,.35)';q.fillRect(Math.min(x0,x1),Math.max(y0,y1),Math.abs(x1-x0),1.5);}
const _farPaint=farPaint;
farPaint=function(q){_farPaint(q);const r=rng(301);
 TERR.forEach((o,i)=>{const {x,w,h}=o,top=GQ-h;
  // roof under snow: opaque, bright at the top, a cooler blue toward the eave; one continuous eave lip
  let P;if(o.roof==='side')P=[[x-4,top+2],[x+8,top-58],[x+w-8,top-58],[x+w+4,top+2]];else P=[[x-8,top+4],[x+w/2,top-86],[x+w+8,top+4]];
  const y0=Math.min(...P.map(p=>p[1]));const g=q.createLinearGradient(0,y0,0,top+4);g.addColorStop(0,'#e4e9f2');g.addColorStop(1,'#bcc5d7');q.fillStyle=g;q.beginPath();P.forEach((p,k)=>k?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();q.fill();
  q.save();q.beginPath();P.forEach((p,k)=>k?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();q.clip();q.filter='blur(4px)';for(let k=0;k<6;k++){q.fillStyle='rgba(150,162,190,.18)';ell(q,x+r()*w,top-10-r()*40,20+r()*30,4+r()*4);q.fill();}q.filter='none';q.restore();
  // eave lip: one band with a soft irregular lower edge, light outline
  const ex0=P[0][0]-2,ex1=P[P.length-1][0]+2,ey=P[0][1];q.fillStyle='#e8edf5';q.beginPath();q.moveTo(ex0,ey-5);q.lineTo(ex1,ey-5);for(let k=0;k<=14;k++){const u=1-k/14;q.lineTo(lerp(ex0,ex1,u),ey+3+Math.abs(Math.sin(u*17+i))*3.5);}q.closePath();q.fill();
  q.strokeStyle='rgba(160,172,198,.7)';q.lineWidth=1.2;q.beginPath();for(let k=0;k<=14;k++){const u=k/14;const yy=ey+3+Math.abs(Math.sin(u*17+i))*3.5;k?q.lineTo(lerp(ex0,ex1,u),yy):q.moveTo(lerp(ex0,ex1,u),yy);}q.stroke();
  if(o.roof!=='side'){q.strokeStyle='#d9d1c1';q.lineWidth=4;q.beginPath();q.moveTo(x-8,top+4);q.lineTo(x+w/2,top-86);q.lineTo(x+w+8,top+4);q.stroke();snowCapQ(q,x-8,top+2,x+w/2,top-88,5,i+1);snowCapQ(q,x+w/2,top-88,x+w+8,top+2,5,i+11);}
  else{q.fillStyle='#eef2f8';q.beginPath();q.moveTo(x+6,top-58);q.quadraticCurveTo(x+w/2,top-68,x+w-6,top-58);q.closePath();q.fill();}
  // chimney stack redrawn over the snow, capped
  const cx=x+w*o.chim,ry=o.roof==='side'?top-58:top-86*(1-Math.abs(o.chim-0.5)*2);
  q.fillStyle=shade(o.wall,0.55);q.fillRect(cx-14,ry-46,28,48);q.fillStyle='#2a2e35';q.fillRect(cx-17,ry-50,34,6);
  q.fillStyle='#7a4a36';q.fillRect(cx-11,ry-62,8,13);q.fillRect(cx+3,ry-60,8,11);
  q.fillStyle='#dfe5ef';q.beginPath();q.moveTo(cx-22,ry+4);q.quadraticCurveTo(cx-14,ry-6,cx,ry-4);q.quadraticCurveTo(cx+14,ry-6,cx+22,ry+4);q.closePath();q.fill();
  snowCapQ(q,cx-18,ry-50,cx+18,ry-50,5,i+40);snowCapQ(q,cx-12,ry-62,cx-2,ry-62,3,i+50);snowCapQ(q,cx+2,ry-60,cx+12,ry-60,3,i+60);
  if(o.hm)snowCapQ(q,x+15,GQ-112,x+w-15,GQ-112,3,97);
  // sills + doorsteps
  const rows=o.win.length,fh=(h-30)/rows;o.win.forEach((row,ri)=>{const cw=w/row.length;row.forEach((k,ci)=>{const wx=x+ci*cw+cw/2-15,wy=top+16+ri*fh+(fh-46)/2;
   if(k==='door'){q.fillStyle='#d6dce8';q.beginPath();q.moveTo(wx-9,GQ+1);q.quadraticCurveTo(wx+15,GQ-8,wx+40,GQ+1);q.closePath();q.fill();return;}
   if(k==='P'){if(ci===0){snowCapQ(q,x+6,GQ-20,x+w*2/3,GQ-20,4,i+70);snowCapQ(q,x+4,GQ-94,x+w*2/3,GQ-94,4,i+71);}return;}
   snowCapQ(q,wx-3,wy+45,wx+33,wy+45,4,i*10+ri*3+ci+80);});});});
 // breakwater top + the harbour light's roof
 q.fillStyle='#cfd6e3';q.beginPath();q.moveTo(810,GQ-6);q.lineTo(W+20,GQ-14);q.lineTo(W+20,GQ-20);for(let x=W+20;x>=810;x-=20)q.lineTo(x,lerp(GQ-6,GQ-14,(x-810)/(W-790))-6-Math.abs(Math.sin(x*0.07))*3);q.closePath();q.fill();
 snowCapQ(q,960-14,GQ-92,960+14,GQ-92,4,91);q.fillStyle='#dfe5ef';q.beginPath();q.moveTo(960-12,GQ-108);q.lineTo(960,GQ-121);q.lineTo(960+12,GQ-108);q.closePath();q.fill();
 // far quay road under snow + a lip along the quay wall, then the window pools again (normal blend so they read on white)
 q.fillStyle='#bfc7d6';q.fillRect(-20,GQ,830,8);q.fillStyle='#d3d9e5';q.beginPath();q.moveTo(-20,GQ+8);for(let x=-20;x<=810;x+=15)q.lineTo(x,GQ+9+Math.abs(Math.sin(x*0.11))*2.5);q.lineTo(810,GQ+4);q.lineTo(-20,GQ+4);q.closePath();q.fill();
 for(const [x,y,w,h] of LITW){if(y<GQ-100)continue;const pg=q.createRadialGradient(x+w/2,GQ+3,1,x+w/2,GQ+3,w*1.3);pg.addColorStop(0,'rgba(255,184,110,.45)');pg.addColorStop(1,'rgba(255,184,110,0)');q.fillStyle=pg;q.fillRect(x-w,GQ-4,w*3,14);}};
// harbour water: wind ripples only (no rain rings)
waterAnim=function(t){const r=rng(31);for(let i=0;i<150;i++){const y=HZ+4+Math.pow(r(),1.5)*(NQ-HZ-4),k=(y-HZ)/(NQ-HZ);const x0=r()*W,ph=r()*6.28,sp=1+(i%3);
 const x=((x0-t*W/LOOP*sp*0.12)%W+W)%W;const a=Math.max(0,Math.sin(WK(2+(i%4))*t+ph));X.fillStyle=`rgba(140,155,185,${0.13*a*(1-k*0.4)})`;X.fillRect(x,y,8+k*70,1+k*2.5);}};
// snow on the boats (wheelhouse roof, net drum, fish boxes, a little along the sheer at the bow)
function boatSnow(b,t){const {bob,rot}=boatPose(b,t);X.save();X.translate(b.x,b.y+bob);X.rotate(rot);X.scale(b.s*b.dir,b.s);
 const cap=(x0,x1,y,th)=>{X.fillStyle='#e6ebf3';X.beginPath();X.moveTo(x0-1,y+1);X.quadraticCurveTo(x0+1,y-th,(x0+x1)/2,y-th*1.15);X.quadraticCurveTo(x1-1,y-th,x1+1,y+1);X.closePath();X.fill();};
 cap(-67,-11,-66,6);cap(13,39,-39,4);cap(40,56,-38,4);cap(56,70,-40,4);
 X.fillStyle='rgba(234,239,246,.95)';X.beginPath();X.moveTo(-100,-20);X.quadraticCurveTo(0,-14,96,-34);for(let k=12;k>=0;k--){const u=k/12,x=lerp(-100,96,u),y=(1-u)*(1-u)*-20+2*u*(1-u)*-14+u*u*-34;X.lineTo(x,y-2.5-Math.abs(Math.sin(k*2.1))*2.2);}X.closePath();X.fill();
 X.restore();}
// near quay buried in snow
function snowGround(q){const r=rng(402);
 // coping: snow on top of the granite edge, overhanging a touch toward the water
 q.fillStyle='#d4dae6';q.beginPath();q.moveTo(-20,NQ+4);for(let x=-20;x<=W+20;x+=12)q.lineTo(x,NQ-8-Math.abs(Math.sin(x*0.05))*3);q.lineTo(W+20,NQ+4);for(let x=W+20;x>=-20;x-=12)q.lineTo(x,NQ+2+Math.abs(Math.sin(x*0.13))*3);q.closePath();q.fill();
 q.strokeStyle='rgba(110,122,150,.45)';q.lineWidth=1.5;q.beginPath();for(let x=-20;x<=W+20;x+=12){const y=NQ+2+Math.abs(Math.sin(x*0.13))*3;x>-20?q.lineTo(x,y):q.moveTo(x,y);}q.stroke();
 const G0=new Path2D();G0.rect(-20,NQ+24,W+40,H-NQ);const g=q.createLinearGradient(0,NQ+20,0,H);g.addColorStop(0,'#9ea9be');g.addColorStop(0.25,'#b9c2d4');g.addColorStop(1,'#a7b1c6');q.fillStyle=g;q.fill(G0);
 q.fillStyle='rgba(80,90,115,.35)';q.fillRect(-20,NQ+22,W+40,5);
 q.save();q.clip(G0);q.filter='blur(16px)';for(let i=0;i<22;i++){const y=NQ+40+Math.pow(r(),0.8)*(H-NQ-40),k=(y-NQ)/(H-NQ),x=r()*W,rx=(80+r()*180)*(0.6+k),ry=rx*(0.15+0.07*r());
  q.fillStyle=`rgba(232,238,248,${0.22+0.12*r()})`;ell(q,x,y-ry*0.5,rx,ry);q.fill();q.fillStyle=`rgba(70,82,112,${0.10+0.08*r()})`;ell(q,x+rx*0.2,y+ry*0.6,rx*0.9,ry*0.7);q.fill();}q.filter='none';
 // a few sett edges still showing where the wind scoured it, near the coping
 for(let i=0;i<10;i++){const x=r()*W,y=NQ+34+r()*30;q.fillStyle='rgba(60,66,80,.25)';ell(q,x,y,10+r()*16,1.6);q.fill();}
 q.restore();}
function potCap(q){q.fillStyle='#e4e9f2';q.beginPath();q.moveTo(-31,-40);q.quadraticCurveTo(-30,-63,0,-66);q.quadraticCurveTo(30,-63,31,-40);q.quadraticCurveTo(14,-50,0,-49);q.quadraticCurveTo(-16,-50,-31,-40);q.closePath();q.fill();
 q.fillStyle='rgba(150,160,185,.4)';q.beginPath();q.moveTo(-28,-44);q.quadraticCurveTo(0,-54,28,-44);q.quadraticCurveTo(0,-50,-28,-44);q.fill();
 q.fillStyle='#dfe5ef';q.beginPath();q.moveTo(-44,-9);q.quadraticCurveTo(-41,-14,-36,-12);q.lineTo(-36,-9);q.closePath();q.fill();q.beginPath();q.moveTo(44,-9);q.quadraticCurveTo(41,-14,36,-12);q.lineTo(36,-9);q.closePath();q.fill();}
const _nearPaint=nearPaint;
nearPaint=function(q){_nearPaint(q);
 {const px=POST.x-74,py=POST.y-4;q.save();q.translate(px,py);q.scale(1,0.3);const pl=q.createRadialGradient(0,0,8,0,0,250);pl.addColorStop(0,'rgba(255,186,112,.42)');pl.addColorStop(1,'rgba(255,186,112,0)');q.fillStyle=pl;q.fillRect(-250,-250,500,500);q.restore();}
 // fish box + bollard caps, drift banked against the bollard and pot tree
 const {x,y}=BOL;q.fillStyle='#e4e9f2';q.beginPath();q.moveTo(x-27,y-62);q.quadraticCurveTo(x-24,y-78,x,y-80);q.quadraticCurveTo(x+24,y-78,x+27,y-62);q.quadraticCurveTo(x,y-70,x-27,y-62);q.closePath();q.fill();
 q.fillStyle='#d3d9e6';q.beginPath();q.moveTo(x-46,y+6);q.quadraticCurveTo(x-24,y-12,x-18,y-8);q.lineTo(x+18,y-8);q.quadraticCurveTo(x+30,y-12,x+50,y+6);q.closePath();q.fill();
 const c=POTREE.x,b=POTREE.y;q.fillStyle='#d3d9e6';q.beginPath();q.moveTo(c-210,b+12);q.quadraticCurveTo(c-170,b-14,c-150,b-6);q.lineTo(c+150,b-6);q.quadraticCurveTo(c+176,b-16,c+214,b+12);q.closePath();q.fill();};
const _lampPost=lampPost;
lampPost=function(t){_lampPost(t);const {x,y}=POST;const G=gust(t);const a=0.05*G*Math.sin(WK(3)*t)+0.08*(G-0.55);
 X.fillStyle='#e6ebf4';X.beginPath();X.moveTo(x-86,y-335);X.quadraticCurveTo(x-44,y-344,x+2,y-336);X.lineTo(x+2,y-334);X.lineTo(x-86,y-334);X.closePath();X.fill();
 X.beginPath();X.ellipse(x,y-341,8,4,0,Math.PI,6.28);X.fill();X.beginPath();X.ellipse(x,y-122,11,3,0,Math.PI,6.28);X.fill();
 X.fillStyle='rgba(210,218,232,.95)';X.beginPath();X.ellipse(x+6,y+1,34,9,0,Math.PI,6.28);X.fill();
 X.save();X.translate(x-74,y-330);X.rotate(a);X.fillStyle='#e8edf5';X.beginPath();X.moveTo(-11,15);X.quadraticCurveTo(0,8,11,15);X.closePath();X.fill();X.beginPath();X.moveTo(-19,29);X.quadraticCurveTo(-16,24,-10,25);X.lineTo(10,25);X.quadraticCurveTo(16,24,19,29);X.closePath();X.fill();X.restore();};
// smoke torn left by the wind, drawn after the far haze
smoke=function(t){for(const [cx,cy] of CHIM){for(let i=0;i<26;i++){const p=((t/2.5+i/26)%1);const wn=wind(t-p*2);const sx=cx-p*(60+60*wn)+Math.sin(p*7+i*0.7+WK(1)*t)*12*p,sy=cy-4-p*110-p*p*20;const rr=(9+p*62)*(0.75+0.45*Math.abs(Math.sin(i*1.9)));
 const g=X.createRadialGradient(sx,sy,0,sx,sy,rr);g.addColorStop(0,`rgba(118,122,138,${(1-p)*0.3})`);g.addColorStop(1,'rgba(118,122,138,0)');X.fillStyle=g;X.fillRect(sx-rr,sy-rr,rr*2,rr*2);}}};
// haze over the far side (town, hill, breakwater) + on the horizon water; fades to 0 at both ends (no seams)
function farHaze(t){const wn=wind(t);const g=X.createLinearGradient(0,420,0,HZ+220);g.addColorStop(0,'rgba(125,135,158,0)');g.addColorStop(0.45,`rgba(125,135,158,${0.22+0.12*wn})`);g.addColorStop(0.8,`rgba(125,135,158,${0.18+0.1*wn})`);g.addColorStop(1,'rgba(125,135,158,0)');X.fillStyle=g;X.fillRect(-100,420,W+200,HZ-200);}
function haze(t){const wn=wind(t);const g=X.createLinearGradient(0,HZ-40,0,HZ+320);g.addColorStop(0,'rgba(120,130,152,0)');g.addColorStop(0.35,`rgba(120,130,152,${0.16+0.1*wn})`);g.addColorStop(1,'rgba(120,130,152,0)');X.fillStyle=g;X.fillRect(-100,HZ-40,W+200,360);}
// the blizzard: right->left
let SN=null;
function snowFall(t,layer){if(!SN){const r=rng(3);SN=[];for(let i=0;i<2600;i++)SN.push({x:r(),y:r(),z:r(),p:r()*6.28});}
 const wn=wind(t);const LS=LITW.map(([x,y,w,h])=>[x+w/2,y+h/2,Math.max(w,h)*2.2,0.7]).concat([[POST.x-74,POST.y-282,180,1],[POTREE.x,POTREE.y-120,170,0.7]]);
 for(const d of SN){const L=d.z<0.42?0:(d.z<0.955?1:2);if(L!==layer)continue;const n=L==0?2:(L==1?3:5);const span=H+120;
  const y=((d.y*span+t*span*n/LOOP)%span)-60;const sw=W+160;
  const x=sw-(((d.x*sw+t*sw*n*2/LOOP+Math.sin(WK(n+1)*t+d.p)*(10+d.z*20)+Math.sin(WK(1)*t-1.2)*80*n)%sw+sw)%sw)-80;
  let warm=0;for(const [lx,ly,lr,k] of LS){const dd=Math.hypot(x-lx,y-ly);if(dd<lr)warm=Math.max(warm,(1-dd/lr)*k);}
  const col=`255,${(244-34*warm)|0},${(252-90*warm)|0}`;
  if(L==1&&d.z>0.7&&((d.p*13.7)%1)<0.3){const len=(3+d.z*9+((d.p*3.1)%1)*4)*(0.4+wn)*(0.4+0.9*((d.p*7.3)%1));X.strokeStyle=`rgba(${col},${0.25+d.z*0.35})`;X.lineWidth=0.8+d.z*1.6;X.lineCap='round';X.beginPath();X.moveTo(x+len,y-len*0.3);X.lineTo(x,y);X.stroke();continue;}
  const rad=L==2?2.2+d.z*1.2:0.8+d.z*2.0,a=L==2?0.75:0.3+d.z*0.5;
  if(L==2&&((d.p*5.3)%1)<0.4){const len=(8+((d.p*3.1)%1)*10)*(0.4+wn);X.strokeStyle=`rgba(${col},0.55)`;X.lineWidth=3;X.lineCap='round';X.beginPath();X.moveTo(x+len,y-len*0.3);X.lineTo(x,y);X.stroke();continue;}
  if(L==2){const g=X.createRadialGradient(x,y,0,x,y,rad*1.8);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);X.fillStyle=g;X.fillRect(x-rad*1.8,y-rad*1.8,rad*3.6,rad*3.6);}
  else{X.fillStyle=`rgba(${col},${a})`;ell(X,x,y,rad,rad*0.9);X.fill();}}}
function veils(t){const wn=wind(t);const fl=flashAt(t).f;X.fillStyle=`rgba(190,200,222,${0.07+0.08*wn+0.35*fl})`;X.fillRect(-100,-100,W+200,H+200);for(const [ph,y0,rx,ry,a] of [[0.0,1100,600,260,0.34],[0.2,1420,520,190,0.3],[0.35,1700,680,220,0.34],[0.5,560,520,240,0.24],[0.62,880,540,240,0.3],[0.85,1820,600,180,0.34]]){
 const u=((t/LOOP*2+ph)%1),x=W+600-u*(W+1200),y=y0+Math.sin(u*6.28)*40;const al=a*1.35*(0.45+0.55*wn);
 X.save();X.translate(x,y);X.scale(1,ry/rx);const g=X.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(215,222,240,${al})`);g.addColorStop(0.6,`rgba(215,222,240,${al*0.45})`);g.addColorStop(1,'rgba(215,222,240,0)');X.fillStyle=g;X.fillRect(-rx,-rx,rx*2,rx*2);X.restore();}}
const SDR=rng(515);const SD=[...Array(18)].map((_,i)=>({y:NQ+60+SDR()*(H-NQ-80),ph:SDR(),len:120+SDR()*260,n:2+(i%3)}));
function spindrift(t){const wn=wind(t);X.save();X.filter='blur(3px)';X.lineCap='round';for(const d of SD){const sw=W+700;const x=W+350-((d.ph*sw+t*sw*d.n/LOOP)%sw);
 const g=X.createLinearGradient(x,0,x+d.len,0);g.addColorStop(0,'rgba(235,240,255,0)');g.addColorStop(0.3,`rgba(235,240,255,${0.32*wn})`);g.addColorStop(1,'rgba(235,240,255,0)');X.strokeStyle=g;X.lineWidth=5+(d.y-NQ)/60;
 X.beginPath();X.moveTo(x+d.len,d.y);X.quadraticCurveTo(x+d.len*0.5,d.y-8-Math.sin(WK(d.n)*t+d.ph*6)*6,x,d.y-3);X.stroke();}X.restore();}
caption=function(t){if(t>6.6)return;const a=Math.min(1,0.5+t/1.0)*Math.max(0,Math.min(1,(6.4-t)/0.8));
 X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';const x=540,y=250-t*2;
 X.font="italic 500 74px Corm, serif";X.shadowColor='rgba(255,220,170,.55)';X.shadowBlur=28;X.fillStyle='#fbf6ee';
 const C1=window.CAP;for(let k=0;k<2;k++){X.fillText(C1[0],x,y);X.fillText(C1[1],x,y+86);X.shadowBlur=0;}X.restore();};
draw(0);
