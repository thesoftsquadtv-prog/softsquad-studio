// ---------------- the Christmas tree they just put up (foreground left, standing on the floor in front of the seat) ----------------
// A slim real fir: dark inner cone, drooping overlapping branch tiers built from needle strokes, gold bead garland, baubles
// nestled in the branches (tufts over their caps), warm bulbs that breathe, and the star she put on top. It leans ~2.4°
// ("he said it's crooked") — pivoting at the trunk base, off-frame below.
const TR={cx:212,top:742,base:1760,tilt:4.2*Math.PI/180};
const halfW=y=>y<TR.top?0:Math.min(170,10+(y-TR.top)*0.158);
let TREE=null,GLOW=null,BULBS=[],RB=[];
function treeBuild(){const s=2,[c,q]=off(520*s,1120*s);q.scale(s,s);q.translate(-(TR.cx-260),-(TR.top-60));   // local box: x cx-260..cx+260, y top-60..top+1060
 const r=rng(123),cx=TR.cx;
 // inner dark cone (no trunk shows between tiers)
 q.fillStyle='#0c1d14';q.beginPath();q.moveTo(cx,TR.top+10);for(let y=TR.top+10;y<=TR.base;y+=20)q.lineTo(cx+halfW(y)*0.78,y);for(let y=TR.base;y>=TR.top+10;y-=20)q.lineTo(cx-halfW(y)*0.78,y);q.fill();
 const G=['#0f2a1c','#143424','#1a3f2b','#214a33','#29573c','#326346'];
 const spray=(x,y,ang,len,lit)=>{   // one needle spray: a twig with needles both sides, angled down-out
  const n=Math.max(4,len/5|0);q.lineCap='round';
  for(let i=0;i<n;i++){const u=i/n,px=x+Math.cos(ang)*len*u,py=y+Math.sin(ang)*len*u+u*u*len*0.18;
   for(const sd of [-1,1]){const a=ang+sd*(0.75+r()*0.35)+0.25,l=7+r()*9*(1-u*0.4);
    q.strokeStyle=G[Math.min(5,Math.max(0,(lit*4+r()*2.4)|0))];q.lineWidth=2+r()*0.8;q.beginPath();q.moveTo(px,py);q.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);q.stroke();}}};
 // tiers from the back (dim) to the front (lit), each a fan of drooping branches
 for(let pass=0;pass<3;pass++){
  for(let y=TR.top+30;y<TR.base;y+=42+r()*14){const hw=halfW(y+50);const nb=3+Math.round(hw/26);
   for(let k=0;k<nb;k++){const side=k%2?1:-1,reach=hw*(0.45+0.55*r()),x0=cx+side*hw*0.1*r();
    const ang=side>0?(0.32+r()*0.35):(Math.PI-0.32-r()*0.35);
    spray(x0,y+r()*16,ang,reach*(0.9+0.2*r()),pass*0.28+0.1+(side>0?0.05:0)+0.25*(1-(y-TR.top)/1000)*0);}
   // branch tips pointing at us: radiating clumps inside the silhouette
   for(let k=0;k<(pass==2?4:2);k++){const x=cx+(r()*2-1)*hw*0.7,yy=y+10+r()*30;for(let j=0;j<5;j++)spray(x,yy,Math.PI/2+(r()*2-1)*1.3,14+r()*14,0.35+pass*0.25);}}}
 // gentle shading: cool rim from the window on the right edge, deeper shadow on the far left and low down
 q.globalCompositeOperation='source-atop';
 const sh=q.createLinearGradient(cx-180,0,cx+180,0);sh.addColorStop(0,'rgba(0,0,0,.42)');sh.addColorStop(0.55,'rgba(0,0,0,0)');sh.addColorStop(0.92,'rgba(120,140,200,.10)');q.fillStyle=sh;q.fillRect(cx-260,TR.top-60,520,1120);
 const wl=q.createRadialGradient(cx+10,TR.top+420,20,cx+10,TR.top+420,420);wl.addColorStop(0,'rgba(255,190,110,.12)');wl.addColorStop(1,'rgba(255,190,110,0)');q.fillStyle=wl;q.fillRect(cx-260,TR.top-60,520,1120);
 q.globalCompositeOperation='source-over';
 // gold bead garland: three swags that sag between branch tips and wrap round the sides
 const sw=[[TR.top+250,TR.top+300],[TR.top+470,TR.top+530],[TR.top+700,TR.top+770]];
 for(const [ya,yb] of sw){const xa=cx-halfW(ya)*1.0,xb=cx+halfW(yb)*1.0,mx=(xa+xb)/2,my=Math.max(ya,yb)+60;
  for(let u=0;u<=1;u+=0.012){const x=(1-u)*(1-u)*xa+2*u*(1-u)*mx+u*u*xb,y=(1-u)*(1-u)*ya+2*u*(1-u)*my+u*u*yb;
   q.globalAlpha=Math.min(1,Math.min(u,1-u)/0.12);q.fillStyle='#8a6420';q.beginPath();q.arc(x,y,4,0,6.28);q.fill();q.fillStyle='#e8c467';q.beginPath();q.arc(x-1,y-1,2.6,0,6.28);q.fill();q.fillStyle='rgba(255,250,220,.9)';q.fillRect(x-1.6,y-2.2,1.4,1.4);q.globalAlpha=1;}}
 // baubles nestled in: sphere gradient + specular + warm bulb reflection, a cap, and a needle tuft over the cap
 const BC=[['#b8273a','#5e0f1c'],['#d9a63a','#6e4a12'],['#2d4f8a','#121f3e'],['#efe6d6','#8c8070'],['#b8273a','#5e0f1c'],['#7a3d6e','#341832']];
 const rb=rng(9);for(let i=0;i<15;i++){const y=TR.top+150+i*58+rb()*20,hw=halfW(y)*0.62,x=cx+(i%2?1:-1)*hw*(0.25+0.75*rb()),rad=11+rb()*7,[c1,c2]=BC[i%BC.length];
  q.fillStyle='rgba(0,0,0,.35)';q.beginPath();q.ellipse(x+3,y+rad*0.8,rad*0.8,rad*0.3,0,0,6.28);q.fill();
  const g=q.createRadialGradient(x-rad*0.35,y-rad*0.35,1,x,y,rad);g.addColorStop(0,c1);g.addColorStop(1,c2);q.fillStyle=g;q.beginPath();q.arc(x,y,rad,0,6.28);q.fill();
  q.fillStyle='rgba(255,255,255,.75)';q.beginPath();q.ellipse(x-rad*0.38,y-rad*0.42,rad*0.22,rad*0.13,-0.7,0,6.28);q.fill();
  q.fillStyle='rgba(255,200,120,.55)';q.beginPath();q.arc(x+rad*0.4,y+rad*0.3,rad*0.12,0,6.28);q.fill();
  q.fillStyle='#b89a5a';q.fillRect(x-3.5,y-rad-5,7,6);
  q.fillStyle='#e8d6a0';q.fillRect(x-3.5,y-rad-5,7,1.5);q.strokeStyle='#8a7440';q.lineWidth=1.2;q.beginPath();q.arc(x,y-rad-7,2.6,Math.PI,0);q.stroke();}
 TREE=c;
 // glow sprite for the bulbs
 const [gc,gq]=off(64,64);const gg=gq.createRadialGradient(32,32,0,32,32,32);gg.addColorStop(0,'rgba(255,214,140,.9)');gg.addColorStop(0.25,'rgba(255,190,110,.35)');gg.addColorStop(1,'rgba(255,170,90,0)');gq.fillStyle=gg;gq.fillRect(0,0,64,64);GLOW=gc;
 // warm white bulbs spiralling round the tree (the front half of the spiral is visible)
 const rr=rng(77);for(let i=0;i<54;i++){const y=TR.top+60+i*17.5+rr()*8,u=(i*0.61)%1,hw=halfW(y)*0.86;const x=cx+Math.cos(u*6.28)*hw*(0.8+0.2*rr());if(Math.sin(u*6.28)<-0.55)continue;BULBS.push({x,y,ph:rr()*6.28,f:0.6+rr()*0.9});}
}
function tiltOn(){X.translate(TR.cx,TR.base);X.rotate(TR.tilt);X.translate(-TR.cx,-TR.base);}
function starPath(cx,cy,R,r){X.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r:R;X.lineTo(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);}X.closePath();}
const sparkAt=t=>Math.exp(-Math.pow((t-1.0)/0.35,2))+0.8*Math.exp(-Math.pow((t-8.1)/0.4,2));
function tree(t){if(!TREE)treeBuild();X.save();tiltOn();
 // soft contact of warm light on the wall/seat behind it
 const wall=X.createRadialGradient(TR.cx,TR.top+380,20,TR.cx,TR.top+380,520);wall.addColorStop(0,'rgba(255,170,90,.16)');wall.addColorStop(1,'rgba(255,170,90,0)');X.fillStyle=wall;X.fillRect(TR.cx-520,TR.top-140,1040,1040);
 X.drawImage(TREE,TR.cx-260,TR.top-60,520,1120);
 X.globalCompositeOperation='lighter';
 for(const b of BULBS){const k=0.72+0.28*Math.sin(t*b.f*2.2+b.ph);X.globalAlpha=0.55*k;X.drawImage(GLOW,b.x-22,b.y-22,44,44);}
 X.globalAlpha=1;X.globalCompositeOperation='source-over';
 for(const b of BULBS){const k=0.72+0.28*Math.sin(t*b.f*2.2+b.ph);X.fillStyle=`rgba(255,${226+20*k|0},${170+40*k|0},1)`;X.beginPath();X.ellipse(b.x,b.y,3.2,4,0,0,6.28);X.fill();}
 // the star: gold with a bevel, a breathing halo, and a little sparkle when it catches the light
 const sx=TR.cx,sy=TR.top+4,sp=sparkAt(t);
 const halo=X.createRadialGradient(sx,sy,4,sx,sy,95);halo.addColorStop(0,`rgba(255,215,130,${0.26+0.08*Math.sin(t*1.3)+0.15*sp})`);halo.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=halo;X.fillRect(sx-130,sy-130,260,260);
 const sg=X.createLinearGradient(sx-30,sy-30,sx+30,sy+30);sg.addColorStop(0,'#fff1b8');sg.addColorStop(0.5,'#f2c552');sg.addColorStop(1,'#b8862a');X.fillStyle=sg;starPath(sx,sy,36,15);X.fill();
 X.strokeStyle='rgba(120,80,20,.6)';X.lineWidth=1.5;X.stroke();X.fillStyle='rgba(255,255,230,.5)';starPath(sx-3,sy-3,14,6);X.fill();
 X.restore();}
// faint reflections of the bulbs and star in the window glass (the tree stands in front of the left pane)
function glassReflect(t){X.save();X.beginPath();X.rect(WIN.x0+WIN.fw,WIN.tr+10,(WIN.mul-WIN.x0)*0.9,WIN.y1-WIN.fw-WIN.tr-10);X.clip();X.globalCompositeOperation='lighter';
 const rr=rng(5);for(let i=0;i<18;i++){const x=WIN.x0+50+rr()*230,y=WIN.tr+120+rr()*480,k=0.6+0.4*Math.sin(t*1.7+i);X.globalAlpha=0.3*k;X.drawImage(GLOW,x-18,y-18,36,36);}
 X.globalAlpha=0.4;X.drawImage(GLOW,TR.cx+80-26,TR.top+50-26,52,52);X.restore();}
// warm light from the tree falling on their left sides
function treeLight(t){X.save();X.globalCompositeOperation='soft-light';const g=X.createRadialGradient(TR.cx+40,TR.top+420,20,TR.cx+40,TR.top+420,620);g.addColorStop(0,'rgba(255,170,90,.75)');g.addColorStop(1,'rgba(255,170,90,0)');X.fillStyle=g;X.fillRect(0,300,1000,1500);X.restore();}
