# builds openup.html = xmasstorm/scene.js (interiorLive/shopLights/bulbRefl/glassFX/caption renamed to *0) + overrides.js (story)
import os,re
H=os.path.dirname(os.path.abspath(__file__))
o=open(H+'/../oncall/oncall.html').read();head=o[:o.find('<canvas')]
s=open(H+'/../xmasstorm/scene.js').read()
for fn in ['interiorLive','shopLights','bulbRefl','glassFX','caption']:
    assert s.count('function '+fn+'(t)')==1,fn; s=s.replace('function '+fn+'(t)','function '+fn+'0(t)')
# glassFX0 without its own sign (signDraw replaces it), and the hand + sign drawn after the glass
i=s.index(' // "open" sign hanging inside the door glass');j=s.index('\n}',i);s=s[:i]+s[j:]
o2='A();glassFX(t);wreath(t);'
assert o2 in s; s=s.replace(o2,'A();glassFX(t);keeperHand(t);signDraw(t);wreath(t);')
o3='const z=1.0+0.03*(1-Math.cos(WK(1)*t))/2,Fx=520+14*Math.sin(WK(1)*t),Fy=1300;'
assert o3 in s; s=s.replace(o3,'const pz=ease((t-4.4)/1.5)*(1-0.55*ease((t-10.0)/2.5)),z=1.0+0.03*(1-Math.cos(WK(1)*t))/2+0.3*pz,Fx=lerp(520+14*Math.sin(WK(1)*t),715,pz),Fy=lerp(1300,650,pz);')   # slow push-in on the door for the sign beat
open(H+'/openup.html','w').write(head+'<canvas id="c" width="1440" height="2560"></canvas>\n<script>\n'+s+'\n'+open(H+'/overrides.js').read()+'\n</script></body></html>')
print('ok')
