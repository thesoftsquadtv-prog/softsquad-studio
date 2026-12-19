// ===== stationblow/ — "the last train isn't coming. stay by the stove tonight": xmasstation/ in a BLIZZARD =====
// hipped roof fully white (front-on), chimney standing out with a cap, eave + valance + name-board + sill caps, pines with clumped snow
// (far ones nearly bare), the platform and trackbed buried (rails standing proud with thin caps), drifts against the plinth and column feet,
// warm pools on the snow under the lanterns and windows, signal stays red, wind-driven snow right→left, veils + gust wash, haze, spindrift,
// smoke torn left, lanterns swinging hard. WK(k) → 20 s seamless.
const wind=t=>0.6+0.4*Math.sin(WK(1)*t-1.2)+0.18*Math.sin(WK(3)*t+0.4);
const GND=PLAT,DW={x:DOOR.x,w:DOOR.w},LAMP={x:540,y:1100};
//@@SNOWCAP@@
function pineSnow(q,x,base,h,w,far){const r=rng((x*13+h)|0);const tiers=7;
 // snow loading each drooping tier: an uneven soft cap riding the tier's upper curve (bright top, blue underside, no outline), broken into 1–2 chunks
 const bz=(u,a,b,c)=>(1-u)*(1-u)*a+2*u*(1-u)*b+u*u*c;
 for(let i=0;i<tiers;i++){const u=(i+1)/tiers,ty=base-h+h*u*0.98,tw=w*(0.16+0.5*u)*(0.9+r()*0.2),top=ty-h/tiers*1.25;
  for(const s of [-1,1]){const chunks=far?1:1+(r()<0.5?1:0);for(let c=0;c<chunks;c++){const v0=0.3+r()*0.2+c*0.3,v1=Math.min(0.95,v0+0.2+r()*0.25);if(far&&r()<0.35)continue;
   const th=far?3+r()*2:6+r()*5,n=12,P=[],B=[];
   for(let k=0;k<=n;k++){const v=lerp(v0,v1,k/n),px=bz(v,x,x+s*tw*0.45,x+s*tw),py=bz(v,top,ty-h/tiers*0.5,ty+6)+2,bulge=Math.sin(k/n*Math.PI);
    P.push([px,py-th*(0.4+0.6*bulge)*(0.75+r()*0.5)]);B.push([px,py+th*0.35*bulge]);}
   const pts=P.concat(B.reverse());
   q.save();q.filter='blur(0.8px)';
   if(!far){q.fillStyle='rgba(90,105,145,.55)';q.beginPath();pts.forEach((p,k)=>k?q.lineTo(p[0],p[1]+2.5):q.moveTo(p[0],p[1]+2.5));q.closePath();q.fill();}
   q.fillStyle=far?'rgba(160,172,198,.5)':'#d9e0ee';q.beginPath();pts.forEach((p,k)=>k?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();q.fill();
   if(!far){q.fillStyle='rgba(255,255,255,.55)';q.beginPath();P.forEach((p,k)=>k?q.lineTo(p[0],p[1]+1):q.moveTo(p[0],p[1]+1));for(let k=P.length-1;k>=0;k--)q.lineTo(P[k][0],P[k][1]+th*0.35);q.closePath();q.fill();}
   q.restore();}}}
 }
function treesSnow(q){const r=rng(41);
 for(let i=0;i<16;i++){const x=-40+i*76+r()*30,h=300+r()*160,w=150+r()*50;pineSnow(q,x,980,h,w,true);}
 for(const [x,h] of [[40,520],[150,430],[960,500],[1060,560],[880,380],[230,360]])pineSnow(q,x,1000,h,h*0.42,false);
 // the ground behind the station under snow, in shadow
 const gg=q.createLinearGradient(0,960,0,PLAT);gg.addColorStop(0,'#5a6478');gg.addColorStop(1,'#6e788e');q.fillStyle=gg;
 q.beginPath();q.moveTo(0,PLAT);q.lineTo(0,975);for(let x=0;x<=W;x+=20)q.lineTo(x,972+10*Math.sin(x*0.013)+6*Math.sin(x*0.05));q.lineTo(W,PLAT);q.closePath();q.fill();}
function stationSnow(q){const {x0,x1,eave,ridge}=BLD;
 // hipped roof: the whole front plane under snow
 q.save();q.beginPath();q.moveTo(x0-34,eave);q.lineTo(x0+150,ridge);q.lineTo(x1-150,ridge);q.lineTo(x1+34,eave);q.closePath();q.clip();
 const g=q.createLinearGradient(0,ridge,0,eave);g.addColorStop(0,'#eef1f8');g.addColorStop(0.7,'#d4dbea');g.addColorStop(1,'#bcc5da');q.fillStyle=g;q.fillRect(0,ridge-10,W,eave-ridge+20);
 const r=rng(3);q.filter='blur(3px)';for(let i=0;i<24;i++){const x=x0+r()*(x1-x0),y=ridge+14+r()*(eave-ridge-24);q.fillStyle=r()<0.5?'rgba(150,160,190,.16)':'rgba(255,255,255,.35)';q.beginPath();q.ellipse(x,y,30+r()*60,5+r()*5,0,0,6.28);q.fill();}q.filter='none';q.restore();
 snowCap(q,x0+150,ridge+1,x1-150,ridge+1,10,2);snowCap(q,x0-34,eave+1,x0+150,ridge+1,8,4);snowCap(q,x1-150,ridge+1,x1+34,eave+1,8,5);
 // chimney redrawn over the snow + cap, pots standing out
 q.fillStyle='#5a3a30';q.fillRect(CHTOP[0]-26,CHTOP[1],52,ridge-CHTOP[1]+40);for(let y=CHTOP[1];y<ridge+40;y+=12){q.fillStyle='rgba(0,0,0,.25)';q.fillRect(CHTOP[0]-26,y,52,2);}
 q.fillStyle='#4a2e26';q.fillRect(CHTOP[0]-32,CHTOP[1]-8,64,12);q.fillStyle='#8a5a40';q.fillRect(CHTOP[0]-14,CHTOP[1]-26,12,20);q.fillRect(CHTOP[0]+4,CHTOP[1]-22,12,16);
 q.save();q.filter='blur(2px)';q.fillStyle='#e6ebf5';q.beginPath();q.moveTo(CHTOP[0]-60,ridge+52);q.quadraticCurveTo(CHTOP[0]-34,ridge+34,CHTOP[0]-26,ridge+26);q.lineTo(CHTOP[0]+26,ridge+30);q.quadraticCurveTo(CHTOP[0]+40,ridge+40,CHTOP[0]+64,ridge+52);q.closePath();q.fill();q.restore();
 snowCap(q,CHTOP[0]-36,CHTOP[1]-8,CHTOP[0]+36,CHTOP[1]-8,9,7);snowCap(q,CHTOP[0]-16,CHTOP[1]-26,CHTOP[0]-0,CHTOP[1]-26,4,8);snowCap(q,CHTOP[0]+2,CHTOP[1]-22,CHTOP[0]+18,CHTOP[1]-22,4,9);
 // eave lip, name board, vents, valance top, sills
 snowCap(q,x0-44,eave-4,x1+44,eave-4,13,11);snowCap(q,312,836,768,836,8,12);
 for(const x of [250,830])snowCap(q,x-20,866,x+20,866,4,x);
 snowCap(q,26,CAN.y0,W-26,CAN.y0,12,13);
 for(const w of [WIN_L,WIN_R])snowCap(q,w.x-24,w.y+w.h+10,w.x+w.w+24,w.y+w.h+10,7,w.x);
 }
function platformSnow(q){
 // platform buried; thinner (sheltered) right under the canopy, deeper toward the edge; drifts at the plinth + column feet
 const pg=q.createLinearGradient(0,PLAT-6,0,EDGE+10);pg.addColorStop(0,'#aab3c8');pg.addColorStop(0.5,'#c6cddd');pg.addColorStop(1,'#d8deeb');q.fillStyle=pg;
 q.beginPath();q.moveTo(-10,EDGE+14);q.lineTo(-10,PLAT-2);for(let x=-10;x<=W+10;x+=16)q.lineTo(x,PLAT-2-3*Math.sin(x*0.02));q.lineTo(W+10,EDGE+10);
 for(let x=W+10;x>=-10;x-=14)q.lineTo(x,EDGE+12+4*Math.sin(x*0.031)+3*Math.sin(x*0.11));q.closePath();q.fill();
 const r=rng(77);q.save();q.filter='blur(14px)';for(let i=0;i<12;i++){q.fillStyle=i%2?'rgba(255,255,255,.22)':'rgba(120,130,165,.14)';q.beginPath();q.ellipse(r()*W,PLAT+30+r()*(EDGE-PLAT-30),110+r()*120,10+r()*8,0,0,6.28);q.fill();}q.restore();
 // drift against the station plinth and the column feet (wind from the right banks it on their right)
 const D=new Path2D();D.moveTo(BLD.x0-30,PLAT+10);for(let x=BLD.x0-30;x<=BLD.x1+40;x+=12)D.lineTo(x,PLAT-14-8*Math.sin((x-BLD.x0)*0.02)**2);D.lineTo(BLD.x1+40,PLAT+12);D.closePath();
 q.fillStyle='#cdd4e3';q.fill(D);
 for(const x of COLS){q.fillStyle='#d4dae8';q.beginPath();q.moveTo(x-30,PLAT+14);q.quadraticCurveTo(x-14,PLAT-22,x+4,PLAT-26);q.quadraticCurveTo(x+30,PLAT-18,x+56,PLAT+14);q.closePath();q.fill();}
 {const x=SIG.x;q.save();q.filter='blur(2px)';q.fillStyle='#d2d8e6';q.beginPath();q.moveTo(x-60,PLAT+48);q.quadraticCurveTo(x-14,PLAT+30,x+6,PLAT+28);q.quadraticCurveTo(x+40,PLAT+32,x+80,PLAT+48);q.closePath();q.fill();q.restore();}
 {const x=DOOR.x;q.save();q.filter='blur(2px)';q.fillStyle='#d2d8e6';q.beginPath();q.moveTo(x-10,PLAT+4);q.quadraticCurveTo(x+40,PLAT-16,x+DOOR.w-10,PLAT-20);q.quadraticCurveTo(x+DOOR.w+20,PLAT-12,x+DOOR.w+40,PLAT+4);q.closePath();q.fill();q.restore();}
 // coping edge: a soft lip of snow overhanging the drop to the track
 snowCap(q,-10,EDGE+12,W+10,EDGE+12,12,21);q.fillStyle='rgba(30,34,48,.55)';q.filter='blur(4px)';q.fillRect(-10,EDGE+22,W+20,10);q.filter='none';
 // trackbed: snow between and over the sleepers, the rails standing proud with thin caps
 const bg=q.createLinearGradient(0,EDGE+26,0,H);bg.addColorStop(0,'#9aa4bb');bg.addColorStop(0.2,'#c4cbdb');bg.addColorStop(1,'#d8deea');q.fillStyle=bg;q.fillRect(-10,EDGE+30,W+20,H-EDGE);
 q.save();q.filter='blur(10px)';for(let i=0;i<10;i++){const xx=r()*W,yy=RAILB+20+r()*(H-RAILB-30);q.fillStyle=i%2?'rgba(255,255,255,.3)':'rgba(120,130,165,.14)';q.beginPath();q.ellipse(xx,yy,140+r()*160,8+r()*8,0,0,6.28);q.fill();}q.restore();
 for(const [y,h] of [[RAILB,9],[RAILF,13]]){q.fillStyle='rgba(60,66,86,.45)';q.filter='blur(3px)';q.fillRect(-10,y+h,W+20,6);q.filter='none';q.fillStyle='#3e3a3a';q.fillRect(-10,y,W+20,h);q.fillStyle='#8a8a92';q.fillRect(-10,y+2,W+20,2);snowCap(q,-10,y,W+10,y,4,y);}
 // bench seat + back rail tops, suitcase lid, signal head
 const bx=196,by=1486;snowCap(q,bx,by-22,bx+176,by-22,4,31);snowCap(q,bx,by-80,bx+176,by-80,3,32);snowCap(q,392,PLAT-96,480,PLAT-96,6,33);snowCap(q,SIG.x-28,SIG.y-14,SIG.x+28,SIG.y-14,6,34);
 }
// warm pools on the snow (normal blend)
function pools(t){for(const [lx,ly] of LANT){const x=lx,y=ly+70;const g=X.createRadialGradient(x,y,0,x,y,150);g.addColorStop(0,'rgba(255,200,130,.22)');g.addColorStop(1,'rgba(255,200,130,0)');X.fillStyle=g;X.fillRect(x-150,y-150,300,300);}
 for(const [x,y,rx,ry,a,c] of [[260,PLAT+60,190,50,0.38,'255,196,120'],[820,PLAT+60,190,50,0.38,'255,196,120'],[276,PLAT+20,130,26,0.3,'255,186,110'],[804,PLAT+20,130,26,0.3,'255,186,110'],[540,PLAT+16,90,20,0.22,'255,190,120'],[SIG.x,PLAT+40,70,18,0.18,'255,80,70']]){
 const wob=1+0.03*Math.sin(WK(3)*t+x);X.save();X.translate(x,y);X.scale(1,ry/rx);const g=X.createRadialGradient(0,0,0,0,0,rx*wob);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(-rx*1.2,-rx*1.2,rx*2.4,rx*2.4);X.restore();}}
function smokeBlow(t){const wn=wind(t);const [cx,cy]=CHTOP;for(let i=0;i<26;i++){const p=((t/2.5+i/26)%1);const x=cx-5-p*340*(0.5+wn)+Math.sin(p*7+i)*6*p,y=cy-26-p*50+p*p*30;const rad=10+p*44;
 const g=X.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,`rgba(62,64,76,${0.55*Math.pow(1-p,0.8)})`);g.addColorStop(1,'rgba(66,68,80,0)');X.fillStyle=g;X.fillRect(x-rad,y-rad,rad*2,rad*2);}}
//@@BLIZZARD@@
