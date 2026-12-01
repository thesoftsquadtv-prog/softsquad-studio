// Soft Ambience — "stay in tonight. the cookies are almost ready": a cosy kitchen on a snowy December night.
// Cream enamel range on the left with a copper kettle steaming on the back burner and ginger-star cookies browning behind the
// glowing oven window; a ginger cat sits on the floor in front of it, watching them (tail curling on the boards, ear flick).
// Sash window over the counter: snowy spruces, a far lit cabin, snow in 3 depths, fairy lights on hooks along the top.
// Counter: mixing bowl + whisk, rolling pin on flour with a star cutter, cooling rack of iced stars + one gingerbread man,
// recipe card against the tiles. Open shelves on the right: jars, mugs on hooks, a trailing plant, warm under-shelf light.
// Every motion uses WK(k) so 20 s renders loop seamlessly. Design space 1080x1920, rendered 1440x2560.
const C=document.getElementById('c');const X=C.getContext('2d');const W=1080,H=1920,S=1440/1080;
function rng(seed){let s=(seed*2654435761)>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}
const LOOP=20,WK=k=>2*Math.PI*k/LOOP;
function off(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=u=>u<0?0:u>1?1:u*u*(3-2*u),lerp=(a,b,u)=>a+(b-a)*u;
// layout
const CT=1196,CF=1240,CB=1262;                   // counter: back edge of the top, front edge, bottom of the front lip
const FLY=1668;                                  // floor line
const RG={x0:58,x1:372};                         // range (cream enamel)
const OV={x0:96,x1:334,y0:1382,y1:1540};          // oven window
const WN={x0:470,x1:850,y0:396,y1:930};          // window glass
const SH=[{y:600,x0:892,x1:1080},{y:820,x0:892,x1:1080}]; // open shelves
const CAT=[214,1790],CATK=0.66;
function ovenLevel(t){return 0.86+0.06*Math.sin(WK(3)*t)+0.04*Math.sin(WK(7)*t+1)+0.03*Math.sin(WK(13)*t+2);}
const flick=t=>{const d=((t-11.2)%LOOP+LOOP)%LOOP;return d<0.7?Math.sin(d/0.7*Math.PI):0;};

let ROOM=null,OUT=null;const R=1.5;
function rr(q,x,y,w,h,r){q.beginPath();q.roundRect(x,y,w,h,r);}
function tiles(q,x0,y0,x1,y1,seed){const r=rng(seed);q.save();q.beginPath();q.rect(x0,y0,x1-x0,y1-y0);q.clip();
 q.fillStyle='#8f7f68';q.fillRect(x0,y0,x1-x0,y1-y0);
 const th=30,tw=64;for(let row=0;y0+row*(th+3)<y1;row++){const y=y0+row*(th+3);for(let x=x0-(row%2)*tw/2-4;x<x1;x+=tw+3){
  const k=0.94+r()*0.08;const g=q.createLinearGradient(0,y,0,y+th);g.addColorStop(0,`rgb(${216*k|0},${200*k|0},${176*k|0})`);g.addColorStop(1,`rgb(${192*k|0},${174*k|0},${148*k|0})`);
  q.fillStyle=g;rr(q,x,y,tw,th,4);q.fill();q.fillStyle='rgba(255,240,215,.22)';q.fillRect(x+6,y+4,tw-14,3);}}
 q.restore();}
function buildRoom(){const [c,q]=off(W*R,H*R);q.scale(R,R);
 // warm plaster wall, darker toward the ceiling
 const wg=q.createLinearGradient(0,0,0,CT);wg.addColorStop(0,'#3a2b22');wg.addColorStop(0.35,'#6b5442');wg.addColorStop(1,'#8a6f55');q.fillStyle=wg;q.fillRect(0,0,W,CT);
 const r=rng(3);q.globalAlpha=0.05;for(let i=0;i<9000;i++){q.fillStyle=r()>0.5?'#fff':'#000';q.fillRect(r()*W,r()*CT,2,2);}q.globalAlpha=1;
 // ceiling beams
 const bg=q.createLinearGradient(0,0,0,64);bg.addColorStop(0,'#1a110c');bg.addColorStop(1,'#2e1e14');q.fillStyle=bg;q.fillRect(0,0,W,60);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(0,60,W,10);
 // backsplash tiles: full height behind the range up to the hood, sill height under the window, up to the lower shelf on the right
 tiles(q,0,866,W,CT,11);
 q.fillStyle='rgba(60,40,25,.25)';q.fillRect(0,CT-14,W,14);
 // range hood: plaster chimney flaring to a canopy with a wooden trim, warm light under it
 const hd=new Path2D();hd.moveTo(150,64);hd.lineTo(280,64);hd.lineTo(282,690);hd.bezierCurveTo(300,730,350,770,392,810);hd.lineTo(392,860);hd.lineTo(38,860);hd.lineTo(38,810);hd.bezierCurveTo(80,770,130,730,148,690);hd.closePath();
 q.save();q.filter='blur(14px)';q.fillStyle='rgba(20,12,8,.45)';q.translate(10,14);q.fill(hd);q.restore();
 const hg=q.createLinearGradient(38,0,392,0);hg.addColorStop(0,'#cdbda4');hg.addColorStop(0.45,'#e9dcc4');hg.addColorStop(1,'#b9a88e');q.fillStyle=hg;q.fill(hd);
 const hv=q.createLinearGradient(0,64,0,640);hv.addColorStop(0,'rgba(40,25,15,.55)');hv.addColorStop(1,'rgba(40,25,15,0)');q.fillStyle=hv;q.fill(hd);
 q.fillStyle='#6b4428';q.fillRect(30,830,370,30);q.fillStyle='rgba(255,220,170,.25)';q.fillRect(30,830,370,4);q.fillStyle='rgba(0,0,0,.3)';q.fillRect(30,858,370,6);
 for(const lx of [130,300]){const lg=q.createRadialGradient(lx,866,1,lx,866,26);lg.addColorStop(0,'rgba(255,225,160,.95)');lg.addColorStop(1,'rgba(255,225,160,0)');q.fillStyle=lg;q.fillRect(lx-30,850,60,40);q.fillStyle='#fff3d0';q.beginPath();q.ellipse(lx,865,10,3,0,0,6.28);q.fill();}
 // a little wooden spoon rack + hanging utensils on the hood side? keep the hood clean: one small sprig of fir with a red ribbon tied to the trim
 // window: deep reveal, wooden sash frame, sill
 const {x0,x1,y0,y1}=WN;q.fillStyle='#2a1c13';q.fillRect(x0-34,y0-34,x1-x0+68,y1-y0+60);
 const rv=q.createLinearGradient(x0-34,0,x0,0);rv.addColorStop(0,'#5a4232');rv.addColorStop(1,'#3a2a1e');q.fillStyle=rv;q.fillRect(x0-34,y0-34,34,y1-y0+60);
 const rv2=q.createLinearGradient(x1,0,x1+34,0);rv2.addColorStop(0,'#3a2a1e');rv2.addColorStop(1,'#5a4232');q.fillStyle=rv2;q.fillRect(x1,y0-34,34,y1-y0+60);
 q.fillStyle='#2e2016';q.fillRect(x0-34,y0-34,x1-x0+68,34);
 // sill board
 const sg=q.createLinearGradient(0,y1+18,0,y1+48);sg.addColorStop(0,'#a37a52');sg.addColorStop(1,'#6b4a30');q.fillStyle=sg;q.fillRect(x0-56,y1+18,x1-x0+112,26);q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x0-56,y1+44,x1-x0+112,8);
 // open shelves (right): oak boards on brackets
 for(const s of SH){q.save();q.filter='blur(6px)';q.fillStyle='rgba(20,12,8,.45)';q.fillRect(s.x0,s.y+14,s.x1-s.x0,14);q.restore();
  const g=q.createLinearGradient(0,s.y-6,0,s.y+18);g.addColorStop(0,'#b88a5c');g.addColorStop(1,'#7a5434');q.fillStyle=g;q.fillRect(s.x0,s.y-6,s.x1-s.x0,22);q.fillStyle='rgba(255,230,190,.3)';q.fillRect(s.x0,s.y-6,s.x1-s.x0,3);
  for(const bx of [s.x0+30,s.x1-60]){q.fillStyle='#2a2420';q.fillRect(bx,s.y+16,7,46);q.fillRect(bx,s.y+16,34,6);q.strokeStyle='#2a2420';q.lineWidth=4;q.beginPath();q.moveTo(bx+4,s.y+54);q.lineTo(bx+30,s.y+20);q.stroke();}}
 // counter: lower cabinets (sage shaker doors, brass knobs), toe kick
 const cab=q.createLinearGradient(0,CB,0,FLY);cab.addColorStop(0,'#7d9883');cab.addColorStop(1,'#5d7663');q.fillStyle=cab;q.fillRect(RG.x1,CB,W-RG.x1,FLY-CB-26);
 q.fillStyle='#24201c';q.fillRect(RG.x1,FLY-26,W-RG.x1,26);
 const doors=[[388,560],[572,744],[758,930],[944,1100]];
 for(const [a,b] of doors){q.fillStyle='rgba(30,45,35,.35)';q.fillRect(a,CB+14,b-a,FLY-CB-56);
  const dg=q.createLinearGradient(a,0,b,0);dg.addColorStop(0,'#86a28c');dg.addColorStop(1,'#6f8a76');q.fillStyle=dg;q.fillRect(a+3,CB+16,b-a-6,FLY-CB-62);
  // drawer on top + shaker panel below
  q.fillStyle='rgba(30,45,35,.30)';q.fillRect(a+3,CB+108,b-a-6,6);
  q.strokeStyle='rgba(30,45,35,.45)';q.lineWidth=3;q.strokeRect(a+22,CB+36,b-a-44,52);q.strokeRect(a+22,CB+134,b-a-44,FLY-CB-218);
  q.strokeStyle='rgba(220,240,225,.25)';q.lineWidth=2;q.beginPath();q.moveTo(a+24,CB+90);q.lineTo(b-24,CB+90);q.moveTo(a+24,FLY-84);q.lineTo(b-24,FLY-84);q.stroke();
  const kx=(a+b)/2;for(const ky of [CB+62]){q.fillStyle='#8a6428';q.beginPath();q.arc(kx,ky,8,0,6.28);q.fill();q.fillStyle='#e2b862';q.beginPath();q.arc(kx-2,ky-2,5,0,6.28);q.fill();}
  const dkx=(doors.findIndex(d=>d[0]==a)%2==0)?b-36:a+36;q.fillStyle='#8a6428';q.beginPath();q.arc(dkx,CB+164,7,0,6.28);q.fill();q.fillStyle='#e2b862';q.beginPath();q.arc(dkx-2,CB+162,4.4,0,6.28);q.fill();}
 q.fillStyle=cab;q.fillRect(0,CB,RG.x0,FLY-CB-26);q.fillStyle='#24201c';q.fillRect(0,FLY-26,RG.x0,26);q.fillStyle='rgba(30,45,35,.35)';q.fillRect(RG.x0-14,CB+14,10,FLY-CB-56);
 q.fillStyle='#9a6e46';q.fillRect(0,CT,RG.x0,CF-CT);q.fillStyle='#b8875a';q.fillRect(0,CF,RG.x0,CB-CF);
 // butcher-block worktop: top surface band (seen from just above) + front lip
 const tg=q.createLinearGradient(0,CT,0,CF);tg.addColorStop(0,'#8e6440');tg.addColorStop(1,'#b8875a');q.fillStyle=tg;q.fillRect(RG.x1-6,CT,W-RG.x1+6,CF-CT);
 for(let x=RG.x1;x<W;x+=54){q.fillStyle='rgba(70,40,20,.18)';q.fillRect(x,CT,2,CF-CT);}
 const lg=q.createLinearGradient(0,CF,0,CB);lg.addColorStop(0,'#c9965f');lg.addColorStop(1,'#7a5232');q.fillStyle=lg;q.fillRect(RG.x1-6,CF,W-RG.x1+6,CB-CF);
 q.fillStyle='rgba(255,230,190,.35)';q.fillRect(RG.x1-6,CF,W-RG.x1+6,2);
 // range: cream enamel body, stovetop band with burners, control panel, oven door with window, drawer, chrome rail
 const {x0:r0,x1:r1}=RG;
 q.save();q.filter='blur(12px)';q.fillStyle='rgba(20,12,8,.5)';q.fillRect(r1-4,CT,24,FLY-CT);q.restore();
 const eg=q.createLinearGradient(r0,0,r1,0);eg.addColorStop(0,'#d9ceb6');eg.addColorStop(0.4,'#f1e8d4');eg.addColorStop(1,'#cfc3aa');q.fillStyle=eg;rr(q,r0,CT+40,r1-r0,FLY-CT-50,10);q.fill();
 q.fillStyle='#24201c';q.fillRect(r0+10,FLY-12,r1-r0-20,12);
 // stovetop (dark enamel band) + grates
 const st=q.createLinearGradient(0,CT-6,0,CT+40);st.addColorStop(0,'#2a2522');st.addColorStop(1,'#3d3631');q.fillStyle=st;q.fillRect(r0,CT-6,r1-r0,46);
 q.fillStyle='rgba(255,255,255,.12)';q.fillRect(r0,CT+38,r1-r0,2);
 for(const [bx,by] of [[r0+80,CT+6],[r1-80,CT+6],[r0+80,CT+28],[r1-80,CT+28]]){q.strokeStyle='#14110f';q.lineWidth=4;q.beginPath();q.ellipse(bx,by,54,8,0,0,6.28);q.stroke();q.beginPath();q.moveTo(bx-58,by);q.lineTo(bx+58,by);q.stroke();}
 // backguard behind the stovetop
 const bgd=q.createLinearGradient(0,CT-60,0,CT-6);bgd.addColorStop(0,'#efe5cf');bgd.addColorStop(1,'#d8ccb2');q.fillStyle=bgd;rr(q,r0,CT-64,r1-r0,60,[10,10,0,0]);q.fill();
 // control panel with knobs
 q.fillStyle='#e6dbc3';q.fillRect(r0+8,CT+48,r1-r0-16,62);q.fillStyle='rgba(0,0,0,.12)';q.fillRect(r0+8,CT+108,r1-r0-16,3);
 for(let i=0;i<5;i++){const kx=r0+46+i*56,ky=CT+79;q.fillStyle='rgba(0,0,0,.25)';q.beginPath();q.arc(kx+2,ky+3,15,0,6.28);q.fill();
  const kg=q.createRadialGradient(kx-5,ky-5,2,kx,ky,15);kg.addColorStop(0,'#f6f2ea');kg.addColorStop(1,'#9b9488');q.fillStyle=kg;q.beginPath();q.arc(kx,ky,15,0,6.28);q.fill();
  q.strokeStyle='#4a4540';q.lineWidth=3;q.beginPath();const a=-1.57+(i==2?1.9:i==4?0.6:0);q.moveTo(kx,ky);q.lineTo(kx+Math.cos(a)*11,ky+Math.sin(a)*11);q.stroke();}
 // oven door + chrome handle rail
 q.fillStyle='rgba(0,0,0,.10)';q.fillRect(r0+12,CT+122,r1-r0-24,FLY-CT-230);
 const odg=q.createLinearGradient(0,CT+122,0,FLY-110);odg.addColorStop(0,'#f2e9d6');odg.addColorStop(1,'#ddd1b8');q.fillStyle=odg;rr(q,r0+16,CT+124,r1-r0-32,FLY-CT-236,8);q.fill();
 const ch=q.createLinearGradient(0,CT+136,0,CT+156);ch.addColorStop(0,'#f4f4f2');ch.addColorStop(0.5,'#9a9896');ch.addColorStop(1,'#d8d6d2');q.fillStyle=ch;rr(q,r0+40,CT+138,r1-r0-80,16,8);q.fill();
 q.fillStyle='#8f8d8a';q.fillRect(r0+52,CT+130,10,10);q.fillRect(r1-62,CT+130,10,10);
 // drawer under the oven
 q.fillStyle='#e3d8c0';rr(q,r0+16,FLY-100,r1-r0-32,72,6);q.fill();q.fillStyle='rgba(0,0,0,.12)';q.fillRect(r0+16,FLY-102,r1-r0-32,3);
 q.fillStyle='rgba(60,45,30,.35)';q.fillRect(r0+30,FLY-92,r1-r0-60,4);
 // floor: warm oak boards in perspective (vanishing point high in the window)
 const fg=q.createLinearGradient(0,FLY,0,H);fg.addColorStop(0,'#5a3b26');fg.addColorStop(1,'#7a5236');q.fillStyle=fg;q.fillRect(0,FLY,W,H-FLY);
 const VP=[560,700];for(let i=-14;i<=14;i++){const bx=540+i*120;q.strokeStyle='rgba(30,18,10,.45)';q.lineWidth=2;q.beginPath();
  const u=(FLY-VP[1])/(H-VP[1]);q.moveTo(VP[0]+(bx-VP[0])*u,FLY);q.lineTo(bx,H);q.stroke();}
 for(let k=0;k<26;k++){const rr2=rng(100+k);const y=FLY+((k*37)%(H-FLY));q.strokeStyle='rgba(30,18,10,.25)';q.lineWidth=1.5;q.beginPath();const x=rr2()*W;q.moveTo(x,y);q.lineTo(x+40+rr2()*60,y);q.stroke();}
 for(let k=0;k<70;k++){const rr2=rng(300+k);q.strokeStyle='rgba(255,210,160,.05)';q.lineWidth=1;const y=FLY+rr2()*(H-FLY),x=rr2()*W;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+30,y+2,x+70,y);q.stroke();}
 q.fillStyle='rgba(0,0,0,.35)';q.fillRect(0,FLY,W,10);
 {const fy=1724,ny=1872,P=(u,y)=>{const k=(y-fy)/(ny-fy);return lerp(lerp(110,880,u),lerp(30,960,u),k);};
  q.save();q.filter='blur(8px)';q.fillStyle='rgba(20,10,5,.45)';q.beginPath();q.moveTo(P(0,fy),fy+6);q.lineTo(P(1,fy),fy+6);q.lineTo(P(1,ny)+6,ny+10);q.lineTo(P(0,ny)-6,ny+10);q.closePath();q.fill();q.restore();
  const cols=['#a8442e','#e6d5b8','#6f8a6a','#e6d5b8','#c27a3a','#e6d5b8','#a8442e'];
  for(let i=0;i<7;i++){const y0=lerp(fy,ny,i/7),y1=lerp(fy,ny,(i+1)/7);q.fillStyle=cols[i];q.beginPath();q.moveTo(P(0,y0),y0);q.lineTo(P(1,y0),y0);q.lineTo(P(1,y1),y1);q.lineTo(P(0,y1),y1);q.closePath();q.fill();
   q.strokeStyle='rgba(40,20,10,.25)';q.lineWidth=1.5;for(let x=P(0,y0)+6;x<P(1,y0);x+=11){const u=(x-P(0,y0))/(P(1,y0)-P(0,y0));q.beginPath();q.moveTo(x,y0+1);q.lineTo(lerp(P(0,y1),P(1,y1),u)+4,y1-1);q.stroke();}}
  q.fillStyle='rgba(255,240,220,.10)';q.beginPath();q.moveTo(P(0,fy),fy);q.lineTo(P(1,fy),fy);q.lineTo(P(1,fy)+2,fy+5);q.lineTo(P(0,fy)-2,fy+5);q.fill();
  q.strokeStyle='#e6d5b8';q.lineWidth=3;q.lineCap='round';for(const [u,y] of [[0,ny],[1,ny]]){}
 }
 // wall clock above the shelves (no second hand), 7:40
 {const cx=955,cy=430;q.save();q.filter='blur(6px)';q.fillStyle='rgba(20,10,5,.5)';q.beginPath();q.arc(cx+6,cy+8,58,0,6.28);q.fill();q.restore();
  q.fillStyle='#5a3a22';q.beginPath();q.arc(cx,cy,58,0,6.28);q.fill();q.fillStyle='#f1e6cf';q.beginPath();q.arc(cx,cy,48,0,6.28);q.fill();
  q.strokeStyle='#4a3a2a';q.lineWidth=3;for(let k=0;k<12;k++){const a=k*Math.PI/6;q.beginPath();q.moveTo(cx+Math.cos(a)*40,cy+Math.sin(a)*40);q.lineTo(cx+Math.cos(a)*(k%3?44:46),cy+Math.sin(a)*(k%3?44:46));q.stroke();}
  const hand=(a,l,w)=>{q.lineWidth=w;q.lineCap='round';q.beginPath();q.moveTo(cx,cy);q.lineTo(cx+Math.sin(a)*l,cy-Math.cos(a)*l);q.stroke();};q.strokeStyle='#2a2018';hand((7+40/60)/12*6.283,26,5);hand(40/60*6.283,38,3.4);q.fillStyle='#2a2018';q.beginPath();q.arc(cx,cy,4,0,6.28);q.fill();
  q.fillStyle='rgba(255,255,255,.18)';q.beginPath();q.ellipse(cx-16,cy-20,18,9,-0.6,0,6.28);q.fill();}
 ROOM=c;}
function buildOut(){const {x0,x1,y0,y1}=WN;const w=x1-x0,h=y1-y0;const [c,q]=off(w*R,h*R);q.scale(R,R);
 const sk=q.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#141d33');sk.addColorStop(0.55,'#2a3554');sk.addColorStop(1,'#46506e');q.fillStyle=sk;q.fillRect(0,0,w,h);
 const hy=h*0.74;q.fillStyle='#6a7592';q.beginPath();q.moveTo(0,hy+10);q.bezierCurveTo(w*0.3,hy-20,w*0.6,hy+5,w,hy-14);q.lineTo(w,h);q.lineTo(0,h);q.fill();
 const r=rng(5);for(let i=0;i<26;i++){const px=r()*w,ph=26+r()*44,py=hy-6+(px/w)*(-16)+r()*8;q.fillStyle='rgba(40,52,72,.8)';q.beginPath();q.moveTo(px,py-ph);q.lineTo(px+ph*0.22,py);q.lineTo(px-ph*0.22,py);q.fill();}
 // far cabin with a lit window + smoke-free (it is far away)
 const cx=w*0.56;q.fillStyle='#3a3a4c';q.fillRect(cx,hy-18,46,24);q.fillStyle='#e4e8f4';q.beginPath();q.moveTo(cx-6,hy-16);q.lineTo(cx+23,hy-36);q.lineTo(cx+52,hy-16);q.fill();
 q.fillStyle='#ffcf7a';q.fillRect(cx+8,hy-11,9,8);q.fillRect(cx+28,hy-11,9,8);const lg=q.createRadialGradient(cx+22,hy-7,1,cx+22,hy-7,30);lg.addColorStop(0,'rgba(255,200,110,.5)');lg.addColorStop(1,'rgba(255,200,110,0)');q.fillStyle=lg;q.fillRect(cx-20,hy-44,90,80);
 const sg=q.createLinearGradient(0,hy,0,h);sg.addColorStop(0,'#8a94b0');sg.addColorStop(1,'#b8c0d8');q.fillStyle=sg;q.beginPath();q.moveTo(0,hy+26);q.bezierCurveTo(w*0.4,hy+8,w*0.7,hy+30,w,hy+18);q.lineTo(w,h);q.lineTo(0,h);q.fill();
 for(const [tx,ty,th,tw] of [[w*0.14,h*1.0,h*0.6,118],[w*0.84,h*0.99,h*0.5,100]]){
  q.fillStyle='#14211f';q.beginPath();q.moveTo(tx,ty-th);q.lineTo(tx+tw*0.62,ty);q.lineTo(tx-tw*0.62,ty);q.fill();
  const n=9;for(let i=0;i<n;i++){const u=(i+1)/n,yy=ty-th+u*th*0.95,ww=tw*u*0.62+10;
   q.fillStyle='#1c2e2a';q.beginPath();q.moveTo(tx,yy-th*0.14);q.quadraticCurveTo(tx+ww*0.6,yy-th*0.04,tx+ww,yy+6);q.quadraticCurveTo(tx,yy-2,tx-ww,yy+6);q.quadraticCurveTo(tx-ww*0.6,yy-th*0.04,tx,yy-th*0.14);q.fill();
   for(let k=0;k<Math.round(4+u*8);k++){const sx=tx+(r()*2-1)*ww*0.9,sy=yy-th*0.06+Math.abs(sx-tx)/ww*th*0.06-2+r()*4,sr=3+r()*4.5;
    for(let m=0;m<4;m++){const lx=sx+(m-1.5)*sr*0.7+r()*2,ly=sy+(m%2)*1.6-r()*1.5,lr=sr*(0.45+r()*0.35);
     q.fillStyle='#8590b2';q.beginPath();q.ellipse(lx,ly+1.4,lr*1.2,lr*0.75,0,0,6.28);q.fill();q.fillStyle=r()<0.5?'#e6ebf7':'#d4dbee';q.beginPath();q.ellipse(lx,ly-0.4,lr*1.05,lr*0.6,0,0,6.28);q.fill();}}}}
 OUT=c;}
// ---------------- live layers ----------------
const RS=rng(31);const FLK=[0,1,2].map(L=>[...Array([60,45,26][L])].map(()=>({x:RS(),p:RS(),n:[1,2,3][L]*(1+(RS()*2|0)),r:[1.4,2.4,3.6][L]*(0.7+RS()*0.6),ph:RS()*6.28,d:(1+(RS()*2|0))})));
function windowLive(t,ov){const {x0,x1,y0,y1}=WN;const w=x1-x0,h=y1-y0;
 X.save();X.beginPath();X.rect(x0,y0,w,h);X.clip();X.drawImage(OUT,x0,y0,w,h);
 FLK.forEach((L,li)=>L.forEach(f=>{const p=(f.p+t*f.n/LOOP)%1,y=y0-10+p*(h+20),x=x0+(f.x*w+Math.sin(WK(f.d)*t+f.ph)*(8+li*6)+p*30)%w;
  const g=X.createRadialGradient(x,y,0,x,y,f.r*1.7);g.addColorStop(0,`rgba(240,244,255,${0.55+li*0.15})`);g.addColorStop(1,'rgba(240,244,255,0)');X.fillStyle=g;X.fillRect(x-f.r*2,y-f.r*2,f.r*4,f.r*4);}));
 X.fillStyle='#dfe4f2';X.beginPath();X.moveTo(x0,y1);for(let i=0;i<=24;i++){const x=x0+i/24*w;X.lineTo(x,y1-16-Math.sin(i*1.3)*4-Math.sin(i*0.45)*5);}X.lineTo(x1,y1);X.fill();
 X.fillStyle='rgba(150,160,200,.35)';X.fillRect(x0,y1-5,w,5);
 for(const [cx,cy] of [[x0,y1],[x1,y1]]){const g=X.createRadialGradient(cx,cy,4,cx,cy,120);g.addColorStop(0,'rgba(220,228,248,.30)');g.addColorStop(1,'rgba(220,228,248,0)');X.fillStyle=g;X.fillRect(cx-140,cy-140,280,280);}
 // faint reflections of the room in the glass: the fairy bulbs + the warm room
 X.globalCompositeOperation='screen';const rg=X.createRadialGradient(x0+60,y1-60,4,x0+60,y1-60,200);rg.addColorStop(0,`rgba(255,160,80,${0.10*ov})`);rg.addColorStop(1,'rgba(255,160,80,0)');X.fillStyle=rg;X.fillRect(x0,y0,w,h);
 X.globalCompositeOperation='source-over';X.restore();
 // sash: two panes, each split 2x2 by thin glazing bars, meeting rail in the middle
 const mx=(x0+x1)/2,my=(y0+y1)/2;X.fillStyle='#e8dcc6';X.fillRect(x0,my-9,w,18);X.fillRect(mx-5,y0,10,h);
 X.fillStyle='rgba(0,0,0,.18)';X.fillRect(x0,my+9,w,4);
 X.strokeStyle='#efe4cf';X.lineWidth=16;X.strokeRect(x0,y0,w,h);
 X.strokeStyle='rgba(0,0,0,.25)';X.lineWidth=2;X.strokeRect(x0+8,y0+8,w-16,h-16);
 X.fillStyle='rgba(255,190,130,.12)';X.fillRect(x0-8,y0,6,h);}
// fairy lights along the top of the window reveal, a hook at each end
const FAIRY=[];{for(let i=0;i<=16;i++){const u=i/16;FAIRY.push([WN.x0-30+u*(WN.x1-WN.x0+60),WN.y0-50+Math.sin(u*Math.PI*3)*16+Math.sin(u*Math.PI)*22]);}}
const fairyTw=(t,i)=>0.7+0.3*Math.sin(WK(2+(i%3))*t+i*1.9);
function fairy(t){for(const p of [FAIRY[0],FAIRY[FAIRY.length-1]]){X.strokeStyle='#8a7f75';X.lineWidth=2.4;X.beginPath();X.arc(p[0],p[1]-5,5,Math.PI*0.2,Math.PI*1.2,true);X.stroke();X.fillStyle='#8a7f75';X.beginPath();X.arc(p[0],p[1]-11,2.6,0,6.28);X.fill();}
 X.strokeStyle='rgba(30,25,25,.85)';X.lineWidth=2;X.beginPath();FAIRY.forEach((p,i)=>i?X.quadraticCurveTo((FAIRY[i-1][0]+p[0])/2,Math.max(FAIRY[i-1][1],p[1])+6,p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();
 FAIRY.forEach((p,i)=>{const tw=fairyTw(t,i);const g=X.createRadialGradient(p[0],p[1]+8,1,p[0],p[1]+8,34);g.addColorStop(0,`rgba(255,200,120,${0.5*tw})`);g.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=g;X.fillRect(p[0]-34,p[1]-26,68,68);
  X.fillStyle='#3a3028';X.fillRect(p[0]-2,p[1]+1,4,4);X.fillStyle=`rgba(255,226,160,${0.75+0.25*tw})`;X.beginPath();X.ellipse(p[0],p[1]+9,4,6,0,0,6.28);X.fill();});}
// sill: a potted rosemary + a fir sprig with a red ribbon
function sill(t){const y=WN.y1+18;
 X.save();X.translate(560,y);X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(0,2,38,6,0,0,6.28);X.fill();
 const pg=X.createLinearGradient(-30,0,30,0);pg.addColorStop(0,'#8a4a2c');pg.addColorStop(0.4,'#c06a40');pg.addColorStop(1,'#7a3e24');X.fillStyle=pg;X.beginPath();X.moveTo(-32,-56);X.lineTo(32,-56);X.lineTo(26,0);X.lineTo(-26,0);X.closePath();X.fill();X.fillStyle='#a85a36';X.fillRect(-36,-62,72,12);
 const r=rng(8);for(let k=0;k<11;k++){const a=-1.9+k*0.13+r()*0.05,L=70+r()*50;const sx=Math.cos(a),sy=Math.sin(a);X.strokeStyle='#5a4a2a';X.lineWidth=2;X.beginPath();X.moveTo((k-5)*3,-60);X.quadraticCurveTo((k-5)*3+sx*L*0.5,-60+sy*L*0.5-4,(k-5)*3+sx*L,-60+sy*L);X.stroke();
  for(let m=2;m<12;m++){const u=m/12,px=(k-5)*3+sx*L*u,py=-60+sy*L*u-Math.sin(u*3.1)*3;X.strokeStyle=m%2?'#4f6b4a':'#6a875f';X.lineWidth=2.2;X.beginPath();X.moveTo(px,py);X.lineTo(px+5,py-4);X.moveTo(px,py);X.lineTo(px-5,py-3);X.stroke();}}
 X.restore();
 // fir sprig + ribbon lying on the sill, right side
 X.save();X.translate(760,y-4);for(let k=0;k<26;k++){const u=k/25;X.strokeStyle=k%2?'#2f5a3c':'#3d6e4a';X.lineWidth=2.4;const px=-60+u*120,py=-Math.sin(u*3.1)*8;X.beginPath();X.moveTo(px,py);X.lineTo(px+8,py-10);X.moveTo(px,py);X.lineTo(px+9,py+4);X.stroke();}
 X.strokeStyle='#5a3a22';X.lineWidth=3;X.beginPath();X.moveTo(-62,0);X.quadraticCurveTo(0,-12,62,-2);X.stroke();
 X.fillStyle='#b3262e';X.beginPath();X.moveTo(0,-6);X.bezierCurveTo(-22,-24,-30,4,0,-2);X.bezierCurveTo(30,4,22,-24,0,-6);X.fill();X.beginPath();X.moveTo(-2,-4);X.lineTo(-12,14);X.lineTo(-6,14);X.lineTo(0,2);X.lineTo(6,14);X.lineTo(12,14);X.lineTo(2,-4);X.fill();X.fillStyle='#8a1c22';X.beginPath();X.arc(0,-4,4,0,6.28);X.fill();X.restore();}
// shelves: jars, bowls, a trailing pothos, mugs on hooks; warm under-shelf light on the tiles
function shelves(t){const s0=SH[0],s1=SH[1];
 const jar=(x,base,w,h,fill,lab,lid)=>{X.save();X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(x,base,w/2+3,4,0,0,6.28);X.fill();
  X.fillStyle=fill;X.beginPath();X.roundRect(x-w/2+3,base-h*0.78,w-6,h*0.78-3,6);X.fill();
  X.fillStyle='rgba(220,235,240,.20)';X.beginPath();X.roundRect(x-w/2,base-h,w,h,10);X.fill();X.strokeStyle='rgba(230,240,245,.45)';X.lineWidth=2;X.stroke();
  X.fillStyle='rgba(255,255,255,.35)';X.fillRect(x-w/2+6,base-h+12,5,h-24);
  X.fillStyle=lid;X.beginPath();X.roundRect(x-w/2-2,base-h-12,w+4,14,4);X.fill();
  if(lab){X.fillStyle='#f3ead6';X.fillRect(x-w*0.32,base-h*0.55,w*0.64,22);X.fillStyle='#4a3a2a';X.font="italic 600 17px Corm, serif";X.textAlign='center';X.textBaseline='middle';X.fillText(lab,x,base-h*0.55+11);}X.restore();};
 jar(924,s0.y-6,58,96,'#f4efe6','flour','#8a6440');jar(986,s0.y-6,52,80,'#efe6d0','sugar','#8a6440');
 // stacked bowls on the lower shelf
 for(let k=0;k<3;k++){const y=s1.y-6-k*16,w=90-k*12;X.fillStyle=['#d9cfbe','#c8644a','#e8dcc6'][k];X.beginPath();X.moveTo(950-w/2,y-16);X.quadraticCurveTo(950,y+6,950+w/2,y-16);X.closePath();X.fill();X.fillStyle='rgba(0,0,0,.12)';X.fillRect(950-w/2,y-18,w,3);}
 // cookbooks leaning
 const bk=[[1000,'#6a3a2c',96],[1024,'#2f4a5a',88],[1046,'#8a6a3a',100]];for(const [bx,c,hh] of bk){X.save();X.translate(bx,s1.y-6);X.rotate(bx>1040?0.10:0);X.fillStyle=c;X.fillRect(-11,-hh,22,hh);X.fillStyle='rgba(255,230,190,.35)';X.fillRect(-7,-hh+14,14,3);X.fillRect(-7,-hh+22,14,2);X.restore();}
 // trailing pothos from the top shelf, swaying gently
 X.save();X.translate(1036,s0.y-4);X.fillStyle='#d6c7ad';X.fillRect(-20,-46,36,46);X.fillStyle='#bfae92';X.fillRect(-23,-50,42,9);
 for(let v=0;v<3;v++){let px=-8+v*10,py=-2;const sw=Math.sin(WK(1)*t+v)*0.04;for(let k=0;k<9;k++){const nx=px-6-v*5+Math.sin(k*0.8+v)*6,ny=py+24;X.strokeStyle='#5a6b3a';X.lineWidth=2;X.beginPath();X.moveTo(px,py);X.lineTo(nx,ny);X.stroke();
   X.save();X.translate(nx,ny);X.rotate((k%2?0.7:-0.7)+sw*k+Math.sin(k*2.1+v)*0.3);const ls=0.7+((k*7+v*3)%5)*0.1;X.scale(ls,ls);X.fillStyle=['#4f7a40','#6a9a52','#5f8a4c','#7aa45e'][(k+v)%4];X.beginPath();X.moveTo(0,0);X.bezierCurveTo(10,-8,18,4,0,16);X.bezierCurveTo(-18,4,-10,-8,0,0);X.fill();X.restore();px=nx;py=ny;}}
 X.restore();
 // warm under-shelf light pooling on the tiles
 X.save();X.globalCompositeOperation='screen';for(const s of SH){const g=X.createRadialGradient(990,s.y+30,6,990,s.y+60,190);g.addColorStop(0,'rgba(255,190,110,.30)');g.addColorStop(1,'rgba(255,190,110,0)');X.fillStyle=g;X.fillRect(780,s.y-160,320,420);}X.restore();}
// counter props
function counter(t){
 // recipe card leaning on the tiles
 X.save();X.translate(452,CT+4);X.rotate(-0.06);X.fillStyle='rgba(0,0,0,.3)';X.fillRect(-48,-118,100,120);X.fillStyle='#f6ecd6';X.fillRect(-52,-124,100,120);X.fillStyle='#c8644a';X.fillRect(-52,-124,100,8);
 X.fillStyle='#4a3a2a';X.font="italic 600 19px Corm, serif";X.textAlign='center';X.fillText('ginger stars',-2,-92);X.strokeStyle='rgba(90,70,50,.45)';X.lineWidth=1.4;for(let k=0;k<6;k++){X.beginPath();X.moveTo(-40,-74+k*11);X.lineTo(36-(k%3)*10,-74+k*11);X.stroke();}X.restore();
 // flour dusting + rolling pin + star cutter
 X.save();X.filter='blur(4px)';X.fillStyle='rgba(250,246,238,.85)';X.beginPath();X.ellipse(705,CT+26,135,12,0,0,6.28);X.fill();X.fillStyle='rgba(250,246,238,.6)';X.beginPath();X.ellipse(640,CT+30,40,6,0,0,6.28);X.fill();X.restore();
 const r=rng(44);X.fillStyle='rgba(255,252,245,.6)';for(let k=0;k<40;k++){X.beginPath();X.arc(600+r()*200,CT+14+r()*22,0.8+r()*1.4,0,6.28);X.fill();}
 X.save();X.translate(690,CT+20);X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(0,8,120,7,0,0,6.28);X.fill();
 const rp=X.createLinearGradient(0,-14,0,14);rp.addColorStop(0,'#e9c99a');rp.addColorStop(0.5,'#d2a46e');rp.addColorStop(1,'#a87a4a');X.fillStyle=rp;X.beginPath();X.roundRect(-84,-14,168,28,12);X.fill();
 X.fillStyle='#b8895a';for(const s of [-1,1]){X.beginPath();X.roundRect(s>0?84:-118,-6,34,12,6);X.fill();}
 X.fillStyle='rgba(255,252,245,.5)';X.fillRect(-60,-12,50,4);X.restore();
 // star cutter (metal outline) lying flat
 X.save();X.translate(742,CT+38);X.scale(0.7,0.26);X.strokeStyle='#c9ccd2';X.lineWidth=6;X.beginPath();for(let k=0;k<10;k++){const a=-1.57+k*0.628,rd=k%2?14:30;k?X.lineTo(Math.cos(a)*rd,Math.sin(a)*rd):X.moveTo(Math.cos(a)*rd,Math.sin(a)*rd);}X.closePath();X.stroke();X.restore();
 // mixing bowl with whisk
 X.save();X.translate(560,CT+28);X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(0,4,82,9,0,0,6.28);X.fill();
 
 const bw=X.createLinearGradient(-80,0,80,0);bw.addColorStop(0,'#bfa98a');bw.addColorStop(0.35,'#efe2c8');bw.addColorStop(1,'#a8926e');X.fillStyle=bw;X.beginPath();X.moveTo(-82,-86);X.bezierCurveTo(-80,-20,-48,0,0,0);X.bezierCurveTo(48,0,80,-20,82,-86);X.closePath();X.fill();
 X.strokeStyle='#5f7f8f';X.lineWidth=6;X.beginPath();X.moveTo(-78,-60);X.bezierCurveTo(-40,-50,40,-50,78,-60);X.stroke();
 X.fillStyle='#d9c4a0';X.beginPath();X.ellipse(0,-86,82,7,0,0,6.28);X.fill();X.fillStyle='#c08850';X.beginPath();X.ellipse(0,-85,72,4.5,0,0,6.28);X.fill();
 X.strokeStyle='#b9bcc2';X.lineWidth=5;X.lineCap='round';X.beginPath();X.moveTo(22,-85);X.lineTo(58,-170);X.stroke();X.strokeStyle='#8a5a36';X.lineWidth=9;X.beginPath();X.moveTo(56,-166);X.lineTo(72,-204);X.stroke();X.fillStyle='rgba(120,70,30,.5)';X.beginPath();X.ellipse(22,-85,7,2,0,0,6.28);X.fill();
 
 X.restore();
 // cooling rack with iced stars + a gingerbread man; a whisper of warmth rising
 X.save();X.translate(900,CT+26);X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(0,6,130,7,0,0,6.28);X.fill();
 X.strokeStyle='#8f9296';X.lineWidth=2;X.beginPath();X.moveTo(-116,-30);X.lineTo(116,-30);X.lineTo(128,-4);X.lineTo(-128,-4);X.closePath();X.stroke();for(let k=1;k<12;k++){const u=k/12;X.beginPath();X.moveTo(lerp(-116,116,u),-30);X.lineTo(lerp(-128,128,u),-4);X.stroke();}X.beginPath();X.moveTo(-122,-17);X.lineTo(122,-17);X.stroke();X.lineWidth=3;for(const lx of [-122,122]){X.beginPath();X.moveTo(lx,-4);X.lineTo(lx,5);X.stroke();}
 const star=(x,y,s,ic)=>{X.save();X.translate(x,y);X.scale(1,0.4);X.fillStyle='#b8733a';X.beginPath();for(let k=0;k<10;k++){const a=-1.57+k*0.628,rd=k%2?s*0.48:s;k?X.lineTo(Math.cos(a)*rd,Math.sin(a)*rd):X.moveTo(Math.cos(a)*rd,Math.sin(a)*rd);}X.closePath();X.fill();
  X.fillStyle='#8a4e22';X.translate(0,s*0.18);X.globalCompositeOperation='destination-over';X.fill();X.globalCompositeOperation='source-over';X.translate(0,-s*0.18);
  if(ic){X.strokeStyle='#fbf6ee';X.lineWidth=2.4;X.beginPath();for(let k=0;k<10;k++){const a=-1.57+k*0.628,rd=(k%2?s*0.48:s)*0.72;k?X.lineTo(Math.cos(a)*rd,Math.sin(a)*rd):X.moveTo(Math.cos(a)*rd,Math.sin(a)*rd);}X.closePath();X.stroke();}X.restore();};
 star(-92,-11,24,true);star(-42,-11,24,false);star(46,-11,24,true);star(98,-11,24,true);star(-70,-24,19,false);star(70,-24,19,true);
 // gingerbread man, lying flat-ish on the rack, front centre
 X.save();X.translate(0,-16);X.scale(0.8,0.42);X.fillStyle='#b06a34';X.beginPath();X.arc(0,-26,12,0,6.28);X.fill();X.beginPath();X.roundRect(-11,-16,22,30,8);X.fill();
 X.lineCap='round';X.strokeStyle='#b06a34';X.lineWidth=10;X.beginPath();X.moveTo(-8,-10);X.lineTo(-22,0);X.moveTo(8,-10);X.lineTo(22,0);X.moveTo(-5,12);X.lineTo(-10,28);X.moveTo(5,12);X.lineTo(10,28);X.stroke();
 X.fillStyle='#fbf6ee';X.beginPath();X.arc(-4,-28,1.8,0,6.28);X.arc(4,-28,1.8,0,6.28);X.fill();X.strokeStyle='#fbf6ee';X.lineWidth=1.6;X.beginPath();X.arc(0,-24,4,0.4,2.7);X.stroke();X.fillStyle='#c8323c';X.beginPath();X.arc(0,-6,2.2,0,6.28);X.arc(0,2,2.2,0,6.28);X.fill();X.restore();
 for(let i=0;i<4;i++){const p=((t*2/LOOP+i/4)%1);const x=-40+i*26+Math.sin(WK(2)*t+i*1.3+p*4)*8*p,y=-30-p*90;const a=Math.sin(p*Math.PI)*0.12;
  const sg=X.createRadialGradient(x,y,1,x,y,10+p*14);sg.addColorStop(0,`rgba(255,245,235,${a})`);sg.addColorStop(1,'rgba(255,245,235,0)');X.fillStyle=sg;X.fillRect(x-30,y-30,60,60);}
 X.restore();}
// copper kettle on the back-left burner, steam puffing
function kettle(t){const kx=RG.x0+80,ky=CT+30;
 for(let k=0;k<14;k++){const u=k/13,fx=kx-46+u*92,fh=7+3*Math.sin(WK(11+k)*t+k);const fg=X.createLinearGradient(0,ky,0,ky-fh);fg.addColorStop(0,'rgba(90,140,255,.95)');fg.addColorStop(1,'rgba(140,190,255,0)');X.fillStyle=fg;X.beginPath();X.moveTo(fx-3,ky+2);X.quadraticCurveTo(fx,ky-fh*1.4,fx+3,ky+2);X.fill();}
 {const bg=X.createRadialGradient(kx,ky,4,kx,ky,70);bg.addColorStop(0,'rgba(110,150,255,.25)');bg.addColorStop(1,'rgba(110,150,255,0)');X.fillStyle=bg;X.fillRect(kx-70,ky-40,140,60);}
 X.save();X.translate(kx,ky);X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(0,-2,54,5,0,0,6.28);X.fill();
 const kg=X.createLinearGradient(-60,0,60,0);kg.addColorStop(0,'#7a3e1c');kg.addColorStop(0.3,'#e0915a');kg.addColorStop(0.45,'#f6c08a');kg.addColorStop(0.7,'#b8622e');kg.addColorStop(1,'#6a3216');X.fillStyle=kg;
 X.beginPath();X.moveTo(-58,0);X.bezierCurveTo(-64,-50,-40,-86,0,-88);X.bezierCurveTo(40,-86,64,-50,58,0);X.closePath();X.fill();
 // spout to the right
 X.beginPath();X.moveTo(40,-30);X.quadraticCurveTo(70,-40,86,-74);X.lineTo(94,-70);X.quadraticCurveTo(84,-30,50,-14);X.closePath();X.fill();
 X.fillStyle='#5a2a12';X.beginPath();X.ellipse(0,-86,22,6,0,0,6.28);X.fill();X.fillStyle='#2a1a12';X.beginPath();X.arc(0,-94,7,0,6.28);X.fill();
 X.strokeStyle='#2a1a12';X.lineWidth=7;X.beginPath();X.moveTo(-34,-76);X.bezierCurveTo(-34,-130,34,-130,34,-76);X.stroke();
 X.fillStyle='rgba(255,230,200,.35)';X.beginPath();X.ellipse(-20,-50,7,22,0.2,0,6.28);X.fill();
 // warm reflection of the oven glow on the kettle's lower belly
 X.fillStyle='rgba(255,180,90,.18)';X.beginPath();X.ellipse(0,-10,46,10,0,0,6.28);X.fill();X.restore();
 // steam from the spout: soft puffs drifting up toward the hood
 for(let i=0;i<9;i++){const p=((t*4/LOOP+i/9)%1);const x=kx+92+p*30+Math.sin(WK(3)*t+i*1.1+p*5)*14*p,y=ky-76-p*240;const a=Math.sin(p*Math.PI)*0.42*(0.8+0.2*Math.sin(WK(2)*t));
  const sg=X.createRadialGradient(x,y,1,x,y,12+p*30);sg.addColorStop(0,`rgba(255,248,240,${a})`);sg.addColorStop(1,'rgba(255,248,240,0)');X.fillStyle=sg;X.fillRect(x-50,y-50,100,100);}}
// the oven window: warm interior, rack, tray of ginger stars, the element glowing
function oven(t){const ov=ovenLevel(t);const {x0,x1,y0,y1}=OV;
 X.save();X.beginPath();X.roundRect(x0,y0,x1-x0,y1-y0,12);X.clip();
 const ig=X.createLinearGradient(0,y0,0,y1);ig.addColorStop(0,`rgb(${120*ov|0},${56*ov|0},${20*ov|0})`);ig.addColorStop(0.5,`rgb(${210*ov|0},${110*ov|0},${40*ov|0})`);ig.addColorStop(1,`rgb(${150*ov|0},${66*ov|0},${22*ov|0})`);X.fillStyle=ig;X.fillRect(x0,y0,x1-x0,y1-y0);
 // back-wall light bulb glow top-left
 const bl=X.createRadialGradient(x0+40,y0+24,2,x0+40,y0+24,90);bl.addColorStop(0,`rgba(255,230,170,${0.8*ov})`);bl.addColorStop(1,'rgba(255,230,170,0)');X.fillStyle=bl;X.fillRect(x0,y0,x1-x0,y1-y0);
 // rack + tray with cookies (seen from slightly above)
 X.strokeStyle='rgba(60,30,15,.8)';X.lineWidth=3;for(let k=0;k<9;k++){X.beginPath();X.moveTo(x0+10+k*26,y0+96);X.lineTo(x0+16+k*26,y0+120);X.stroke();}X.beginPath();X.moveTo(x0,y0+100);X.lineTo(x1,y0+100);X.stroke();
 X.fillStyle='#3a2418';X.beginPath();X.moveTo(x0+18,y0+104);X.lineTo(x1-18,y0+104);X.lineTo(x1-8,y0+124);X.lineTo(x0+8,y0+124);X.closePath();X.fill();
 X.fillStyle='#5a3a24';X.beginPath();X.moveTo(x0+26,y0+80);X.lineTo(x1-26,y0+80);X.lineTo(x1-14,y0+108);X.lineTo(x0+14,y0+108);X.closePath();X.fill();
 const rise=0.5+0.5*Math.sin(WK(1)*t-1.57);
 for(let row=0;row<2;row++)for(let k=0;k<4;k++){const cx=x0+48+k*48+row*10-5,cy=y0+86+row*13,s=13+row*2;
  X.save();X.translate(cx,cy);X.scale(1,0.45);X.fillStyle=`rgb(${(232*ov)|0},${(150*ov)|0},${(70*ov)|0})`;X.beginPath();for(let j=0;j<10;j++){const a=-1.57+j*0.628,rd=j%2?s*0.5:s*(1+rise*0.03);j?X.lineTo(Math.cos(a)*rd,Math.sin(a)*rd):X.moveTo(Math.cos(a)*rd,Math.sin(a)*rd);}X.closePath();X.fill();
  X.fillStyle='rgba(120,50,15,.6)';X.translate(0,s*0.28);X.globalCompositeOperation='destination-over';X.fill();X.restore();}
 // heat shimmer
 X.globalCompositeOperation='screen';const hz=X.createLinearGradient(0,y0+30,0,y0+80);hz.addColorStop(0,'rgba(255,200,120,0)');hz.addColorStop(0.5,`rgba(255,200,120,${0.10+0.05*Math.sin(WK(9)*t)})`);hz.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=hz;X.fillRect(x0,y0+30,x1-x0,50);X.globalCompositeOperation='source-over';
 // glass: tinted dark at the edges + a diagonal reflection streak
 const gl=X.createRadialGradient((x0+x1)/2,(y0+y1)/2,40,(x0+x1)/2,(y0+y1)/2,170);gl.addColorStop(0,'rgba(0,0,0,0)');gl.addColorStop(1,'rgba(20,8,2,.55)');X.fillStyle=gl;X.fillRect(x0,y0,x1-x0,y1-y0);
 X.fillStyle='rgba(255,255,255,.10)';X.beginPath();X.moveTo(x0+150,y0);X.lineTo(x0+190,y0);X.lineTo(x0+110,y1);X.lineTo(x0+70,y1);X.closePath();X.fill();
 X.restore();
 X.strokeStyle='#3a332c';X.lineWidth=7;X.beginPath();X.roundRect(x0,y0,x1-x0,y1-y0,12);X.stroke();
 // glow spilling out: on the door, the floor in front, the cat
 X.save();X.globalCompositeOperation='screen';const sp=X.createRadialGradient((x0+x1)/2,y1-20,10,(x0+x1)/2,y1+160,330);sp.addColorStop(0,`rgba(255,150,60,${0.5*ov})`);sp.addColorStop(1,'rgba(255,150,60,0)');X.fillStyle=sp;X.fillRect(0,y0-120,W*0.7,H);
 const fp=X.createRadialGradient(215,1760,10,215,1760,260);fp.addColorStop(0,`rgba(255,150,70,${0.45*ov})`);fp.addColorStop(1,'rgba(255,150,70,0)');X.fillStyle=fp;X.save();X.translate(215,1760);X.scale(1,0.35);X.translate(-215,-1760);X.fillRect(-100,1000,700,1600);X.restore();X.restore();
 // little orange 'on' light on the control panel
 const lx=RG.x0+24,ly=CT+60;const lg=X.createRadialGradient(lx,ly,0,lx,ly,12);lg.addColorStop(0,'rgba(255,170,70,.95)');lg.addColorStop(1,'rgba(255,170,70,0)');X.fillStyle=lg;X.fillRect(lx-14,ly-14,28,28);X.fillStyle='#ffd08a';X.beginPath();X.arc(lx,ly,3.4,0,6.28);X.fill();}
// ginger cat sitting on the boards facing the oven (back view), looking up at the window; tail curls on the floor, tip twitching
function cat(t,ov){const [cx,cy]=CAT;X.save();X.translate(cx,cy);X.scale(CATK,CATK);X.translate(-cx,-cy);const br=Math.sin(WK(6)*t);const fk=flick(t);const tw=Math.sin(WK(2)*t)*0.5+Math.sin(WK(5)*t)*0.2;
 X.save();X.filter='blur(8px)';X.fillStyle='rgba(20,10,5,.75)';X.beginPath();X.ellipse(cx+10,cy+4,100,14,0,0,6.28);X.fill();X.restore();
 const FUR='#d98a46',FUR_D='#a85c26',FUR_L='#f0b070';
 // tail first: from the base, round the right haunch, curling forward on the floor; tip lifts and curls
 const tp=new Path2D();tp.moveTo(cx+30,cy-8);tp.bezierCurveTo(cx+110,cy+4,cx+120,cy-30,cx+132+tw*8,cy-52-tw*10);
 X.lineCap='round';X.strokeStyle=FUR_D;X.lineWidth=26;X.stroke(tp);X.strokeStyle=FUR;X.lineWidth=20;X.stroke(tp);
 X.strokeStyle='rgba(150,80,30,.55)';X.lineWidth=5;for(const u of [0.35,0.55,0.75]){const x=lerp(cx+30,cx+128,u),y=cy+4-u*40*u;X.beginPath();X.moveTo(x-2,y-10);X.lineTo(x+3,y+9);X.stroke();}
 // body: pear shape seen from behind, haunches wide at the floor
 X.save();X.translate(cx,cy);X.scale(1,1+br*0.008);
 const bd=new Path2D();bd.moveTo(-86,0);bd.bezierCurveTo(-96,-60,-70,-140,-40,-176);bd.bezierCurveTo(-20,-196,20,-196,40,-176);bd.bezierCurveTo(70,-140,96,-60,86,0);bd.closePath();
 const bg=X.createRadialGradient(-20,-110,20,0,-80,150);bg.addColorStop(0,FUR_L);bg.addColorStop(0.55,FUR);bg.addColorStop(1,FUR_D);X.fillStyle=bg;X.fill(bd);
 X.save();X.clip(bd);X.filter='blur(2px)';X.strokeStyle='rgba(150,70,25,.32)';X.lineWidth=9;X.lineCap='round';for(let k=0;k<6;k++){const y=-160+k*26;X.beginPath();X.moveTo(-70+k*3,y+10);X.quadraticCurveTo(-30,y-6,-6,y+4);X.moveTo(70-k*3,y+10);X.quadraticCurveTo(30,y-6,6,y+4);X.stroke();}
 X.strokeStyle='rgba(150,70,25,.22)';X.lineWidth=10;X.beginPath();X.moveTo(0,-186);X.lineTo(0,-40);X.stroke();X.filter='none';
 // haunch shading + oven rim light along the left side
 X.fillStyle='rgba(120,55,20,.25)';X.beginPath();X.ellipse(-56,-30,30,40,0.3,0,6.28);X.ellipse(56,-30,30,40,-0.3,0,6.28);X.fill();
 X.globalCompositeOperation='screen';const rl=X.createLinearGradient(-90,0,-30,0);rl.addColorStop(0,`rgba(255,180,90,${0.7*ov})`);rl.addColorStop(1,'rgba(255,180,90,0)');X.fillStyle=rl;X.fillRect(-100,-200,80,200);X.restore();
 // head, tilted up toward the oven window
 X.save();X.translate(0,-196);X.rotate(-0.06+fk*0.02);
 const hd=new Path2D();hd.ellipse(0,-30,60,52,0,0,6.28);
 // ears (outer fur, inner pink seen from behind = no; back of the ears is fur) — right ear flicks
 for(const s of [-1,1]){X.save();X.translate(s*34,-68);X.rotate(s*0.28+(s>0?fk*0.35:0));X.fillStyle=FUR;X.beginPath();X.moveTo(-18,10);X.quadraticCurveTo(-6,-30,0,-38);X.quadraticCurveTo(8,-30,18,10);X.closePath();X.fill();
  X.fillStyle='rgba(150,70,25,.35)';X.beginPath();X.moveTo(-10,8);X.quadraticCurveTo(-2,-18,0,-26);X.quadraticCurveTo(4,-16,8,8);X.closePath();X.fill();X.restore();}
 const hg=X.createRadialGradient(-12,-50,8,0,-30,66);hg.addColorStop(0,FUR_L);hg.addColorStop(0.6,FUR);hg.addColorStop(1,FUR_D);X.fillStyle=hg;X.fill(hd);
 X.save();X.clip(hd);X.strokeStyle='rgba(150,70,25,.5)';X.lineWidth=7;X.lineCap='round';for(const [a,b] of [[-14,-78],[0,-80],[14,-78]]){X.beginPath();X.moveTo(a,b);X.quadraticCurveTo(a*1.2,-56,a*0.8,-38);X.stroke();}
 X.globalCompositeOperation='screen';const hr=X.createLinearGradient(-60,0,-10,0);hr.addColorStop(0,`rgba(255,180,90,${0.75*ov})`);hr.addColorStop(1,'rgba(255,180,90,0)');X.fillStyle=hr;X.fillRect(-70,-90,70,120);X.restore();
 // cheek fluff + whisker tips poking out at the sides
 X.fillStyle=FUR;for(const s of [-1,1]){X.beginPath();X.moveTo(s*54,-14);X.quadraticCurveTo(s*68,-4,s*58,8);X.quadraticCurveTo(s*50,0,s*48,-6);X.closePath();X.fill();}
 X.strokeStyle='rgba(255,245,230,.8)';X.lineWidth=1.4;for(const s of [-1,1])for(let k=0;k<3;k++){X.beginPath();X.moveTo(s*56,-2+k*5);X.lineTo(s*(76+k*3),-6+k*7);X.stroke();}
 X.restore();X.restore();
 // white-tipped front paws just visible at the floor between the haunches
 X.fillStyle='#f4e6d2';for(const s of [-1,1]){X.beginPath();X.ellipse(cx+s*16,cy-4,13,8,0,0,6.28);X.fill();}X.restore();}
function roomLight(t,ov){X.save();X.globalCompositeOperation='soft-light';const c=X.createRadialGradient(660,800,40,660,800,560);c.addColorStop(0,'rgba(120,150,230,.30)');c.addColorStop(1,'rgba(120,150,230,0)');X.fillStyle=c;X.fillRect(0,0,W,H);X.restore();
 // under-hood light on the stovetop
 X.save();X.globalCompositeOperation='screen';const hl=X.createRadialGradient(215,900,20,215,1080,300);hl.addColorStop(0,'rgba(255,200,130,.22)');hl.addColorStop(1,'rgba(255,200,130,0)');X.fillStyle=hl;X.fillRect(0,600,700,900);X.restore();}
function grade(t){const v=X.createRadialGradient(540,1150,420,540,1150,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(8,4,2,.62)');X.fillStyle=v;X.fillRect(0,0,W,H);
 const q=rng(((t*30)|0)+9);X.globalAlpha=0.035;for(let i=0;i<1400;i++){X.fillStyle=q()>0.5?'#fff':'#000';X.fillRect(q()*W,q()*H,2,2);}X.globalAlpha=1;}
function caption(t){const a=Math.min(1,0.6+t/0.9)*clamp((6.8-t)/1.2,0,1);if(a<=0)return;
 X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';X.font="italic 500 80px Corm, serif";X.shadowColor='rgba(30,15,8,.95)';X.shadowBlur=30;X.fillStyle='#fbf1e4';
 const y=150-t*2;for(let k=0;k<2;k++){X.fillText('stay in tonight.',540,y);X.fillText('the cookies are almost ready',540,y+92);X.shadowBlur=0;}X.restore();}
window.draw=function(t){t=((t%LOOP)+LOOP)%LOOP;if(!ROOM){buildRoom();buildOut();}const ov=ovenLevel(t);
 const z=1.04+0.025*(0.5-0.5*Math.cos(WK(1)*t)),F=[520,1200],ox=S*(F[0]-F[0]*z),oy=S*(F[1]-F[1]*z);
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,1440,2560);
 X.setTransform(S*z,0,0,S*z,ox,oy);X.drawImage(ROOM,0,0,W,H);windowLive(t,ov);fairy(t);sill(t);shelves(t);counter(t);oven(t);kettle(t);cat(t,ov);roomLight(t,ov);
 X.setTransform(S,0,0,S,0,0);grade(t);caption(t);};
draw(0);
