// Soft Ambience — "you don't have to go anywhere tonight": a stone fireplace in a cosy room on the first night of
// December. Fire with logs on andirons, ember bed, sparks; mantel with fir garland + warm bulbs, three knit stockings,
// pillar candles, a brass clock; a wreath on the chimney breast. Tall window on the right: snowy pines + a far lit cabin,
// snow falling in 3 depths, frost in the corners, the fire reflected in the glass. A grey tabby asleep on the braided rug
// (ear flick + tail-tip curl when a log pops at 13.5 s); armchair with a knitted throw, side table with a steaming mug.
// Every motion uses WK(k) so 20 s renders loop seamlessly. Design space 1080x1920, rendered 1440x2560.
const C=document.getElementById('c');const X=C.getContext('2d');const W=1080,H=1920,S=1440/1080;
function rng(seed){let s=(seed*2654435761)>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}
const LOOP=20,WK=k=>2*Math.PI*k/LOOP;
function off(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=u=>u<0?0:u>1?1:u*u*(3-2*u),lerp=(a,b,u)=>a+(b-a)*u;
const POP=13.5;const popAt=t=>{const d=((t-POP)%LOOP+LOOP)%LOOP;return d<1.6?d:99;};
// layout
const FL=1500;                                   // floor line (back wall foot)
const FP={x0:70,x1:670,mt:812,mb:858};           // fireplace surround + mantel beam (top/bottom)
const OP={x0:228,x1:512,top:1092,bot:1452};      // firebox opening
const FC=[370,1418];                              // fire centre (base)
const WN={x0:742,x1:1046,y0:380,y1:1220};        // window glass
function fireLevel(t){return 0.84+0.07*Math.sin(WK(37)*t)+0.05*Math.sin(WK(59)*t+1)+0.04*Math.sin(WK(83)*t+2)+(popAt(t)<0.5?0.12*(1-popAt(t)/0.5):0);}

// ---------------- static paint ----------------
let ROOM=null,OUT=null;const R=1.5;
function stoneWall(q,x0,y0,x1,y1,seed,warmY){const r=rng(seed);q.save();q.beginPath();q.rect(x0,y0,x1-x0,y1-y0);q.clip();
 q.fillStyle='#3b3330';q.fillRect(x0,y0,x1-x0,y1-y0);
 for(let y=y0-10;y<y1;){const rh=34+r()*22;let x=x0-20-r()*30;while(x<x1){const rw=50+r()*70;
   const base=[[128,116,104],[112,102,94],[140,126,110],[102,96,92],[122,110,98]][(r()*5)|0];const k=0.85+r()*0.3;
   const cx=x+rw/2,cy=y+rh/2;const g=q.createLinearGradient(cx,y,cx,y+rh);g.addColorStop(0,`rgb(${base[0]*k*1.12|0},${base[1]*k*1.1|0},${base[2]*k*1.06|0})`);g.addColorStop(1,`rgb(${base[0]*k*0.78|0},${base[1]*k*0.76|0},${base[2]*k*0.76|0})`);
   q.fillStyle=g;q.beginPath();const j=()=>r()*5-2.5;q.moveTo(x+6+j(),y+3+j());q.quadraticCurveTo(cx+j(),y+j(),x+rw-6+j(),y+3+j());q.quadraticCurveTo(x+rw+j(),cy,x+rw-6+j(),y+rh-3+j());q.quadraticCurveTo(cx+j(),y+rh+j(),x+6+j(),y+rh-3+j());q.quadraticCurveTo(x+j(),cy,x+6+j(),y+3+j());q.fill();
   // pitting + soft top highlight
   q.fillStyle='rgba(255,240,220,.08)';q.beginPath();q.ellipse(cx-rw*0.1,y+rh*0.3,rw*0.3,rh*0.18,0,0,6.28);q.fill();
   for(let i=0;i<5;i++){q.fillStyle=`rgba(40,30,25,${0.12+r()*0.1})`;q.beginPath();q.arc(x+8+r()*(rw-16),y+6+r()*(rh-12),0.8+r()*1.6,0,6.28);q.fill();}
   x+=rw+3;}
  y+=rh+3;}
 q.restore();}
function buildRoom(){const [c,q]=off(W*R,H*R);q.scale(R,R);
 // plaster wall, warm, darker toward the corners
 const wg=q.createLinearGradient(0,0,0,FL);wg.addColorStop(0,'#2e211b');wg.addColorStop(0.6,'#4a362b');wg.addColorStop(1,'#56402f');q.fillStyle=wg;q.fillRect(0,0,W,FL);
 const r=rng(3);q.globalAlpha=0.06;for(let i=0;i<9000;i++){q.fillStyle=r()>0.5?'#fff':'#000';q.fillRect(r()*W,r()*FL,2,2);}q.globalAlpha=1;
 // ceiling beam
 const bg=q.createLinearGradient(0,0,0,70);bg.addColorStop(0,'#1a110c');bg.addColorStop(1,'#2e1e14');q.fillStyle=bg;q.fillRect(0,0,W,64);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(0,64,W,10);
 // skirting board
 q.fillStyle='#2a1c14';q.fillRect(0,FL-26,W,26);q.fillStyle='rgba(255,210,160,.12)';q.fillRect(0,FL-26,W,2);
 // ---- window: casing, deep sill, curtains (glass content is drawn live) ----
 const {x0,x1,y0,y1}=WN;
 q.fillStyle='#24170f';q.fillRect(x0-34,y0-34,x1-x0+68,y1-y0+60);
 const cg=q.createLinearGradient(x0-34,0,x0,0);cg.addColorStop(0,'#5a3c28');cg.addColorStop(1,'#3a271b');q.fillStyle=cg;q.fillRect(x0-34,y0-34,34,y1-y0+60);
 q.fillStyle='#4a3223';q.fillRect(x0-34,y0-34,x1-x0+68,26);q.fillRect(x1,y0-34,30,y1-y0+60);
 // sill (deep, seen from slightly above)
 q.fillStyle='#6a4630';q.beginPath();q.moveTo(x0-50,y1+18);q.lineTo(x1+46,y1+18);q.lineTo(x1+60,y1+44);q.lineTo(x0-64,y1+44);q.closePath();q.fill();
 q.fillStyle='#3e2a1c';q.fillRect(x0-64,y1+44,x1-x0+124,14);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x0-64,y1+58,x1-x0+124,10);
 // curtains: heavy cream linen tied back at both sides, folds as soft vertical gradients
 for(const side of [1]){const cx=side<0?x0-40:x1+40;q.save();
  const P=new Path2D();if(side<0){P.moveTo(cx-70,y0-60);P.lineTo(cx+40,y0-60);P.bezierCurveTo(cx+38,y0+300,cx+12,y0+530,cx+4,y0+640);P.bezierCurveTo(cx+30,y0+700,cx+40,y1-40,cx+20,FL-40);P.lineTo(cx-70,FL-40);P.closePath();}
  else{P.moveTo(cx+70,y0-60);P.lineTo(cx-40,y0-60);P.bezierCurveTo(cx-38,y0+300,cx-12,y0+530,cx-4,y0+640);P.bezierCurveTo(cx-30,y0+700,cx-40,y1-40,cx-20,FL-40);P.lineTo(cx+70,FL-40);P.closePath();}
  q.clip(P);const g=q.createLinearGradient(cx-70,0,cx+70,0);for(let i=0;i<=10;i++){const v=0.5+0.5*Math.sin(i*1.9+side);g.addColorStop(i/10,`rgb(${150+v*50|0},${132+v*44|0},${110+v*36|0})`);}
  q.fillStyle=g;q.fillRect(cx-80,y0-70,160,FL);
  q.fillStyle='rgba(0,0,0,.18)';q.fillRect(cx-80,y0-70,160,FL);
  q.restore();
  // tie-back sash
  q.fillStyle='rgba(90,70,50,.55)';q.beginPath();q.roundRect(cx-36,y0+626,60,22,8);q.fill();q.fillStyle='rgba(200,180,150,.6)';q.fillRect(cx-34,y0+628,56,4);}
 // rod
 q.fillStyle='#9a7a3e';q.fillRect(x0-30,y0-70,x1-x0+150,8);q.beginPath();q.arc(x0-34,y0-66,8,0,6.28);q.fill();q.fillStyle='#6a5228';q.fillRect(x0-30,y0-63,x1-x0+150,2);
 // ---- chimney breast + fireplace ----
 stoneWall(q,FP.x0+40,64,FP.x1-40,FP.mt,11,0);
 for(const ex of [FP.x0+40,FP.x1-40]){const g=q.createLinearGradient(ex-(ex<300?40:-40),0,ex,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');q.fillStyle=g;q.fillRect(Math.min(ex,ex-(ex<300?40:-40)),64,40,FP.mt-64);}
 stoneWall(q,FP.x0,FP.mb,FP.x1,FL,17,1);
 // soot-dark firebox: arched opening, brick back wall
 const {x0:ox0,x1:ox1,top,bot}=OP;const arch=new Path2D();arch.moveTo(ox0,bot);arch.lineTo(ox0,top+40);arch.quadraticCurveTo((ox0+ox1)/2,top-36,ox1,top+40);arch.lineTo(ox1,bot);arch.closePath();
 q.save();q.clip(arch);q.fillStyle='#120a07';q.fillRect(ox0,top-40,ox1-ox0,bot-top+40);
 // back bricks in perspective (narrower back wall), sooty
 const bx0=ox0+46,bx1=ox1-46,bt=top+30;q.fillStyle='#2a140d';q.fillRect(bx0,bt,bx1-bx0,bot-bt);
 for(let y=bt;y<bot;y+=18){const off2=((y-bt)/18)%2?0:20;for(let x=bx0-off2;x<bx1;x+=40){q.fillStyle=`rgba(${70+((x*7+y*3)%30)},${30+((x+y)%14)},20,.9)`;q.fillRect(Math.max(bx0,x+1),y+1,Math.min(38,bx1-x-1),16);}}
 // side walls angled
 q.fillStyle='rgba(10,5,3,.7)';q.beginPath();q.moveTo(ox0,top);q.lineTo(bx0,bt);q.lineTo(bx0,bot-20);q.lineTo(ox0,bot);q.fill();q.beginPath();q.moveTo(ox1,top);q.lineTo(bx1,bt);q.lineTo(bx1,bot-20);q.lineTo(ox1,bot);q.fill();
 const soot=q.createLinearGradient(0,top-40,0,top+160);soot.addColorStop(0,'rgba(0,0,0,.85)');soot.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=soot;q.fillRect(ox0,top-40,ox1-ox0,200);
 q.restore();
 // arch voussoirs: a ring of cut stones round the opening
 for(let i=0;i<=12;i++){const a=Math.PI+i/12*Math.PI;const cx=(ox0+ox1)/2,cy=top+40,rx=(ox1-ox0)/2,ry=76;
  const px=cx+Math.cos(a)*(rx+16),py=cy+Math.sin(a)*(ry+16);q.save();q.translate(px,py);q.rotate(a+Math.PI/2);q.fillStyle=i%2?'#8e8073':'#9c8d7e';q.beginPath();q.roundRect(-17,-15,34,30,5);q.fill();q.fillStyle='rgba(0,0,0,.2)';q.fillRect(-17,10,34,5);q.restore();}
 for(const sx of [ox0-17,ox1+17])for(let y=top+40;y<bot;y+=46){q.fillStyle=((y/46)|0)%2?'#8e8073':'#9c8d7e';q.beginPath();q.roundRect(sx-17,y+2,34,42,5);q.fill();}
 // hearth slab: slate, seen from above, front edge lit
 const hg=q.createLinearGradient(0,FL-40,0,FL+34);hg.addColorStop(0,'#2a2626');hg.addColorStop(1,'#403a38');q.fillStyle=hg;q.beginPath();q.moveTo(FP.x0-14,FL-36);q.lineTo(FP.x1+14,FL-36);q.lineTo(FP.x1+40,FL+30);q.lineTo(FP.x0-40,FL+30);q.closePath();q.fill();
 q.fillStyle='#57504c';q.fillRect(FP.x0-40,FL+30,FP.x1-FP.x0+80,14);q.fillStyle='rgba(0,0,0,.4)';q.fillRect(FP.x0-40,FL+44,FP.x1-FP.x0+80,8);
 // mantel beam: thick oak with end grain and a shadow underneath
 q.fillStyle='rgba(0,0,0,.45)';q.fillRect(FP.x0-26,FP.mb,FP.x1-FP.x0+52,18);
 const mg=q.createLinearGradient(0,FP.mt,0,FP.mb);mg.addColorStop(0,'#7a5236');mg.addColorStop(0.25,'#6a4429');mg.addColorStop(1,'#3e2616');q.fillStyle=mg;q.fillRect(FP.x0-30,FP.mt,FP.x1-FP.x0+60,FP.mb-FP.mt);
 q.fillStyle='#8c6444';q.fillRect(FP.x0-30,FP.mt-10,FP.x1-FP.x0+60,10);
 q.strokeStyle='rgba(30,16,8,.35)';q.lineWidth=1.4;for(let i=0;i<7;i++){q.beginPath();const y=FP.mt+6+i*6;q.moveTo(FP.x0-30,y);for(let x=FP.x0-30;x<FP.x1+30;x+=40)q.lineTo(x+40,y+Math.sin(x*0.05+i)*1.5);q.stroke();}
 // basket of logs on the hearth (left) and fire tools (right)
 const kx=FP.x0+24,ky=FL+8;q.fillStyle='#6a4a2a';q.beginPath();q.moveTo(kx-50,ky-70);q.lineTo(kx+60,ky-70);q.lineTo(kx+50,ky);q.lineTo(kx-40,ky);q.closePath();q.fill();
 q.strokeStyle='rgba(40,24,10,.6)';q.lineWidth=2;for(let i=0;i<9;i++){q.beginPath();q.moveTo(kx-46+i*12,ky-70);q.lineTo(kx-38+i*10.5,ky);q.stroke();}for(let j=0;j<4;j++){q.beginPath();q.moveTo(kx-48+j*2,ky-60+j*16);q.lineTo(kx+58-j*2.5,ky-60+j*16);q.stroke();}
 for(const [lx,ly,lr] of [[kx-22,ky-82,15],[kx+4,ky-86,16],[kx+30,ky-80,14],[kx-8,ky-104,14],[kx+18,ky-104,13]]){q.fillStyle='#4a3020';q.beginPath();q.arc(lx,ly,lr,0,6.28);q.fill();q.fillStyle='#c09a6a';q.beginPath();q.arc(lx,ly,lr-3.5,0,6.28);q.fill();q.strokeStyle='rgba(120,80,40,.5)';q.lineWidth=1;for(let k=1;k<3;k++){q.beginPath();q.arc(lx,ly,(lr-3.5)*k/3,0,6.28);q.stroke();}}
 const tx=FP.x1-6;q.fillStyle='#1a1414';q.fillRect(tx-2,FL-180,5,190);q.beginPath();q.ellipse(tx,FL+12,22,6,0,0,6.28);q.fill();q.beginPath();q.arc(tx,FL-186,7,0,6.28);q.fill();
 q.strokeStyle='#1a1414';q.lineWidth=4;for(const [dx,len] of [[-14,150],[14,140]]){q.beginPath();q.moveTo(tx,FL-170);q.lineTo(tx+dx,FL-170+len);q.stroke();}
 q.fillStyle='#1a1414';q.beginPath();q.moveTo(tx-26,FL-6);q.lineTo(tx-6,FL-6);q.lineTo(tx-10,FL-34);q.lineTo(tx-22,FL-34);q.closePath();q.fill();q.fillStyle='#3a2a1e';q.beginPath();q.ellipse(tx+16,FL-20,9,18,0.1,0,6.28);q.fill();q.strokeStyle='#1a1414';q.lineWidth=3;q.beginPath();q.arc(tx+2,FL-12,8,3.2,5.5);q.stroke();
 // ---- floor: planks in perspective ----
 const fg=q.createLinearGradient(0,FL,0,H);fg.addColorStop(0,'#3e2618');fg.addColorStop(1,'#24160e');q.fillStyle=fg;q.fillRect(0,FL,W,H-FL);
 q.strokeStyle='rgba(15,8,4,.55)';q.lineWidth=2;const VX=430,VY=900;for(let i=-14;i<=22;i++){const xb=i*90;q.beginPath();const u=(FL-VY)/(H-VY);q.moveTo(VX+(xb-VX)*u,FL);q.lineTo(xb,H);q.stroke();}
 for(let i=0;i<9;i++){const y=FL+Math.pow(i/9,1.6)*(H-FL);q.strokeStyle='rgba(15,8,4,.25)';q.lineWidth=1.2;q.beginPath();q.moveTo(0,y);q.lineTo(W,y);q.stroke();}
 // braided oval rug in front of the hearth
 const RX=380,RY=1680;for(let k=0;k<11;k++){const rx=330-k*28,ry=104-k*8.8;const col=['#8a3a2e','#d8c8a8','#4a6a52','#b07a3a','#d8c8a8','#8a3a2e','#4a6a52','#d8c8a8','#b07a3a','#8a3a2e','#d8c8a8'][k];
  q.fillStyle=col;q.beginPath();q.ellipse(RX,RY,rx,ry,0,0,6.28);q.fill();q.strokeStyle='rgba(0,0,0,.18)';q.lineWidth=1.5;q.setLineDash([5,4]);q.beginPath();q.ellipse(RX,RY,rx-6,ry-2,0,0,6.28);q.stroke();q.setLineDash([]);}
 q.fillStyle='rgba(0,0,0,.25)';q.beginPath();q.ellipse(RX,RY+8,334,108,0,0,Math.PI);q.fill();
 // side table between hearth and chair with a book (mug is live, for steam)
 const sx=716,sy=1488;q.fillStyle='rgba(0,0,0,.35)';q.save();q.filter='blur(8px)';q.beginPath();q.ellipse(sx,1720,70,14,0,0,6.28);q.fill();q.restore();
 q.fillStyle='#3a2416';q.fillRect(sx-6,sy,12,230);q.beginPath();q.ellipse(sx,1720,40,9,0,0,6.28);q.fill();
 q.fillStyle='#5a3a24';q.beginPath();q.ellipse(sx,sy,74,18,0,0,6.28);q.fill();q.fillStyle='#4a2e1c';q.fillRect(sx-74,sy,148,10);q.beginPath();q.ellipse(sx,sy+10,74,18,0,0,Math.PI);q.fill();
 q.fillStyle='#7a2a26';q.save();q.translate(sx-22,sy-4);q.rotate(-0.06);q.fillRect(-30,-8,60,12);q.fillStyle='#efe6d4';q.fillRect(-28,-11,56,4);q.restore();
 // ---- armchair (right foreground): wingback turned toward the fire, seen from its right side ----
 q.save();q.filter='blur(18px)';q.fillStyle='rgba(0,0,0,.45)';q.beginPath();q.ellipse(950,1900,230,36,0,0,6.28);q.fill();q.restore();
 const back=new Path2D();back.moveTo(912,1930);back.lineTo(906,1440);back.bezierCurveTo(904,1360,950,1316,1010,1310);back.lineTo(1100,1308);back.lineTo(1100,1930);back.closePath();
 let g2=q.createLinearGradient(900,0,1080,0);g2.addColorStop(0,'#2c4c3e');g2.addColorStop(0.3,'#3a6250');g2.addColorStop(1,'#16281f');q.fillStyle=g2;q.fill(back);
 q.save();q.clip(back);q.fillStyle='rgba(255,170,110,.16)';q.beginPath();q.ellipse(910,1460,40,160,0,0,6.28);q.fill();
 for(let y=1400;y<1900;y+=90)for(let x=950;x<1100;x+=70){q.strokeStyle='rgba(10,20,14,.18)';q.lineWidth=2;q.beginPath();q.moveTo(x+((y/90)%2)*35-30,y-30);q.lineTo(x+((y/90)%2)*35,y);q.lineTo(x+((y/90)%2)*35+30,y-30);q.stroke();}
 q.restore();
 // seat cushion edge
 q.fillStyle='#2e5242';q.beginPath();q.moveTo(800,1700);q.bezierCurveTo(820,1676,880,1668,912,1672);q.lineTo(912,1742);q.bezierCurveTo(870,1740,820,1746,800,1756);q.closePath();q.fill();
 // rolled arm: scroll end facing the fire, side panel down to the floor, short wooden legs
 const ar=new Path2D();ar.moveTo(760,1886);ar.lineTo(756,1640);ar.bezierCurveTo(756,1600,790,1586,830,1590);ar.lineTo(940,1600);ar.lineTo(944,1886);ar.closePath();
 g2=q.createLinearGradient(0,1590,0,1890);g2.addColorStop(0,'#3f6b57');g2.addColorStop(0.15,'#2f5444');g2.addColorStop(1,'#18291f');q.fillStyle=g2;q.fill(ar);
 const sg4=q.createRadialGradient(780,1614,6,790,1626,44);sg4.addColorStop(0,'#3c6652');sg4.addColorStop(1,'#2a4a3c');q.fillStyle=sg4;q.beginPath();q.ellipse(790,1626,40,42,0,0,6.28);q.fill();const sg3=q.createRadialGradient(800,1634,4,792,1628,42);sg3.addColorStop(0,'rgba(15,28,20,.35)');sg3.addColorStop(1,'rgba(15,28,20,0)');q.fillStyle=sg3;q.beginPath();q.ellipse(790,1626,40,42,0,0,6.28);q.fill();
 
 q.fillStyle='rgba(0,0,0,.3)';q.fillRect(756,1860,188,26);for(const lx of [772,926]){q.fillStyle='#2a1810';q.fillRect(lx-7,1886,14,30);}
 // knitted cream throw over the top of the back, falling down its side; cable stripes, long uneven fringe
 const th=new Path2D();th.moveTo(904,1420);th.bezierCurveTo(912,1350,960,1318,1020,1316);th.lineTo(1100,1316);th.lineTo(1100,1380);th.bezierCurveTo(1040,1384,990,1400,968,1440);th.bezierCurveTo(960,1520,962,1600,972,1660);th.bezierCurveTo(950,1672,920,1672,898,1664);th.bezierCurveTo(896,1580,898,1490,904,1420);th.closePath();
 g2=q.createLinearGradient(890,0,1100,0);g2.addColorStop(0,'#cdbfa8');g2.addColorStop(0.3,'#eadfca');g2.addColorStop(1,'#a99a84');q.fillStyle=g2;q.fill(th);
 q.save();q.clip(th);for(let i=0;i<8;i++){const xx=900+i*26;q.strokeStyle='rgba(120,100,80,.28)';q.lineWidth=3;for(let y=1300;y<1680;y+=16){q.beginPath();q.moveTo(xx,y);q.quadraticCurveTo(xx+8,y+8,xx,y+16);q.moveTo(xx+12,y);q.quadraticCurveTo(xx+4,y+8,xx+12,y+16);q.stroke();}}
 q.fillStyle='rgba(255,190,130,.18)';q.fillRect(890,1300,40,380);const tg=q.createLinearGradient(960,0,1100,0);tg.addColorStop(0,'rgba(0,0,0,0)');tg.addColorStop(1,'rgba(0,0,0,.22)');q.fillStyle=tg;q.fillRect(940,1300,170,400);q.restore();
 const fr=rng(77);q.strokeStyle='#d6c8b0';q.lineCap='round';for(let i=0;i<12;i++){const u=i/11,x=lerp(900,970,u),y=1664+Math.sin(u*3.14)*6;q.lineWidth=2.2+fr()*1.2;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+fr()*6-3,y+16,x+fr()*8-4,y+22+fr()*16);q.stroke();}
 ROOM=c;}
function buildOut(){const {x0,x1,y0,y1}=WN;const w=x1-x0,h=y1-y0;const [c,q]=off(w*R,h*R);q.scale(R,R);
 const sk=q.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#141d33');sk.addColorStop(0.55,'#2a3554');sk.addColorStop(1,'#46506e');q.fillStyle=sk;q.fillRect(0,0,w,h);
 // snowy hill + far line of nearly bare pines
 const hy=h*0.76;q.fillStyle='#6a7592';q.beginPath();q.moveTo(0,hy+10);q.bezierCurveTo(w*0.3,hy-20,w*0.6,hy+5,w,hy-14);q.lineTo(w,h);q.lineTo(0,h);q.fill();
 const r=rng(5);for(let i=0;i<26;i++){const px=r()*w,ph=30+r()*50,py=hy-6+(px/w)*(-16)+r()*8;q.fillStyle='rgba(40,52,72,.8)';q.beginPath();q.moveTo(px,py-ph);q.lineTo(px+ph*0.22,py);q.lineTo(px-ph*0.22,py);q.fill();}
 // a far cabin with one lit window across the field
 q.fillStyle='#3a3a4c';q.fillRect(w*0.62,hy-18,46,24);q.fillStyle='#e4e8f4';q.beginPath();q.moveTo(w*0.62-6,hy-16);q.lineTo(w*0.62+23,hy-36);q.lineTo(w*0.62+52,hy-16);q.fill();
 q.fillStyle='#ffcf7a';q.fillRect(w*0.62+8,hy-11,9,8);const lg=q.createRadialGradient(w*0.62+12,hy-7,1,w*0.62+12,hy-7,26);lg.addColorStop(0,'rgba(255,200,110,.5)');lg.addColorStop(1,'rgba(255,200,110,0)');q.fillStyle=lg;q.fillRect(w*0.62-20,hy-40,70,70);
 // snow field
 const sg=q.createLinearGradient(0,hy,0,h);sg.addColorStop(0,'#8a94b0');sg.addColorStop(1,'#b8c0d8');q.fillStyle=sg;q.beginPath();q.moveTo(0,hy+26);q.bezierCurveTo(w*0.4,hy+8,w*0.7,hy+30,w,hy+18);q.lineTo(w,h);q.lineTo(0,h);q.fill();
 // two near spruces with clumped snow (bright tops, blue undersides), dark inner cone
 for(const [tx,ty,th,tw] of [[w*0.2,h*0.98,h*0.62,120],[w*0.86,h*1.0,h*0.48,96]]){
  q.fillStyle='#14211f';q.beginPath();q.moveTo(tx,ty-th);q.lineTo(tx+tw*0.62,ty);q.lineTo(tx-tw*0.62,ty);q.fill();
  const n=9;for(let i=0;i<n;i++){const u=(i+1)/n,yy=ty-th+u*th*0.95,ww=tw*u*0.62+10;
   q.fillStyle='#1c2e2a';q.beginPath();q.moveTo(tx,yy-th*0.14);q.quadraticCurveTo(tx+ww*0.6,yy-th*0.04,tx+ww,yy+6);q.quadraticCurveTo(tx,yy-2,tx-ww,yy+6);q.quadraticCurveTo(tx-ww*0.6,yy-th*0.04,tx,yy-th*0.14);q.fill();
   for(let k=0;k<Math.round(4+u*8);k++){const sx=tx+(r()*2-1)*ww*0.9,sy=yy-th*0.06+Math.abs(sx-tx)/ww*th*0.06-2+r()*4,sr=3+r()*4.5;
    for(let m=0;m<4;m++){const lx=sx+(m-1.5)*sr*0.7+r()*2,ly=sy+(m%2)*1.6-r()*1.5,lr=sr*(0.45+r()*0.35);
     q.fillStyle='#8590b2';q.beginPath();q.ellipse(lx,ly+1.4,lr*1.2,lr*0.75,0,0,6.28);q.fill();q.fillStyle=r()<0.5?'#e6ebf7':'#d4dbee';q.beginPath();q.ellipse(lx,ly-0.4,lr*1.05,lr*0.6,0,0,6.28);q.fill();}}}}
 OUT=c;}

// ---------------- live layers ----------------
const RS=rng(31);const FLK=[0,1,2].map(L=>[...Array([60,45,26][L])].map(()=>({x:RS(),p:RS(),n:[1,2,3][L]*(1+(RS()*2|0)),r:[1.4,2.4,3.6][L]*(0.7+RS()*0.6),ph:RS()*6.28,d:(1+(RS()*2|0))})));
function windowLive(t,fl){const {x0,x1,y0,y1}=WN;const w=x1-x0,h=y1-y0;
 X.save();X.beginPath();X.rect(x0,y0,w,h);X.clip();X.drawImage(OUT,x0,y0,w,h);
 FLK.forEach((L,li)=>L.forEach(f=>{const p=(f.p+t*f.n/LOOP)%1,y=y0-10+p*(h+20),x=x0+(f.x*w+Math.sin(WK(f.d)*t+f.ph)*(8+li*6)+p*30)%w;
  const g=X.createRadialGradient(x,y,0,x,y,f.r*1.7);g.addColorStop(0,`rgba(240,244,255,${0.55+li*0.15})`);g.addColorStop(1,'rgba(240,244,255,0)');X.fillStyle=g;X.fillRect(x-f.r*2,y-f.r*2,f.r*4,f.r*4);}));
 // snow banked on the outside of the bottom rail, frost creeping into the corners
 X.fillStyle='#dfe4f2';X.beginPath();X.moveTo(x0,y1);for(let i=0;i<=24;i++){const x=x0+i/24*w;X.lineTo(x,y1-16-Math.sin(i*1.3)*4-Math.sin(i*0.45)*5);}X.lineTo(x1,y1);X.fill();
 for(const [cx,cy] of [[x0,y1],[x1,y1]]){const g=X.createRadialGradient(cx,cy,4,cx,cy,cy==y1?130:80);g.addColorStop(0,'rgba(220,228,248,.34)');g.addColorStop(1,'rgba(220,228,248,0)');X.fillStyle=g;X.fillRect(cx-140,cy-140,280,280);}
 // the fire faintly reflected in the glass
 X.globalCompositeOperation='screen';const rg=X.createRadialGradient(x0+70,y1-180,4,x0+70,y1-180,120);rg.addColorStop(0,`rgba(255,150,70,${0.16*fl})`);rg.addColorStop(1,'rgba(255,150,70,0)');X.fillStyle=rg;X.fillRect(x0,y0,w,h);X.globalCompositeOperation='source-over';
 X.restore();
 // mullions + inner frame (drawn over the glass)
 X.fillStyle='#2e1f15';X.fillRect((x0+x1)/2-6,y0,12,h);X.fillRect(x0,y0+h/3-5,w,10);X.fillRect(x0,y0+2*h/3-5,w,10);
 X.strokeStyle='#3a281b';X.lineWidth=14;X.strokeRect(x0,y0,w,h);
 X.fillStyle='rgba(255,180,120,.10)';X.fillRect(x0-7,y0,4,h);}
function fire(t){const fl=fireLevel(t);const {x0,x1,top,bot}=OP;const cx=(x0+x1)/2,fy=FC[1];
 X.save();const arch=new Path2D();arch.moveTo(x0,bot);arch.lineTo(x0,top+40);arch.quadraticCurveTo(cx,top-36,x1,top+40);arch.lineTo(x1,bot);arch.closePath();X.clip(arch);
 // glow on the back bricks
 const bk=X.createRadialGradient(cx,fy-60,10,cx,fy-80,220);bk.addColorStop(0,`rgba(255,140,50,${0.65*fl})`);bk.addColorStop(0.5,`rgba(200,70,20,${0.3*fl})`);bk.addColorStop(1,'rgba(40,10,5,0)');X.fillStyle=bk;X.fillRect(x0,top-40,x1-x0,bot-top+40);
 // back flames (taller, behind the logs)
 const tongue=(bx,by,hgt,wd,sway,a)=>{const g=X.createLinearGradient(0,by,0,by-hgt);g.addColorStop(0,`rgba(255,248,200,${a})`);g.addColorStop(0.3,`rgba(255,190,70,${a*0.95})`);g.addColorStop(0.75,`rgba(240,95,25,${a*0.6})`);g.addColorStop(1,'rgba(200,50,15,0)');X.fillStyle=g;
  X.beginPath();X.moveTo(bx-wd,by);X.bezierCurveTo(bx-wd*1.15,by-hgt*0.35,bx-wd*0.25+sway*0.6,by-hgt*0.62,bx+sway,by-hgt);X.bezierCurveTo(bx+wd*0.5+sway*0.5,by-hgt*0.55,bx+wd*1.2,by-hgt*0.3,bx+wd,by);X.closePath();X.fill();};
 X.filter='blur(1.6px)';for(let k=0;k<9;k++){const ph=k*1.37,base=[0.55,0.9,1,0.7,0.95,0.6,0.85,0.5,0.75][k];const hgt=(60+110*base)*(0.72+0.22*Math.sin(WK(23+k*7)*t+ph)+0.1*Math.sin(WK(61+k*5)*t+ph*2))*fl;
  tongue(cx-80+k*20+Math.sin(k*2.3)*4,fy-46-(k%3)*4,hgt,9+base*7,12*Math.sin(WK(17+k*3)*t+ph)+6*Math.sin(WK(43+k)*t),0.9);}
 X.filter='none';
 // logs on the andirons: bark, glowing undersides, pale sawn ends
 const LOGS=[[cx-40,fy-34,170,30,-0.06],[cx+44,fy-38,160,28,0.08],[cx+4,fy-64,150,26,0.02]];
 for(const [lx,ly,lw,lh,rot] of LOGS){X.save();X.translate(lx,ly);X.rotate(rot);
  const g=X.createLinearGradient(0,-lh/2,0,lh/2);g.addColorStop(0,'#4a3020');g.addColorStop(0.5,'#2e1c12');g.addColorStop(1,'#1a0e08');X.fillStyle=g;X.beginPath();X.roundRect(-lw/2,-lh/2,lw,lh,lh/2);X.fill();
  X.strokeStyle='rgba(10,5,2,.6)';X.lineWidth=1.6;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-lw/2+10+i*7,-lh/2+4+i*4);X.lineTo(lw/2-12-i*5,-lh/2+5+i*4.5);X.stroke();}
  const ug=X.createLinearGradient(0,0,0,lh/2);ug.addColorStop(0,'rgba(0,0,0,0)');ug.addColorStop(1,`rgba(255,120,40,${0.85*fl})`);X.fillStyle=ug;X.beginPath();X.roundRect(-lw/2,-lh/2,lw,lh,lh/2);X.fill();
  // glowing cracks
  X.strokeStyle=`rgba(255,${150+60*Math.sin(WK(13)*t+lx)|0},60,${0.6*fl})`;X.lineWidth=2;X.beginPath();X.moveTo(-lw/2+20,lh/2-6);X.lineTo(-lw/2+50,lh/2-9);X.lineTo(-lw/2+64,lh/2-5);X.stroke();
  X.fillStyle='#b08458';X.beginPath();X.ellipse(lw/2-2,0,6,lh/2-1.5,0,0,6.28);X.fill();X.strokeStyle='rgba(90,55,30,.6)';X.lineWidth=1;for(let k=1;k<3;k++){X.beginPath();X.ellipse(lw/2-2,0,6*k/3,(lh/2-1.5)*k/3,0,0,6.28);X.stroke();}
  X.restore();}
 // front flames licking up between and over the logs
 X.globalCompositeOperation='lighter';X.filter='blur(1.4px)';for(let k=0;k<7;k++){const ph=k*2.11+1,base=[0.5,0.8,0.65,1,0.6,0.85,0.45][k];const hgt=(36+70*base)*(0.7+0.25*Math.sin(WK(29+k*6)*t+ph)+0.1*Math.sin(WK(71+k*4)*t))*fl;
  tongue(cx-72+k*24+Math.cos(k*1.7)*4,fy-30-(k%2)*14,hgt,8+base*6,9*Math.sin(WK(19+k*2)*t+ph),0.95);}X.globalCompositeOperation='source-over';
 X.filter='none';
 // ember bed
 X.fillStyle='#2a0f07';X.beginPath();X.ellipse(cx,fy-4,150,12,0,0,6.28);X.fill();
 X.filter='blur(2.2px)';for(let k=0;k<46;k++){const ex=cx-130+((k*53)%260),ey=fy-4+((k*17)%10)-5,eb=0.5+0.5*Math.sin(WK(11+k*3)*t+k*2.1);X.fillStyle=`rgba(255,${100+eb*100|0},${30+eb*30|0},${0.5+0.5*eb})`;X.beginPath();X.ellipse(ex,ey,5+eb*3,3,0,0,6.28);X.fill();}X.filter='none';
 const eg=X.createRadialGradient(cx,fy-10,4,cx,fy-10,170);eg.addColorStop(0,`rgba(255,180,80,${0.28*fl})`);eg.addColorStop(1,'rgba(200,60,20,0)');X.fillStyle=eg;X.fillRect(x0,top,x1-x0,bot-top);
 // andirons (iron firedogs) in front
 for(const ax of [cx-104,cx+104]){X.fillStyle='#120d0d';X.fillRect(ax-5,fy-54,10,56);X.fillRect(ax-18,fy-2,36,8);X.beginPath();X.arc(ax,fy-60,10,0,6.28);X.fill();X.fillStyle='rgba(255,150,80,.35)';X.beginPath();X.arc(ax-3,fy-63,3.5,0,6.28);X.fill();}
 // sparks rising (a burst at the log pop)
 const rs=rng(9);for(let i=0;i<22;i++){const per=[2,4,5][i%3];const p=((t*per/LOOP+rs())%1);const sx=cx+(rs()*2-1)*90+Math.sin(WK(7)*t+i)*10*p,sy=fy-60-p*300;const a=(1-p)*0.8;
  X.fillStyle=`rgba(255,${190-p*90|0},90,${a})`;X.beginPath();X.arc(sx,sy,1.6+(1-p)*1.4,0,6.28);X.fill();}
 const pd=popAt(t);if(pd<1.4){const rp=rng(44);for(let i=0;i<18;i++){const a=-Math.PI/2+(rp()*2-1)*0.9,v=180+rp()*220,x=cx+20+Math.cos(a)*v*pd,y=fy-70+Math.sin(a)*v*pd+260*pd*pd;
   X.fillStyle=`rgba(255,${210-pd*100|0},100,${Math.max(0,1-pd/1.4)})`;X.beginPath();X.arc(x,y,2.4,0,6.28);X.fill();}}
 X.restore();}
// fir garland along the mantel front with warm bulbs, three knit stockings on brass hooks, candles, a brass clock
const GR=rng(55);const NEED=[...Array(900)].map(()=>({u:GR(),o:GR()*2-1,a:GR()*6.28,l:8+GR()*10,c:GR()}));
function garlandY(u){const {x0,x1,mb}=FP;const sw=Math.abs(Math.sin(u*Math.PI*3));return mb-10+sw*34;}
let GAR=null;function buildGarland(){const [c,q]=off(W*R,H*R);q.scale(R,R);const {x0,x1}=FP;
 for(const n of NEED){const x=lerp(x0-20,x1+20,n.u),y=garlandY(n.u)+n.o*13;q.strokeStyle=n.c<0.33?'#1c3a26':n.c<0.7?'#28503a':'#3a6a4c';q.lineWidth=2.4;q.lineCap='round';q.beginPath();q.moveTo(x,y);q.lineTo(x+Math.cos(n.a)*n.l,y+Math.sin(n.a)*n.l*0.6);q.stroke();}
 // pine cones + a few red berries tucked in
 const r=rng(8);for(let i=0;i<9;i++){const u=0.05+i*0.112,x=lerp(x0-20,x1+20,u),y=garlandY(u)+4;q.fillStyle='#5a3a20';q.beginPath();q.ellipse(x,y,7,11,0.3,0,6.28);q.fill();q.strokeStyle='rgba(30,16,8,.6)';q.lineWidth=1;for(let k=-2;k<=2;k++){q.beginPath();q.moveTo(x-6,y+k*4);q.lineTo(x+6,y+k*4+2);q.stroke();}
  for(let k=0;k<3;k++){q.fillStyle='#b0242a';q.beginPath();q.arc(x+14+k*5,y-6+(k%2)*5,3.4,0,6.28);q.fill();}}
 GAR=c;}
const STOCK=[[214,'#a8302c','#efe6d4'],[370,'#efe6d4','#a8302c'],[526,'#2f5a42','#efe6d4']];
function stockings(t,fl){for(const [sx,col,cuff] of STOCK){const sway=Math.sin(WK(1)*t+sx)*0.01;X.save();X.translate(sx,FP.mb-2);X.rotate(sway);
  X.fillStyle='#b89040';X.fillRect(-4,-6,8,10);X.strokeStyle='#8a6a30';X.lineWidth=2;X.beginPath();X.arc(0,6,5,0,Math.PI);X.stroke();
  X.save();X.filter='blur(6px)';X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(8,96,34,70,0,0,6.28);X.fill();X.restore();
  const P=new Path2D();P.moveTo(-26,14);P.lineTo(24,14);P.lineTo(26,110);P.bezierCurveTo(28,140,40,150,64,150);P.bezierCurveTo(80,152,84,176,64,182);P.bezierCurveTo(30,190,-4,184,-18,160);P.bezierCurveTo(-26,146,-26,130,-26,110);P.closePath();
  const g=X.createLinearGradient(-26,0,40,0);g.addColorStop(0,col);g.addColorStop(1,'#000');X.fillStyle=col;X.fill(P);X.save();X.clip(P);
  X.fillStyle='rgba(0,0,0,.22)';X.fillRect(10,10,80,200);
  // knit: a cream / colour zig band + rows of small v-stitches
  X.strokeStyle='rgba(0,0,0,.12)';X.lineWidth=1.2;for(let y=40;y<190;y+=8)for(let x=-24;x<70;x+=8){X.beginPath();X.moveTo(x,y);X.lineTo(x+4,y+4);X.lineTo(x+8,y);X.stroke();}
  X.fillStyle=cuff;X.beginPath();for(let x=-26;x<=26;x+=10){X.lineTo(x,92);X.lineTo(x+5,84);}X.lineTo(26,100);X.lineTo(-26,100);X.fill();
  X.fillStyle=cuff;X.beginPath();X.moveTo(-18,160);X.bezierCurveTo(-4,184,30,190,64,182);X.lineTo(60,170);X.bezierCurveTo(30,176,4,172,-10,152);X.closePath();X.fill();
  X.restore();
  // fluffy cuff
  X.fillStyle=cuff;X.beginPath();X.roundRect(-30,8,60,30,10);X.fill();X.fillStyle='rgba(0,0,0,.12)';X.fillRect(-30,30,60,8);
  X.fillStyle=`rgba(255,170,100,${0.12*fl})`;X.fillRect(-30,8,22,180);
  X.restore();}}
function garlandLive(t){X.drawImage(GAR,0,0,W,H);const {x0,x1}=FP;
 for(let i=0;i<=20;i++){const u=i/20,x=lerp(x0-10,x1+10,u),y=garlandY(u)+6+(i%2)*6;const tw=0.7+0.3*Math.sin(WK(2+(i%3))*t+i*1.7);
  const g=X.createRadialGradient(x,y,1,x,y,30);g.addColorStop(0,`rgba(255,200,120,${0.45*tw})`);g.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=g;X.fillRect(x-30,y-30,60,60);
  X.fillStyle=`rgba(255,${222+20*tw|0},${150+40*tw|0},1)`;X.beginPath();X.ellipse(x,y,4,6,0,0,6.28);X.fill();}}
function mantelTop(t,fl){const y=FP.mt-10;
 // framed print leaning on the chimney, brass clock, jar, two pillar candles
 X.fillStyle='rgba(0,0,0,.35)';X.fillRect(470,y-118,92,118);X.fillStyle='#3a2416';X.fillRect(462,y-124,92,124);X.fillStyle='#d8cfbc';X.fillRect(472,y-114,72,104);
 X.fillStyle='#4a6a7a';X.beginPath();X.moveTo(476,y-30);X.lineTo(500,y-70);X.lineTo(516,y-50);X.lineTo(530,y-80);X.lineTo(540,y-30);X.fill();X.fillStyle='#eef0f4';X.beginPath();X.moveTo(524,y-70);X.lineTo(530,y-80);X.lineTo(536,y-70);X.fill();
 const cx=370;X.fillStyle='#8a6a30';X.beginPath();X.roundRect(cx-36,y-70,72,70,[30,30,4,4]);X.fill();X.fillStyle='#b89048';X.beginPath();X.roundRect(cx-32,y-66,64,62,[28,28,3,3]);X.fill();
 X.fillStyle='#f2ead8';X.beginPath();X.arc(cx,y-36,20,0,6.28);X.fill();X.strokeStyle='#2a1a10';X.lineWidth=2.2;X.lineCap='round';X.beginPath();X.moveTo(cx,y-36);X.lineTo(cx+8,y-48);X.moveTo(cx,y-36);X.lineTo(cx-1,y-22);X.stroke();
 for(let k=0;k<12;k++){const a=k/12*6.28;X.fillStyle='#2a1a10';X.beginPath();X.arc(cx+Math.cos(a)*16,y-36+Math.sin(a)*16,1,0,6.28);X.fill();}
 for(const [px,ph] of [[160,92],[206,64],[600,76]]){X.fillStyle='rgba(0,0,0,.3)';X.fillRect(px-14,y-ph+4,32,ph);const g=X.createLinearGradient(px-15,0,px+15,0);g.addColorStop(0,'#e8dcc0');g.addColorStop(0.5,'#f6eed8');g.addColorStop(1,'#c8b896');X.fillStyle=g;X.beginPath();X.roundRect(px-15,y-ph,30,ph,[4,4,0,0]);X.fill();
  X.fillStyle='#d8c8a4';X.beginPath();X.ellipse(px,y-ph+1,15,4,0,0,6.28);X.fill();X.strokeStyle='#2a1a10';X.lineWidth=1.5;X.beginPath();X.moveTo(px,y-ph);X.lineTo(px,y-ph-8);X.stroke();
  const fk=1+0.12*Math.sin(WK(31)*t+px)+0.06*Math.sin(WK(73)*t+px*2),sw=1.5*Math.sin(WK(23)*t+px);
  const hg=X.createRadialGradient(px,y-ph-14,2,px,y-ph-14,70);hg.addColorStop(0,`rgba(255,200,120,${0.4*fk})`);hg.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=hg;X.fillRect(px-70,y-ph-84,140,140);
  const fg=X.createLinearGradient(0,y-ph-4,0,y-ph-26*fk);fg.addColorStop(0,'rgba(255,250,220,1)');fg.addColorStop(0.5,'rgba(255,200,90,.95)');fg.addColorStop(1,'rgba(255,140,40,0)');X.fillStyle=fg;
  X.beginPath();X.moveTo(px-5,y-ph-6);X.quadraticCurveTo(px-6,y-ph-16,px+sw,y-ph-26*fk);X.quadraticCurveTo(px+6,y-ph-16,px+5,y-ph-6);X.quadraticCurveTo(px,y-ph-1,px-5,y-ph-6);X.fill();}}
// wreath on the chimney breast: needle strokes round a ring, red bow, a few berries, hung from a ribbon
let WRE=null;function buildWreath(){const [c,q]=off(320*R,360*R);q.scale(R,R);q.translate(160,200);const r=rng(66);
 q.strokeStyle='#7a2226';q.lineWidth=8;q.beginPath();q.moveTo(0,-180);q.lineTo(0,-96);q.stroke();q.fillStyle='#b89040';q.beginPath();q.arc(0,-184,6,0,6.28);q.fill();
 q.fillStyle='rgba(0,0,0,.3)';q.save();q.filter='blur(10px)';q.beginPath();q.arc(8,10,112,0,6.28);q.arc(8,10,52,0,6.28,true);q.fill();q.restore();
 for(let i=0;i<1500;i++){const a=r()*6.28,rr=60+r()*46;const x=Math.cos(a)*rr,y=Math.sin(a)*rr;const na=a+Math.PI/2+(r()-0.5)*1.4;q.strokeStyle=['#173322','#22462e','#30603e','#3c7048'][(r()*4)|0];q.lineWidth=2.2;q.lineCap='round';q.beginPath();q.moveTo(x,y);q.lineTo(x+Math.cos(na)*12,y+Math.sin(na)*12);q.stroke();}
 for(let i=0;i<16;i++){const a=r()*6.28,rr=70+r()*28;q.fillStyle='#b8242c';q.beginPath();q.arc(Math.cos(a)*rr,Math.sin(a)*rr,4.5,0,6.28);q.fill();q.fillStyle='rgba(255,220,200,.6)';q.beginPath();q.arc(Math.cos(a)*rr-1.4,Math.sin(a)*rr-1.4,1.3,0,6.28);q.fill();}
 // bow at the bottom
 q.fillStyle='#9a2228';q.beginPath();q.moveTo(0,92);q.bezierCurveTo(-50,60,-70,110,-10,104);q.closePath();q.fill();q.beginPath();q.moveTo(0,92);q.bezierCurveTo(50,60,70,110,10,104);q.closePath();q.fill();
 q.beginPath();q.moveTo(-6,100);q.lineTo(-28,160);q.lineTo(-14,156);q.lineTo(-2,104);q.fill();q.beginPath();q.moveTo(6,100);q.lineTo(26,158);q.lineTo(12,154);q.lineTo(2,104);q.fill();
 q.fillStyle='#7a181e';q.beginPath();q.ellipse(0,98,10,9,0,0,6.28);q.fill();WRE=c;}
// grey tabby asleep on the rug, curled nose-to-tail; breathing; ear flick + tail-tip curl at the log pop
function cat(t,fl){const cx=420,cy=1650;const br=Math.sin(WK(6)*t);const pd=popAt(t);const fk=pd<0.8?Math.sin(pd/0.8*Math.PI):0;const tk=pd<1.6?Math.sin(pd/1.6*Math.PI):0;
 X.save();X.translate(cx,cy);
 X.save();X.filter='blur(10px)';X.fillStyle='rgba(20,10,5,.45)';X.beginPath();X.ellipse(10,36,130,22,0,0,6.28);X.fill();X.restore();
 // body: a soft loaf curled toward us
 const bg=X.createRadialGradient(-20,-30,10,0,0,140);bg.addColorStop(0,'#a59a90');bg.addColorStop(0.6,'#7d736b');bg.addColorStop(1,'#4e4640');X.fillStyle=bg;
 X.beginPath();X.ellipse(0,0-br*1.5,118,58+br*1.8,0,0,6.28);X.fill();
 // tabby stripes on the back, following the curve
 X.save();X.beginPath();X.ellipse(0,0-br*1.5,118,58+br*1.8,0,0,6.28);X.clip();X.strokeStyle='rgba(50,44,40,.55)';X.lineWidth=7;X.lineCap='round';
 for(let i=0;i<8;i++){const x=-80+i*22;X.beginPath();X.moveTo(x,-60);X.quadraticCurveTo(x+10,-30,x+4,-6);X.stroke();}X.restore();
 // firelight on the side facing the fire
 X.save();X.globalCompositeOperation='screen';const lg=X.createRadialGradient(-60,-40,4,-60,-40,120);lg.addColorStop(0,`rgba(255,150,70,${0.5*fl})`);lg.addColorStop(1,'rgba(255,150,70,0)');X.fillStyle=lg;X.beginPath();X.ellipse(0,0-br*1.5,118,58+br*1.8,0,0,6.28);X.fill();X.restore();
 // tail wrapped along the front toward the nose; tip curls at the pop
 const tail=new Path2D();tail.moveTo(96,30);tail.bezierCurveTo(90,62,30,64,-30,58);tail.bezierCurveTo(-66,55,-88,46,-98+tk*-6,30-tk*14);
 X.save();X.filter='blur(5px)';X.strokeStyle='rgba(30,22,18,.35)';X.lineWidth=22;X.translate(0,6);X.stroke(tail);X.restore();
 X.lineCap='round';X.strokeStyle='#857b73';X.lineWidth=21;X.stroke(tail);X.strokeStyle='rgba(50,44,40,.5)';X.setLineDash([7,11]);X.stroke(tail);X.setLineDash([]);
 X.strokeStyle='rgba(255,230,210,.18)';X.lineWidth=5;X.save();X.translate(0,-5);X.stroke(tail);X.restore();
 X.fillStyle='#4a423c';X.beginPath();X.arc(-98+tk*-6,30-tk*14,10.5,0,6.28);X.fill();
 // head tucked on the left, chin on the tail, eyes closed
 const hx=-92,hy=4;X.fillStyle='#8a8078';X.beginPath();X.ellipse(hx,hy,50,42,-0.1,0,6.28);X.fill();
 const ears=[[-28,-34,-0.5],[18,-38,0.35]];ears.forEach(([ex,ey,a],k)=>{X.save();X.translate(hx+ex,hy+ey);X.rotate(a+(k==1?-fk*0.35:0));X.fillStyle='#7a7068';X.beginPath();X.moveTo(-16,8);X.lineTo(0,-24);X.lineTo(16,8);X.closePath();X.fill();X.fillStyle='#c79a90';X.beginPath();X.moveTo(-8,5);X.lineTo(0,-14);X.lineTo(8,5);X.closePath();X.fill();X.restore();});
 X.strokeStyle='rgba(45,40,36,.6)';X.lineWidth=4;for(const dx of [-12,0,12]){X.beginPath();X.moveTo(hx+dx,hy-40);X.lineTo(hx+dx*0.8,hy-24);X.stroke();}
 X.fillStyle='#cfc4b8';X.beginPath();X.ellipse(hx+4,hy+18,24,15,0,0,6.28);X.fill();
 X.strokeStyle='#2a2420';X.lineWidth=2.6;for(const ex of [-18,16]){X.beginPath();X.moveTo(hx+ex-9,hy-2);X.quadraticCurveTo(hx+ex,hy+5,hx+ex+9,hy-2);X.stroke();}
 X.fillStyle='#c98a86';X.beginPath();X.moveTo(hx-5,hy+10);X.lineTo(hx+5,hy+10);X.lineTo(hx,hy+15);X.closePath();X.fill();
 X.strokeStyle='rgba(240,235,225,.5)';X.lineWidth=1.2;for(const s of [-1,1])for(let k=0;k<3;k++){X.beginPath();X.moveTo(hx+s*14,hy+16+k*3);X.lineTo(hx+s*44,hy+12+k*7);X.stroke();}
 // front paw tucked by the chin
 X.fillStyle='#b5aa9e';X.beginPath();X.ellipse(hx+40,hy+34,24,12,-0.15,0,6.28);X.fill();X.strokeStyle='rgba(80,70,62,.5)';X.lineWidth=1.4;for(const d of [-7,0,7]){X.beginPath();X.moveTo(hx+20+d*0.2,hy+30+d);X.lineTo(hx+26,hy+31+d);X.stroke();}
 X.restore();}
function mug(t){const mx=740,my=1478;X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(mx,my+2,28,6,0,0,6.28);X.fill();
 const g=X.createLinearGradient(mx-24,0,mx+24,0);g.addColorStop(0,'#7a2a26');g.addColorStop(0.45,'#b8463e');g.addColorStop(1,'#5a1e1a');X.fillStyle=g;X.beginPath();X.roundRect(mx-24,my-50,48,50,[3,3,8,8]);X.fill();
 X.strokeStyle='#8a302a';X.lineWidth=7;X.beginPath();X.arc(mx+26,my-26,12,-1.3,1.3);X.stroke();X.fillStyle='#4a2a1a';X.beginPath();X.ellipse(mx,my-50,22,5,0,0,6.28);X.fill();
 X.fillStyle='rgba(255,180,120,.2)';X.fillRect(mx-24,my-50,10,50);
 for(let i=0;i<6;i++){const p=((t*3/LOOP+i/6)%1);const x=mx+Math.sin(WK(3)*t+i*1.3+p*4)*10*p,y=my-58-p*130;const a=Math.sin(p*Math.PI)*0.24;
  const sg=X.createRadialGradient(x,y,1,x,y,10+p*16);sg.addColorStop(0,`rgba(255,245,235,${a})`);sg.addColorStop(1,'rgba(255,245,235,0)');X.fillStyle=sg;X.fillRect(x-30,y-30,60,60);}}
function roomLight(t,fl){X.save();X.globalCompositeOperation='screen';
 const g=X.createRadialGradient(FC[0],FC[1]-60,20,FC[0],FC[1]-60,900);g.addColorStop(0,`rgba(255,140,60,${0.28*fl})`);g.addColorStop(0.4,`rgba(220,100,40,${0.12*fl})`);g.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=g;X.fillRect(0,0,W,H);
 // warm pool on the rug + floor
 const p=X.createRadialGradient(FC[0],FL+120,10,FC[0],FL+120,420);p.addColorStop(0,`rgba(255,150,70,${0.22*fl})`);p.addColorStop(1,'rgba(255,150,70,0)');X.fillStyle=p;X.fillRect(0,0,W,H);
 X.restore();
 // cool window light on the curtains/sill/chair side
 X.save();X.globalCompositeOperation='soft-light';const c=X.createRadialGradient(870,900,40,870,900,520);c.addColorStop(0,'rgba(120,150,230,.35)');c.addColorStop(1,'rgba(120,150,230,0)');X.fillStyle=c;X.fillRect(320,300,W,1300);X.restore();}
function grade(t){const v=X.createRadialGradient(500,1200,380,500,1200,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(6,3,2,.6)');X.fillStyle=v;X.fillRect(0,0,W,H);
 const q=rng(((t*30)|0)+9);X.globalAlpha=0.035;for(let i=0;i<1400;i++){X.fillStyle=q()>0.5?'#fff':'#000';X.fillRect(q()*W,q()*H,2,2);}X.globalAlpha=1;}
function caption(t){const a=Math.min(1,0.6+t/0.9)*clamp((6.6-t)/1.2,0,1);if(a<=0)return;
 X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';X.font="italic 500 80px Corm, serif";X.shadowColor='rgba(40,20,10,.9)';X.shadowBlur=28;X.fillStyle='#fbf1e4';
 const y=170-t*2;for(let k=0;k<2;k++){X.fillText('you don’t have to go',540,y);X.fillText('anywhere tonight',540,y+92);X.shadowBlur=0;}X.restore();}
window.draw=function(t){t=((t%LOOP)+LOOP)%LOOP;if(!ROOM){buildRoom();buildOut();buildGarland();buildWreath();}const fl=fireLevel(t);
 const z=1.04+0.025*(0.5-0.5*Math.cos(WK(1)*t)),F=[500,1150],ox=S*(F[0]-F[0]*z),oy=S*(F[1]-F[1]*z);
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,1440,2560);
 X.setTransform(S*z,0,0,S*z,ox,oy);X.drawImage(ROOM,0,0,W,H);windowLive(t,fl);
 X.drawImage(WRE,370-160,560-200,320,360);
 fire(t);mantelTop(t,fl);stockings(t,fl);garlandLive(t);mug(t);cat(t,fl);roomLight(t,fl);
 X.setTransform(S,0,0,S,0,0);grade(t);caption(t);};
draw(0);
