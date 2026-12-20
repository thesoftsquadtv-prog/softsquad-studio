// ===== lightblow/ — Soft Ambience "the longest night of the year. the light stays on" (21 Dec, winter solstice):
// lightxmas/ (lighthouse + keeper's cottage with Christmas lights) in a BLIZZARD. Storm removed (no lightning, no rain,
// no puddles), headland under snow (window.WINTER roof snow from lib.js), snowy cliff lip + ledges, buried stepping stones
// (soft humps), snow on the tower plinth/gallery/dome + plastered on its windward right side, caps on the fence posts and
// lamp post, straw grass half-buried, smoke torn left, wind-driven snow in 3 depths right->left (flakes warm near lights
// and lit inside the beam), veils + gust wash, horizon haze, spindrift. Every motion in whole WK cycles -> 20 s seamless.
window.CAP=['the longest night of the year.','the light stays on'];
function flashAt(t){return {f:0,bolt:null};}
var wind=t=>0.6+0.4*Math.sin(WK(1)*t-1.2)+0.18*Math.sin(WK(3)*t+0.4);
function ell(q,x,y,rx,ry){q.beginPath();q.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),0,0,6.28);}
// hazy snow sky: no moon patch, lighter toward the horizon (snow-laden air), no rain curtains
skyPaint=function(q){const g=q.createLinearGradient(0,0,0,HZ+20);g.addColorStop(0,'#141a28');g.addColorStop(0.45,'#262e40');g.addColorStop(0.85,'#3f4759');g.addColorStop(1,'#565e70');q.fillStyle=g;q.fillRect(0,0,W,HZ+40);};
const _seaPaint=seaPaint;
seaPaint=function(q){_seaPaint(q);const h=q.createLinearGradient(0,HZ-10,0,HZ+260);h.addColorStop(0,'rgba(95,104,124,.55)');h.addColorStop(1,'rgba(95,104,124,0)');q.fillStyle=h;q.fillRect(0,HZ-10,W,270);};
function snowSurf(q,P,top,mid,bot,y0,y1){const g=q.createLinearGradient(0,y0,0,y1);g.addColorStop(0,top);g.addColorStop(0.45,mid);g.addColorStop(1,bot);q.fillStyle=g;q.fill(P);}
landPaint=function(q){const r=rng(21);
 // cliff face: dark rock, with snow lying on every ledge and a thick snow lip along the edge
 const CF=new Path2D();CF.moveTo(EDGE[0][0],EDGE[0][1]);for(const p of EDGE)CF.lineTo(p[0],p[1]);for(let i=FOOT.length-1;i>=0;i--)CF.lineTo(FOOT[i][0],FOOT[i][1]);CF.closePath();
 const cg=q.createLinearGradient(0,1300,0,1880);cg.addColorStop(0,'#3b3a40');cg.addColorStop(1,'#1d1d23');q.fillStyle=cg;q.fill(CF);
 q.save();q.clip(CF);for(let i=0;i<220;i++){const u=r(),e=pt(EDGE,u),f=pt(FOOT,u),v=r();const x=lerp(e[0],f[0],v),y=lerp(e[1],f[1],v),k=(y-1300)/600;
  q.fillStyle=r()>0.5?'rgba(90,88,96,.35)':'rgba(10,10,16,.45)';q.beginPath();q.moveTo(x,y);q.lineTo(x+(18+r()*40)*(0.6+k),y+(r()*6-3));q.lineTo(x+(10+r()*20)*(0.6+k),y+(8+r()*14)*(0.6+k));q.closePath();q.fill();}
 for(let s=1;s<6;s++){const pts=[];for(let i=0;i<=24;i++){const u=i/24,e=pt(EDGE,u),f=pt(FOOT,u);pts.push([lerp(e[0],f[0],s/6),lerp(e[1],f[1],s/6)+Math.sin(i*1.3+s)*4]);}
  q.strokeStyle='rgba(15,15,22,.55)';q.lineWidth=2;q.beginPath();pts.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.stroke();
  // snow resting on the ledge: broken white runs sitting just above the stratum line
  for(let i=0;i<24;i++){if(r()<0.35)continue;const a=pts[i],b=pts[i+1],th=2+r()*4+s*0.6;q.fillStyle=r()<0.5?'#cfd6e4':'#b9c2d4';q.beginPath();q.moveTo(a[0],a[1]+1);q.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2-th*1.6,b[0],b[1]+1);q.closePath();q.fill();}}
 q.restore();
 // headland under snow: blue-grey night snow, softly undulating, a little brighter mid-field
 const HL=new Path2D();HL.moveTo(EDGE[0][0],EDGE[0][1]);for(let x=EDGE[0][0];x<=W+20;x+=12)HL.lineTo(x,RIM(x));HL.lineTo(W+20,H+20);HL.lineTo(-40,H+20);HL.lineTo(-40,EDGE[EDGE.length-1][1]);for(let i=EDGE.length-1;i>=0;i--)HL.lineTo(EDGE[i][0],EDGE[i][1]);HL.closePath();
 snowSurf(q,HL,'#aab4c8','#c3ccdc','#9aa5bb',1290,H);
 q.save();q.clip(HL);
 // soft drifts: large low-contrast swells, lit on the upper side, blue in the hollows
 q.filter='blur(22px)';for(let i=0;i<26;i++){const y=1320+Math.pow(r(),0.8)*(H-1320),k=(y-1290)/(H-1290),x=r()*W,rx=(90+r()*220)*(0.5+k),ry=rx*(0.16+0.08*r());
  q.fillStyle=`rgba(232,238,248,${0.22+0.12*r()})`;ell(q,x,y-ry*0.5,rx,ry);q.fill();q.fillStyle=`rgba(70,82,112,${0.12+0.08*r()})`;ell(q,x+rx*0.2,y+ry*0.6,rx*0.9,ry*0.7);q.fill();}
 q.filter='none';
 // a few dry straw tips poking through the snow
 for(let i=0;i<220;i++){const y=1310+Math.pow(r(),0.9)*(H-1310),k=(y-1290)/(H-1290),x=r()*W;if(Math.abs(x-680)<60&&y>1330)continue;q.strokeStyle=r()>0.5?'rgba(150,128,86,.55)':'rgba(96,82,60,.5)';q.lineWidth=0.8+k*1.6;q.beginPath();q.moveTo(x,y);q.lineTo(x-2-k*6,y-3-k*12);q.stroke();}
 // warm spill from the cottage windows on the snow (normal blend so it reads on white)
 for(const [cx,cy,rad,a] of [[672,1352,260,.34],[560,1340,120,.22],[790,1345,120,.22]]){q.save();q.translate(cx,cy);q.scale(1,0.36);const wl=q.createRadialGradient(0,0,6,0,0,rad);wl.addColorStop(0,`rgba(255,184,112,${a})`);wl.addColorStop(1,'rgba(255,184,112,0)');q.fillStyle=wl;q.fillRect(-rad,-rad,rad*2,rad*2);q.restore();}
 q.restore();
 // the stepping stones are buried: only soft humps in the snow mark the path
 const P=[[600,1960],[640,1830],[700,1720],[704,1620],[690,1520],[684,1440],[682,1380],[678,1336]];
 for(let i=0;i<P.length-1;i++){for(let j=0;j<2;j++){const u=j/2,x=lerp(P[i][0],P[i+1][0],u)+(j?14:-10),y=lerp(P[i][1],P[i+1][1],u),k=(y-1320)/600;const rx=(16+k*62)*(0.9+r()*0.2),ry=rx*0.34;
  q.save();q.filter='blur(3px)';q.fillStyle='rgba(60,72,104,.11)';ell(q,x+rx*0.12,y+ry*0.55,rx*1.05,ry*0.7);q.fill();q.fillStyle='rgba(236,240,250,.35)';ell(q,x-rx*0.1,y-ry*0.25,rx*0.8,ry*0.6);q.fill();q.restore();}}
 window.PATH=P;};
// far rim: snow right up to the edge, a few dark rocks and gorse humps breaking the white line
rimPaint=function(q){const r=rng(52);q.fillStyle='#b4bdd0';q.beginPath();q.moveTo(EDGE[0][0]-4,EDGE[0][1]+2);for(let x=EDGE[0][0];x<=W+20;x+=10)q.lineTo(x,RIM(x)-1);for(let x=W+20;x>=EDGE[0][0];x-=10)q.lineTo(x,RIM(x)+7+Math.sin(x*0.09)*2);q.closePath();q.fill();
 for(let i=0;i<18;i++){const x=EDGE[0][0]+20+r()*(W-EDGE[0][0]),y=RIM(x)+3,w=8+r()*22,h=4+r()*9;q.fillStyle=r()>0.5?'#2a3030':'#343a38';q.beginPath();q.ellipse(x,y,w,h,0,Math.PI,6.28);q.fill();q.fillStyle='#d4dbe8';q.beginPath();q.ellipse(x-w*0.15,y-h*0.75,w*0.7,h*0.45,0,Math.PI,6.28);q.fill();}
 // thick snow lip along the cliff edge, irregular, overhanging a touch
 q.fillStyle='#d6dce8';q.beginPath();q.moveTo(EDGE[0][0],EDGE[0][1]-2);for(let i=0;i<=40;i++){const p=pt(EDGE,i/40),k=i/40;q.lineTo(p[0]+2,p[1]-3-k*6+Math.sin(i*1.9)*2);}for(let i=40;i>=0;i--){const p=pt(EDGE,i/40),k=i/40;q.lineTo(p[0]-2-k*3,p[1]+4+k*10+Math.abs(Math.sin(i*2.3))*(3+k*8));}q.closePath();q.fill();
 q.strokeStyle='rgba(80,92,124,.35)';q.lineWidth=2;q.beginPath();for(let i=0;i<=40;i++){const p=pt(EDGE,i/40),k=i/40;const y=p[1]+4+k*10+Math.abs(Math.sin(i*2.3))*(3+k*8);i?q.lineTo(p[0]-2-k*3,y):q.moveTo(p[0]-2,y);}q.stroke();};
const _towerPaint=towerPaint;
towerPaint=function(q){_towerPaint(q);const {x,base,top,rb,rt}=TW;const R=y=>lerp(rb,rt,(base-y)/(base-top));const r=rng(66);
 // drift banked round the plinth + snow on its top step
 q.fillStyle='#ccd4e2';q.beginPath();q.moveTo(x-rb-30,base+8);q.quadraticCurveTo(x-rb-6,base-30,x-rb+4,base-14);q.lineTo(x+rb-4,base-14);q.quadraticCurveTo(x+rb+12,base-40,x+rb+44,base+8);q.closePath();q.fill();
 q.fillStyle='#dfe5f0';q.beginPath();q.moveTo(x-rb-10,base-34);q.quadraticCurveTo(x,base-44,x+rb+10,base-34);q.lineTo(x+rb+8,base-30);q.lineTo(x-rb-8,base-30);q.closePath();q.fill();
 // sills of the slit windows
 for(const wy of [top+60,top+270,top+470]){q.fillStyle='#e3e8f2';q.beginPath();q.moveTo(x-13,wy+43);q.quadraticCurveTo(x,wy+37,x+13,wy+43);q.closePath();q.fill();}
 // gallery deck, rail tops, dome cap
 q.fillStyle='#e6ebf4';q.beginPath();q.ellipse(x,top-3,rt+25,7,0,Math.PI,6.28);q.fill();
 for(let i=0;i<5;i++){q.beginPath();q.ellipse(x-rt-18+i*((rt+18)*0.5),top-5,9,3,0,Math.PI,6.28);q.fill();}
 q.strokeStyle='#e6ebf4';q.lineWidth=2;q.beginPath();q.ellipse(x,top-33.5,rt+22,6,0,Math.PI*0.15,Math.PI*0.85);q.stroke();
 const gy0=top-104;q.fillStyle='#e9eef6';q.beginPath();q.moveTo(x-rt+2,gy0-14);q.quadraticCurveTo(x-rt+8,gy0-42,x,gy0-50);q.quadraticCurveTo(x+rt-8,gy0-42,x+rt-2,gy0-14);q.quadraticCurveTo(x+rt*0.4,gy0-24,x,gy0-22);q.quadraticCurveTo(x-rt*0.5,gy0-26,x-rt+2,gy0-14);q.closePath();q.fill();
 q.fillStyle='#e9eef6';q.beginPath();q.ellipse(x,gy0-61,7,3,0,Math.PI,6.28);q.fill();};
// ---------- animated ----------
function rain(){}
function puddles(){}
smoke=function(t){for(const [cx,cy,s] of CHIMNEYS){for(let i=0;i<40;i++){const p=((t/2.5+i/40)%1);const wn=wind(t-p*2);const sx=cx-p*(150+120*wn)*s+Math.sin(p*7+i*0.7+WK(1)*t)*10*p,sy=cy-6-p*150*s-p*p*40*s;const rr=(12+p*60)*s;
 const g=X.createRadialGradient(sx,sy,0,sx,sy,rr);g.addColorStop(0,`rgba(70,74,88,${(1-p)*0.55})`);g.addColorStop(1,'rgba(80,84,98,0)');X.fillStyle=g;X.fillRect(sx-rr,sy-rr,rr*2,rr*2);}}};
const _fence=fence;
fence=function(t){_fence(t);for(let i=0;i<6;i++){const u=0.04+i*0.19,p=pt(EDGE,u);const k=(p[1]-1300)/400;const x=p[0]+30+k*40,y=p[1]+10+k*22,h=30+k*90,w=3+k*7;
 X.fillStyle='#e8edf5';X.beginPath();X.moveTo(x-w-1,y-h+1);X.quadraticCurveTo(x-w*0.4,y-h-w*1.3,x+w*0.4,y-h-w*0.9);X.quadraticCurveTo(x+w+2,y-h-w*0.5,x+w+1,y-h+1);X.closePath();X.fill();
 X.fillStyle='rgba(205,214,230,.9)';X.beginPath();X.ellipse(x+w*0.6,y-1,w*2.6,w*0.9,0,Math.PI,6.28);X.fill();}};
const _lampPost=lampPost;
lampPost=function(t){_lampPost(t);const {x,y}=POST;const G=gust(t);const a=0.05*G*Math.sin(WK(3)*t)+0.08*(G-0.55);
 X.fillStyle='#e6ebf4';X.beginPath();X.moveTo(x-76,y-243);X.quadraticCurveTo(x-38,y-250,x+4,y-245);X.lineTo(x+4,y-242);X.lineTo(x-76,y-242);X.closePath();X.fill();
 X.beginPath();X.ellipse(x,y-252,7,3.5,0,Math.PI,6.28);X.fill();
 X.fillStyle='rgba(210,218,232,.95)';X.beginPath();X.ellipse(x+8,y+2,30,8,0,Math.PI,6.28);X.fill();
 X.save();X.translate(x-66,y-238);X.rotate(a);X.fillStyle='#e8edf5';X.beginPath();X.moveTo(-9,12.5);X.quadraticCurveTo(0,6,9,12.5);X.closePath();X.fill();X.beginPath();X.moveTo(-16,24);X.quadraticCurveTo(-14,20,-10,21);X.lineTo(10,21);X.quadraticCurveTo(14,20,16,24);X.closePath();X.fill();X.restore();};
grass=function(t){const G=gust(t);const q=rng(7);
 for(const [bx0,bx1,by] of [[-30,300,1935],[880,1110,1935]]){for(let i=0;i<(bx1-bx0)/10;i++){const bx=bx0+q()*(bx1-bx0),h=40+q()*90,ph=q()*6.28;const bend=-(0.2+0.5*G)+0.12*Math.sin(WK(5)*t+ph+bx*0.01);
  X.strokeStyle=['#6b5a3e','#8a7450','#a48c62','#594a33'][i%4];X.lineWidth=1.6+q()*2.4;X.beginPath();X.moveTo(bx,by);X.quadraticCurveTo(bx+bend*h*0.3,by-h*0.55,bx+bend*h*0.85,by-h*(1-0.3*Math.abs(bend)));X.stroke();}
  X.fillStyle='rgba(214,221,234,.95)';X.beginPath();X.moveTo(bx0-20,by+10);for(let k=0;k<=12;k++){const xx=lerp(bx0-20,bx1+20,k/12);X.lineTo(xx,by-8-Math.abs(Math.sin(k*1.7))*10);}X.lineTo(bx1+20,by+10);X.closePath();X.fill();}};
// the blizzard: wind blows right->left (smoke and grass lean that way)
let SN=null;
function snowFall(t,layer){if(!SN){const r=rng(3);SN=[];for(let i=0;i<2500;i++)SN.push({x:r(),y:r(),z:r(),p:r()*6.28});}
 const wn=wind(t);const th0=WK(2)*t;const BM=[];for(const th of [th0,th0+Math.PI]){const b=beamGeom(th);if(Math.abs(b.cx)<0.05&&b.toward<0.5)continue;BM.push([Math.atan2(b.ey-LAMP.y,b.ex-LAMP.x),Math.hypot(b.ex-LAMP.x,b.ey-LAMP.y),b.wd,0.20+0.25*b.toward]);}
 const LS=LIGHTS.map(([x,y,rad])=>[x,y,rad*1.6,0.9]).concat([[POST.x-66,POST.y-195,170,1]]);
 for(const d of SN){const L=d.z<0.42?0:(d.z<0.955?1:2);if(L!==layer)continue;const n=L==0?2:(L==1?3:5);const span=H+120;
  const y=((d.y*span+t*span*n/LOOP)%span)-60;const sw=W+160;
  const x=sw-(((d.x*sw+t*sw*n*2/LOOP+Math.sin(WK(n+1)*t+d.p)*(10+d.z*20)+Math.sin(WK(1)*t-1.2)*80*n)%sw+sw)%sw)-80;
  let warm=0,lit=0;for(const [lx,ly,lr,k] of LS){const dd=Math.hypot(x-lx,y-ly);if(dd<lr)warm=Math.max(warm,(1-dd/lr)*k);}
  for(const [ang,len,wd,a] of BM){const dx=x-LAMP.x,dy=y-LAMP.y,dd=Math.hypot(dx,dy);if(dd>len)continue;let da=Math.abs(Math.atan2(dy,dx)-ang);da=Math.min(da,6.283-da);const half=Math.atan2(wd*dd/len+8,dd);if(da<half)lit=Math.max(lit,(1-da/half)*(1-dd/len)*a*3);}
  lit=Math.min(1,lit);const col=`255,${(242-34*warm-10*lit)|0},${(250-90*warm-40*lit)|0}`;const boost=1+0.9*lit;
  if(L==1&&d.z>0.7&&((d.p*13.7)%1)<0.3){const len=(3+d.z*9+((d.p*3.1)%1)*4)*(0.4+wn)*(0.4+0.9*((d.p*7.3)%1));X.strokeStyle=`rgba(${col},${Math.min(1,(0.25+d.z*0.35)*boost)})`;X.lineWidth=0.8+d.z*1.6;X.lineCap='round';X.beginPath();X.moveTo(x+len,y-len*0.3);X.lineTo(x,y);X.stroke();continue;}
  const rad=L==2?2.2+d.z*1.2:0.8+d.z*2.0,a=Math.min(1,(L==2?0.75:0.3+d.z*0.5)*boost);
  if(L==2&&((d.p*5.3)%1)<0.4){const len=(8+((d.p*3.1)%1)*10)*(0.4+wn);X.strokeStyle=`rgba(${col},0.55)`;X.lineWidth=3;X.lineCap='round';X.beginPath();X.moveTo(x+len,y-len*0.3);X.lineTo(x,y);X.stroke();continue;}
  if(L==2){const g=X.createRadialGradient(x,y,0,x,y,rad*1.8);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);X.fillStyle=g;X.fillRect(x-rad*1.8,y-rad*1.8,rad*3.6,rad*3.6);}
  else{X.fillStyle=`rgba(${col},${a})`;ell(X,x,y,rad,rad*0.9);X.fill();}}}
function veils(t){const wn=wind(t);X.fillStyle=`rgba(190,200,222,${0.08+0.09*wn})`;X.fillRect(-100,-100,W+200,H+200);for(const [ph,y0,rx,ry,a] of [[0.0,1100,600,260,0.34],[0.2,1420,520,190,0.3],[0.35,1640,680,220,0.36],[0.5,560,520,240,0.24],[0.62,880,540,240,0.3],[0.85,1800,600,180,0.36]]){
 const u=((t/LOOP*2+ph)%1),x=W+600-u*(W+1200),y=y0+Math.sin(u*6.28)*40;const al=a*1.4*(0.45+0.55*wn);
 X.save();X.translate(x,y);X.scale(1,ry/rx);const g=X.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(215,222,240,${al})`);g.addColorStop(0.6,`rgba(215,222,240,${al*0.45})`);g.addColorStop(1,'rgba(215,222,240,0)');X.fillStyle=g;X.fillRect(-rx,-rx,rx*2,rx*2);X.restore();}}
const SDR=rng(515);const SD=[...Array(22)].map((_,i)=>({y:1420+SDR()*500,ph:SDR(),len:120+SDR()*260,n:2+(i%3)}));
function spindrift(t){const wn=wind(t);X.save();X.filter='blur(3px)';X.lineCap='round';for(const d of SD){const sw=W+700;const x=W+350-((d.ph*sw+t*sw*d.n/LOOP)%sw);
 const g=X.createLinearGradient(x,0,x+d.len,0);g.addColorStop(0,'rgba(235,240,255,0)');g.addColorStop(0.3,`rgba(235,240,255,${0.32*wn})`);g.addColorStop(1,'rgba(235,240,255,0)');X.strokeStyle=g;X.lineWidth=5+(d.y-1420)/60;
 X.beginPath();X.moveTo(x+d.len,d.y);X.quadraticCurveTo(x+d.len*0.5,d.y-8-Math.sin(WK(d.n)*t+d.ph*6)*6,x,d.y-3);X.stroke();}X.restore();}
// haze on the horizon (the far sea vanishes into the snow) and along the frame edges
function haze(t){const wn=wind(t);const g=X.createLinearGradient(0,HZ-360,0,HZ+240);g.addColorStop(0,'rgba(120,130,152,0)');g.addColorStop(0.6,`rgba(120,130,152,${0.36+0.14*wn})`);g.addColorStop(1,'rgba(120,130,152,0)');X.fillStyle=g;X.fillRect(-100,HZ-360,W+200,600);}
function caption(t){if(t>6.6)return;const a=Math.min(1,0.5+t/1.0)*Math.max(0,Math.min(1,(6.4-t)/0.8));
 X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';const x=540,y=250-t*2;
 X.font="italic 500 74px Corm, serif";X.shadowColor='rgba(255,220,170,.55)';X.shadowBlur=28;X.fillStyle='#fbf6ee';
 const C1=window.CAP;for(let k=0;k<2;k++){X.fillText(C1[0],x,y);X.fillText(C1[1],x,y+86);X.shadowBlur=0;}X.restore();}
const _buildStatic=buildStatic;
buildStatic=function(){_buildStatic();const q=STATIC.getContext('2d');q.setTransform(S*1.1,0,0,S*1.1,0,0);
 for(const [cx,cy,s] of CHIMNEYS){const w=window.CHW||46*s;q.fillStyle='#e8edf5';q.beginPath();q.moveTo(cx-w-3,cy+6);q.quadraticCurveTo(cx-w,cy-6,cx-w*0.4,cy-7);q.quadraticCurveTo(cx,cy-11,cx+w*0.5,cy-7);q.quadraticCurveTo(cx+w+2,cy-5,cx+w+3,cy+6);q.quadraticCurveTo(cx,cy+2,cx-w-3,cy+6);q.closePath();q.fill();
  q.fillStyle='rgba(120,132,160,.35)';q.fillRect(cx-w-2,cy+4,(w+2)*2,3);}};
STATIC=null;
window.draw=function(t){if(!STATIC)buildStatic();
 const tc=t-(window.TOFF||0);const z=1.1+0.03*(1-Math.cos(WK(1)*t))/2,Fx=520+16*Math.sin(WK(1)*t),Fy=1150;const ox=S*(Fx-Fx*z),oy=S*(Fy-Fy*z);
 const L=()=>X.setTransform(z/1.1,0,0,z/1.1,ox,oy),A=()=>X.setTransform(S*z,0,0,S*z,ox,oy);
 X.setTransform(1,0,0,1,0,0);L();X.drawImage(SKY,0,0);X.drawImage(CL,0,0);
 A();scud(t);
 L();X.save();X.beginPath();X.rect(0,HZ*S*1.1,1584,2816);X.clip();X.drawImage(SEA,0,0);X.restore();
 A();seaAnim(t);seaGlint(t);boat(t);haze(t);snowFall(t,0);beam(t,false);
 L();X.drawImage(STATIC,0,0);
 A();surf(t);smoke(t);glow(t);sillLamp(t);windowTree(t);cottageLights(t);doorWreath(t);galleryLights(t);beam(t,true);fence(t);snowFall(t,1);lampPost(t);veils(t);spindrift(t);grass(t);snowFall(t,2);
 X.setTransform(S,0,0,S,0,0);grade(t);caption(tc);};
draw(0);
