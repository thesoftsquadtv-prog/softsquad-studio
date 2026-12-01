// ===== teatime/ — "he left before i woke up. my tea was still warm" (part 7 of the hoodie story: … → treeup → reach → teatime)
// The same bedroom on a snowy December morning, 7:48. His side of the bed is empty, the duvet turned back. On the duvet in front of her:
// a little wooden tray with her mug (milky tea, steaming) and a sticky note in his handwriting. She wakes, sees it, reads it, smiles.

function lidAt(t){let l=1;
 if(t>0.9)l=lerp(1,0.5,ease((t-0.9)/0.9));                    // wakes
 if(t>3.6)l=lerp(0.5,0.22,ease((t-3.6)/0.6));                  // sees the tray / note
 if(t>13.2)l=lerp(0.22,1,ease((t-13.2)/1.4));                   // content, eyes close again
 for(const b of [2.9,6.4,10.6]){const d=t-b;if(d>0&&d<0.36)l=Math.max(l,Math.sin(d/0.36*Math.PI));}
 return clamp(l,0,1);}
// ---------- snow outside ----------
const RS=rng(31);const FLK=[...Array(120)].map(()=>({x:RS(),p:RS(),s:0.035+RS()*0.05,r:1.2+RS()*2.6,ph:RS()*6.28,a:0.45+RS()*0.5}));
function windowRain(t){X.save();X.beginPath();X.rect(WIN.x0,WIN.y0,WIN.x1-WIN.x0,WIN.y1-WIN.y0);X.clip();
 const hgt=WIN.y1-WIN.y0,wd=WIN.x1-WIN.x0;
 for(const f of FLK){const y=WIN.y0+((f.p+t*f.s)%1)*hgt,x=WIN.x0+((f.x+Math.sin(t*0.7+f.ph)*0.012+t*0.006)%1)*wd;
  const g=X.createRadialGradient(x,y,0,x,y,f.r*1.6);g.addColorStop(0,`rgba(244,246,255,${f.a})`);g.addColorStop(1,'rgba(244,246,255,0)');X.fillStyle=g;X.fillRect(x-f.r*1.6,y-f.r*1.6,f.r*3.2,f.r*3.2);}
 // snow banked on the outside sill, irregular top
 X.fillStyle='#d9deee';X.beginPath();X.moveTo(WIN.x0,WIN.y1);for(let i=0;i<=20;i++){const x=WIN.x0+i/20*wd;X.lineTo(x,WIN.y1-14-Math.sin(i*1.7)*3-Math.sin(i*0.6)*4);}X.lineTo(WIN.x1,WIN.y1);X.fill();
 X.fillStyle='rgba(150,160,200,.35)';X.fillRect(WIN.x0,WIN.y1-5,wd,5);
 // frost creeping into the lower corners of the glass
 for(const [cx,dir] of [[WIN.x0,1],[WIN.x1,-1]]){const g=X.createRadialGradient(cx,WIN.y1,4,cx,WIN.y1,110);g.addColorStop(0,'rgba(225,232,250,.32)');g.addColorStop(1,'rgba(225,232,250,0)');X.fillStyle=g;X.fillRect(cx-110,WIN.y1-110,220,110);}
 X.restore();
 X.strokeStyle='#1a1520';X.lineWidth=16;X.strokeRect(WIN.x0,WIN.y0,WIN.x1-WIN.x0,WIN.y1-WIN.y0);X.lineWidth=9;X.beginPath();X.moveTo((WIN.x0+WIN.x1)/2,WIN.y0);X.lineTo((WIN.x0+WIN.x1)/2,WIN.y1);X.stroke();
 X.fillStyle='#231c26';X.fillRect(WIN.x0-24,WIN.y1,WIN.x1-WIN.x0+48,18);}
// ---------- her hand out on the duvet by her chin, in his hoodie's grey cuff ----------
function herHand(t){X.save();X.translate(-112,-34);
 // wrist + back of the hand, fingers relaxed and softly curled on the pillow
 shape(X,[[540,1390,14],[520,1370,13],[506,1352,15],[492,1338,18]],SK,SK_SH,SK_LT);
 const bh=X.createLinearGradient(470,1300,510,1360);bh.addColorStop(0,SK_LT);bh.addColorStop(1,SK_SH);X.fillStyle=bh;
 X.beginPath();X.moveTo(500,1356);X.bezierCurveTo(470,1352,456,1330,462,1306);X.bezierCurveTo(470,1292,492,1292,506,1302);X.bezierCurveTo(516,1314,514,1340,500,1356);X.fill();
 const F=[[466,1304,-0.18],[462,1318,-0.06],[462,1332,0.06],[466,1345,0.2]];
 F.forEach(([fx,fy,a],k)=>{const ang=Math.PI+a,L=33-k*3;const m=[fx+Math.cos(ang)*L*0.55,fy+Math.sin(ang)*L*0.55-1.5],e=[fx+Math.cos(ang)*L,fy+Math.sin(ang)*L+3];
  shape(X,[[fx+6,fy,7.6-k*0.4],[m[0],m[1],7-k*0.4],[e[0],e[1],6.2-k*0.4]],SK,SK_SH,SK_LT);});
 X.strokeStyle='rgba(140,90,68,.32)';X.lineWidth=1.2;for(let k=0;k<3;k++){const y=1311+k*13.5;X.beginPath();X.moveTo(470,y);X.quadraticCurveTo(452,y+1,438,y+2);X.stroke();}
 X.fillStyle='rgba(255,232,215,.45)';for(let k=0;k<4;k++){X.beginPath();X.ellipse(470,1304+k*13.6,3.2,2,0,0,6.28);X.fill();}
 shape(X,[[488,1296,7],[476,1290,6.4],[466,1290,5.6]],SK,SK_SH,SK_LT);
 X.save();X.globalCompositeOperation='multiply';X.filter='blur(7px)';X.fillStyle='rgba(150,120,140,.45)';X.beginPath();X.ellipse(470,1362,48,9,0.2,0,6.28);X.fill();X.restore();
 X.restore();}
function wristDrape(){X.save();X.filter='blur(6px)';X.fillStyle='rgba(50,34,50,.35)';X.beginPath();X.ellipse(392,1330,14,30,0.2,0,6.28);X.fill();X.restore();}
// fairy lights switched off for the morning: wire, hooks and pale unlit bulbs
function fairy(t){for(const p of [FAIRY[0],FAIRY[FAIRY.length-1]]){X.strokeStyle='#8a7f75';X.lineWidth=2.4;X.beginPath();X.arc(p[0],p[1]-5,5,Math.PI*0.2,Math.PI*1.2,true);X.stroke();X.fillStyle='#8a7f75';X.beginPath();X.arc(p[0],p[1]-11,2.4,0,6.28);X.fill();}
 X.strokeStyle='rgba(30,25,25,.7)';X.lineWidth=2;X.beginPath();FAIRY.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();
 FAIRY.forEach(p=>{X.fillStyle='#3a3230';X.fillRect(p[0]-2,p[1]+1,4,3);X.fillStyle='rgba(235,232,220,.75)';X.beginPath();X.ellipse(p[0],p[1]+8,3.6,5.4,0,0,6.28);X.fill();X.fillStyle='rgba(255,255,255,.6)';X.beginPath();X.arc(p[0]-1.2,p[1]+6,1.2,0,6.28);X.fill();});}
// cool daylight from the window over the bed and her face
function daylight(){X.save();X.globalCompositeOperation='screen';const g=X.createRadialGradient(820,640,60,700,900,1000);g.addColorStop(0,'rgba(190,205,240,.30)');g.addColorStop(0.5,'rgba(190,205,240,.12)');g.addColorStop(1,'rgba(190,205,240,0)');X.fillStyle=g;X.fillRect(-200,0,1500,2200);X.restore();}
// ---------- captions ----------
function capLines(lines,y,a,heartAfter){X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';X.font="italic 500 78px Corm, serif";X.shadowColor='rgba(150,170,255,.55)';X.shadowBlur=30;X.fillStyle='#f6f1fa';
 for(let k=0;k<2;k++){lines.forEach((l,i)=>X.fillText(l,540,y+i*90));X.shadowBlur=0;}
 const tw=X.measureText(lines[lines.length-1]).width;X.restore();if(heartAfter)heart(540+tw/2+40,y+(lines.length-1)*90-4,23,a);}
// ---------- his side: empty, duvet turned back in a soft fold ----------
function backDuvet(t){
 // dent in his pillow
 const dg=X.createRadialGradient(250,1040,10,250,1045,150);dg.addColorStop(0,'rgba(90,80,105,.30)');dg.addColorStop(1,'rgba(90,80,105,0)');X.fillStyle=dg;X.fillRect(90,930,330,230);
 const P=new Path2D();P.moveTo(318,1150);P.bezierCurveTo(330,1120,360,1104,410,1100);P.bezierCurveTo(470,1096,520,1100,560,1098);
 P.bezierCurveTo(650,1094,740,1088,820,1082);P.bezierCurveTo(900,1078,980,1084,1100,1092);P.lineTo(1100,1250);P.lineTo(318,1250);P.closePath();
 X.save();X.filter='blur(10px)';X.fillStyle='rgba(30,26,46,.28)';X.translate(-8,6);X.fill(P);X.restore();
 const g=X.createLinearGradient(0,1070,0,1200);g.addColorStop(0,'#e7dcdc');g.addColorStop(1,'#ab98a2');X.fillStyle=g;X.fill(P);
 // the turned-back corner where he got up: the lining shows, a rolled edge with a soft shadow
 const F=new Path2D();F.moveTo(560,1098);F.bezierCurveTo(600,1070,660,1052,720,1050);F.bezierCurveTo(780,1050,820,1066,820,1082);F.bezierCurveTo(740,1088,650,1094,560,1098);F.closePath();
 X.save();X.filter='blur(6px)';X.fillStyle='rgba(40,34,56,.30)';X.translate(4,10);X.fill(F);X.restore();
 const fg=X.createLinearGradient(0,1050,0,1098);fg.addColorStop(0,'#f6eff0');fg.addColorStop(1,'#d3c6cb');X.fillStyle=fg;X.fill(F);
 X.strokeStyle='rgba(255,250,248,.7)';X.lineWidth=3;X.beginPath();X.moveTo(566,1094);X.bezierCurveTo(604,1068,662,1052,720,1050);X.bezierCurveTo(778,1050,816,1064,820,1080);X.stroke();
 X.save();X.clip(P);X.strokeStyle='rgba(120,90,100,.13)';X.lineWidth=2;X.setLineDash([9,8]);for(let k=-10;k<14;k++){X.beginPath();X.moveTo(300+k*80,1080);X.lineTo(300+k*80+300,1250);X.stroke();X.beginPath();X.moveTo(300+k*80+300,1080);X.lineTo(300+k*80,1250);X.stroke();}X.setLineDash([]);X.restore();
 X.strokeStyle='rgba(255,248,244,.5)';X.lineWidth=3;X.beginPath();X.moveTo(330,1122);X.bezierCurveTo(360,1104,410,1100,410,1100);X.bezierCurveTo(470,1096,520,1100,560,1098);X.stroke();}
// ---------- the tray he left on the duvet in front of her ----------
const TR={x:612,y:1418,rot:-0.05};
function trayShadow(){X.save();X.translate(TR.x,TR.y);X.rotate(TR.rot);X.filter='blur(12px)';X.fillStyle='rgba(60,40,60,.40)';X.beginPath();X.ellipse(4,40,176,30,0,0,6.28);X.fill();X.restore();}
function tray(t){X.save();X.translate(TR.x,TR.y);X.rotate(TR.rot);
 // wooden tray seen from above at an angle: rounded top face + front rim
 const top=new Path2D();top.roundRect(-170,-62,340,110,18);
 const rim=X.createLinearGradient(0,30,0,62);rim.addColorStop(0,'#8a5a36');rim.addColorStop(1,'#5e3b22');X.fillStyle=rim;X.beginPath();X.roundRect(-172,-20,344,82,18);X.fill();
 const tg=X.createLinearGradient(-170,-62,170,48);tg.addColorStop(0,'#c99566');tg.addColorStop(1,'#a87447');X.fillStyle=tg;X.fill(top);
 X.save();X.clip(top);X.strokeStyle='rgba(110,66,34,.22)';X.lineWidth=1.4;for(let k=0;k<9;k++){X.beginPath();X.moveTo(-180,-56+k*13);X.bezierCurveTo(-60,-60+k*13+Math.sin(k)*4,60,-52+k*13,180,-58+k*13+Math.cos(k)*3);X.stroke();}
 const ins=X.createLinearGradient(0,-62,0,-40);ins.addColorStop(0,'rgba(60,34,16,.35)');ins.addColorStop(1,'rgba(60,34,16,0)');X.fillStyle=ins;X.fillRect(-180,-62,360,24);X.restore();
 X.strokeStyle='#e2b384';X.lineWidth=5;X.stroke(top);X.strokeStyle='rgba(70,40,20,.35)';X.lineWidth=1.5;X.beginPath();X.roundRect(-165,-57,330,100,15);X.stroke();
 // clementine with a leaf, front right
 X.save();X.translate(136,-4);X.filter='blur(4px)';X.fillStyle='rgba(70,40,20,.35)';X.beginPath();X.ellipse(5,22,30,9,0,0,6.28);X.fill();X.filter='none';
 const og=X.createRadialGradient(-9,-10,3,0,0,32);og.addColorStop(0,'#ffb04a');og.addColorStop(0.7,'#f08a1e');og.addColorStop(1,'#c4620e');X.fillStyle=og;X.beginPath();X.ellipse(0,0,30,26,0,0,6.28);X.fill();
 X.fillStyle='rgba(255,235,190,.45)';X.beginPath();X.ellipse(-10,-11,7,4,-0.5,0,6.28);X.fill();X.fillStyle='#6a4a20';X.beginPath();X.arc(2,-24,2.2,0,6.28);X.fill();
 X.fillStyle='#4f7a46';X.beginPath();X.moveTo(3,-25);X.quadraticCurveTo(22,-40,36,-30);X.quadraticCurveTo(20,-20,3,-25);X.fill();X.strokeStyle='rgba(30,60,30,.5)';X.lineWidth=1;X.beginPath();X.moveTo(5,-25);X.quadraticCurveTo(20,-30,33,-30);X.stroke();X.restore();
 // sticky note lying on the tray, his handwriting
 X.save();X.translate(42,-4);X.rotate(0.06);X.filter='blur(3px)';X.fillStyle='rgba(70,40,20,.35)';X.fillRect(-60,-40,124,92);X.filter='none';
 const ng=X.createLinearGradient(0,-46,0,46);ng.addColorStop(0,'#ffe987');ng.addColorStop(1,'#f6d65e');X.fillStyle=ng;X.beginPath();X.moveTo(-62,-46);X.lineTo(62,-46);X.lineTo(62,40);X.quadraticCurveTo(40,48,-62,46);X.closePath();X.fill();
 X.fillStyle='rgba(200,160,40,.25)';X.fillRect(-62,-46,124,12);
 X.fillStyle='#2c3550';X.textAlign='center';X.textBaseline='middle';X.font="italic 600 25px Corm, serif";X.fillText('milk,',-10,-22);X.fillText('one sugar.',0,4);X.fillText('back by 6',-6,30);
 heartAt(42,-26,10,1,'#c8506a');X.restore();
 X.restore();}
function heartAt(x,y,s,a,c){X.save();X.globalAlpha=a;X.fillStyle=c;X.beginPath();X.moveTo(x,y+s*0.8);X.bezierCurveTo(x-s*1.2,y-s*0.1,x-s*0.6,y-s*0.95,x,y-s*0.35);X.bezierCurveTo(x+s*0.6,y-s*0.95,x+s*1.2,y-s*0.1,x,y+s*0.8);X.fill();X.restore();}
// her mug: sage ceramic, milky tea, steam (drawn upright, standing on the tray's left half)
const MG={x:500,y:1404,w:96,h:104};
function mug(t){const {x,y,w,h}=MG;X.save();
 X.save();X.filter='blur(5px)';X.fillStyle='rgba(60,36,20,.45)';X.beginPath();X.ellipse(x+5,y+4,w*0.6,12,0,0,6.28);X.fill();X.restore();
 // handle (right side)
 X.strokeStyle='#7f9c8a';X.lineWidth=13;X.lineCap='round';X.beginPath();X.moveTo(x+w/2-4,y-h+30);X.bezierCurveTo(x+w/2+40,y-h+26,x+w/2+40,y-26,x+w/2-4,y-30);X.stroke();
 X.strokeStyle='#9db8a6';X.lineWidth=6;X.beginPath();X.moveTo(x+w/2-2,y-h+28);X.bezierCurveTo(x+w/2+34,y-h+26,x+w/2+34,y-30,x+w/2-2,y-32);X.stroke();
 // body
 const bg=X.createLinearGradient(x-w/2,0,x+w/2,0);bg.addColorStop(0,'#6f8b79');bg.addColorStop(0.32,'#a9c3b0');bg.addColorStop(0.55,'#93b09d');bg.addColorStop(1,'#62806d');X.fillStyle=bg;
 X.beginPath();X.moveTo(x-w/2,y-h);X.lineTo(x-w/2+2,y-8);X.quadraticCurveTo(x,y+9,x+w/2-2,y-8);X.lineTo(x+w/2,y-h);X.closePath();X.fill();
 X.fillStyle='rgba(255,255,255,.22)';X.beginPath();X.roundRect(x-w/2+14,y-h+14,9,h-34,5);X.fill();
 // a speckled glaze, a little heart painted on it
 const r=rng(5);X.fillStyle='rgba(60,70,60,.25)';for(let k=0;k<40;k++){X.beginPath();X.arc(x-w/2+6+r()*(w-12),y-h+8+r()*(h-16),0.9+r(),0,6.28);X.fill();}
 heartAt(x-4,y-h/2+6,10,0.85,'#f1e6dc');
 // rim + milky tea
 X.fillStyle='#b7cfbd';X.beginPath();X.ellipse(x,y-h,w/2,13,0,0,6.28);X.fill();
 const tg=X.createRadialGradient(x-8,y-h-2,2,x,y-h,w/2);tg.addColorStop(0,'#d6ad80');tg.addColorStop(1,'#a8784e');X.fillStyle=tg;X.beginPath();X.ellipse(x,y-h+2,w/2-6,9.5,0,0,6.28);X.fill();
 X.fillStyle='rgba(255,240,220,.4)';X.beginPath();X.ellipse(x-12,y-h+1,10,2.6,0,0,6.28);X.fill();
 X.restore();}
function steam(t){const {x,y,h}=MG;X.save();X.lineCap='round';X.lineJoin='round';
 for(let k=0;k<3;k++){const ph=(t*0.3+k/3)%1,a=Math.sin(ph*Math.PI);const x0=x-16+k*16,y0=y-h-2-ph*26;
  const pts=[[x0,y0]];for(let s=1;s<=9;s++){pts.push([x0+Math.sin(s*0.6+t*1.2+k*2.1)*(3+s*1.5)+s*1.0,y0-s*12]);}
  X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));
  X.filter='blur(6px)';X.strokeStyle=`rgba(246,248,255,${0.55*a})`;X.lineWidth=16-ph*5;X.stroke();
  X.filter='blur(2px)';X.strokeStyle=`rgba(255,255,255,${0.5*a})`;X.lineWidth=4;X.stroke();}
 X.filter='none';X.restore();}
// window light from the snowy morning falling across the duvet (not on the window wall)
function morningLight(){X.save();X.globalCompositeOperation='soft-light';const g=X.createRadialGradient(760,1300,40,760,1300,560);g.addColorStop(0,'rgba(230,236,255,.45)');g.addColorStop(1,'rgba(230,236,255,0)');X.fillStyle=g;X.fillRect(0,0,1100,1920);X.restore();}
function grade2(t){const v=X.createRadialGradient(470,1250,280,470,1250,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,12,28,.48)');X.fillStyle=v;X.fillRect(0,0,W,H);
 X.globalCompositeOperation='soft-light';X.fillStyle='rgba(150,165,220,.10)';X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over';
 const q=rng(((t*30)|0)+9);X.globalAlpha=0.035;for(let i=0;i<1500;i++){X.fillStyle=q()>0.5?'#fff':'#000';X.fillRect(q()*W,q()*H,2,2);}X.globalAlpha=1;}
// ---------- captions ----------
function capLines(lines,y,a,heartAfter){X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';X.font="italic 500 80px Corm, serif";X.shadowColor='rgba(40,50,90,.75)';X.shadowBlur=28;X.fillStyle='#f8f3fa';
 for(let k=0;k<2;k++){lines.forEach((l,i)=>X.fillText(l,540,y+i*92));X.shadowBlur=0;}
 const tw=X.measureText(lines[lines.length-1]).width;X.restore();if(heartAfter)heart(540+tw/2+42,y+(lines.length-1)*92-4,24,a);}
function caption(t){
 const a=Math.min(1,0.65+t/0.9)*clamp((7.6-t)/1.0,0,1);if(a>0)capLines(['he left for work','before i woke up'],760-t*2,a,false);
 const b=clamp((t-8.6)/1.2,0,1);if(b>0)capLines(['my tea was still warm.','exactly how i take it'],760-b*10,b,true);}
// ---------- frame ----------
window.draw=function(t){if(!STATIC)buildStatic();const z=1.40+0.14*ease(t/16),F=[330,1300],ox=S*(F[0]-F[0]*z),oy=S*(F[1]-F[1]*z);
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,1440,2560);X.setTransform(z/SR,0,0,z/SR,ox,oy);X.drawImage(STATIC,0,0);X.setTransform(S*z,0,0,S*z,ox,oy);
 windowRain(t);fairy(t);backDuvet(t);head(t);herHand(t);duvet(t);wristDrape();morningLight();X.save();X.translate(278,1500);X.scale(0.84,0.84);X.translate(-612,-1418);trayShadow();tray(t);mug(t);steam(t);X.restore();daylight();X.setTransform(S,0,0,S,0,0);grade2(t);caption(t);};
draw(0);
