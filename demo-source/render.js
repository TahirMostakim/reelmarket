// node render.js <outDir> [style...]        -> mp4 + poster
// node render.js --sheet <outDir> [style..] -> contact sheet only
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path'),http=require('http');
let a=process.argv.slice(2);const sheet=a[0]==='--sheet';if(sheet)a.shift();const out=a.shift();const names=a.length?a:['paper','liquid','motion','kinetic','vhs','chalk'];
const FPS=30,T=6,root=path.join(__dirname,'..');
const run=(args,feed)=>new Promise((ok,no)=>{const p=spawn('ffmpeg',['-y','-loglevel','error',...args],{stdio:['pipe','inherit','inherit']});p.on('close',c=>c?no(Error('ffmpeg '+c)):ok());feed(p.stdin)});
(async()=>{
 const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURI(q.url));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':f.endsWith('.html')?'text/html':'font/woff2'});r.end(b)})}).listen(0);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 await Promise.all(names.map(async n=>{const pg=await b.newPage();pg.on('pageerror',e=>console.log(n,e.message));await pg.goto(`http://localhost:${srv.address().port}/demo-source/render.html`);await pg.evaluate(()=>boot());
  const grab=async(t,q=.95,ty='image/jpeg')=>Buffer.from((await pg.evaluate(([n,t,q,ty])=>{frame(n,t);return cv.toDataURL(ty,q)},[n,t,q,ty])).split(',')[1],'base64');
  if(sheet){const ts=[.3,.9,1.6,2.4,3.5,5.6];for(let i=0;i<6;i++)fs.writeFileSync(`${out}/${n}_${i}.jpg`,await grab(ts[i]));return}
  await run(['-f','image2pipe','-c:v','mjpeg','-r',''+FPS,'-i','-','-vf','scale=540:960:flags=lanczos,format=yuv420p','-c:v','libx264','-crf',n==='vhs'?'30':'25','-preset','slow','-movflags','+faststart',`${out}/${n}.mp4`],async s=>{for(let i=0;i<FPS*T;i++){const d=await grab(i/FPS);if(!s.write(d))await new Promise(r=>s.once('drain',r))}s.end()});
  await run(['-f','image2pipe','-c:v','mjpeg','-i','-','-vf','scale=540:-1','-q:v','4',`${out}/${n}.jpg`],async s=>{s.write(await grab(n==='kinetic'?2.75:3.9));s.end()});
  console.log(n,(fs.statSync(`${out}/${n}.mp4`).size/1024|0)+'KB')}));
 await b.close();srv.close()})();
