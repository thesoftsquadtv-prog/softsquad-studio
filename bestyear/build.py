# pullback.html = oncall.html (font + room helpers, recoloured for the hoodie-story girl, snowy window, 2:04 clock) + scene.js overrides
import os,re
H=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(H,'..','oncall','oncall.html')).read()
a,rest=s.split('<script>',1);body,tail=rest.split('</script>',1)
body=body[:body.index('window.draw=function')]
R=[("const SK='#dcb08e',SK_SH='#b88763',SK_LT='#eac4a3',HAIR='#1e1617',HAIR_L='#3a2a28';","const SK='#e0b394',SK_SH='#b08062',SK_LT='#efc8ab',HAIR='#3a261c',HAIR_L='#6a4834';"),
   ("hg.addColorStop(0,'#120d0e');hg.addColorStop(0.6,HAIR);hg.addColorStop(1,'#2a1d1d');","hg.addColorStop(0,'#24160f');hg.addColorStop(0.6,HAIR);hg.addColorStop(1,'#4a3022');"),
   ("q.fillText('3:12'","q.fillText('4:18'"),
   ("sky.addColorStop(0,'#0e1428');sky.addColorStop(1,'#26304e');","sky.addColorStop(0,'#272d4a');sky.addColorStop(1,'#4d5070');"),
   ("q.fillStyle='#121a30';q.fillRect(bx,WIN.y1-bh,bw,bh);","q.fillStyle='#1b2238';q.fillRect(bx,WIN.y1-bh,bw,bh);q.fillStyle='#dde2f0';q.beginPath();q.roundRect(bx-2,WIN.y1-bh-6,bw+4,10,4);q.fill();"),
   ("const smileAt=t=>0.22+0.6*ease((t-9.4)/1.4);","const smileAt=t=>0.0+0.85*ease((t-4.8)/0.45);"),
   ("const sinkAt=t=>","const sinkAt=t=>-1.4*ease((t-4.8)/0.45)+0*"),
   ("const px=ex-3.5+sm*2,py=ey+3.2-sm*2;","const _lk=(window.LK===undefined?1:window.LK),px=ex+4.5*_lk-1*(1-_lk),py=ey+1.5*_lk+0.5*(1-_lk);"),
   ("// eyes, gazing at the phone by her chin","// eyes, gazing down at the duvet / their hands"),
   ("X.strokeStyle=k%3?'rgba(70,52,50,.55)':'rgba(120,96,110,.35)'","X.strokeStyle=k%3?'rgba(96,64,44,.30)':'rgba(150,108,76,.22)'"),
   ("X.strokeStyle='rgba(110,88,95,.45)';X.lineWidth=1.3;","X.strokeStyle='rgba(110,76,54,.30)';X.lineWidth=1.3;"),
   ("q.fillStyle='#dde2f0';q.beginPath();q.roundRect(bx-2,WIN.y1-bh-6,bw+4,10,4);q.fill();","q.fillStyle='rgba(150,160,190,.55)';q.fillRect(bx,WIN.y1-bh-2,bw,3);"),
   ("X.beginPath();X.moveTo(-80,24);X.bezierCurveTo(-112,-60,-142,-170,-112,-240);","X.beginPath();X.moveTo(-80,24);{const bz=(u,a,b,c,d)=>(1-u)**3*a+3*(1-u)**2*u*b+3*(1-u)*u*u*c+u**3*d;for(let i=1;i<=14;i++){const u=i/14,x=bz(u,-80,-112,-142,-112),y=bz(u,24,-60,-170,-240),uh=(i-0.5)/14,cx=bz(uh,-80,-112,-142,-112)-(i%2?12:4)-Math.sin(i*2.3)*4,cy=bz(uh,24,-60,-170,-240);X.quadraticCurveTo(cx,cy,x,y);}}"),
]
for o,n in R:
    assert o in body,o[:40]; body=body.replace(o,n)
# no stars or moon while it snows
body=re.sub(r"\n for\(let i=0;i<46;i\+\+\)\{const sx=.*?\n","\n",body)
body=re.sub(r"\n const mg=q\.createRadialGradient\(905.*?\n","\n",body)
body=re.sub(r"\n q\.filter='blur\(1px\)';q\.fillStyle='#f3f1ea'.*?\n","\n",body)
body=body.replace("function lidAt(t){return 1;","function lidAt_old(t){return 1;")
i=body.index(' const lw=13+sm*2,ly=50;');j=body.index(' X.fillStyle=`rgba(225,120,110',i)
body=body[:i]+''' // lips: closed, soft; corners lift into a real smile as sm grows (local -y = toward her forehead)
 {const ly=50,lw=14+sm*3,cu=sm*9.5;X.fillStyle='#b8676a';X.beginPath();X.moveTo(-lw,ly-cu);X.bezierCurveTo(-7,ly-5,-2,ly-3,0,ly-2);X.bezierCurveTo(2,ly-3,7,ly-5,lw,ly-cu);
  X.bezierCurveTo(7,ly+2+sm*2,-7,ly+2+sm*2,-lw,ly-cu);X.fill();
  X.fillStyle='#a45559';X.beginPath();X.moveTo(-lw+2,ly-cu+1);X.bezierCurveTo(-7,ly+3+sm*3,7,ly+3+sm*3,lw-2,ly-cu+1);X.bezierCurveTo(7,ly+10,-7,ly+10,-lw+2,ly-cu+1);X.fill();
  X.strokeStyle='rgba(90,40,40,.65)';X.lineWidth=1.4;X.lineCap='round';X.beginPath();X.moveTo(-lw-1,ly-cu-1);X.bezierCurveTo(-7,ly+2+sm*3,7,ly+2+sm*3,lw+1,ly-cu-1);X.stroke();
  X.strokeStyle=`rgba(150,90,70,${0.35*sm})`;X.lineWidth=1.3;for(const s of [-1,1]){X.beginPath();X.arc(s*(lw+3),ly-cu-2,4,s>0?-2.2:-1.0,s>0?-0.4:0.8);X.stroke();}
  X.fillStyle='rgba(255,235,230,.35)';X.beginPath();X.ellipse(-3,ly+5,4,1.4,0,0,6.28);X.fill();
  {const L=window.HERLAUGH||0;if(L>0.02){   // laughing softly: lips part into an open smile, a strip of top teeth
   X.fillStyle='#5a2226';X.beginPath();X.moveTo(-lw+3,ly-cu+1);X.bezierCurveTo(-6,ly-1,6,ly-1,lw-3,ly-cu+1);X.bezierCurveTo(8,ly+4+L*10,-8,ly+4+L*10,-lw+3,ly-cu+1);X.fill();
   X.save();X.clip();X.fillStyle='#f4ece6';X.fillRect(-lw,ly-cu-2,lw*2,3.5+L*1.5);X.restore();}}}
'''+body[j:]
body=body.replace("X.fillStyle=`rgba(225,120,110,${0.10+sm*0.10})`","X.fillStyle=`rgba(225,120,110,${0.10+sm*0.22})`")
body=body.replace(" X.strokeStyle=HAIR;X.lineWidth=1.8;X.beginPath();X.moveTo(-40,-40);X.bezierCurveTo(-52,-6,-44,20,-50,46);X.stroke();\n","")
o="  const lc=ey-9.5+lid*19;X.fillStyle=SK;X.fillRect(ex-17,ey-13,34,lc-(ey-13));X.restore();"
assert o in body
body=body.replace(o,"  {const se=window.SMEYE||0;if(se>0.01){const lo=ey+9.5-se*5;X.fillStyle=SK;X.beginPath();X.moveTo(ex-17,ey+12);X.lineTo(ex-17,lo+3);X.quadraticCurveTo(ex,lo-5*se,ex+17,lo+3);X.lineTo(ex+17,ey+12);X.closePath();X.fill();X.strokeStyle=`rgba(120,70,60,${0.45*se})`;X.lineWidth=1.4;X.beginPath();X.moveTo(ex-13,lo+2);X.quadraticCurveTo(ex,lo-5*se,ex+13,lo+2);X.stroke();}}\n"+o)
o2=" X.fillStyle=`rgba(225,120,110,${0.10+sm*0.22})`"
assert o2 in body
body=body.replace(o2," {const bt=window.BREATH||0,env=clamp((bt-0.7)/0.3,0,1)*clamp((3.4-bt)/0.5,0,1);if(env>0.01){for(const [k,dx,r] of [[0,0,15],[1,8,11],[2,-6,10],[3,4,8]]){const ph=((bt*0.9+k*0.23)%1),x=dx+Math.sin(bt*2+k)*3,y=70+ph*34,al=0.16*env*Math.sin(ph*Math.PI);const g=X.createRadialGradient(x,y,0,x,y,r+ph*10);g.addColorStop(0,`rgba(235,240,255,${al})`);g.addColorStop(1,'rgba(235,240,255,0)');X.fillStyle=g;X.fillRect(x-40,y-40,80,80);}}}\n"+o2)

o3="X.beginPath();X.ellipse(-36,24,12,6,0,0,6.28);X.ellipse(36,24,12,6,0,0,6.28);X.fill();"
assert body.count(o3)==1
body=body.replace(o3,"{const ba=0.10+sm*0.22;for(const bx of [-36,36]){const g=X.createRadialGradient(bx,24,0,bx,24,16);g.addColorStop(0,`rgba(225,120,110,${ba})`);g.addColorStop(0.6,`rgba(225,120,110,${ba*0.5})`);g.addColorStop(1,'rgba(225,120,110,0)');X.fillStyle=g;X.save();X.translate(bx,24);X.scale(1,0.55);X.translate(-bx,-24);X.fillRect(bx-17,7,34,34);X.restore();}}")

R2=[("X.bezierCurveTo(-50,-278,50,-270,106,-226);X.bezierCurveTo(132,-160,98,-60,78,24);X.closePath();X.fill();",
 "X.bezierCurveTo(-50,-278,50,-270,106,-226);{const bz=(u,a,b,c,d)=>(1-u)**3*a+3*(1-u)**2*u*b+3*(1-u)*u*u*c+u**3*d;for(let i=1;i<=12;i++){const u=i/12,x=bz(u,106,132,98,78),y=bz(u,-226,-160,-60,24),uh=(i-0.5)/12,cx=bz(uh,106,132,98,78)+(i%2?11:4)+Math.sin(i*1.9)*4,cy=bz(uh,-226,-160,-60,24);X.quadraticCurveTo(cx,cy,x,y);}}X.closePath();X.fill();"),
 ("q.fillStyle='#6f5a4b';q.beginPath();q.moveTo(352,800);q.lineTo(400,800);q.lineTo(394,764);q.lineTo(358,764);q.fill();",
 "q.fillStyle='#7a3a34';q.beginPath();q.moveTo(356,800);q.lineTo(396,800);q.lineTo(392,772);q.lineTo(360,772);q.fill();q.fillStyle='#5e2c28';q.fillRect(358,772,36,6);"
 "q.fillStyle='#3b2a20';q.fillRect(373,762,6,12);"
 "for(let k=0;k<4;k++){const y0=764-k*20,w=34-k*7.5;q.fillStyle=k%2?'#2f5a3c':'#356744';q.beginPath();q.moveTo(376-w,y0);q.quadraticCurveTo(376,y0-8,376+w,y0);q.lineTo(376+w*0.15,y0-30);q.lineTo(376-w*0.15,y0-30);q.closePath();q.fill();"
 "q.fillStyle='rgba(20,40,28,.35)';q.beginPath();q.moveTo(376-w,y0);q.quadraticCurveTo(376,y0-6,376+w,y0);q.quadraticCurveTo(376,y0+3,376-w,y0);q.fill();}"
 "q.save();q.shadowColor='rgba(255,190,110,.95)';q.shadowBlur=10;q.fillStyle='#ffd58a';for(const [bx,by] of [[352,760],[366,752],[386,756],[400,762],[360,738],[380,734],[392,742],[368,718],[384,716],[376,700]]){q.beginPath();q.arc(bx,by,2.6,0,6.28);q.fill();}"
 "q.fillStyle='#ffe2a0';q.shadowBlur=14;q.beginPath();for(let i=0;i<10;i++){const r=i%2?3.4:8,a=-Math.PI/2+i*Math.PI/5;q.lineTo(376+Math.cos(a)*r,684+Math.sin(a)*r);}q.closePath();q.fill();q.restore();"),
 ("for(let k=0;k<8;k++){q.save();q.translate(376,766);q.rotate(-1.4+k*0.38);q.fillStyle=k%2?'#4f7a52':'#3d6644';q.beginPath();q.ellipse(0,-26,8,24,0,0,6.28);q.fill();q.restore();}","")]
for o,n in R2:
    assert o in body,o[:40]; body=body.replace(o,n)
open(os.path.join(H,'bestyear.html'),'w').write(a+'<script>'+body+open(os.path.join(H,'scene.js')).read()+'</script>'+tail)
print('ok')
