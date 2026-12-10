// ===== xmasstation/ — "the last train is late. come in, the stove is lit": station/ in its thunderstorm, dressed for Christmas:
// warm string lights swagged under the canopy valance from column to column (hooks at each column), a swag along the eave,
// a wreath on the waiting-room door, a little lit fir on the ticket-office counter, warm blurred pools under the strings on the wet platform.
function bulbs(t,pts,seed){const r=rng(seed);const C=['255,214,140','255,214,140','255,120,110','140,220,150','255,200,90'];
 X.strokeStyle='rgba(20,22,26,.85)';X.lineWidth=1.6;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();
 pts.forEach((p,i)=>{if(i%2)return;const c=C[(r()*C.length)|0],k=1+((r()*3)|0),ph=r()*6.28;const tw=0.7+0.3*Math.sin(WK(k)*t+ph);
  const g=X.createRadialGradient(p[0],p[1]+4,0,p[0],p[1]+4,20);g.addColorStop(0,`rgba(${c},${0.45*tw})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(p[0]-20,p[1]-16,40,40);
  X.fillStyle=`rgba(${c},${0.85+0.15*tw})`;ell(X,p[0],p[1]+4,2.8,4);X.fill();X.fillStyle='rgba(255,255,255,.6)';ell(X,p[0]-0.6,p[1]+2.6,1,1.4);X.fill();});}
function tree(t,cx,base){const h=76,potH=22;
 // glow it casts on the glass and seat
 const gg=X.createRadialGradient(cx,base-70,6,cx,base-70,140);gg.addColorStop(0,'rgba(255,214,150,.35)');gg.addColorStop(1,'rgba(255,214,150,0)');X.fillStyle=gg;X.fillRect(cx-150,base-220,300,240);
 // pot wrapped in burlap
 X.fillStyle='#8a6a48';X.beginPath();X.moveTo(cx-24,base-potH);X.lineTo(cx+24,base-potH);X.lineTo(cx+19,base);X.lineTo(cx-19,base);X.closePath();X.fill();
 X.fillStyle='rgba(60,40,24,.35)';for(let k=0;k<5;k++)X.fillRect(cx-22+k*10,base-potH,2,potH);X.fillStyle='#b3242b';X.fillRect(cx-24,base-potH+8,48,5);
 X.fillStyle='rgba(60,25,20,.35)';ell(X,cx,base+1,30,4);X.fill();
 const top=base-potH-h;X.fillStyle='#173a24';X.beginPath();X.moveTo(cx,top+6);X.lineTo(cx+40,base-potH-4);X.lineTo(cx-40,base-potH-4);X.closePath();X.fill();
 for(let k=0;k<5;k++){const u=k/4,y=top+18+u*(h-26),hw=10+u*38,sw=Math.sin(WK(1)*t+k)*0.6;
  const g=X.createLinearGradient(cx-hw,0,cx+hw,0);g.addColorStop(0,'#2f6a3e');g.addColorStop(0.6,'#24563a');g.addColorStop(1,'#1a4029');X.fillStyle=g;
  X.beginPath();X.moveTo(cx+sw,y-20-u*4);X.quadraticCurveTo(cx+hw*0.6,y-6,cx+hw+2,y+8);X.quadraticCurveTo(cx+hw*0.5,y+3,cx+hw*0.3,y+10);X.quadraticCurveTo(cx,y+4,cx-hw*0.3,y+10);X.quadraticCurveTo(cx-hw*0.5,y+3,cx-hw-2,y+8);X.quadraticCurveTo(cx-hw*0.6,y-6,cx+sw,y-20-u*4);X.fill();
  X.strokeStyle='rgba(120,170,120,.25)';X.lineWidth=1.2;for(let j=-3;j<=3;j++){X.beginPath();X.moveTo(cx+j*hw*0.22,y+6);X.lineTo(cx+j*hw*0.26,y+1);X.stroke();}}
 // lights spiralling round (twinkle), baubles, star
 const r=rng(71);for(let i=0;i<22;i++){const u=i/22,y=top+18+u*(h-30),hw=(10+u*36)*0.85,x=cx+Math.sin(u*Math.PI*5.5)*hw;if(Math.cos(u*Math.PI*5.5)<-0.35)continue;
  const tw=0.6+0.4*Math.sin(WK(1+(i%3))*t+i*1.7);const g=X.createRadialGradient(x,y,0,x,y,9);g.addColorStop(0,`rgba(255,226,160,${0.7*tw})`);g.addColorStop(1,'rgba(255,226,160,0)');X.fillStyle=g;X.fillRect(x-9,y-9,18,18);X.fillStyle=`rgba(255,244,210,${0.8+0.2*tw})`;ell(X,x,y,1.8,1.8);X.fill();}
 for(const [u,dx,c] of [[0.35,-10,'#c42a30'],[0.55,14,'#d9a441'],[0.78,-22,'#c42a30'],[0.8,24,'#7aa8d8'],[0.62,-2,'#7aa8d8']]){const y=top+22+u*(h-30);X.fillStyle=c;ell(X,cx+dx,y,4.6,4.6);X.fill();X.fillStyle='rgba(255,255,255,.6)';ell(X,cx+dx-1.4,y-1.4,1.3,1.3);X.fill();}
 const sg=X.createRadialGradient(cx,top,1,cx,top,36);sg.addColorStop(0,`rgba(255,226,140,${0.55+0.15*Math.sin(WK(2)*t)})`);sg.addColorStop(1,'rgba(255,226,140,0)');X.fillStyle=sg;X.fillRect(cx-36,top-36,72,72);
 X.fillStyle='#ffd23f';X.strokeStyle='#b8860b';X.lineWidth=1.2;X.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr2=k%2?5.5:13;X.lineTo(cx+Math.cos(a)*rr2,top+Math.sin(a)*rr2);}X.closePath();X.fill();X.stroke();}
function wreath(t){const cx=DOOR.x+DOOR.w/2,cy=DOOR.y+58;X.save();X.translate(cx,cy);X.scale(0.74,0.74);X.translate(-cx,-cy);
 X.fillStyle='rgba(0,0,0,.3)';ell(X,cx+3,cy+4,40,40);X.fill();
 const r=rng(33);for(let i=0;i<70;i++){const a=r()*6.28,rr2=26+r()*10;X.fillStyle=['#1f4a2c','#2c5e38','#3a7046'][i%3];X.save();X.translate(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2);X.rotate(a+1.57+(r()-0.5));ell(X,0,0,10,4);X.fill();X.restore();}
 for(let i=0;i<9;i++){const a=i/9*6.28+0.3;X.fillStyle='#c42a30';ell(X,cx+Math.cos(a)*30,cy+Math.sin(a)*30,4.2,4.2);X.fill();X.fillStyle='rgba(255,255,255,.5)';ell(X,cx+Math.cos(a)*30-1.2,cy+Math.sin(a)*30-1.2,1.2,1.2);X.fill();}
 // red velvet bow at the bottom
 X.fillStyle='#b3242b';X.beginPath();X.moveTo(cx,cy+34);X.quadraticCurveTo(cx-24,cy+20,cx-20,cy+42);X.closePath();X.fill();X.beginPath();X.moveTo(cx,cy+34);X.quadraticCurveTo(cx+24,cy+20,cx+20,cy+42);X.closePath();X.fill();
 X.beginPath();X.moveTo(cx-3,cy+36);X.lineTo(cx-12,cy+58);X.lineTo(cx-4,cy+54);X.closePath();X.fill();X.beginPath();X.moveTo(cx+3,cy+36);X.lineTo(cx+12,cy+58);X.lineTo(cx+4,cy+54);X.closePath();X.fill();
 X.fillStyle='#8e1a20';ell(X,cx,cy+35,5,4);X.fill();
 X.strokeStyle='#5a3a24';X.lineWidth=1.8;X.beginPath();X.moveTo(cx,cy-38);X.lineTo(cx,DOOR.y+16);X.stroke();X.restore();}
const SWAG_Y=1084;
function canopyLights(t){
 for(let c=0;c<COLS.length-1;c++){const a=COLS[c]+12,b=COLS[c+1]-12,p=[];for(let i=0;i<=24;i++){const u=i/24;p.push([lerp(a,b,u),SWAG_Y+Math.sin(u*Math.PI)*22]);}bulbs(t,p,11+c);}
 // outer ends: from the end columns out to the valance corners
 for(const [a,b,s] of [[40,COLS[0]-12,5],[COLS[3]+12,1040,6]]){const p=[];for(let i=0;i<=8;i++){const u=i/8;p.push([lerp(a,b,u),SWAG_Y-4+Math.sin(u*Math.PI)*10]);}bulbs(t,p,s);}
 for(const x of COLS){for(const s of [-1,1]){X.fillStyle='#15191a';ell(X,x+s*12,SWAG_Y-1,3.2,3.2);X.fill();}}
 // a swag along the eave of the station house, above the canopy
 const e=[];for(let i=0;i<=70;i++){const u=i/70,x=lerp(BLD.x0+8,BLD.x1-8,u),s2=(u*6)%1;e.push([x,BLD.eave+8+Math.sin(s2*Math.PI)*10]);}bulbs(t,e,21);
 for(const x of [BLD.x0+8,BLD.x1-8]){X.fillStyle='#15191a';ell(X,x,BLD.eave+6,3,3);X.fill();}}
// warm soft pools on the wet platform under each swag (blurred, varied widths, gently rippling with the rain)
function lightPools(t){X.save();X.globalCompositeOperation='lighter';X.filter='blur(10px)';
 const P=[[COLS[0]-40,60,0.10],[260,90,0.12],[540,80,0.10],[820,96,0.12],[1000,54,0.08]];
 for(const [x,w,a] of P){const wob=Math.sin(WK(4)*t+x)*3;const g=X.createLinearGradient(0,PLAT,0,EDGE-14);g.addColorStop(0,`rgba(255,200,130,${a})`);g.addColorStop(1,'rgba(255,200,130,0)');X.fillStyle=g;X.beginPath();X.ellipse(x+wob,(PLAT+EDGE)/2-10,w,(EDGE-PLAT)/2,0,0,6.28);X.fill();}
 X.restore();}
// the little fir on the ticket-office counter, behind the glass
function counterTree(t){const R=WIN_R;X.save();X.beginPath();X.rect(R.x,R.y,R.w,R.h);X.clip();tree(t,R.x+140,R.y+R.h*0.62+2);X.restore();}
