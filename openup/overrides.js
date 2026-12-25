const ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u);};
// ===== openup/ — Soft Ambience "boxing day. the bookshop opened anyway": xmasstorm/ (the Christmas bookshop in a thunderstorm) with a
// story: the shop starts dark and shut (interior dimmed, fascia + window bulbs unlit, sign reads CLOSED); at 2.2 s the pendants and the
// little tree flicker on, at 3.4 s the outside strings come on bulb by bulb, at 5.7 s a hand in a mustard cardigan slides into the door
// glass from the right, turns the sign CLOSED → OPEN (6.2–6.8 s) and slides away by 7.5 s. Caption 2 arrives after the change (7.7 s).
const PW=t=>{if(t<2.2)return 0;const u=t-2.2;if(u<0.7){const pat=[1,0,1,1,0,0,1,0.6,1,1,0,1,1,1];return pat[Math.min(pat.length-1,(u/0.05)|0)]*(0.5+0.5*u/0.7);}return 1;};
const PO=t=>clamp((t-3.4)/1.6,0,1);   // outside strings: switch on along the string from left to right
function interiorLive(t){interiorLive0(t);const p=PW(t);if(p<1){X.save();X.beginPath();X.rect(DW.x,DW.y,DW.w,DW.h);X.rect(DOOR.x+18,DOOR.y+16,DOOR.w-36,140);X.rect(SW.x,SW.y,SW.w,SW.h);X.clip();X.fillStyle=`rgba(8,9,16,${0.86*(1-p)})`;X.fillRect(0,0,W,H);X.restore();}}
function dullString(pts,u0){X.strokeStyle='rgba(20,22,26,.85)';X.lineWidth=1.6;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();
 pts.forEach((p,i)=>{if(i%2)return;if(i/pts.length<u0)return;X.fillStyle='#4a4640';ell(X,p[0],p[1]+4,2.8,4);X.fill();});}
function shopLights(t){const u=PO(t);
 const f=[];for(let i=0;i<=80;i++){const v=i/80,x=lerp(BLD.x0+16,BLD.x1-16,v),s2=(v*7)%1;f.push([x,1180+Math.sin(s2*Math.PI)*12]);}
 const w=[];for(let i=0;i<=84;i++){const v=i/84,x=lerp(176,804,v),s2=(v*9)%1;w.push([x,1292+Math.sin(s2*Math.PI)*12]);}
 if(u<1){dullString(f,u);dullString(w,u);}
 if(u>0){X.save();X.beginPath();X.rect(0,0,lerp(BLD.x0,BLD.x1+20,u),H);X.clip();shopLights0(t);X.restore();}
 for(const [x,y] of [[BLD.x0+16,1180],[BLD.x1-16,1180],[176,1292],[804,1292]]){X.fillStyle='#22252c';ell(X,x,y-2,3.5,3.5);X.fill();}}
function bulbRefl(t){const p=Math.max(PW(t)*0.75,PO(t));if(p<=0)return;X.save();X.globalAlpha=p;bulbRefl0(t);X.restore();}
// the door sign: CLOSED until the hand turns it (rotating on its strings), then OPEN
const FLIP0=6.0,FLIP1=7.0;
function signDraw(t){const ox=DOOR.x+DOOR.w/2,oy=DOOR.y+126,u=clamp((t-FLIP0)/(FLIP1-FLIP0),0,1),sx=Math.cos(u*Math.PI);
 X.strokeStyle='#3a2a1c';X.lineWidth=1.4;X.beginPath();X.moveTo(ox-36*Math.abs(sx),oy-10);X.lineTo(DOOR.x+26,oy-14);X.moveTo(ox+36*Math.abs(sx),oy-10);X.lineTo(DOOR.x+DOOR.w-26,oy-14);X.stroke();
 X.fillStyle='rgba(220,230,240,.7)';for(const xx of [DOOR.x+26,DOOR.x+DOOR.w-26]){ell(X,xx,oy-14,3.2,3.2);X.fill();}   // suction cups on the glass, strings kept clear of the wreath
 X.save();X.translate(ox,oy+3);X.scale(1.3*Math.max(0.04,Math.abs(sx)),1.3);X.fillStyle='#f3ead6';rr(X,-40,-17,80,34,5);X.fill();X.strokeStyle='rgba(60,40,30,.5)';X.lineWidth=1;rr(X,-40,-17,80,34,5);X.stroke();
 const open=u>=0.5;X.fillStyle=open?'#8e3b3b':'#4a5566';X.font=(open?'600 21px':'600 17px')+' Poppins, sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillText(open?'OPEN':'CLOSED',0,1);X.restore();}
// the shopkeeper's hand: slides in from the right edge of the door glass (opaque, clipped to the glass), pinches the sign's right edge, turns it, slides out
function keeperHand(t){const inn=clamp((t-5.4)/0.5,0,1)*(1-clamp((t-7.5)/0.5,0,1));if(inn<=0)return;
 const ox=DOOR.x+DOOR.w/2,oy=DOOR.y+126,u=clamp((t-FLIP0)/(FLIP1-FLIP0),0,1),sx=Math.cos(u*Math.PI);
 const gx=lerp(DOOR.x+DOOR.w+40,ox+50*Math.max(0.12,Math.abs(sx))+16,ease(inn)),gy=oy+2;
 X.save();X.beginPath();X.rect(DOOR.x+18,DOOR.y+16,DOOR.w-36,140);X.clip();
 X.lineCap='round';X.strokeStyle='#5c4320';X.lineWidth=24;X.beginPath();X.moveTo(gx+60,gy-30);X.quadraticCurveTo(gx+30,gy-12,gx+12,gy-2);X.stroke();
 X.strokeStyle='#c99a3e';X.lineWidth=20;X.stroke();
 X.fillStyle='#e0b394';X.beginPath();X.ellipse(gx+2,gy+2,12,15,0.3,0,6.28);X.fill();X.strokeStyle='rgba(150,100,70,.6)';X.lineWidth=1.2;X.stroke();   // palm, the hand held up at the sign
 X.strokeStyle='#e0b394';X.lineWidth=6.5;for(const dy of [-8,0,8]){X.beginPath();X.moveTo(gx-4,gy+dy);X.lineTo(gx-14,gy+dy+1);X.stroke();}   // fingertips (they curl round the sign's edge and disappear behind it)
 X.beginPath();X.moveTo(gx-2,gy-12);X.quadraticCurveTo(gx-8,gy-20,gx-14,gy-18);X.stroke();
 X.restore();}
function glassFX(t){glassFX0(t);}
function caption(t){
 const a=Math.min(1,0.85+t/1.0)*clamp((5.2-t)/0.6,0,1),b=clamp((t-7.7)/0.6,0,1);
 X.save();X.textAlign='center';X.textBaseline='middle';X.font="italic 500 74px Corm, serif";X.fillStyle='#fbf6ee';
 const C1=['boxing day. the storm','shut every shop in town.'],C2=['except this one.','come in, it\u2019s warm.'];
 for(const [L,al,y,cx] of [[C1,a,230,540],[C2,b,200-b*6,470]]){if(al<=0)continue;X.globalAlpha=al;X.shadowColor='rgba(255,210,160,.5)';X.shadowBlur=28;for(let k=0;k<2;k++){X.fillText(L[0],cx,y);X.fillText(L[1],cx,y+86);X.shadowBlur=0;}}
 X.restore();}
