# builds blackout.html = oncall head + xmassquare/common.js + xmassquare/scene.js (lights gated by the power) + power.js
import os
H=os.path.dirname(os.path.abspath(__file__));Q=H+'/../xmassquare/'
o=open(H+'/../oncall/oncall.html').read();head=o[:o.find('<canvas')]
s=open(Q+'scene.js').read()
R=[
 # tree: dim the painted tree with itself (multiply), bulbs unlit + no halo when off
 ("X.drawImage(TREE,TR.cx-320,TR.top-50,640,TR.base-TR.top+90);","X.drawImage(TREE,TR.cx-320,TR.top-50,640,TR.base-TR.top+90);if(_pt<1){X.save();X.globalCompositeOperation='multiply';X.globalAlpha=(1-_pt)*0.8;X.drawImage(TREE,TR.cx-320,TR.top-50,640,TR.base-TR.top+90);X.restore();}"),
 ("g.addColorStop(0,`rgba(${b.c},${0.5*tw})`);","g.addColorStop(0,`rgba(${b.c},${0.5*tw*_pt})`);"),
 ("X.fillStyle=`rgba(${b.c},${0.9+0.1*tw})`;ell(X,b.x,b.y,3.4,4.4);","X.fillStyle=_pt>0.5?`rgba(${b.c},${0.9+0.1*tw})`:'rgba(38,38,34,.95)';ell(X,b.x,b.y,3.4,4.4);if(_pt<=0.5)continue;"),
 ("sg.addColorStop(0,`rgba(255,226,140,${0.55+0.12*Math.sin(WK(2)*t)})`);","sg.addColorStop(0,`rgba(255,226,140,${(0.55+0.12*Math.sin(WK(2)*t))*_pt})`);"),
 ("X.fillStyle='#ffd23f';X.strokeStyle='#a67a10';","X.fillStyle=_pt>0.5?'#ffd23f':'#5a5034';X.strokeStyle='#a67a10';"),
 # strings
 ("g.addColorStop(0,`rgba(${c},${0.45*tw})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(p[0]-22,p[1]-17,44,44);","g.addColorStop(0,`rgba(${c},${0.45*tw*_pt})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(p[0]-22,p[1]-17,44,44);"),
 ("X.fillStyle=`rgba(${c},${0.85+0.15*tw})`;ell(X,p[0],p[1]+5,3,4.4);","X.fillStyle=_pt>0.5?`rgba(${c},${0.85+0.15*tw})`:'rgba(38,38,34,.95)';ell(X,p[0],p[1]+5,3,4.4);"),
 # lamp
 ("pg.addColorStop(0,'rgba(255,200,130,.22)');","pg.addColorStop(0,`rgba(255,200,130,${.22*_pl})`);"),
 ("g.addColorStop(0,'rgba(255,214,150,.55)');","g.addColorStop(0,`rgba(255,214,150,${.55*_pl})`);"),
 ("X.fillStyle='#ffe2a8';X.beginPath();X.moveTo(x-20,top);","X.fillStyle=_pl>0.5?'#ffe2a8':'#4a4c54';X.beginPath();X.moveTo(x-20,top);"),
 # reflections
 ("const R=[[134,150,0.12,'255,180,100',GND+40,1520],[300,34,0.08,'255,180,100',GND+40,1430],[900,160,0.12,'255,170,90',GND+40,1520],[LAMP.x,60,0.2,'255,200,130',LAMP.base,1920]];",
  "const R=[[134,150,0.12*_pw,'255,180,100',GND+40,1520],[300,34,0.08*_pw,'255,180,100',GND+40,1430],[900,160,0.12*_pw,'255,170,90',GND+40,1520],[LAMP.x,60,0.2*_pl,'255,200,130',LAMP.base,1920]];"),
 ("g.addColorStop(0,`rgba(${c},${0.09+0.04*Math.sin(WK(1+(i%3))*t+i)})`);","g.addColorStop(0,`rgba(${c},${(0.09+0.04*Math.sin(WK(1+(i%3))*t+i))*_pt})`);"),
 # frame: compute the power, wash + candles after the ground
 ("window.draw=function(t){if(!READY)buildStatic();const {f}=flashAt(t);","window.draw=function(t){if(!READY)buildStatic();const {f}=flashAt(t);_pt=pwT(t);_pl=pwL(t);_pw=pwW(t);WARMS[0][3]=_pl;WARMS[1][3]=0.55*_pt;WARMS[2][3]=0.6*Math.max(_pw,0.35);WARMS[3][3]=0.6*Math.max(_pw,0.35);"),
 ("L();X.drawImage(GROUND,0,0);\n A();reflections(t);","L();X.drawImage(GROUND,0,0);blackWash(t);\n A();candles(t);reflections(t);"),
]
for a,b in R:
    assert a in s,a[:60]; s=s.replace(a,b)
i=s.index('function caption(t){');j=s.index('let READY=false;');s=s[:i]+s[j:]
open(H+'/blackout.html','w').write(head+'<canvas id="c" width="1440" height="2560"></canvas>\n<script>\n'+open(Q+'common.js').read()+'\n'+s+'\n'+open(H+'/power.js').read()+'\n</script></body></html>')
print('ok')
