# lasttrain.html = xmasstation (common.js + scene.js + xmas.js) + overrides.js (the story: stationmaster, signal, headlight, railcar)
import os
H=os.path.dirname(os.path.abspath(__file__));S=H+'/../xmasstation/'
o=open(H+'/../oncall/oncall.html').read();head=o[:o.find('<canvas')]
sc=open(S+'scene.js').read()
# hand the end of draw() to the story layer: keeper + train before the rain, our own caption
old="wet(t);drips(t);wreath(t);rain(t,false);rain(t,true);\n X.setTransform(S,0,0,S,0,0);grade(t);caption(t);"
assert old in sc
sc=sc.replace(old,"wet(t);drips(t);doorLive(t);wreath(t);master(t);train(t);rain(t,false);beamRain(t);rain(t,true);\n X.setTransform(S,0,0,S,0,0);grade(t);caption2(t);")
open(H+'/lasttrain.html','w').write(head+'<canvas id="c" width="1440" height="2560"></canvas>\n<script>\n'+open(S+'common.js').read()+'\n'+sc+'\n'+open(S+'xmas.js').read()+'\n'+open(H+'/overrides.js').read()+'\n</script></body></html>')
print('ok')
