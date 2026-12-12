// ===== xmassquare/ — "the town tree is lit. let it storm": a small village square at night in a thunderstorm. The town's big fir
// stands in a stone planter on the wet cobbles, dressed in warm + coloured bulbs with a star, and four strings of lights run from
// its top out to the eaves of the houses round the square. Behind: a bakery (shelves of loaves, a little tree, someone upstairs
// watching the storm with a mug), a brick house (wreath on the red door, a fire glowing in the front room, fairy lights upstairs),
// and THE BELL pub (bay window, swinging sign). A lamp post in the right foreground; warm reflections under every real light.
// Bolt 0.39 s top right, sheet flash 12.24 s. Every motion uses WK(k) → render exactly 20 s for a seamless loop.
const FLASH=[[0.39,0.7,935,1],[12.24,0.75,0,0]];
function flashAt(t){let f=0,bolt=null;for(const [lt,a,bx,hasB] of FLASH){const d=t-lt;if(d>0&&d<1.2){let v=a*Math.exp(-d*7);if(d>0.16)v+=a*0.7*Math.exp(-(d-0.16)*9);f=Math.max(f,v);if(d<0.32&&hasB)bolt={bx,d,a,seed:lt*10};}}return {f,bolt};}
const GND=1262;                                   // where the house fronts meet the pavement
const TR={cx:540,top:700,base:1610};              // the town tree
const halfW=y=>y<TR.top?0:Math.min(285,8+(y-TR.top)*0.315);
const B=[{x0:-30,x1:356,eave:772,ridge:612,col:'#d8c6a2'},{x0:356,x1:726,eave:730,ridge:566,col:'#8a4a3a'},{x0:726,x1:1110,eave:792,ridge:640,col:'#6c7c8c'}];
const LAMP={x:968,top:1118,base:1760};
const WARMS=[[LAMP.x,LAMP.top+20,280,1],[TR.cx,1150,360,0.55],[140,1130,200,0.6],[920,1130,200,0.6]];
const HOOKS=[[34,B[0].eave+6],[250,B[0].eave+6],[842,B[2].eave+6],[1050,B[2].eave+6]];
let SKY,BLDG,BLDR,GROUND,TREE,ISH;

// ---------- houses (painted once) ----------
function slates(q,x0,x1,y0,y1,base,seed){const r=rng(seed);q.save();q.beginPath();q.moveTo(x0,y1);q.lineTo(x0+40,y0);q.lineTo(x1-40,y0);q.lineTo(x1,y1);q.closePath();q.clip();
 const g=q.createLinearGradient(0,y0,0,y1);g.addColorStop(0,shade(base,0.8));g.addColorStop(1,shade(base,1.15));q.fillStyle=g;q.fillRect(x0,y0,x1-x0,y1-y0);
 for(let y=y0+10,row=0;y<y1;y+=13,row++){q.strokeStyle='rgba(10,12,18,.45)';q.lineWidth=1.2;q.beginPath();q.moveTo(x0,y);q.lineTo(x1,y);q.stroke();
  for(let x=x0+(row%2)*14;x<x1;x+=26+r()*6){q.beginPath();q.moveTo(x,y-13);q.lineTo(x,y);q.stroke();if(r()<0.15){q.fillStyle='rgba(255,255,255,.04)';q.fillRect(x+1,y-12,24,11);}}}
 q.fillStyle='rgba(180,195,230,.10)';q.fillRect(x0,y0,x1-x0,4);q.restore();
 q.strokeStyle='#1a1d24';q.lineWidth=5;q.beginPath();q.moveTo(x0-6,y1+2);q.lineTo(x1+6,y1+2);q.stroke();}
function chimney(q,x,y,w,h){q.fillStyle='#6a4034';q.fillRect(x,y,w,h);q.fillStyle='rgba(0,0,0,.25)';q.fillRect(x+w*0.6,y,w*0.4,h);
 q.strokeStyle='rgba(20,10,8,.35)';q.lineWidth=1;for(let yy=y+8;yy<y+h;yy+=9){q.beginPath();q.moveTo(x,yy);q.lineTo(x+w,yy);q.stroke();}
 q.fillStyle='#4f3027';q.fillRect(x-5,y-8,w+10,10);for(const px of [x+w*0.28,x+w*0.72]){q.fillStyle='#8a5a44';q.fillRect(px-7,y-26,14,18);q.fillStyle='#5e3c30';q.fillRect(px-8,y-28,16,4);}}
function plaster(q,b){q.fillStyle=b.col;q.fillRect(b.x0,b.eave,b.x1-b.x0,GND-b.eave);const r=rng(b.x0+500);
 const g=q.createLinearGradient(0,b.eave,0,GND);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(0.4,'rgba(0,0,0,.15)');g.addColorStop(1,'rgba(0,0,0,.3)');q.fillStyle=g;q.fillRect(b.x0,b.eave,b.x1-b.x0,GND-b.eave);
 if(b.col==='#8a4a3a'){q.strokeStyle='rgba(40,18,12,.35)';q.lineWidth=1;for(let y=b.eave+6,row=0;y<GND;y+=10,row++){q.beginPath();q.moveTo(b.x0,y);q.lineTo(b.x1,y);q.stroke();for(let x=b.x0+(row%2)*12;x<b.x1;x+=24){q.beginPath();q.moveTo(x,y-10);q.lineTo(x,y);q.stroke();}}}
 else for(let i=0;i<25;i++){q.fillStyle=`rgba(0,0,0,${0.012+r()*0.015})`;q.beginPath();q.ellipse(b.x0+r()*(b.x1-b.x0),b.eave+r()*(GND-b.eave),10+r()*30,6+r()*14,0,0,6.28);q.fill();}
 // night: the walls sit in deep blue shadow, a little lifted toward the lit ground floor
 q.fillStyle='rgba(14,20,40,.45)';q.fillRect(b.x0,b.eave,b.x1-b.x0,GND-b.eave);}
// a lit window: glass with an interior, frame + glazing bars, sill (interior drawn by fn into the clipped glass)
function win(q,x,y,w,h,fn,bars=true){q.save();q.beginPath();q.rect(x,y,w,h);q.clip();fn(q,x,y,w,h);q.restore();
 q.strokeStyle='#efe8d8';q.lineWidth=5;q.strokeRect(x,y,w,h);if(bars){q.lineWidth=3;q.beginPath();q.moveTo(x+w/2,y);q.lineTo(x+w/2,y+h);q.moveTo(x,y+h*0.45);q.lineTo(x+w,y+h*0.45);q.stroke();}
 q.fillStyle='#d8d0bf';q.fillRect(x-8,y+h,w+16,8);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x-8,y+h+8,w+16,4);}
const warmRoom=(c0,c1)=>(q,x,y,w,h)=>{const g=q.createRadialGradient(x+w*0.5,y+h*0.6,4,x+w*0.5,y+h*0.6,Math.max(w,h));g.addColorStop(0,c0);g.addColorStop(1,c1);q.fillStyle=g;q.fillRect(x,y,w,h);};
function housesPaint(q){
 // roofs + chimneys first (behind the eave lines)
 slates(q,B[0].x0-20,B[0].x1+10,B[0].ridge,B[0].eave,'#3b4250',3);chimney(q,250,B[0].ridge-70,52,80);
 slates(q,B[1].x0-10,B[1].x1+10,B[1].ridge,B[1].eave,'#343a48',5);chimney(q,420,B[1].ridge-74,56,84);
 // dormer on the brick house
 q.fillStyle='#2a2f3a';q.beginPath();q.moveTo(560,606);q.lineTo(610,566);q.lineTo(660,606);q.closePath();q.fill();q.fillStyle='#8a4a3a';q.fillRect(570,606,80,70);q.fillStyle='rgba(14,20,40,.5)';q.fillRect(570,606,80,70);
 win(q,586,620,48,46,warmRoom('rgba(255,196,120,.95)','rgba(150,80,40,.9)'),false);
 slates(q,B[2].x0-10,B[2].x1+20,B[2].ridge,B[2].eave,'#3a404c',7);chimney(q,960,B[2].ridge-66,50,76);
 for(const b of B)plaster(q,b);
 // ---- the bakery (left) ----
 const b0=B[0];q.fillStyle='#21402f';q.fillRect(b0.x0,1004,b0.x1-b0.x0,44);q.fillStyle='#16291f';q.fillRect(b0.x0,1044,b0.x1-b0.x0,6);
 q.font="600 28px Georgia, serif";q.textAlign='center';q.fillStyle='#e2c27a';q.fillText('BAKERY',170,1036);
 win(q,24,1068,220,150,(q,x,y,w,h)=>{warmRoom('rgba(255,214,150,1)','rgba(190,120,60,1)')(q,x,y,w,h);
   for(const sy of [y+48,y+96]){q.fillStyle='#6a4228';q.fillRect(x,sy,w,6);for(let i=0;i<7;i++){const lx=x+14+i*30;q.fillStyle=i%3?'#c98a45':'#b5732f';q.beginPath();q.ellipse(lx,sy-9,12,8,0,0,6.28);q.fill();q.strokeStyle='rgba(255,230,180,.6)';q.lineWidth=1.2;q.beginPath();q.moveTo(lx-6,sy-12);q.lineTo(lx-2,sy-6);q.moveTo(lx,sy-13);q.lineTo(lx+4,sy-7);q.stroke();}}
   q.fillStyle='#e9dcc4';q.fillRect(x,y+h-26,w,26);for(let i=0;i<4;i++){q.fillStyle=['#e8a0a8','#f3e2b8','#c8a07a','#e8a0a8'][i];q.beginPath();q.arc(x+30+i*48,y+h-30,13,Math.PI,0);q.fill();}},true);
 q.fillStyle='#2b241e';q.fillRect(262,1060,76,GND-1060);win(q,272,1072,56,96,warmRoom('rgba(255,200,130,.9)','rgba(150,90,40,.9)'),false);q.fillStyle='#c9a24a';q.beginPath();q.arc(320,1180,4,0,6.28);q.fill();
 win(q,46,830,92,122,warmRoom('rgba(255,190,110,.95)','rgba(120,60,30,.95)'));        // upstairs left: the watcher (live layer)
 win(q,206,830,92,122,(q,x,y,w,h)=>{q.fillStyle='#2a2430';q.fillRect(x,y,w,h);warmRoom('rgba(255,170,90,.45)','rgba(40,24,30,0)')(q,x,y,w,h);q.fillStyle='#7a3b44';q.fillRect(x,y,w*0.3,h);q.fillRect(x+w*0.72,y,w*0.28,h);});
 // ---- the brick house (middle, mostly behind the tree) ----
 const b1=B[1];win(q,388,1080,96,118,warmRoom('rgba(255,170,90,1)','rgba(130,50,24,1)'));
 win(q,598,1080,96,118,warmRoom('rgba(255,200,130,.95)','rgba(110,60,40,.95)'));
 q.fillStyle='#8f1f24';q.fillRect(504,1066,74,GND-1066);q.fillStyle='rgba(0,0,0,.3)';q.fillRect(504,1066,74,GND-1066);
 win(q,404,800,78,104,(q,x,y,w,h)=>{q.fillStyle='#231d2a';q.fillRect(x,y,w,h);});
 win(q,500,800,78,104,warmRoom('rgba(255,206,140,.9)','rgba(120,70,50,.9)'));win(q,600,800,78,104,(q,x,y,w,h)=>{q.fillStyle='#2b2232';q.fillRect(x,y,w,h);for(let i=0;i<9;i++){q.fillStyle=['#ffd27a','#ff8a7a','#9fe0a0'][i%3];q.beginPath();q.arc(x+6+i*8.5,y+10+Math.sin(i*1.2)*5,2.4,0,6.28);q.fill();}warmRoom('rgba(255,180,110,.35)','rgba(0,0,0,0)')(q,x,y,w,h);});
 // ---- THE BELL (right) ----
 const b2=B[2];q.fillStyle='#1d2638';q.fillRect(b2.x0,1000,b2.x1-b2.x0,46);q.font="600 30px Georgia, serif";q.fillStyle='#e2c27a';q.fillText('THE BELL',866,1033);
 q.fillStyle='#3a2a22';q.fillRect(774,1060,252,170);
 win(q,786,1072,228,146,(q,x,y,w,h)=>{warmRoom('rgba(255,190,110,1)','rgba(140,70,30,1)')(q,x,y,w,h);q.fillStyle='#5a3422';q.fillRect(x,y+h-40,w,40);
   for(let i=0;i<10;i++){q.fillStyle=['#5e8a5a','#a8743a','#c8b070','#7a3b44'][i%4];q.fillRect(x+16+i*20,y+30-(i%3)*4,9,24+(i%3)*4);}q.fillStyle='#4a2c1e';q.fillRect(x,y+56,w,5);
   for(const [hx,hc] of [[60,'#2a1e1c'],[150,'#3a2620']]){q.fillStyle=hc;q.beginPath();q.arc(x+hx,y+h-60,16,0,6.28);q.fill();q.beginPath();q.ellipse(x+hx,y+h-24,26,30,0,Math.PI,0);q.fill();}},true);
 win(q,780,840,90,120,(q,x,y,w,h)=>{q.fillStyle='#262230';q.fillRect(x,y,w,h);q.fillStyle='rgba(230,220,200,.7)';q.fillRect(x,y+h*0.35,w,h*0.65);warmRoom('rgba(255,190,110,.6)','rgba(0,0,0,0)')(q,x,y+h*0.35,w,h*0.65);});
 win(q,930,840,90,120,warmRoom('rgba(255,200,120,.9)','rgba(120,60,30,.9)'));
 // pub sign bracket (the sign itself swings, live)
 q.strokeStyle='#14161a';q.lineWidth=5;q.beginPath();q.moveTo(962,930);q.lineTo(962,950);q.lineTo(1022,950);q.stroke();q.lineWidth=2;q.beginPath();q.moveTo(962,938);q.lineTo(998,950);q.stroke();
 // eave fascia boards over every house front
 for(const b of B){q.fillStyle='#1a1d24';q.fillRect(b.x0,b.eave-2,b.x1-b.x0,9);}
 // pavement in front of the houses
 q.fillStyle='#3a3e46';q.fillRect(-20,GND,W+40,30);q.fillStyle='#575c66';q.fillRect(-20,GND+28,W+40,8);}
// ---------- the square: trapezoid setts converging to a vanishing point ----------
function groundPaint(q){const VP=[540,1060];const g=q.createLinearGradient(0,GND+36,0,H);g.addColorStop(0,'#1d222c');g.addColorStop(1,'#2a2e36');q.fillStyle=g;q.fillRect(0,GND+36,W,H-GND-36);
 const r=rng(17);let y=GND+38,hgt=10;
 while(y<H){const y2=y+hgt;const k1=(y-VP[1])/(H-VP[1]),k2=(y2-VP[1])/(H-VP[1]);const sw=34;
  for(let i=-30;i<=30;i++){const off=(Math.round(y)%2)*0.5;const xa=VP[0]+(i+off)*sw/((1-k1)*0.0+1)*k1*3.2,xb=VP[0]+(i+1+off)*sw*k1*3.2,xc=VP[0]+(i+1+off)*sw*k2*3.2,xd=VP[0]+(i+off)*sw*k2*3.2;
   if(Math.max(xa,xd)<-40||Math.min(xb,xc)>W+40)continue;const v=26+r()*16;q.fillStyle=`rgb(${v},${v+3},${v+10})`;const gap=1+k1*2.5;
   q.beginPath();q.moveTo(xa+gap,y+gap*0.6);q.lineTo(xb-gap,y+gap*0.6);q.lineTo(xc-gap,y2-gap*0.6);q.lineTo(xd+gap,y2-gap*0.6);q.closePath();q.fill();
   q.fillStyle='rgba(150,165,200,.07)';q.fillRect(Math.min(xa,xd)+gap,y+gap*0.6,Math.abs(xb-xa)*0.8,1.6);}
  y=y2;hgt*=1.085;}
 // standing water: darker, smoother patches that will take the reflections
 q.filter='blur(14px)';for(const [x,yy,rx,ry] of [[180,1500,170,26],[760,1470,150,22],[420,1760,260,40],[900,1700,140,30]]){q.fillStyle='rgba(8,12,20,.55)';q.beginPath();q.ellipse(x,yy,rx,ry,0,0,6.28);q.fill();}q.filter='none';
 // stone planter ring round the tree
 const pc=TR.cx,py=TR.base;q.fillStyle='rgba(0,0,0,.45)';q.filter='blur(8px)';q.beginPath();q.ellipse(pc,py+70,310,52,0,0,6.28);q.fill();q.filter='none';
 q.fillStyle='#4a4c52';q.beginPath();q.ellipse(pc,py,290,46,0,0,6.28);q.fill();q.fillStyle='#2a2420';q.beginPath();q.ellipse(pc,py-6,262,34,0,0,6.28);q.fill();
 const rs=rng(9);for(let i=0;i<28;i++){const a=i/28*Math.PI*2;if(Math.sin(a)<-0.2)continue;const x=pc+Math.cos(a)*276,yy=py+Math.sin(a)*40;q.fillStyle=`rgb(${80+rs()*30|0},${80+rs()*28|0},${86+rs()*28|0})`;q.beginPath();q.ellipse(x,yy,22,12+Math.sin(a)*4,a*0.15,0,6.28);q.fill();q.strokeStyle='rgba(10,10,14,.6)';q.lineWidth=1.4;q.stroke();}
 q.fillStyle='#5a5e66';q.beginPath();q.moveTo(pc-290,py);q.ellipse(pc,py,290,46,0,Math.PI,0,true);q.lineTo(pc+290,py+64);q.ellipse(pc,py+64,290,46,0,0,Math.PI);q.closePath();q.fill();
 for(let row=0;row<3;row++)for(let i=0;i<14;i++){const a=Math.PI*(i+(row%2)*0.5)/14;const x=pc-Math.cos(a)*290,yy=py+Math.sin(a)*46+row*21;q.strokeStyle='rgba(18,18,24,.55)';q.lineWidth=1.4;q.beginPath();q.moveTo(x,yy+1);q.lineTo(x,yy+20);q.stroke();}
 for(let row=1;row<3;row++){q.strokeStyle='rgba(18,18,24,.55)';q.beginPath();q.ellipse(pc,py+row*21,290,46,0,0,Math.PI);q.stroke();}
 const sh=q.createLinearGradient(pc-290,0,pc+290,0);sh.addColorStop(0,'rgba(0,0,0,.35)');sh.addColorStop(0.4,'rgba(255,200,140,.08)');sh.addColorStop(1,'rgba(0,0,0,.4)');q.fillStyle=sh;q.beginPath();q.moveTo(pc-290,py);q.ellipse(pc,py,290,46,0,Math.PI,0,true);q.lineTo(pc+290,py+64);q.ellipse(pc,py+64,290,46,0,0,Math.PI);q.closePath();q.fill();
 q.strokeStyle='#6e727a';q.lineWidth=3;q.beginPath();q.ellipse(pc,py,290,46,0,0,Math.PI);q.stroke();}
// ---------- the town fir: needle sprays over a dark cone, painted once (front tiers lit warm by its own bulbs) ----------
function treeBuild(){const s=1.5,w=640,h=TR.base-TR.top+90,[c,q]=[document.createElement('canvas'),null];c.width=w*s;c.height=h*s;const g2=c.getContext('2d');g2.scale(s,s);g2.translate(-(TR.cx-320),-(TR.top-50));
 const r=rng(321),cx=TR.cx,qq=g2;
 qq.fillStyle='#08150e';qq.beginPath();qq.moveTo(cx,TR.top+12);for(let y=TR.top+12;y<=TR.base;y+=20)qq.lineTo(cx+halfW(y)*0.8,y);for(let y=TR.base;y>=TR.top+12;y-=20)qq.lineTo(cx-halfW(y)*0.8,y);qq.fill();
 const G=['#0b2016','#10291c','#163423','#1d402b','#264d35','#2f5a3f'];
 const spray=(x,y,ang,len,lit)=>{const n=Math.max(4,len/6|0);qq.lineCap='round';
  for(let i=0;i<n;i++){const u=i/n,px=x+Math.cos(ang)*len*u,py=y+Math.sin(ang)*len*u+u*u*len*0.2;
   for(const sd of [-1,1]){const a=ang+sd*(0.75+r()*0.35)+0.25,l=8+r()*10*(1-u*0.4);
    qq.strokeStyle=G[Math.min(5,Math.max(0,(lit*4+r()*2.2)|0))];qq.lineWidth=2.2+r()*0.9;qq.beginPath();qq.moveTo(px,py);qq.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);qq.stroke();}}};
 for(let pass=0;pass<3;pass++){
  for(let y=TR.top+26;y<TR.base-10;y+=40+r()*14){const hw=halfW(y+46);const nb=3+Math.round(hw/24);
   for(let k=0;k<nb;k++){const side=k%2?1:-1,reach=hw*(0.5+0.5*r()),x0=cx+side*hw*0.12*r();const ang=side>0?(0.34+r()*0.35):(Math.PI-0.34-r()*0.35);
    spray(x0,y+r()*16,ang,reach,pass*0.3+0.08);}
   // sprays from the trunk line fanning down both ways, so the middle of each tier is as full as its sides (no seam)
   for(let k=0;k<4+pass;k++){const sd=k%2?1:-1;spray(cx+(r()-0.5)*hw*0.3,y+4+r()*20,Math.PI/2-sd*(0.5+r()*0.6),hw*(0.35+0.3*r()),pass*0.3+0.1);}
   for(let k=0;k<(pass==2?5:2);k++){const x=cx+(r()*2-1)*hw*0.7,yy=y+10+r()*30;for(let j=0;j<5;j++)spray(x,yy,Math.PI/2+(r()*2-1)*1.3,14+r()*14,0.3+pass*0.25);}}}
 // warm light from its own bulbs on the front, cool storm rim on the right edge
 qq.globalCompositeOperation='source-atop';const wg=qq.createRadialGradient(cx-30,TR.top+520,30,cx,TR.top+520,420);wg.addColorStop(0,'rgba(255,170,90,.22)');wg.addColorStop(1,'rgba(255,170,90,0)');qq.fillStyle=wg;qq.fillRect(cx-320,TR.top-50,640,h);
 const cg=qq.createLinearGradient(cx+120,0,cx+300,0);cg.addColorStop(0,'rgba(120,140,190,0)');cg.addColorStop(1,'rgba(120,140,190,.16)');qq.fillStyle=cg;qq.fillRect(cx-320,TR.top-50,640,h);
 qq.globalCompositeOperation='source-over';TREE=c;
 // bulbs: on drooping swags round the tree (only the ones on the front half are kept)
 const rb=rng(77),C=['255,214,140','255,214,140','255,214,140','255,110,100','130,210,150','120,170,255','255,196,90'];ISH=[];
 for(let s2=0;s2<9;s2++){const y0=TR.top+70+s2*86;for(let i=0;i<=26;i++){const u=i/26,a=u*Math.PI;const hw=halfW(y0+u*60)*0.9,x=cx-Math.cos(a)*hw,y=y0+u*60+Math.sin(a)*22-Math.sin(a*3)*5;
   if(rb()<0.1)continue;ISH.push({x,y,c:C[(rb()*C.length)|0],k:1+((rb()*3)|0),ph:rb()*6.28});}}}
const treeSway=t=>0.004*Math.sin(WK(1)*t)+0.003*(gust(t)-0.55);
function treeOn(t){X.translate(TR.cx,TR.base);X.rotate(treeSway(t));X.translate(-TR.cx,-TR.base);}
function tree(t){X.save();treeOn(t);X.drawImage(TREE,TR.cx-320,TR.top-50,640,TR.base-TR.top+90);
 for(const b of ISH){const tw=0.72+0.28*Math.sin(WK(b.k)*t+b.ph);const g=X.createRadialGradient(b.x,b.y,0,b.x,b.y,22);g.addColorStop(0,`rgba(${b.c},${0.5*tw})`);g.addColorStop(1,`rgba(${b.c},0)`);X.fillStyle=g;X.fillRect(b.x-22,b.y-22,44,44);
  X.fillStyle=`rgba(${b.c},${0.9+0.1*tw})`;ell(X,b.x,b.y,3.4,4.4);X.fill();X.fillStyle='rgba(255,255,255,.65)';ell(X,b.x-0.8,b.y-1.6,1.1,1.5);X.fill();}
 // the star on the tip, a soft halo breathing
 const sx=TR.cx,sy=TR.top-4;const sg=X.createRadialGradient(sx,sy,2,sx,sy,90);sg.addColorStop(0,`rgba(255,226,140,${0.55+0.12*Math.sin(WK(2)*t)})`);sg.addColorStop(1,'rgba(255,226,140,0)');X.fillStyle=sg;X.fillRect(sx-90,sy-90,180,180);
 X.fillStyle='#ffd23f';X.strokeStyle='#a67a10';X.lineWidth=2;X.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr2=k%2?11:28;X.lineTo(sx+Math.cos(a)*rr2,sy+Math.sin(a)*rr2);}X.closePath();X.fill();X.stroke();
 X.restore();}
// strings of lights from just under the star out to hooks on the eaves; they sag and swing with the gusts
function strings(t){const sw=treeSway(t);const top=[TR.cx+Math.sin(sw)*(TR.base-TR.top-30),TR.top+30];
 HOOKS.forEach(([hx,hy],j)=>{const pts=[],n=34,sag=26+Math.abs(hx-TR.cx)*0.02,swing=Math.sin(WK(2)*t+j*1.7)*6*gust(t);
  for(let i=0;i<=n;i++){const u=i/n;pts.push([lerp(top[0],hx,u)+Math.sin(u*Math.PI)*swing*0.4,lerp(top[1],hy,u)+Math.sin(u*Math.PI)*(sag+swing)]);}
  const r=rng(40+j),C=['255,214,140','255,214,140','255,120,110','140,220,150','255,200,90','130,175,255'];
  X.strokeStyle='rgba(16,18,22,.9)';X.lineWidth=1.8;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();
  pts.forEach((p,i)=>{if(i<2||i%2)return;const c=C[(r()*C.length)|0],tw=0.7+0.3*Math.sin(WK(1+((r()*3)|0))*t+r()*6.28);
   const g=X.createRadialGradient(p[0],p[1]+5,0,p[0],p[1]+5,22);g.addColorStop(0,`rgba(${c},${0.45*tw})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(p[0]-22,p[1]-17,44,44);
   X.fillStyle=`rgba(${c},${0.85+0.15*tw})`;ell(X,p[0],p[1]+5,3,4.4);X.fill();});
  X.fillStyle='#14161a';ell(X,hx,hy,3.6,3.6);X.fill();});}
// ---------- live details ----------
function watcher(t){const x=46,y=830,w=92,h=122;X.save();X.beginPath();X.rect(x,y,w,h);X.clip();
 const lean=Math.sin(WK(1)*t)*3,sip=Math.max(0,Math.sin(WK(1)*t-2.2))**3;const hx=x+50+lean,hy=y+86;
 X.fillStyle='#b8323a';X.beginPath();X.ellipse(hx,y+h+14,36,34,0,Math.PI,0);X.fill();                                   // red jumper shoulders
 X.fillStyle='rgba(0,0,0,.22)';X.beginPath();X.ellipse(hx+14,y+h+10,16,26,0,Math.PI,0);X.fill();
 X.fillStyle='#4a2c1c';X.beginPath();X.ellipse(hx+3,hy+4,17,22,0.1,0,6.28);X.fill();                                      // hair behind (long, down her back)
 X.fillStyle='#e9b994';X.beginPath();X.ellipse(hx,hy,12,15,0,0,6.28);X.fill();                                           // face, lit warm
 X.fillStyle='rgba(255,200,140,.45)';X.beginPath();X.ellipse(hx+4,hy+2,6,8,0,0,6.28);X.fill();
 X.fillStyle='#4a2c1c';X.beginPath();X.ellipse(hx+1,hy-11,14,7,0.15,Math.PI,0);X.fill();X.beginPath();X.ellipse(hx-9,hy-4,4,10,0.2,0,6.28);X.fill();   // fringe + side hair
 X.fillStyle='#2a1a14';X.beginPath();X.arc(hx+2,hy-1,1.6,0,6.28);X.arc(hx+9,hy-1,1.6,0,6.28);X.fill();                      // eyes looking out at the tree (to her right)
 X.strokeStyle='rgba(120,60,40,.7)';X.lineWidth=1.2;X.beginPath();X.moveTo(hx+7,hy+2);X.lineTo(hx+8,hy+5);X.stroke();X.beginPath();X.arc(hx+5,hy+7,3,0.3,2.6);X.stroke();
 X.fillStyle='rgba(225,120,110,.35)';X.beginPath();X.arc(hx+10,hy+4,3,0,6.28);X.fill();
 // mug in both hands under her chin, lifted to her lips for a sip
 const my=hy+20-sip*8;X.fillStyle='#e8dccb';X.beginPath();X.moveTo(hx-2,my);X.lineTo(hx+16,my);X.lineTo(hx+15,my+16);X.lineTo(hx-1,my+16);X.closePath();X.fill();
 X.fillStyle='rgba(0,0,0,.18)';X.fillRect(hx+10,my,5,16);X.strokeStyle='#e8dccb';X.lineWidth=2.4;X.beginPath();X.arc(hx+18,my+8,4,-1.4,1.4);X.stroke();
 X.fillStyle='#e9b994';X.beginPath();X.ellipse(hx-3,my+10,5,6,0,0,6.28);X.fill();X.beginPath();X.ellipse(hx+17,my+12,5,6,0,0,6.28);X.fill();
 X.restore();}
function pubSign(t){const a=0.05*Math.sin(WK(3)*t+0.6)+0.06*(gust(t)-0.55);X.save();X.translate(998,950);X.rotate(a);
 X.strokeStyle='#14161a';X.lineWidth=2;X.beginPath();X.moveTo(-12,0);X.lineTo(-12,18);X.moveTo(12,0);X.lineTo(12,18);X.stroke();
 X.fillStyle='#1d2638';rr(X,-34,18,68,80,6);X.fill();X.strokeStyle='#c9a24a';X.lineWidth=2.5;rr(X,-30,22,60,72,4);X.stroke();
 X.fillStyle='#d9b45a';X.beginPath();X.moveTo(0,36);X.quadraticCurveTo(-16,40,-16,66);X.lineTo(16,66);X.quadraticCurveTo(16,40,0,36);X.fill();X.beginPath();X.arc(0,70,4,0,6.28);X.fill();X.fillRect(-3,30,6,7);
 X.restore();}
function lamp(t){const {x,top,base}=LAMP;const {f}=flashAt(t);
 {const pg=X.createRadialGradient(x,base,4,x,base,200);pg.addColorStop(0,'rgba(255,200,130,.22)');pg.addColorStop(1,'rgba(255,200,130,0)');X.fillStyle=pg;X.save();X.translate(x,base);X.scale(1,0.3);X.translate(-x,-base);X.fillRect(x-200,base-200,400,400);X.restore();}
 X.fillStyle='#14171c';X.fillRect(x-7,top+40,14,base-top-40);X.fillRect(x-16,base-26,32,26);X.fillRect(x-11,top+40,22,10);
 const g=X.createRadialGradient(x,top+16,4,x,top+16,190);g.addColorStop(0,'rgba(255,214,150,.55)');g.addColorStop(1,'rgba(255,214,150,0)');X.fillStyle=g;X.fillRect(x-190,top-174,380,380);
 X.fillStyle='#14171c';X.beginPath();X.moveTo(x-26,top-6);X.lineTo(x+26,top-6);X.lineTo(x+18,top+40);X.lineTo(x-18,top+40);X.closePath();X.fill();
 X.fillStyle='#ffe2a8';X.beginPath();X.moveTo(x-20,top);X.lineTo(x+20,top);X.lineTo(x+14,top+34);X.lineTo(x-14,top+34);X.closePath();X.fill();
 X.strokeStyle='#14171c';X.lineWidth=3;X.beginPath();X.moveTo(x,top);X.lineTo(x,top+34);X.stroke();
 X.fillStyle='#14171c';X.beginPath();X.moveTo(x-34,top-4);X.lineTo(x,top-30);X.lineTo(x+34,top-4);X.closePath();X.fill();X.beginPath();X.arc(x,top-34,6,0,6.28);X.fill();
 // a wreath tied to the post
 const wy=top+150,r=rng(5);for(let i=0;i<40;i++){const a=r()*6.28,rr2=17+r()*6;X.fillStyle=['#1f4a2c','#2c5e38','#3a7046'][i%3];X.save();X.translate(x+Math.cos(a)*rr2,wy+Math.sin(a)*rr2);X.rotate(a+1.57);ell(X,0,0,7,3);X.fill();X.restore();}
 for(let i=0;i<6;i++){const a=i/6*6.28;X.fillStyle='#c42a30';ell(X,x+Math.cos(a)*19,wy+Math.sin(a)*19,3,3);X.fill();}X.fillStyle='#b3242b';X.beginPath();X.moveTo(x,wy+18);X.lineTo(x-10,wy+34);X.lineTo(x+10,wy+34);X.closePath();X.fill();}
function smoke(t){for(const [cx,cy,seed] of [[264,B[0].ridge-98,1],[436,B[1].ridge-102,2],[974,B[2].ridge-94,3]]){for(let i=0;i<24;i++){const p=((t/2.5+i/24+seed*0.13)%1);const G=gust(t-p*2);
 const x=cx+p*p*300*G+Math.sin(p*7+i)*8*p,y=cy-p*120+p*p*50;const rad=14+p*50;const g=X.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,`rgba(120,126,140,${0.16*(1-p)})`);g.addColorStop(1,'rgba(120,126,140,0)');X.fillStyle=g;X.fillRect(x-rad,y-rad,rad*2,rad*2);}}}
// reflections on the wet cobbles: blurred vertical streaks under the real lights only, rippling with the rain
let RFL=null;
function reflections(t){if(!RFL){RFL=document.createElement('canvas');RFL.width=W/8;RFL.height=H/8;}const X0=document.getElementById('c').getContext('2d');const X=RFL.getContext('2d');X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,RFL.width,RFL.height);X.setTransform(1/8,0,0,1/8,0,0);X.save();
 const R=[[134,150,0.12,'255,180,100',GND+40,1520],[300,34,0.08,'255,180,100',GND+40,1430],[900,160,0.12,'255,170,90',GND+40,1520],[LAMP.x,60,0.2,'255,200,130',LAMP.base,1920]];
 for(const [x,w,a,c,y0,y1] of R){for(let k=0;k<5;k++){const yy=y0+(y1-y0)*k/5,wob=Math.sin(WK(5)*t+k*1.9+x)*4;const g=X.createLinearGradient(0,yy,0,yy+(y1-y0)/5);g.addColorStop(0,`rgba(${c},${a*(1-k*0.15)})`);g.addColorStop(1,`rgba(${c},${a*(1-(k+1)*0.15)})`);X.fillStyle=g;X.fillRect(x-w/2*(1-k*0.08)+wob,yy,w*(1-k*0.08),(y1-y0)/5+1);}}
 // the tree's lights mirrored in the water in front of the planter: coloured soft streaks
 const r=rng(13),C=['255,214,140','255,120,110','140,220,150','130,175,255','255,214,140'];for(let i=0;i<9;i++){const x=TR.cx+(r()*2-1)*230,w=26+r()*30,y0=TR.base+50,l=90+r()*140,c=C[i%5],wob=Math.sin(WK(4)*t+i)*4;const g=X.createLinearGradient(0,y0,0,y0+l);g.addColorStop(0,`rgba(${c},${0.09+0.04*Math.sin(WK(1+(i%3))*t+i)})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(x+wob-w/2,y0,w,l);}
 X.restore();X0.save();X0.globalCompositeOperation='lighter';X0.imageSmoothingQuality='high';X0.drawImage(RFL,0,0,W,H);X0.restore();}
function ripples(t){const r=rng(61);X.strokeStyle='rgba(200,215,240,.22)';X.lineWidth=1.2;for(let i=0;i<46;i++){const x=r()*W,y=GND+60+Math.pow(r(),0.7)*(H-GND-60),per=0.6+r()*0.6,n=Math.round(LOOP/per),ph=r();const u=((t*n/LOOP)+ph)%1;const s=0.5+(y-GND)/700;
  X.globalAlpha=(1-u)*0.9;X.beginPath();X.ellipse(x,y,(3+u*16)*s,(1+u*4)*s,0,0,6.28);X.stroke();}X.globalAlpha=1;}
function caption(t){if(t>6.4)return;const a=Math.min(1,0.45+t/1.0)*Math.max(0,Math.min(1,(6.2-t)/1.5));
 X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';const x=540,y=300;
 X.font="italic 500 74px Corm, serif";X.shadowColor='rgba(255,210,160,.5)';X.shadowBlur=28;X.fillStyle='#fbf6ee';
 const C1=(window.CAP||['the town tree is lit.','let it storm']);for(let k=0;k<2;k++){X.fillText(C1[0],x,y);X.fillText(C1[1],x,y+86);X.shadowBlur=0;}
 X.restore();}
let READY=false;
function buildStatic(){let q;[SKY,q]=off();skyPaint(q);[BLDG,q]=off();housesPaint(q);[GROUND,q]=off();groundPaint(q);treeBuild();
 // flash rim: only the roof planes + ridges catch the lightning
 [BLDR,q]=off();for(const b of B){q.save();q.beginPath();q.moveTo(b.x0-20,b.eave);q.lineTo(b.x0+20,b.ridge);q.lineTo(b.x1-20,b.ridge);q.lineTo(b.x1+20,b.eave);q.closePath();q.clip();
  const fg=q.createLinearGradient(0,b.ridge,0,b.eave);fg.addColorStop(0,'rgba(150,165,220,.4)');fg.addColorStop(1,'rgba(150,165,220,.05)');q.fillStyle=fg;q.fillRect(b.x0-30,b.ridge,b.x1-b.x0+60,b.eave-b.ridge);q.restore();
  q.strokeStyle='rgba(190,205,255,.85)';q.lineWidth=3;q.beginPath();q.moveTo(b.x0+20,b.ridge);q.lineTo(b.x1-20,b.ridge);q.stroke();}
 q.fillStyle='rgba(150,165,220,.12)';q.fillRect(0,GND+36,W,H-GND);READY=true;}
window.draw=function(t){if(!READY)buildStatic();const {f}=flashAt(t);
 const z=1.0+0.03*(1-Math.cos(WK(1)*t))/2,Fx=540+14*Math.sin(WK(1)*t),Fy=1300;const ox=S*(Fx-Fx*z),oy=S*(Fy-Fy*z);
 const L=()=>X.setTransform(z,0,0,z,ox,oy),A=()=>X.setTransform(S*z,0,0,S*z,ox,oy);
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,1440,2560);
 L();X.drawImage(SKY,0,0);A();scud(t);skyLightning(t);smoke(t);
 L();X.drawImage(BLDG,0,0);if(f>0.002){X.save();X.globalAlpha=Math.min(1,f*2.2);X.globalCompositeOperation='lighter';X.drawImage(BLDR,0,0);X.restore();}
 A();watcher(t);pubSign(t);
 L();X.drawImage(GROUND,0,0);
 A();reflections(t);ripples(t);rain(t,false);tree(t);strings(t);lamp(t);rain(t,true);
 X.setTransform(S,0,0,S,0,0);grade(t);caption(t);
};
