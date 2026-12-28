// node render.js <videoDir> <tl.json> stills <out dir> t1 t2 ...   |   node render.js <videoDir> <tl.json> part <out.mp4> from to
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
(async()=>{const[dir,tlf,mode,out,...a]=process.argv.slice(2),tl=JSON.parse(fs.readFileSync(tlf));
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e);process.exit(1)});
await p.goto('file://'+path.join(__dirname,'page.html'));await p.addScriptTag({path:path.join(dir,'scenes.js')});await p.evaluate(t=>init(t),tl);
if(mode==='stills'){fs.mkdirSync(out,{recursive:true});for(const t of a)fs.writeFileSync(path.join(out,`s${(+t).toFixed(2)}.jpg`),Buffer.from(await p.evaluate(t=>shot(t),+t),'base64'))}
else{const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',''+tl.fps,'-i','-','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','17','-threads','1','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',out],{stdio:['pipe','inherit','inherit']});
 const done=new Promise((r,j)=>ff.on('close',k=>k?j(new Error('ffmpeg '+k)):r()));
 for(let f=+a[0];f<+a[1];f++){const d=Buffer.from(await p.evaluate(t=>shot(t),f/tl.fps),'base64');if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await done}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
