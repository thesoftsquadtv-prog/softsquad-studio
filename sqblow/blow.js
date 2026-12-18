// ===== sqblow/ — "snowed in on the town square. stay for one more cocoa": xmassquare/ in a BLIZZARD =====
// roofs buried (front-on roofs fully white, eave lips, chimney caps with the pots standing out), sill + fascia caps, snow clumps on the town fir,
// the square under snow (drifts banked against the house fronts and the planter), warm light pools on the snow, wind-driven snow in 3 depths
// right→left, whiteout veils + gust wash, far haze, spindrift, smoke torn left, the pub sign swinging hard. WK(k) → 20 s seamless.
const wind=t=>0.6+0.4*Math.sin(WK(1)*t-1.2)+0.18*Math.sin(WK(3)*t+0.4);
//@@SNOWCAP@@
function roofSnow(q,x0,x1,y0,y1,seed){ // front-on roof: the whole plane under snow, faint slate courses only right at the gutter
 q.save();q.beginPath();q.moveTo(x0,y1);q.lineTo(x0+40,y0);q.lineTo(x1-40,y0);q.lineTo(x1,y1);q.closePath();q.clip();
 const g=q.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#eef1f8');g.addColorStop(0.7,'#d2d9e8');g.addColorStop(1,'#b7c0d6');q.fillStyle=g;q.fillRect(x0,y0,x1-x0,y1-y0);
 const r=rng(seed);q.filter='blur(3px)';for(let i=0;i<26;i++){const x=x0+r()*(x1-x0),y=y0+12+r()*(y1-y0-20);q.fillStyle=r()<0.5?'rgba(150,160,190,.18)':'rgba(255,255,255,.35)';q.beginPath();q.ellipse(x,y,30+r()*60,5+r()*6,0,0,6.28);q.fill();}q.filter='none';
 q.restore();}
function pubFolk(q){q.save();q.beginPath();q.rect(786,1072,228,146);q.clip();
 for(const [x,col,hair,dir] of [[846,'#3f6e8c','#2a1a12',1],[936,'#b0443c','#6a3a20',-1]]){const y=1158;
  q.fillStyle=col;q.beginPath();q.ellipse(x,y+46,30,30,0,Math.PI,0);q.fill();
  q.fillStyle='#e2b48f';q.beginPath();q.ellipse(x,y,14,17,0,0,6.28);q.fill();q.fillStyle='rgba(255,200,140,.4)';q.beginPath();q.ellipse(x+dir*4,y+2,7,9,0,0,6.28);q.fill();
  q.fillStyle=hair;q.beginPath();q.ellipse(x-dir*2,y-9,16,10,0,Math.PI,0);q.fill();q.beginPath();q.ellipse(x-dir*11,y-2,5,10,0,0,6.28);q.fill();
  q.fillStyle='#2a1a14';q.beginPath();q.arc(x+dir*5,y-1,1.6,0,6.28);q.fill();q.strokeStyle='rgba(120,60,40,.8)';q.lineWidth=1.3;q.beginPath();q.arc(x+dir*4,y+7,3.5,0.3,2.6);q.stroke();}
 q.fillStyle='#e8d6a0';q.fillRect(870,1168,12,16);q.fillStyle='#fff6dc';q.fillRect(870,1166,12,4);q.fillStyle='#e2b48f';q.beginPath();q.ellipse(868,1180,5,6,0,0,6.28);q.fill();
 q.restore();}
function snowHouses(q){pubFolk(q);
 roofSnow(q,B[0].x0-20,B[0].x1+10,B[0].ridge,B[0].eave,1);roofSnow(q,B[1].x0-10,B[1].x1+10,B[1].ridge,B[1].eave,2);roofSnow(q,B[2].x0-10,B[2].x1+20,B[2].ridge,B[2].eave,3);
 // the chimneys + dormer stand up out of the snow: redraw them over the roof snow, then cap them
 chimney(q,250,B[0].ridge-70,52,80);chimney(q,420,B[1].ridge-74,56,84);chimney(q,960,B[2].ridge-66,50,76);
 q.fillStyle='#2a2f3a';q.beginPath();q.moveTo(560,606);q.lineTo(610,566);q.lineTo(660,606);q.closePath();q.fill();q.fillStyle='#8a4a3a';q.fillRect(570,606,80,70);q.fillStyle='rgba(14,20,40,.5)';q.fillRect(570,606,80,70);
 win(q,586,620,48,46,warmRoom('rgba(255,196,120,.95)','rgba(150,80,40,.9)'),false);
 {const g=q.createLinearGradient(0,566,0,608);g.addColorStop(0,'#eef1f8');g.addColorStop(1,'#c6cee0');q.fillStyle=g;q.beginPath();q.moveTo(558,607);q.lineTo(610,565);q.lineTo(662,607);q.closePath();q.fill();}snowCap(q,556,608,610,566,10,31);snowCap(q,610,566,664,608,10,32);snowCap(q,580,670,640,670,6,33);
 for(const [x,y,w] of [[250,B[0].ridge-70,52],[420,B[1].ridge-74,56],[960,B[2].ridge-66,50]]){snowCap(q,x-6,y-8,x+w+6,y-8,9,x);
  for(const px of [x+w*0.28,x+w*0.72])snowCap(q,px-9,y-28,px+9,y-28,4,px|0);}
 for(const [i,b] of B.entries()){const x0=b.x0-(i?10:20),x1=b.x1+(i==2?20:10);snowCap(q,x0-6,b.eave+1,x1+6,b.eave+1,14,40+i);snowCap(q,x0+40,b.ridge,x1-40,b.ridge,10,50+i);}
 // sills + fascia tops + door hoods
 for(const [x,y,w,h] of [[46,830,92,122],[206,830,92,122],[388,1080,96,118],[598,1080,96,118],[404,800,78,104],[500,800,78,104],[600,800,78,104],[780,840,90,120],[930,840,90,120],[24,1068,220,150],[786,1072,228,146],[272,1072,56,96]])
  snowCap(q,x-8,y+h+4,x+w+8,y+h+4,8,x+y);
 snowCap(q,B[0].x0,1004,B[0].x1,1004,10,61);snowCap(q,B[2].x0,1000,B[2].x1,1000,10,62);
 // pavement buried: a drift banked against every house front, deeper in the doorways' corners
 const P=new Path2D();P.moveTo(-20,GND+40);for(let x=-20;x<=W+20;x+=14)P.lineTo(x,GND-8-14*(0.6+0.4*Math.sin(x*0.011+0.4)+0.2*Math.sin(x*0.043)));P.lineTo(W+20,GND+40);P.closePath();
 q.save();q.filter='blur(2.5px)';q.fillStyle='#d3d9e8';q.fill(P);q.restore();q.save();q.clip(P);const gg=q.createLinearGradient(0,GND-30,0,GND+40);gg.addColorStop(0,'rgba(255,255,255,.55)');gg.addColorStop(1,'rgba(140,150,185,.3)');q.fillStyle=gg;q.fillRect(-20,GND-40,W+40,80);q.restore();}
// the square under snow, low-contrast wind ripples, drifts round the planter
function groundPaint(q){let g=q.createLinearGradient(0,GND+20,0,H);g.addColorStop(0,'#9ea8c0');g.addColorStop(0.35,'#bcc4d6');g.addColorStop(1,'#d6dcea');q.fillStyle=g;q.fillRect(0,GND+20,W,H-GND-20);
 const r=rng(19);q.save();q.filter='blur(2px)';q.lineCap='round';q.filter='blur(16px)';for(let i=0;i<18;i++){const x=r()*W,y=GND+80+r()*(H-GND-100);q.fillStyle=i%2?'rgba(255,255,255,.22)':'rgba(120,132,170,.16)';q.beginPath();q.ellipse(x,y,120+r()*160,18+r()*22,0,0,6.28);q.fill();}q.filter='blur(2px)';
 for(let i=0;i<30;i++){const y=GND+40+Math.pow(r(),0.8)*(H-GND-50),d=(y-GND)/(H-GND),x=r()*W,L=(50+r()*150)*(0.5+d);
  q.strokeStyle=`rgba(110,120,155,${0.06+0.05*d})`;q.lineWidth=1.5+d*3;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+L*0.5,y-3-d*4,x+L,y);q.stroke();
  q.strokeStyle=`rgba(255,255,255,${0.2+0.15*d})`;q.lineWidth=1+d*2;q.beginPath();q.moveTo(x+4,y-2-d*2);q.quadraticCurveTo(x+L*0.5,y-6-d*6,x+L-4,y-2-d*2);q.stroke();}q.restore();
 //@@PLANTER@@
 const pc=TR.cx,py=TR.base;
 // the soil inside the ring is buried; a cap along the rim; drift banked against the front of the ring (wind from the right piles it on the right)
 q.fillStyle='#dfe4f0';q.beginPath();q.ellipse(pc,py-6,262,34,0,0,6.28);q.fill();
 {const n=60,rr2=rng(71);q.fillStyle='#e8ecf6';q.beginPath();for(let k=0;k<=n;k++){const a=Math.PI+k/n*Math.PI,x=pc+Math.cos(a)*292,y=py+Math.sin(a)*47-6-rr2()*4;k?q.lineTo(x,y):q.moveTo(x,y);}
  for(let k=n;k>=0;k--){const a=Math.PI+k/n*Math.PI;q.lineTo(pc+Math.cos(a)*262,py+Math.sin(a)*34-4);}q.closePath();q.fill();}
 {const n=60,rr2=rng(72);q.fillStyle='#e8ecf6';q.beginPath();for(let k=0;k<=n;k++){const a=k/n*Math.PI,x=pc+Math.cos(a)*294,y=py+Math.sin(a)*48-5-rr2()*5;k?q.lineTo(x,y):q.moveTo(x,y);}
  for(let k=n;k>=0;k--){const a=k/n*Math.PI;q.lineTo(pc+Math.cos(a)*282,py+Math.sin(a)*44+3);}q.closePath();q.fill();}
 const D=new Path2D();D.moveTo(pc-300,py+64);for(let k=0;k<=40;k++){const a=Math.PI-k/40*Math.PI,x=pc+Math.cos(a)*300,yb=py+64+Math.sin(a)*48,h=10+28*Math.max(0,Math.cos(a))+10*Math.sin(a*5)**2;D.lineTo(x,yb-h);}
 for(let k=40;k>=0;k--){const a=Math.PI-k/40*Math.PI;D.lineTo(pc+Math.cos(a)*(320+20*Math.cos(a)),py+70+Math.sin(a)*58);}D.closePath();
 q.fillStyle='#c9d0e1';q.fill(D);{const lx=LAMP.x,ly=LAMP.base;q.fillStyle='#d3d9e8';q.beginPath();q.moveTo(lx-70,ly+6);q.quadraticCurveTo(lx-30,ly-16,lx,ly-18);q.quadraticCurveTo(lx+40,ly-14,lx+80,ly+6);q.closePath();q.fill();}q.save();q.clip(D);const dg=q.createLinearGradient(0,py+20,0,py+130);dg.addColorStop(0,'rgba(255,255,255,.5)');dg.addColorStop(1,'rgba(130,140,175,.3)');q.fillStyle=dg;q.fillRect(pc-340,py,680,140);q.restore();}
// snow on the town fir: clumps of small overlapping lumps on the tier tops, bright top + blue underside
function treeSnow(qq){const r=rng(555),cx=TR.cx;
 for(let y=TR.top+50;y<TR.base-30;y+=18+r()*16){const hw=halfW(y)*0.9;const n=Math.max(1,Math.round(hw/48+r()*1.5));
  for(let k=0;k<n;k++){const side=r()<0.5?-1:1,x=cx+side*hw*(0.08+0.92*r()),yy=y+r()*10,w=5+r()*8,m=2+((r()*3)|0),tilt=side*(0.15+r()*0.25);
   for(let j=0;j<m;j++){const lx=x+(j-(m-1)/2)*w*0.8+r()*3,ly=yy+(j-(m-1)/2)*w*0.8*tilt-r()*3,rx=w*(0.5+r()*0.5),ry=2.5+r()*2.5;
    qq.fillStyle='rgba(90,105,145,.55)';qq.beginPath();qq.ellipse(lx,ly+2,rx,ry,tilt,0,6.28);qq.fill();
    qq.fillStyle='rgba(214,222,238,.92)';qq.beginPath();qq.ellipse(lx,ly,rx,ry,tilt,0,6.28);qq.fill();
    qq.fillStyle='rgba(255,255,255,.55)';qq.beginPath();qq.ellipse(lx-1,ly-1.2,rx*0.6,ry*0.45,tilt,0,6.28);qq.fill();}}}}
// warm pools on the snow (normal blend, strong enough to read on white)
function pools(t){for(const [x,y,rx,ry,a,c] of [[LAMP.x,LAMP.base+6,240,60,0.62,'255,196,120'],[134,GND+40,190,40,0.42,'255,186,110'],[900,GND+40,200,42,0.42,'255,180,100'],[TR.cx,TR.base+80,380,90,0.32,'255,200,130'],[300,GND+30,60,20,0.3,'255,190,120']]){
 X.save();X.translate(x,y);X.scale(1,ry/rx);const g=X.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(-rx,-rx,rx*2,rx*2);X.restore();}
 // coloured glints from the tree lights on the snow in front of the planter
 const r=rng(13),C=['255,214,140','255,120,110','140,220,150','130,175,255'];for(let i=0;i<10;i++){const x=TR.cx+(r()*2-1)*260,y=TR.base+110+r()*80,c=C[i%4],al=0.16+0.06*Math.sin(WK(1+(i%3))*t+i);
  const g=X.createRadialGradient(x,y,0,x,y,40);g.addColorStop(0,`rgba(${c},${al})`);g.addColorStop(1,`rgba(${c},0)`);X.save();X.translate(x,y);X.scale(1,0.3);X.translate(-x,-y);X.fillStyle=g;X.fillRect(x-40,y-40,80,80);X.restore();}}
function smoke(t){const wn=wind(t);for(const [cx,cy,seed] of [[264,B[0].ridge-98,1],[436,B[1].ridge-102,2],[974,B[2].ridge-94,3]]){for(let i=0;i<24;i++){const p=((t/2.5+i/24+seed*0.13)%1);
 const x=cx-p*360*(0.5+wn)+Math.sin(p*7+i)*6*p,y=cy-p*50+p*p*30;const rad=12+p*46;const g=X.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,`rgba(96,98,112,${0.3*(1-p)})`);g.addColorStop(1,"rgba(96,98,112,0)");X.fillStyle=g;X.fillRect(x-rad,y-rad,rad*2,rad*2);}}}
function caption(t){if(t>6.4)return;const a=Math.min(1,0.85+t/1.0)*Math.max(0,Math.min(1,(5.9-t)/0.5));
 X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';const x=540,y=300;
 X.font="italic 500 74px Corm, serif";X.shadowColor='rgba(40,50,80,.9)';X.shadowBlur=26;X.fillStyle='#fbf6ee';
 const C1=['snowed in on the square.','stay for one more cocoa'];for(let k=0;k<2;k++){X.fillText(C1[0],x,y);X.fillText(C1[1],x,y+86);X.shadowBlur=0;}
 X.restore();}
//@@BLIZZARD@@
