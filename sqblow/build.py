# sqblow.html = font head from oncall + xmassquare/common.js + xmassquare/scene.js (storm removed) + blow.js (+ snowCap and the blizzard layer from bookblow/)
import os
H=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(H,p)).read()
o=rd('../oncall/oncall.html');head=o[:o.find('<canvas')]
sc=rd('../xmassquare/scene.js');bb=rd('../bookblow/scene.js');bl=rd('blow.js')
def rep(s,a,b):
    assert a in s,a[:60]; return s.replace(a,b)
sc=rep(sc,"const FLASH=[[0.39,0.7,935,1],[12.24,0.75,0,0]];","const FLASH=[];")
sc=rep(sc,"qq.globalCompositeOperation='source-over';TREE=c;","qq.globalCompositeOperation='source-over';treeSnow(qq);TREE=c;")
sc=rep(sc,"[BLDG,q]=off();housesPaint(q);","[BLDG,q]=off();housesPaint(q);snowHouses(q);")
sc=rep(sc,"A();reflections(t);ripples(t);rain(t,false);tree(t);strings(t);lamp(t);rain(t,true);","A();pools(t);haze(t);snow(t,false);tree(t);strings(t);lamp(t);spindrift(t);snow(t,true);veils(t);")
sc=rep(sc,"const a=0.05*Math.sin(WK(3)*t+0.6)+0.06*(gust(t)-0.55);","const a=0.06*Math.sin(WK(3)*t+0.6)+0.22*(wind(t)-0.6);")
sc=rep(sc,"X.beginPath();X.arc(0,70,4,0,6.28);X.fill();X.fillRect(-3,30,6,7);","X.beginPath();X.arc(0,70,4,0,6.28);X.fill();X.fillRect(-3,30,6,7);snowCap(X,-36,18,36,18,6,91);")
sc=rep(sc,"X.beginPath();X.arc(x,top-34,6,0,6.28);X.fill();","X.beginPath();X.arc(x,top-34,6,0,6.28);X.fill();snowCap(X,x-38,top-3,x,top-30,6,81);snowCap(X,x,top-30,x+38,top-3,6,82);")
sc=rep(sc,"X.fillRect(x-16,base-26,32,26);X.fillRect(x-11,top+40,22,10);","X.fillRect(x-16,base-26,32,26);X.fillRect(x-11,top+40,22,10);X.fillStyle='#d3d9e8';X.beginPath();X.moveTo(x-74,base+8);X.quadraticCurveTo(x-34,base-12,x-4,base-16);X.quadraticCurveTo(x+40,base-12,x+84,base+8);X.closePath();X.fill();X.fillStyle='rgba(255,255,255,.5)';X.beginPath();X.ellipse(x+6,base-10,30,4,0,0,6.28);X.fill();")
i=sc.index(" const pc=TR.cx,py=TR.base;q.fillStyle='rgba(0,0,0,.45)'");j=sc.index("// ---------- the town fir")
planter=sc[i:j].rstrip()
assert planter.endswith('}');planter=planter[:-1]
bl=rep(bl,"//@@PLANTER@@\n const pc=TR.cx,py=TR.base;\n",planter+"\n")
i=bb.index("const SNOW_A=");j=bb.index("function snowPaint(q)");bl=rep(bl,"//@@SNOWCAP@@",bb[i:j])
i=bb.index("const R0=rng(91);");blz=bb[i:]
blz=rep(blz,"[[LAMP.x+20,LAMP.y+120,340,1],[DW.x+DW.w/2,GND-100,320,0.7],[490,1340,380,0.5]]","[[LAMP.x,LAMP.top+20,300,1],[134,1140,240,0.6],[900,1140,240,0.6],[TR.cx,1150,360,0.5]]")
blz=rep(blz,"if(f.z>0.72&&!front&&((f.ph*13.7)%1)<0.3){const len=0.6*","if(f.z>0.62&&!front&&((f.ph*13.7)%1)<0.4){const len=0.8*")
blz=rep(blz,"const al=a*(0.45+0.55*wn);","const al=Math.min(0.8,a*1.15*(0.45+0.55*wn));")
bl=rep(bl,"//@@BLIZZARD@@",blz)
open(os.path.join(H,'sqblow.html'),'w').write(head+'<canvas id="c" width="1440" height="2560"></canvas>\n<script>\n'+rd('../xmassquare/common.js')+'\n'+sc+'\n'+bl+'\n</script></body></html>')
print('ok')
