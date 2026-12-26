const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=u=>u*u*(3-2*u);
// ===== relight/ — "the storm put the light out. the keeper lit it by hand": lightxmas/ storm + a story (18 s, not a loop).
// 0.45 s the bolt knocks the lamp out (flicker 0.55–1.0 s, lantern room goes dark, beam + flare gone). 2.0 s the cottage door
// opens, 2.45 s the keeper (yellow oilskin, sou'wester, a lit hand lantern) steps out, walks the path to the tower 2.9–6.6 s,
// opens the tower door, goes in (7.0–7.5 s), his lantern climbs past the three stair windows (7.8–10.5 s), glows in the
// lantern room 10.6 s, the beam flickers back on 11.6–12.1 s; caption 2 at 12.3 s.
const T_OUT=0.5, T_ON=11.6;
const FLK_OUT=[[0.5,0],[0.58,1],[0.66,0.12],[0.75,0.85],[0.82,0.05],[0.9,0.5],[0.95,0]];
const FLK_ON=[[11.6,0.6],[11.66,0],[11.74,0.9],[11.82,0.2],[11.92,1]];
function stepCurve(pts,t,v0){let v=v0;for(const [a,b] of pts)if(t>=a)v=b;return v;}
function pwAt(t){if(t<T_OUT)return 1;if(t<T_ON)return stepCurve(FLK_OUT,t,1);return stepCurve(FLK_ON,t,0);}
// keeper's height inside the tower (feet y), the lantern climbs the spiral stair
const C_DOOR={x:676,y:1312,x0:653,x1:699,top:1214};
const T_DOOR={x:430,y:1272,x0:406,x1:454,top:1180};
const WINY=[TW.top+470+21,TW.top+270+21,TW.top+60+21];   // stair windows bottom → top (centres)
function climbY(t){const u=clamp((t-7.6)/(10.4-7.6),0,1);return lerp(T_DOOR.y-60,WINY[2]-50,u);}
function lanternRoom(t){return clamp((t-10.45)/0.3,0,1);}
// path: cottage step → tower door
function keeperPos(t){const u=clamp((t-2.9)/(6.6-2.9),0,1),e=u;const x=lerp(C_DOOR.x-6,T_DOOR.x+4,e),y=lerp(C_DOOR.y+2,T_DOOR.y+2,e)+Math.sin(e*Math.PI)*10;return [x,y];}
function leafOpen(t,a,b,c,d){return ease(clamp((t-a)/(b-a),0,1))*(1-ease(clamp((t-c)/(d-c),0,1)));}
function doorway(d,open,warm){const w=d.x1-d.x0,h=d.y-d.top;
 // warm interior behind an inward-swinging leaf hinged on the left jamb (leaf foreshortens as it opens)
 X.save();X.beginPath();X.roundRect(d.x0,d.top,w,h,d===T_DOOR?[w/2,w/2,0,0]:[2,2,0,0]);X.clip();
 const g=X.createLinearGradient(0,d.top,0,d.y);g.addColorStop(0,`rgba(${warm},.95)`);g.addColorStop(1,'rgba(150,90,40,.95)');X.fillStyle=g;X.fillRect(d.x0,d.top,w,h);
 X.fillStyle='rgba(60,36,20,.35)';X.fillRect(d.x0,d.y-10,w,10);
 const lw=w*(1-0.68*open);X.fillStyle=d===T_DOOR?'#3a3e48':'#5a3824';X.beginPath();X.moveTo(d.x0,d.top-2);X.lineTo(d.x0+lw,d.top+h*0.06*open);X.lineTo(d.x0+lw,d.y-h*0.03*open);X.lineTo(d.x0,d.y);X.closePath();X.fill();X.strokeStyle='rgba(255,210,150,.7)';X.lineWidth=2;X.beginPath();X.moveTo(d.x0+lw,d.top+h*0.06*open);X.lineTo(d.x0+lw,d.y-h*0.03*open);X.stroke();X.fillStyle='#9b8a6a';X.beginPath();X.arc(d.x0+lw-6,(d.top+d.y)/2+8,2.4,0,6.28);X.fill();
 X.restore();}
function doorSpill(d,open){if(open<0.02)return;const cx=(d.x0+d.x1)/2;X.save();X.globalAlpha=open;
 const g=X.createRadialGradient(cx,d.y+6,4,cx,d.y+6,90);g.addColorStop(0,'rgba(255,190,110,.42)');g.addColorStop(1,'rgba(255,190,110,0)');X.fillStyle=g;X.beginPath();X.ellipse(cx,d.y+8,90,22,0,0,6.28);X.fill();X.restore();}
// the hand lantern: brass frame + glowing glass, swinging from its bail; glow drawn with 'lighter'
function handLantern(x,y,sw){X.save();X.translate(x,y);X.rotate(sw);
 X.strokeStyle='#2a2116';X.lineWidth=1.4;X.beginPath();X.arc(0,-1,4.5,Math.PI,0);X.stroke();
 X.fillStyle='#ffe3a0';X.fillRect(-3.6,0,7.2,9);X.fillStyle='#fff6d8';X.fillRect(-1.4,2,2.8,5);
 X.fillStyle='#5a4424';X.fillRect(-4.6,-1,9.2,2);X.fillRect(-4.6,9,9.2,2.4);X.fillRect(-4.6,0,1.2,9);X.fillRect(3.4,0,1.2,9);X.restore();}
function lanternGlow(x,y,k,r=70){X.save();X.globalCompositeOperation='lighter';const g=X.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(255,200,120,${0.5*k})`);g.addColorStop(0.3,`rgba(255,170,90,${0.16*k})`);g.addColorStop(1,'rgba(255,170,90,0)');X.fillStyle=g;X.fillRect(x-r,y-r,r*2,r*2);X.restore();}
// the keeper, side view walking left, feet at (x,y); ph = stride phase; s ≈ 1 → 86 px tall
function keeperFig(t,x,y,ph,s,walk){const G=gust(t);X.save();X.translate(x,y);X.scale(s,s);
 const sw=Math.sin(ph)*0.42*walk,bob=Math.abs(Math.cos(ph))*1.6*walk;X.translate(0,-bob);
 X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(2,bob+1,15,3.2,0,0,6.28);X.fill();
 const hip=[1,-36];
 // legs (far leg darker), boots
 for(const [k,col] of [[-1,'#1a1c22'],[1,'#262a33']]){const a=sw*k;const kx=hip[0]+Math.sin(a)*17,ky=hip[1]+Math.cos(a)*17,fx=kx+Math.sin(a*0.6)*17,fy=Math.min(0,ky+17)+0;
  X.strokeStyle=col;X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(hip[0],hip[1]);X.lineTo(kx,ky);X.lineTo(fx,fy-3);X.stroke();
  X.fillStyle='#121317';X.beginPath();X.ellipse(fx-3,fy-2.5,6,3.2,0,0,6.28);X.fill();}
 // far arm swinging back
 X.strokeStyle='#a87a1c';X.lineWidth=6;X.beginPath();X.moveTo(3,-64);X.quadraticCurveTo(8+sw*8,-52,7+sw*12,-42);X.stroke();
 // oilskin coat: shoulders → flared hem, hem blown forward (left) by the wind at his back
 const fl=4+G*6+Math.sin(t*9)*1.5;
 X.fillStyle='#d9a52c';X.beginPath();X.moveTo(-6,-70);X.quadraticCurveTo(4,-73,9,-66);X.lineTo(11,-44);X.quadraticCurveTo(13,-32,12,-26);X.quadraticCurveTo(0,-23,-12-fl,-27);X.quadraticCurveTo(-10,-40,-9,-52);X.closePath();X.fill();
 X.fillStyle='#a87a1c';X.beginPath();X.moveTo(9,-66);X.lineTo(11,-44);X.quadraticCurveTo(13,-32,12,-26);X.quadraticCurveTo(6,-25,3,-26);X.quadraticCurveTo(6,-44,4,-68);X.closePath();X.fill();   // back in shadow
 X.strokeStyle='rgba(120,84,20,.6)';X.lineWidth=1;X.beginPath();X.moveTo(-3,-60);X.quadraticCurveTo(-4,-44,-7-fl*0.5,-28);X.stroke();     // front fold
 X.fillStyle='#e8c25a';X.beginPath();X.moveTo(-6,-69);X.quadraticCurveTo(-9,-56,-9,-48);X.lineTo(-6,-48);X.quadraticCurveTo(-6,-58,-3,-69);X.closePath();X.fill();   // lantern-lit front edge
 // head + sou'wester (brim longer at the back)
 X.fillStyle='#b8876a';X.beginPath();X.ellipse(-2,-77,6.6,7.6,0,0,6.28);X.fill();
 X.fillStyle='#d9a06f';X.beginPath();X.ellipse(-5,-76,3.4,5.6,0,0,6.28);X.fill();
 X.fillStyle='#2a1c14';X.beginPath();X.arc(-6.2,-77.5,0.9,0,6.28);X.fill();
 X.fillStyle='#c9952a';X.beginPath();X.moveTo(-12,-80);X.quadraticCurveTo(0,-85,16,-77);X.quadraticCurveTo(15,-74,10,-75);X.quadraticCurveTo(0,-80,-12,-78);X.closePath();X.fill();
 X.fillStyle='#d9a52c';X.beginPath();X.moveTo(-8,-80);X.quadraticCurveTo(-7,-91,1,-91);X.quadraticCurveTo(8,-90,8,-80);X.closePath();X.fill();
 X.fillStyle='#a87a1c';X.beginPath();X.moveTo(3,-80);X.quadraticCurveTo(8,-89,1,-91);X.quadraticCurveTo(8,-90,8,-80);X.closePath();X.fill();
 // near arm forward, lantern hanging from the hand
 const hx=-13,hy=-44;X.strokeStyle='#c8941f';X.lineWidth=6.4;X.lineCap='round';X.beginPath();X.moveTo(-2,-64);X.quadraticCurveTo(-8,-56,hx,hy);X.stroke();
 X.fillStyle='#2b2a2e';X.beginPath();X.arc(hx,hy,3.4,0,6.28);X.fill();   // oilskin glove
 const lsw=Math.sin(ph*1+0.6)*0.25*walk+0.08*Math.sin(t*3);handLantern(hx,hy+2,lsw);
 X.restore();
 return [x+(hx-Math.sin(lsw)*7)*s,y+(hy+8)*s-bob*s];}
// keeper from behind stepping into the tower (coat, hat crown + brim, legs; lantern held ahead of him so only its glow shows)
function keeperBack(t,x,y,s,k){X.save();X.translate(x,y);X.scale(s,s);const st=Math.sin(t*7.4)*4;
 X.strokeStyle='#1d2027';X.lineWidth=7;X.lineCap='round';for(const sd of [-1,1]){X.beginPath();X.moveTo(sd*5,-36);X.lineTo(sd*6+st*sd*0.3,-4);X.stroke();}
 X.fillStyle='#c8941f';X.beginPath();X.moveTo(-12,-70);X.quadraticCurveTo(0,-74,12,-70);X.lineTo(15,-26);X.quadraticCurveTo(0,-22,-15,-26);X.closePath();X.fill();
 X.fillStyle='rgba(120,80,20,.45)';X.fillRect(-1,-66,2,40);X.fillStyle='#e0b040';X.beginPath();X.moveTo(-15,-26);X.lineTo(-12,-70);X.lineTo(-8,-70);X.lineTo(-10,-26);X.fill();
 X.strokeStyle='#c8941f';X.lineWidth=6;for(const sd of [-1,1]){X.beginPath();X.moveTo(sd*11,-64);X.quadraticCurveTo(sd*16,-52,sd*10,-44);X.stroke();}
 X.fillStyle='#d9a52c';X.beginPath();X.ellipse(0,-81,15,4.5,0,0,6.28);X.fill();X.beginPath();X.moveTo(-8,-81);X.quadraticCurveTo(-7,-93,0,-93);X.quadraticCurveTo(7,-93,8,-81);X.closePath();X.fill();
 X.fillStyle='#b8876a';X.fillRect(-4,-78,8,6);X.restore();}
function towerLive(t){const {x,top,rt}=TW;const PW=pwAt(t);
 // lantern room: dark glass while the lamp is out; the keeper's hand lantern glows in it from 10.45 s
 const gy0=top-104,gy1=top-34;const dk=1-PW;
 if(dk>0.01){X.save();X.globalAlpha=dk;const g=X.createLinearGradient(0,gy0,0,gy1);g.addColorStop(0,'#2c3140');g.addColorStop(1,'#1a1d26');X.fillStyle=g;X.fillRect(x-rt+6,gy0,(rt-6)*2,gy1-gy0);
  X.fillStyle='rgba(180,195,230,.10)';X.beginPath();X.moveTo(x-rt+10,gy0+4);X.lineTo(x-rt+20,gy0+4);X.lineTo(x-rt+12,gy1-4);X.lineTo(x-rt+8,gy1-4);X.fill();
  const lr=lanternRoom(t);if(lr>0){const lx=x-10,ly=gy1-18;X.save();X.beginPath();X.rect(x-rt+6,gy0,(rt-6)*2,gy1-gy0);X.clip();X.fillStyle=`rgba(60,40,14,${0.85*lr})`;X.beginPath();X.ellipse(x+8,gy1-6,14,16,0,0,6.28);X.fill();X.beginPath();X.arc(x+8,gy1-28,7,0,6.28);X.fill();X.beginPath();X.ellipse(x+8,gy1-33,12,3,0,0,6.28);X.fill();X.lineWidth=4;X.strokeStyle=`rgba(60,40,14,${0.85*lr})`;X.beginPath();X.moveTo(x+2,gy1-14);X.lineTo(x-6,gy1-24);X.stroke();X.restore();const g2=X.createRadialGradient(lx,ly,1,lx,ly,34);g2.addColorStop(0,`rgba(255,214,140,${0.95*lr})`);g2.addColorStop(1,'rgba(255,190,110,0)');X.fillStyle=g2;X.fillRect(x-rt+6,gy0,(rt-6)*2,gy1-gy0);}
  X.strokeStyle='#23262d';X.lineWidth=3;for(const dx of [-0.66,-0.22,0.22,0.66]){X.beginPath();X.moveTo(x+dx*(rt-6),gy0);X.lineTo(x+dx*(rt-6),gy1);X.stroke();}X.beginPath();X.moveTo(x-rt+6,(gy0+gy1)/2);X.lineTo(x+rt-6,(gy0+gy1)/2);X.stroke();X.lineWidth=4;X.strokeRect(x-rt+6,gy0,(rt-6)*2,gy1-gy0);X.restore();
  if(lanternRoom(t)>0)lanternGlow(x-10,gy1-18,lanternRoom(t)*dk,60);}
 // stair windows: dark, lit only while the lantern passes behind them
 const inT=t>7.5&&t<10.75,cy=climbY(t);
 [[top+470],[top+270],[top+60]].forEach(([wy])=>{X.fillStyle='#2a2c33';X.beginPath();X.roundRect(x-10,wy,20,42,[10,10,0,0]);X.fill();X.strokeStyle='#3c3c44';X.lineWidth=2;X.stroke();
  if(inT){const k=Math.exp(-((((wy+21)-cy)/60)**2));if(k>0.02){X.save();X.globalAlpha=k;X.fillStyle='#f7c27a';X.beginPath();X.roundRect(x-10,wy,20,42,[10,10,0,0]);X.fill();X.restore();lanternGlow(x,wy+18,k,46);}}});
 // tower door: opens for him 6.55–7.0, shuts 7.5–7.9
 const to=leafOpen(t,6.55,7.0,7.5,7.9);if(to>0.01){doorway(T_DOOR,to,'255,200,130');doorSpill(T_DOOR,to);}}
function keeper(t){
 // cottage door: opens 2.0–2.4, shuts behind him 3.1–3.5
 const co=leafOpen(t,2.0,2.4,3.1,3.5);if(co>0.01){doorway(C_DOOR,co,'255,206,140');doorSpill(C_DOOR,co);}
 if(t<2.45||t>7.5)return;
 const ph=t*7.4;
 if(t<2.9){ // stepping out of the doorway: slides in from inside the room on the right, clipped to the opening
  const k=ease(clamp((t-2.45)/0.45,0,1));const x=lerp(C_DOOR.x1+16,C_DOOR.x-6,k);X.save();X.beginPath();X.rect(C_DOOR.x0,C_DOOR.top-40,(C_DOOR.x1-C_DOOR.x0)+0,140);X.clip();
  const lp=keeperFig(t,x,C_DOOR.y+2,ph,1,k);X.restore();if(lp[0]<C_DOOR.x1)lanternGlow(lp[0],lp[1],1);return;}
 if(t<7.0){const [x,y]=keeperPos(t);const walk=t<6.5?1:1-clamp((t-6.5)/0.2,0,1);const lp=keeperFig(t,x,y,ph,1,walk);lanternGlow(lp[0],lp[1],1);
  X.save();X.globalAlpha=0.5;X.fillStyle='rgba(255,180,100,.22)';X.beginPath();X.ellipse(lp[0]+4,y+2,46,10,0,0,6.28);X.fill();X.restore();return;}
 // going in: clipped to the tower doorway, a little smaller and higher as he steps over the sill
 const k=ease(clamp((t-7.0)/0.45,0,1));X.save();X.beginPath();X.roundRect(T_DOOR.x0,T_DOOR.top,T_DOOR.x1-T_DOOR.x0,T_DOOR.y-T_DOOR.top,[24,24,0,0]);X.clip();
 keeperBack(t,T_DOOR.x+2,T_DOOR.y+2-k*10,1-0.18*k,k);X.restore();lanternGlow(T_DOOR.x-10,T_DOOR.y-50-k*10,1-0.5*k,60);}
// camera: wide for the blackout, push in on the cottage + tower foot for the walk, tilt up the tower with the lantern, hold on the lantern room, pull back wide for the beam
const CAMK=[[0,1.1,520,1150],[2.7,1.1,520,1150],[4.1,1.8,560,1250],[7.3,1.8,540,1240],[9.7,1.85,445,880],[10.9,1.95,440,720],[11.9,1.95,440,720],[13.7,1.12,520,1150],[30,1.15,520,1150]];
function camAt(t){for(let i=0;i<CAMK.length-1;i++){const a=CAMK[i],b=CAMK[i+1];if(t<=b[0]){const u=ease(clamp((t-a[0])/(b[0]-a[0]),0,1));return [lerp(a[1],b[1],u),lerp(a[2],b[2],u)+6*Math.sin(t*0.7),lerp(a[3],b[3],u)];}}return CAMK[CAMK.length-1].slice(1);}
function capBlock(lines,y,a){X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';X.font="italic 500 74px Corm, serif";X.shadowColor='rgba(255,220,170,.5)';X.shadowBlur=28;X.fillStyle='#fbf6ee';
 for(let k=0;k<2;k++){X.fillText(lines[0],560,y);X.fillText(lines[1],560,y+86);X.shadowBlur=0;}X.restore();}
function caption2(t){const a=clamp((t-0.55)/0.35,0,1)*clamp((2.75-t)/0.3,0,1);if(a>0)capBlock(['the storm put the light out.','a boat was still out there.'],250,a);
 const b=clamp((t-13.0)/0.6,0,1);if(b>0)capBlock(['so the keeper climbed up','and lit it by hand \u2665'],250-6*b,b);}
draw(0);
