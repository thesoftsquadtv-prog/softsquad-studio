// ===== blackout/ — "the storm knocked the power out. the town tree came back on first" (xmassquare/ with a power cut).
// The bolt at 0.39 s cuts the power (flicker 0.45–0.62 s): the square goes dark (multiply wash), windows dim, the tree,
// the strings and the lamp go out. Candles appear in the windows one by one (1.6–4.8 s). At 9.0 s the town tree flickers
// back on first, the lamp at 10.4 s, the windows at 11.0–11.7 s; the candles are blown out one by one 15.2–18.6 s,
// so the 20 s loop ends exactly where it starts (everything lit, no candles).
const flick=(t,t0,pat)=>{if(t<t0)return 0;const i=Math.floor((t-t0)/0.07);return i>=pat.length?1:pat[i];};
const pwT=t=>t<0.45?1:t<9.0?(t<0.62?[1,0.2,0.9,0,0.5,0,0,0][Math.floor((t-0.45)/0.022)]||0:0):flick(t,9.0,[1,0,0,1,1,0,1,0,0,0,1,1,1,0,1]);
const pwL=t=>t<0.45?pwT(t):t<10.4?0:flick(t,10.4,[1,0,1,1,0,0,1]);
const pwW=t=>t<0.45?1:t<0.62?pwT(t):t<11.0?0:Math.min(1,(t-11.0)/0.7)*(Math.floor((t-11.0)/0.07)%3===1&&t<11.3?0.4:1);
let _pt=1,_pl=1,_pw=1;
const CANDLES=[[24,1068,220,150,0.3],[24,1068,220,150,0.72],[206,830,92,122,0.5],[46,830,92,122,0.2],[404,800,78,104,0.5],[600,800,78,104,0.5],[586,620,48,46,0.5],[780,840,90,120,0.5],[930,840,90,120,0.5],[786,1072,228,146,0.28],[786,1072,228,146,0.7]];
const CIN=[2.9,3.5,1.6,2.2,4.1,3.8,4.8,2.6,1.9,3.2,4.4], COUT=[16.0,17.2,15.4,18.4,16.6,15.8,17.8,15.2,17.5,16.3,18.0];
const WINS=[[586,620,48,46],[24,1068,220,150],[272,1072,56,96],[46,830,92,122],[206,830,92,122],[388,1080,96,118],[598,1080,96,118],[404,800,78,104],[500,800,78,104],[600,800,78,104],[786,1072,228,146],[780,840,90,120],[930,840,90,120]];
function winDark(t){const a=(1-_pw)*0.84;if(a<0.005)return;X.fillStyle=`rgba(16,18,30,${a})`;for(const [x,y,w,h] of WINS)X.fillRect(x,y,w,h);}
function candles(t){winDark(t);CANDLES.forEach(([x,y,w,h,u],i)=>{const a=Math.min(1,Math.max(0,(t-CIN[i])/0.35))*(t<COUT[i]?1:0);if(a<=0){if(t>=COUT[i]&&t<COUT[i]+1.2){const p=(t-COUT[i])/1.2,cx=x+w*u,cy=y+h-24;X.save();X.beginPath();X.rect(x,y,w,h);X.clip();for(let k=0;k<5;k++){const q=p-k*0.08;if(q<0)continue;const sx=cx+Math.sin(q*9+k)*4*q,sy=cy-6-q*40;const g=X.createRadialGradient(sx,sy,0,sx,sy,4+q*6);g.addColorStop(0,`rgba(215,215,220,${0.7*(1-p)})`);g.addColorStop(1,'rgba(200,200,205,0)');X.fillStyle=g;X.fillRect(sx-12,sy-12,24,24);}X.restore();}return;}
 const cx=x+w*u,by=y+h-4,fl=0.85+0.15*Math.sin(t*23+i*3)*Math.sin(t*7.3+i);
 X.save();X.beginPath();X.rect(x,y,w,h);X.clip();
 const g=X.createRadialGradient(cx,by-22,2,cx,by-22,Math.max(w,h)*0.42);g.addColorStop(0,`rgba(255,190,110,${0.6*a*fl})`);g.addColorStop(0.5,`rgba(255,160,80,${0.2*a*fl})`);g.addColorStop(1,'rgba(255,160,80,0)');X.fillStyle=g;X.fillRect(x,y,w,h);
 X.fillStyle=`rgba(244,236,220,${a})`;X.fillRect(cx-3,by-20,6,18);X.fillStyle=`rgba(0,0,0,${0.2*a})`;X.fillRect(cx+1,by-20,2,18);
 X.fillStyle=`rgba(40,30,20,${a})`;X.fillRect(cx-0.6,by-23,1.2,3);
 const fh=7+1.5*Math.sin(t*19+i);X.fillStyle=`rgba(255,214,120,${a})`;X.beginPath();X.moveTo(cx,by-23-fh+Math.sin(t*13+i)*0.8);X.quadraticCurveTo(cx+3.4,by-25,cx,by-22);X.quadraticCurveTo(cx-3.4,by-25,cx,by-23-fh+Math.sin(t*13+i)*0.8);X.fill();
 X.fillStyle=`rgba(255,250,230,${a})`;X.beginPath();X.ellipse(cx,by-24.5,1.1,2.2,0,0,6.28);X.fill();
 X.restore();
 // a little warm spill on the wall/sill just outside the glass
 const sg=X.createRadialGradient(cx,by,2,cx,by,40);sg.addColorStop(0,`rgba(255,170,90,${0.14*a*fl})`);sg.addColorStop(1,'rgba(255,170,90,0)');X.fillStyle=sg;X.fillRect(cx-40,by-40,80,80);});}
function blackWash(t){const k=(1-_pw)*0.64;if(k<0.005)return;X.save();X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='multiply';
 const c=[255-k*(255-38),255-k*(255-48),255-k*(255-86)].map(v=>v|0);X.fillStyle=`rgb(${c})`;X.fillRect(0,0,1440,2560);X.restore();}
function caption(t){
 const seg=(lines,t0,t1,y)=>{const a=Math.min(1,t0<0.5?(t-t0)/0.15:(t-t0)/0.6)*Math.max(0,Math.min(1,(t1-t)/0.9));if(a<=0)return;
  X.save();X.globalAlpha=a;X.textAlign='center';X.textBaseline='middle';X.font="italic 500 74px Corm, serif";X.shadowColor='rgba(255,210,160,.5)';X.shadowBlur=28;X.fillStyle='#fbf6ee';
  for(let k=0;k<2;k++){X.fillText(lines[0],540,y);X.fillText(lines[1],540,y+86);X.shadowBlur=0;}X.restore();};
 seg(['the storm knocked','the power out.'],0.42,6.4,300);
 seg(['the town tree','came back on first'],10.1,15.6,300);}
