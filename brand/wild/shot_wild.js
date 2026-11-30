const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [f,w,h,o] of [['profile.html',800,800,'wild-profile.png'],['banner.html',2560,1440,'wild-banner.png']]){
 const p=await b.newPage({viewport:{width:w,height:h}});await p.goto('file://'+__dirname+'/'+f);await p.waitForTimeout(800);
 await p.screenshot({path:__dirname+'/'+o});}
await b.close();})();
