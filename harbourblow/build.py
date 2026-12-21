# harbourblow.html = font head from oncall + xmasharbour/lib.js + xmasharbour/scene.js (storm removed) + blow.js (blizzard + snow on everything)
import os
H=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(H,p)).read()
o=rd('../oncall/oncall.html');head=o[:o.find('<canvas')]
sc=rd('../xmasharbour/scene.js')
def rep(s,a,b):
    assert a in s,a[:60]; return s.replace(a,b)
sc=rep(sc,"const FLASH=[[0.45,0.26,872],[12.3,0.18,300]];","const FLASH=[[0.45,0.62,872],[12.3,0.5,300]];   // thundersnow: strong sheet flashes lighting the snow")
sc=rep(sc,"scud(t);skyLightning(t);smoke(t);","scud(t);skyLightning(t);")
sc=rep(sc,"glowWin(t);harbourmaster(t);","farHaze(t);smoke(t);glowWin(t);harbourmaster(t);")
sc=rep(sc,"boatShape(b,t,false);boatLights(b,t);","boatShape(b,t,false);boatSnow(b,t);boatLights(b,t);")
sc=rep(sc,"rain(t,false);","haze(t);snowFall(t,0);snowFall(t,1);")
sc=rep(sc,"lampPost(t);rain(t,true);","lampPost(t);veils(t);spindrift(t);snowFall(t,2);")
# near quay: setts + standing water -> snow ground (coping capped inside snowGround)
i=sc.index(" {const VX=540,VY=NQ-620;");j=sc.index(" // lobster pots stacked by the right edge")
sc=sc[:i]+" snowGround(q);\n"+sc[j:]
# each lobster pot gets a snow cap (drawn inside pot() so the row above covers it correctly)
sc=rep(sc,"q.lineWidth=1;q.strokeStyle='rgba(140,160,140,.6)';for(let k=-30;k<=30;k+=8){q.beginPath();q.moveTo(k,-4);q.lineTo(k*0.9,-50+Math.abs(k)*0.5);q.stroke();}\n  q.restore();};",
 "q.lineWidth=1;q.strokeStyle='rgba(140,160,140,.6)';for(let k=-30;k<=30;k+=8){q.beginPath();q.moveTo(k,-4);q.lineTo(k*0.9,-50+Math.abs(k)*0.5);q.stroke();}\n  potCap(q);q.restore();};")
sc=rep(sc,"let STATIC_OK=false;\ndraw(0);","let STATIC_OK=false;")
# lamp post: no streaky wet-sett reflection on snow
i=sc.index(" // streaky reflection of the lantern in the wet setts");j=sc.index(" X.fillStyle='rgba(0,0,0,.45)';X.beginPath();X.ellipse(x+6,y+4,24,6");sc=sc[:i]+sc[j:]
sc=rep(sc,"pg.addColorStop(0,'rgba(255,200,130,.20)')","pg.addColorStop(0,'rgba(255,190,120,.34)')")

# reviewer 21 Dec: smoother reflections (no barcode dashes), flash on the water feathered longer, no fish box, a rope drum (the grey ball read as a bomb),
# harbour light 42 px further inside the frame, softer pot-tree shadow
sc=rep(sc,"X.filter='blur(2.2px)';X.drawImage(RFC,0,0);X.filter='none';X.globalAlpha=0.55;X.drawImage(RFC,0,0);","X.filter='blur(4px)';X.drawImage(RFC,0,0);X.filter='blur(1.6px)';X.globalAlpha=0.45;X.drawImage(RFC,0,0);X.filter='none';")
sc=rep(sc,"const lg=X.createLinearGradient(0,HZ,0,HZ+400);","const lg=X.createLinearGradient(0,HZ,0,HZ+700);")
sc=rep(sc,"X.fillStyle=lg;X.fillRect(-40,HZ,W+80,400);","X.fillStyle=lg;X.fillRect(-40,HZ,W+80,700);")
i=sc.index(" q.save();q.translate(-360,30);q.fillStyle='rgba(0,0,0,.45)';q.fillRect(554,1806,96,8);");j=sc.index(" // bollard\n");sc=sc[:i]+sc[j:]
sc=rep(sc,"X.fillStyle='#4a4f58';X.beginPath();X.arc(26,-28,10,0,6.28);X.fill();","X.fillStyle='#7a5a3c';X.fillRect(17,-37,18,17);X.strokeStyle='rgba(60,40,26,.8)';X.lineWidth=1;for(let k=0;k<4;k++){X.beginPath();X.moveTo(18,-33+k*4);X.lineTo(34,-33+k*4);X.stroke();}X.fillStyle='#3a2f26';X.fillRect(14,-39,4,21);X.fillRect(34,-39,4,21);")
sc=rep(sc,"const TX=1002;","const TX=960;")
sc=rep(sc,"q.fillStyle='rgba(0,0,0,.5)';q.beginPath();q.ellipse(c+6,b+2,200,20,0,0,6.28);q.fill();","q.save();q.filter='blur(6px)';q.fillStyle='rgba(30,36,52,.22)';q.beginPath();q.ellipse(c+6,b+2,170,14,0,0,6.28);q.fill();q.restore();")
open(os.path.join(H,'harbourblow.html'),'w').write(head+'<canvas id="c" width="1440" height="2560"></canvas>\n<script>\n'+rd('../xmasharbour/lib.js')+'\n'+sc+'\n'+rd('blow.js')+'\n</script></body></html>')
print('ok')
