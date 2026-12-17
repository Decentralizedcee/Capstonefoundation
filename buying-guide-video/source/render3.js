const {chromium}=require('playwright');
const [,, w, n]=process.argv; const FPS=30, TOTAL=44*FPS;
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file:///tmp/claude-0/s/365157997875/scratchpad/assets/video3.html');
 await p.evaluate(()=>window.__ready);
 for(let f=+w; f<TOTAL; f+=+n){
  await p.evaluate(t=>window.render(t),f/FPS);
  await p.screenshot({path:`/tmp/claude-0/s/365157997875/scratchpad/frames3/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});
 }
 await b.close();
})();
