// ===== pullback/ — "i tried to get up at 4am. he pulled me back without waking up" (part 11). Built on sleeptalk/: she eases away 2.0–3.4 s, at 5.7 s, still asleep, he pulls her back in (arm + nuzzle).
// (was) sleeptalk/ — "he talks in his sleep. tonight he said my name" (part 10: … → waitup → latehome → sleeptalk). Built on latehome/.
// 3:07 am: he mumbles in his sleep (4.0 s), then says her name (7.4–8.1 s: two syllables), squeezes her hand and nuzzles closer (8.2 s).
// 1:12 am: he came in from working late and fell asleep in his white work shirt, watch still on, his hand over hers. At 7.6 s, asleep, he squeezes it.
// The oncall bedroom, 2:04 am, first December snow outside. She is awake (in his grey hoodie), he is asleep behind her with his arm over her;
// at 7.6 s, still asleep, his hand slides across the duvet and covers hers. She looks down, smiles, and closes her eyes.
const MSK='#8a5638',MSK_SH='#5e3824',MSK_LT='#a8704e',TEE='#8fa58c',TEE_SH='#647a62',TEE_LT='#b4c7b0';  // sage long-sleeve sleep tee (not the work shirt: a normal night in)
const T_PULL=5.7, pullAt=t=>1, squeezeAt=t=>0.35+0.65*ease((t-T_PULL)/0.9)-0.2*clamp((t-T_PULL-2.0)/1.6,0,1);
// she eases away toward the edge of the bed (0→1), he pulls her back a little closer than before (→ -0.3)
const offAt=t=>ease((t-1.8)/1.3)-1.0*ease((t-T_PULL)/0.85);
const OFF=[-12,72];  // down-screen: sliding toward the front edge of the pillow, away from him
function lidAt(t){let l=0.36;
 if(t>1.6)l=lerp(l,0.16,ease((t-1.6)/0.4));                          // awake, about to get up
 if(t>T_PULL+0.3)l=lerp(0.16,0.32,ease((t-T_PULL-0.3)/0.6));        // pulled back: softens
 if(t>9.8)l=lerp(0.32,1,ease((t-9.8)/1.3));                        // gives up, eyes close
 for(const b of [1.2,4.6,9.4]){const d=t-b;if(d>0&&d<0.36)l=Math.max(l,Math.sin(d/0.36*Math.PI));}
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
const TALK=[];
const mouthAt=t=>{let m=0;for(const [a,b] of TALK)if(t>a&&t<b)m=Math.max(m,Math.sin((t-a)/(b-a)*Math.PI));return m;};
const nuzzleAt=t=>ease((t-T_PULL-0.4)/1.1)*0.6;
// ---------- him: asleep behind her, face just above hers on his pillow ----------
const MH=[244,1034];
function himHead(t){const p=pullAt(t),br=Math.sin(t*2*Math.PI/5.2);
 const nz=nuzzleAt(t);X.save();X.translate(MH[0]+p*7+nz*7,MH[1]+p*9+br*0.8+nz*10);X.rotate((-76+p*2)*Math.PI/180);
 // soft contact shadow on his pillow
 X.save();X.filter='blur(14px)';X.fillStyle='rgba(40,30,45,.35)';X.beginPath();X.ellipse(-48,-10,40,110,0,0,6.28);X.fill();X.restore();
 // neck toward the duvet
 const ng=X.createLinearGradient(-26,0,26,0);ng.addColorStop(0,MSK_SH);ng.addColorStop(0.5,MSK);ng.addColorStop(1,MSK_SH);X.fillStyle=ng;X.fillRect(-26,60,52,90);
 // sage tee: a soft crew-neck band round the base of the neck
 X.fillStyle=TEE;X.beginPath();X.moveTo(-50,150);X.quadraticCurveTo(-48,116,-28,110);X.quadraticCurveTo(0,124,28,110);X.quadraticCurveTo(48,116,50,150);X.closePath();X.fill();
 X.strokeStyle=TEE_SH;X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(-28,112);X.quadraticCurveTo(0,127,28,112);X.stroke();
 X.strokeStyle=TEE_LT;X.lineWidth=2;X.beginPath();X.moveTo(-26,108);X.quadraticCurveTo(0,121,26,108);X.stroke();
 // face: broader male oval, soft jaw
 const fg=X.createRadialGradient(10,-10,10,0,6,104);fg.addColorStop(0,MSK_LT);fg.addColorStop(0.6,MSK);fg.addColorStop(1,MSK_SH);X.fillStyle=fg;
 X.beginPath();X.moveTo(-66,-30);X.bezierCurveTo(-70,26,-52,74,-16,90);X.quadraticCurveTo(0,95,16,90);X.bezierCurveTo(52,74,70,26,66,-30);X.bezierCurveTo(62,-82,34,-102,0,-102);X.bezierCurveTo(-34,-102,-62,-82,-66,-30);X.fill();
 // upper ear (the lower one is pressed into the pillow): flat against the head, partly under the sideburn
 X.fillStyle=MSK;X.beginPath();X.ellipse(63,2,8,16,0.1,0,6.28);X.fill();X.strokeStyle='rgba(60,30,18,.45)';X.lineWidth=1.6;X.beginPath();X.ellipse(63,3,4,10,0.1,-1.2,1.6);X.stroke();
 // short coily crop: cap with a natural hairline, short sides above the ear, faded down to the sideburn
 const hg=X.createRadialGradient(10,-90,8,0,-70,110);hg.addColorStop(0,'#2c2522');hg.addColorStop(0.7,'#16110f');hg.addColorStop(1,'#0c0907');X.fillStyle=hg;
 X.beginPath();X.moveTo(-70,-20);X.bezierCurveTo(-78,-96,-40,-126,0,-126);X.bezierCurveTo(40,-126,80,-96,72,-22);
 X.bezierCurveTo(70,-34,64,-44,58,-48);X.bezierCurveTo(46,-62,26,-66,0,-66);X.bezierCurveTo(-26,-66,-46,-62,-58,-48);X.bezierCurveTo(-64,-42,-68,-32,-70,-20);X.closePath();X.fill();
 for(const s of [-1,1]){const fd=X.createLinearGradient(0,-40,0,-6);fd.addColorStop(0,'rgba(16,11,9,.75)');fd.addColorStop(1,'rgba(16,11,9,0)');X.fillStyle=fd;X.beginPath();X.moveTo(s*58,-48);X.lineTo(s*72,-22);X.lineTo(s*66,-4);X.lineTo(s*58,-8);X.closePath();X.fill();}
 const r=rng(23);X.lineWidth=0.9;for(let i=0;i<900;i++){const a=r()*6.28,rr=Math.sqrt(r());const x=Math.cos(a)*rr*70,y=-90+Math.sin(a)*rr*36;if(y>-66-(Math.abs(x)>50?40:0))continue;
  X.strokeStyle=r()>0.5?'rgba(74,62,56,.25)':'rgba(0,0,0,.25)';X.beginPath();X.arc(x,y,0.8+r()*1.1,r()*6,r()*6+3.2);X.stroke();}
 // brows: thicker, relaxed in sleep
 X.strokeStyle='rgba(18,12,10,.85)';X.lineWidth=4.6;X.lineCap='round';X.beginPath();X.moveTo(-44,-30);X.quadraticCurveTo(-28,-36,-12,-31);X.moveTo(12,-31);X.quadraticCurveTo(28,-36,44,-30);X.stroke();
 // closed eyes: soft downward curves with two short outer lashes
 for(const ex of [-27,27]){const ey=-6;X.strokeStyle='#1d120d';X.lineWidth=2.8;X.beginPath();X.moveTo(ex-14,ey);X.quadraticCurveTo(ex,ey+8,ex+14,ey);X.stroke();
  const o=ex<0?-1:1;X.lineWidth=1.5;for(let k=0;k<2;k++){const lx=ex+o*(9+k*4),ly=ey+3-k*1.4;X.beginPath();X.moveTo(lx,ly);X.lineTo(lx+o*3,ly+3.6);X.stroke();}
  X.strokeStyle='rgba(60,30,18,.28)';X.lineWidth=1.3;X.beginPath();X.moveTo(ex-11,ey-7);X.quadraticCurveTo(ex,ey-10,ex+11,ey-7);X.stroke();}
 // nose: broader, soft shading
 X.strokeStyle='rgba(70,36,22,.55)';X.lineWidth=2.2;X.beginPath();X.moveTo(4,4);X.quadraticCurveTo(-3,24,2,32);X.stroke();
 X.fillStyle='rgba(60,30,18,.16)';X.beginPath();X.ellipse(2,31,13,6,0,0,6.28);X.fill();X.strokeStyle='rgba(60,30,18,.4)';X.lineWidth=1.6;X.beginPath();X.arc(-8,31,5,0.3,2.6);X.moveTo(17,32);X.arc(12,31,5,0.5,2.8);X.stroke();
 // lips: relaxed, a hint of a smile
 X.fillStyle='#6e3a2c';X.beginPath();X.moveTo(-15,54);X.bezierCurveTo(-6,50,6,50,15,53);X.bezierCurveTo(6,60,-6,60,-15,54);X.fill();
 {const mo=mouthAt(t);if(mo>0.02){const big=t>7?1.5:1;X.fillStyle='#3a1a14';X.beginPath();X.ellipse(0,57,(8+mo*3)*big,(1+mo*5.5)*big,0,0,6.28);X.fill();X.fillStyle='#6e3a2c';X.beginPath();X.ellipse(0,60+mo*5.5*big,10,3,0,0,6.28);X.fill();}}
 X.strokeStyle='rgba(40,18,12,.6)';X.lineWidth=1.4;X.beginPath();X.moveTo(-15,54);X.bezierCurveTo(-6,57,6,57,15,53);X.stroke();
 X.restore();}
// one duvet over both of them: the back hump covers him from the shoulder down, behind her
function backDuvet(t){const br=Math.sin(t*2*Math.PI/5.2)*2;
 const P=new Path2D();P.moveTo(318,1120);P.bezierCurveTo(330,1092,350,1070,388,1060);P.bezierCurveTo(420,1046,450,1036-br,486,1040-br);
 P.bezierCurveTo(560,1050,640,1058,720,1052);P.bezierCurveTo(800,1044,860,1030,930,1040);P.bezierCurveTo(1000,1052,1060,1066,1100,1074);P.lineTo(1100,1250);P.lineTo(318,1250);P.closePath();
 X.save();X.filter='blur(10px)';X.fillStyle='rgba(30,22,40,.3)';X.translate(-8,6);X.fill(P);X.restore();
 const g=X.createLinearGradient(0,1030,0,1180);g.addColorStop(0,'#e4d6d3');g.addColorStop(1,'#a8939c');X.fillStyle=g;X.fill(P);
 X.save();X.clip(P);X.strokeStyle='rgba(120,90,100,.14)';X.lineWidth=2;X.setLineDash([9,8]);for(let k=-10;k<14;k++){X.beginPath();X.moveTo(300+k*80,1030);X.lineTo(300+k*80+300,1250);X.stroke();X.beginPath();X.moveTo(300+k*80+300,1030);X.lineTo(300+k*80,1250);X.stroke();}X.setLineDash([]);
 const hp=X.createRadialGradient(900,1060,10,900,1070,160);hp.addColorStop(0,'rgba(255,250,248,.25)');hp.addColorStop(1,'rgba(255,250,248,0)');X.fillStyle=hp;X.fillRect(700,1000,400,240);X.restore();
 X.strokeStyle='rgba(255,248,244,.55)';X.lineWidth=3.5;X.beginPath();X.moveTo(330,1092);X.bezierCurveTo(350,1070,388,1060,388,1060);X.bezierCurveTo(420,1046,450,1036-br,486,1040-br);X.bezierCurveTo(560,1050,640,1058,720,1052);X.bezierCurveTo(800,1044,860,1030,930,1040);X.stroke();}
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
 
 X.save();X.globalCompositeOperation='multiply';X.filter='blur(7px)';X.fillStyle='rgba(150,120,140,.45)';X.beginPath();X.ellipse(470,1362,48,9,0.2,0,6.28);X.fill();X.restore();
 X.restore();}
function wristDrape(){X.save();X.filter='blur(6px)';X.fillStyle='rgba(50,34,50,.35)';X.beginPath();X.ellipse(392,1330,14,30,0.2,0,6.28);X.fill();X.restore();}
// ---------- his arm over her: navy long-sleeve, shoulder under the duvet lip, elbow on her side, hand → over hers at 7.6 s ----------
function armPts(t){const p=pullAt(t),br=Math.sin(t*2*Math.PI/5.2)*1.5;
 const o=offAt(t);const S0=[452,1046-br],E=[lerp(600,556,p)+o*OFF[0]*0.5,lerp(1125,1145,p)+o*OFF[1]*0.5],Wr=[lerp(705,442,p)+o*OFF[0]*0.9,lerp(1235,1290,p)+o*OFF[1]*0.9];return {S0,E,Wr,p};}
function hisArm(t){const {S0,E,Wr,p}=armPts(t);
 const mid=[(S0[0]+E[0])/2+6,(S0[1]+E[1])/2-14];
 const up=new Path2D();up.moveTo(S0[0],S0[1]);up.quadraticCurveTo(mid[0],mid[1],E[0],E[1]);
 const fm=[(E[0]+Wr[0])/2+lerp(14,-10,p),(E[1]+Wr[1])/2+lerp(-6,0,p)];
 const fo=new Path2D();fo.moveTo(E[0],E[1]);fo.quadraticCurveTo(fm[0],fm[1],Wr[0],Wr[1]);
 const arm=new Path2D();arm.moveTo(S0[0],S0[1]);arm.quadraticCurveTo(mid[0],mid[1],E[0]-6,E[1]-4);arm.bezierCurveTo(E[0]+8,E[1]+4,E[0]+4,E[1]+10,(E[0]+fm[0])/2,(E[1]+fm[1])/2);arm.quadraticCurveTo(fm[0],fm[1],Wr[0],Wr[1]);
 X.save();X.translate(10,16);X.filter='blur(12px)';X.strokeStyle='rgba(40,28,44,.42)';X.lineCap='round';X.lineJoin='round';X.lineWidth=42;X.stroke(arm);X.restore();
 X.lineCap='round';X.lineJoin='round';X.save();X.filter='blur(1.5px)';X.strokeStyle='rgba(100,122,98,.75)';X.lineWidth=41;X.stroke(arm);X.restore();
 const g=X.createLinearGradient(0,1020,0,1300);g.addColorStop(0,TEE_LT);g.addColorStop(1,TEE);
 X.strokeStyle=g;X.lineWidth=38;X.stroke(arm);
 // light along the top of the arm from the window
 X.save();X.translate(-4,-12);X.strokeStyle='rgba(200,212,245,.30)';X.lineWidth=8;X.stroke(up);X.restore();
 // elbow fold and a few blurred sleeve creases toward the elbow
 X.filter='blur(2.5px)';X.strokeStyle='rgba(40,52,86,.38)';X.lineWidth=3.5;
 X.beginPath();X.moveTo(E[0]-16,E[1]-12);X.quadraticCurveTo(E[0]-4,E[1]+2,E[0]-12,E[1]+16);X.stroke();
 for(let k=0;k<2;k++){const u=0.55+k*0.15,x=lerp(S0[0],E[0],u),y=lerp(S0[1],E[1],u)-10;X.beginPath();X.moveTo(x-6,y-12);X.quadraticCurveTo(x+2,y,x-4,y+14);X.stroke();}X.filter='none';
 // the duvet carries on over the root of his arm: a patch of the back duvet up to a soft fold line, shadow on the sleeve below it
 X.save();X.filter='blur(5px)';X.strokeStyle='rgba(20,16,34,.45)';X.lineWidth=10;X.beginPath();X.moveTo(S0[0]+22,S0[1]-24);X.bezierCurveTo(S0[0]+34,S0[1]-4,S0[0]+32,S0[1]+22,S0[0]+14,S0[1]+46);X.stroke();X.restore();
 const fold=new Path2D();fold.moveTo(S0[0]-90,S0[1]-70);fold.lineTo(S0[0]+40,S0[1]-70);fold.bezierCurveTo(S0[0]+30,S0[1]-30,S0[0]+30,S0[1]+16,S0[0]+10,S0[1]+44);fold.lineTo(S0[0]-90,S0[1]+44);fold.closePath();
 X.save();X.clip(fold);X.filter='blur(1.2px)';const lg=X.createLinearGradient(0,1030,0,1180);lg.addColorStop(0,'#e4d6d3');lg.addColorStop(1,'#a8939c');X.fillStyle=lg;
 const P2=new Path2D();const br2=Math.sin(t*2*Math.PI/5.2)*2;P2.moveTo(330,1092);P2.bezierCurveTo(350,1070,388,1060,388,1060);P2.bezierCurveTo(420,1046,450,1036-br2,486,1040-br2);P2.lineTo(500,1043-br2);P2.lineTo(520,1110);P2.lineTo(330,1110);P2.closePath();X.fill(P2);
 const sh2=X.createLinearGradient(S0[0]-10,0,S0[0]+28,0);sh2.addColorStop(0,'rgba(120,96,110,0)');sh2.addColorStop(1,'rgba(120,96,110,.28)');X.fillStyle=sh2;X.fill(P2);
 X.strokeStyle='rgba(255,248,244,.55)';X.lineWidth=3.5;X.beginPath();X.moveTo(388,1060);X.bezierCurveTo(420,1046,450,1036-br2,486,1040-br2);X.stroke();X.restore();
 // cuff
 const ang=Math.atan2(Wr[1]-fm[1],Wr[0]-fm[0]);
 X.save();X.translate(Wr[0],Wr[1]);X.rotate(ang);
 // knit cuff of the long-sleeve tee
 X.restore();
 hisHand(t,Wr,lerp(ang,Math.PI-0.12,ease(p/0.8)),p);}
function hisHand(t,Wr,ang,p){X.save();X.translate(Wr[0],Wr[1]);X.rotate(ang);
 const curl=squeezeAt(t),sq=Math.max(0,curl-0.35);X.translate(sq*5,0);
 X.save();X.filter='blur(7px)';X.fillStyle='rgba(40,28,44,.33)';X.beginPath();X.ellipse(46,12,50,20,0,0,6.28);X.fill();X.restore();
 // wrist: narrower than the hand, coming out of the cuff
 const wg=X.createLinearGradient(0,-16,0,16);wg.addColorStop(0,MSK_LT);wg.addColorStop(0.55,MSK);wg.addColorStop(1,MSK_SH);X.fillStyle=wg;
 X.beginPath();X.moveTo(-10,-14);X.bezierCurveTo(4,-15,12,-17,20,-19);X.lineTo(20,19);X.bezierCurveTo(12,17,4,15,-10,14);X.closePath();X.fill();
 // back of the hand: widens to the knuckles, soft dome highlight, faint tendons
 const hg=X.createLinearGradient(0,-24,0,24);hg.addColorStop(0,MSK_LT);hg.addColorStop(0.45,MSK);hg.addColorStop(1,MSK_SH);X.fillStyle=hg;
 X.beginPath();X.moveTo(14,-18);X.bezierCurveTo(28,-22,44,-25,56,-23);X.bezierCurveTo(62,-12,63,10,57,23);X.bezierCurveTo(44,25,28,22,14,18);X.bezierCurveTo(10,6,10,-6,14,-18);X.fill();
 X.fillStyle='rgba(200,150,115,.22)';X.beginPath();X.ellipse(36,-6,16,8,0,0,6.28);X.fill();
 
 // fingers: proximal segment forward, then bending down over the edge of her hand (shorter = curling away), tips with a sliver of nail
 const FG=[[-16,-0.10,22,12],[-5.3,-0.02,25,13],[5.3,0.04,24,12],[15.5,0.12,19,10]];X.filter='blur(0.6px)';
 FG.forEach(([fy,a,L1,L2],k)=>{const b=[56,fy],m=[56+Math.cos(a)*L1,fy+Math.sin(a)*L1];const L2c=L2*(1-curl*0.35),e=[m[0]+Math.cos(a+0.5)*L2c,m[1]+Math.sin(a+0.5)*L2c];
  shape(X,[[b[0]-8,b[1],7.2],[m[0],m[1],6.6],[e[0],e[1],5.2]],MSK,'#74472e',MSK_LT);
  X.fillStyle='rgba(60,30,18,.12)';X.beginPath();X.ellipse(m[0]+1,m[1],2,4,a,0,6.28);X.fill();                 // soft bend crease
  X.fillStyle='rgba(232,200,185,.75)';X.beginPath();X.ellipse(e[0]+1.5,e[1]+0.5,2.4,3.4,a+0.5,0,6.28);X.fill();});  // nail sliver
 X.filter='none';{const kg=X.createLinearGradient(50,0,64,0);kg.addColorStop(0,'rgba(190,130,95,0)');kg.addColorStop(0.5,'rgba(190,130,95,.35)');kg.addColorStop(1,'rgba(190,130,95,0)');X.fillStyle=kg;X.fillRect(50,-22,14,44);}
 // knuckle highlights
 X.fillStyle='rgba(205,150,115,.28)';FG.forEach(([fy])=>{X.beginPath();X.ellipse(55,fy,4,3,0,0,6.28);X.fill();});
 // thumb along the near side, tucked under her hand
 
 X.restore();
 // ribbed knit cuff over the wrist end, rounded, with a soft shadow onto the wrist
 X.save();X.translate(Wr[0],Wr[1]);X.rotate(ang);
 X.save();X.filter='blur(3px)';X.fillStyle='rgba(40,28,30,.35)';X.beginPath();X.ellipse(4,0,7,17,0,0,6.28);X.fill();X.restore();
 X.fillStyle=TEE;X.beginPath();X.moveTo(-16,-22);X.quadraticCurveTo(-2,-24,2,-20);X.quadraticCurveTo(6,0,2,20);X.quadraticCurveTo(-2,24,-16,22);X.closePath();X.fill();
 X.strokeStyle='rgba(100,122,98,.55)';X.lineWidth=1.3;for(let k=0;k<4;k++){const x=-13+k*3.6;X.beginPath();X.moveTo(x,-21);X.quadraticCurveTo(x+4,0,x,21);X.stroke();}
 X.restore();}
// ---------- captions ----------
function capLines(lines,y,a,heartAfter){X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';X.font="italic 500 78px Corm, serif";X.shadowColor='rgba(150,170,255,.55)';X.shadowBlur=30;X.fillStyle='#f6f1fa';
 for(let k=0;k<2;k++){lines.forEach((l,i)=>X.fillText(l,540,y+i*90));X.shadowBlur=0;}
 const tw=X.measureText(lines[lines.length-1]).width;X.restore();if(heartAfter)heart(540+tw/2+40,y+(lines.length-1)*90-4,23,a);}
function caption(t){
 const a=Math.min(1,0.6+t/0.9)*clamp((5.4-t)/0.6,0,1);if(a>0)capLines(['4am. i tried to sneak out','for a glass of water'],720-t*2,a,false);
 const b=clamp((t-5.8)/0.9,0,1);if(b>0)capLines(['he pulled me back in.','he never even woke up'],760-b*10,b,true);}
// ---------- frame ----------
window.draw=function(t){if(!STATIC)buildStatic();const z=1.40+0.14*ease(t/16),F=[420,1240],ox=S*(F[0]-F[0]*z),oy=S*(F[1]-F[1]*z);
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,1440,2560);X.setTransform(z/SR,0,0,z/SR,ox,oy);X.drawImage(STATIC,0,0);X.setTransform(S*z,0,0,S*z,ox,oy);
 windowRain(t);fairy(t);himHead(t);backDuvet(t);{const o=offAt(t);X.save();X.translate(o*OFF[0],o*OFF[1]);head(t);herHand(t);X.restore();}duvet(t);wristDrape();hisArm(t);X.setTransform(S,0,0,S,0,0);grade(t);caption(t);};
draw(0);
