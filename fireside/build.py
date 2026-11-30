# fireside.html = Cormorant font head (from oncall.html) + canvas + scene.js
import os
H=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(H,'..','oncall','oncall.html')).read()
head=s.split('<script>',1)[0]
open(os.path.join(H,'fireside.html'),'w').write(head+'<script>'+open(os.path.join(H,'scene.js')).read()+'</script></body></html>')
print('ok')
