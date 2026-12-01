# teatime.html = reach.html's room + her (everything before reach's scene.js), recoloured for a snowy morning, + teatime/scene.js
import os
H=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(H,'..','reach','reach.html')).read()
a,rest=s.split('<script>',1);body,tail=rest.split('</script>',1)
body=body[:body.index('// ===== reach/')]
R=[("q.fillText('2:04'","q.fillText('7:48'"),
   ("wg.addColorStop(0,'#1b2034');wg.addColorStop(1,'#2b2f45');","wg.addColorStop(0,'#6a7290');wg.addColorStop(1,'#7f8399');"),
   ("sky.addColorStop(0,'#272d4a');sky.addColorStop(1,'#4d5070');","sky.addColorStop(0,'#a3b0ca');sky.addColorStop(1,'#dfe3ec');"),
   ("q.fillStyle='#1b2238';q.fillRect(bx,WIN.y1-bh,bw,bh);","q.fillStyle='#8590aa';q.fillRect(bx,WIN.y1-bh,bw,bh);"),
   ("q.fillStyle=r()<0.7?'rgba(255,200,120,.75)':'rgba(180,210,255,.6)';","q.fillStyle=r()<0.12?'rgba(255,215,150,.7)':'rgba(96,106,130,.9)';"),
   ("['rgba(255,170,90,.45)','rgba(255,120,120,.35)','rgba(150,190,255,.4)'][i%3]","['rgba(255,190,120,.22)','rgba(220,228,245,.25)','rgba(200,210,235,.25)'][i%3]"),
   ("const smileAt=t=>0.2+0.7*ease((t-8.3)/1.8);","const smileAt=t=>0.1+1.0*ease((t-5.0)/2.2);"),
   ("const sinkAt=t=>-1.4*ease((t-7.8)/1.4)+0*","const sinkAt=t=>0*"),
   ("const px=ex-5.5,py=ey+4.6;","const px=ex-6,py=ey-2.2;"),
   ("X.strokeStyle=HAIR;X.lineWidth=1.8;X.beginPath();X.moveTo(-40,-40);X.bezierCurveTo(-52,-6,-44,20,-50,46);X.stroke();",""),
]
for o,n in R:
    assert o in body,o[:50]; body=body.replace(o,n)
open(os.path.join(H,'teatime.html'),'w').write(a+'<script>'+body+open(os.path.join(H,'scene.js')).read()+'</script>'+tail)
print('ok')
