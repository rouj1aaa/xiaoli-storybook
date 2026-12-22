// Private album. Images and diary text never leave this origin.
let dbPromise,book=null
function database(){
 return dbPromise??=new Promise((resolve,reject)=>{
 const r=indexedDB.open('xiaoli.family.album',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('entries',{keyPath:'id'})
 r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
 })
}
async function dbOp(fn,mode='readwrite'){
 const db=await database()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('entries',mode),s=tx.objectStore('entries'),req=fn(s)
  tx.oncomplete=()=>resolve(req?.result);tx.onabort=tx.onerror=()=>reject(tx.error)
 })
}
function closeBook(){if(book){book.alive=false;clearTimeout(book.loopTimer);book=null;bitmaps.clear()}}
const today=()=>{const d=new Date();return [d.getFullYear(),num(d.getMonth()+1),num(d.getDate())].join('-')}
const uniquePage=()=>crypto.randomUUID?.()||Date.now()+'-'+Math.random()
const freshPage=(title='')=>({id:uniquePage(),date:today(),title,text:'',paper:0,ink:'#55352c',align:'left',size:29,layers:[],updated:Date.now()})
const byDate=(a,b)=>b.date.localeCompare(a.date)||b.updated-a.updated
const inkSet=['#884338','#246c63','#254f82','#a95665','#885b25','#593b54','#275861','#b9412f','#483b33','#5a692d','#77538f','#2c6254']
const papers=['#fff9e9','#ffede6','#f1f6e9','#e7f2fa','#f4ebfa','#f2dbb5','#fff7c8','#fbe1e4','#e0f1ec','#f8f5f0','#e8eee1','#f7dfb5','#fcead4','#e0eef7','#fffbf4']
const cats=()=>tr(['','胶带','相框','纸张','','印章','','小物','限定'],['','Tape','Frames','Papers','','Stamps','','Emoji','Special'])
const letters=()=>english?['Love','A little joy','Thank you','Dear Mom','Sunday','Together','A good day','My favorite','Remember','Our story','Good night','Just us','Family','Slow down','A new leaf']:['喜欢','小确幸','谢谢你','亲爱的妈妈','星期天','一起','好日子','最爱','记住今天','我们的故事','晚安','只有我们','家','慢慢来','新的一页']
const stamps=['☀','☁','☂','❄','♡','☆','✓','☕','♫','☺','✿','❀','♧','☾','∞']
const souvenirs=['🎫','✉️','🔖','📮','🗝️','🧵','📷','🧺','🎀','🕰️','🛶','📻','🎐','✂️','🕯️']
const keepsakes=dreams.flatMap(d=>Array.from(d[7].replaceAll('️','')))
const amounts=[60,20,20,15,12,15,15,15,24],basePrices=[10,20,30,40,80,12,10,15,0]
function priceFor(cat,i){return cat===8?0:i<[12,3,3,3,2,4,3,3][cat]||g.supplies.includes(cat+'-'+i)?0:basePrices[cat]+(i%4)*[5,5,10,10,20,4,5,5,0][cat]}
function swatch(c,i){return inkSet[(c+i)%inkSet.length]}
function path(ctx,points,fill,stroke,width=3){
 ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath()
 ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()
}
function motif(c,i){
 const n=i%12,tone=['#de6749','#e8ae36','#678db7','#79a276','#ce7595'][Math.floor(i/12)],out='#764637',pale='#fff5d4'
 c.save();c.lineJoin='round';c.lineCap='round'
 function dot(x,y,w,h,col,a=0,l=2.4){c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.fillStyle=col;c.fill();c.strokeStyle=out;c.lineWidth=l;c.stroke()}
 function line(a,b,x,y,w=4){c.strokeStyle=out;c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.lineWidth=w;c.stroke()}
 if(n===0||n===7){
  if(n===7){line(0,41,0,-4);dot(-14,18,18,7,'#8eb269',.48);c.translate(0,-12);c.scale(.76,.76)}
  for(let j=0;j<6;j++)dot(Math.sin(j*1.047)*23,Math.cos(j*1.047)*23,14,18,tone,-j*1.047)
  dot(0,0,14,14,'#ffdb61')
 }else if(n===1||n===8){
  line(0,-13,4,-38,4);dot(15,-31,16,7,'#83af6b',-.32)
  if(n===1){dot(-12,6,23,29,tone,-.28);dot(12,6,23,29,tone,.28);dot(-17,-5,4,9,pale,.38,1)}
  else{line(-22,13,2,-29);line(21,13,2,-29);dot(-21,18,18,19,tone);dot(21,18,18,19,tone)}
 }else if(n===2||n===3||n===9){
  for(let j of [-1,1])if(n===2)path(c,[[j*34,-4],[j*30,-36],[j*7,-19]],tone,out)
  else dot(j*19,-20,n===3?11:16,n===3?26:15,tone,j*.2)
  dot(0,6,35,29,n===3?pale:tone)
  for(let j of [-1,1]){dot(j*13,2,2.6,4,out);dot(j*22,11,5,3,'#f39b86',0,1)}
  dot(0,9,4,2.6,out);line(0,10,-5,15,2);line(0,10,5,15,2)
 }else if(n===4||n===5){
  for(let j of [-1,1]){dot(j*22,-6,19,23,tone,-j*.6);if(n===4)dot(j*17,18,12,16,pale,j*.7);else path(c,[[j*4,0],[j*27,35],[j*11,28]],tone,out)}
  dot(0,0,9,11,'#ffce65')
 }else if(n===6){
  c.beginPath();c.moveTo(0,38);c.bezierCurveTo(-75,-9,-25,-55,0,-20);c.bezierCurveTo(25,-55,75,-9,0,38);c.fillStyle=tone;c.fill();c.strokeStyle=out;c.lineWidth=3;c.stroke()
 }else if(n===10){
  dot(27,2,14,14,pale);path(c,[[-33,-11],[28,-11],[19,26],[-25,26]],tone,out);dot(-2,-11,30,7,'#88542f');dot(0,8,7,7,pale)
  line(-12,-25,-8,-37,2);line(7,-24,11,-34,2)
 }else{
  path(c,Array.from({length:10},(_,j)=>[Math.sin(j*.628)*(j%2?21:42),-Math.cos(j*.628)*(j%2?21:42)]),tone,out)
 }
 c.restore()
}
function paper(c,i,w,h){
 c.fillStyle=papers[i];c.fillRect(0,0,w,h)
 c.save();c.strokeStyle=inkSet[i%12]+'25';c.lineWidth=1.1
 if(i%3!==0)for(let k=28;k<h;k+=36){c.beginPath();c.moveTo(0,k);c.lineTo(w,k);c.stroke()}
 if(i%3===2)for(let x=36;x<w;x+=36){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}
 if(i%3===0)for(let x=18;x<w;x+=29)for(let y=17;y<h;y+=29){c.fillStyle='#78564721';c.fillRect(x,y,2,2)}
 c.restore()
}
function mark(c,cat,i,label){
 c.save();c.textAlign='center';c.textBaseline='middle'
 const col=swatch(cat,i)
 c.fillStyle=col;c.strokeStyle=col;c.lineWidth=3
 if(cat===0)motif(c,i)
 if(cat===1){
  c.globalAlpha=.82;c.fillRect(-115,-23,230,46);c.fillStyle='#fff9d4'
  for(let j=-100;j<109;j+=24){c.save();c.translate(j,0)
   if(i%4===0){c.beginPath();c.arc(0,0,6,0,Math.PI*2);c.fill()}
   else if(i%4===1){c.rotate(.46);c.fillRect(-4,-23,8,46)}
   else if(i%4===2){c.fillRect(-5,-23,8,46);c.fillRect(-12,-5,24,8)}
   else{c.font='21px serif';c.fillText('✿',0,1)}c.restore()}
 }
 if(cat===2){c.fillStyle='#b4c7b4';c.fillRect(-50,-39,100,78);framePhoto(c,100,78,i)}
 if(cat===3){c.translate(-53,-48);paper(c,i,106,96)}
 if(cat===4){c.fillRect(-43,-49,86,98);c.fillStyle='#fff5dd';c.fillRect(-36,-49,3,98);c.scale(.64,.64);motif(c,i)}
 if(cat===5){c.beginPath();c.arc(0,0,42,0,Math.PI*2);c.stroke();c.setLineDash([4,3]);c.beginPath();c.arc(0,0,35,0,Math.PI*2);c.stroke();c.font='bold 42px serif';c.fillText(stamps[i],0,2)}
 if(cat===6){c.fillStyle='#fff1ba';c.fillRect(-126,-29,252,58);c.fillStyle=col;c.font='bold 28px Joy, sans-serif';c.fillText(label||letters()[i],0,1,228)}
 if(cat===7||cat===8){c.font='70px sans-serif';c.fillText(label||(cat===7?souvenirs:keepsakes)[i],0,3)}
 c.restore()
}
function framePhoto(c,w,h,i){
 c.save();const col=i===0?'#fffefa':swatch(2,i)
 c.lineWidth=i%4===2?7:11;c.strokeStyle=col
 if(i%4===1)c.setLineDash([14,5])
 c.strokeRect(-w/2,-h/2,w,h)
 if(i%4===0){c.fillStyle=col;c.fillRect(-w/2-5,h/2-1,w+10,18)}
 if(i%4===2){c.setLineDash([3,5]);c.lineWidth=2;c.strokeStyle='#fff7df';c.strokeRect(-w/2,-h/2,w,h)}
 if(i%4===3){for(let j of [-1,1]){c.save();c.translate(j*w/2,-h/2);c.scale(.37,.37);motif(c,i%12===3?4:i%12);c.restore()}}
 c.restore()
}
const bitmaps=new Map()
function loadPhoto(src){
 if(bitmaps.has(src))return bitmaps.get(src)
 const img=new Image();img.src=src;const p=img.decode().then(()=>img)
 bitmaps.set(src,p);return p
}
async function photoFile(file){
 const url=URL.createObjectURL(file)
 try{
 const im=await loadPhoto(url),k=Math.min(1,1800/Math.max(im.width,im.height)),c=document.createElement('canvas')
 c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k))
 const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height)
 return {src:c.toDataURL('image/jpeg',.86),ratio:c.height/c.width}
 }finally{bitmaps.delete(url);URL.revokeObjectURL(url)}
}
function wrap(c,t,max){
 let lines=[]
 for(const para of t.split('\n')){
 let line=''
 for(const ch of para){if(c.measureText(line+ch).width>max){lines.push(line);line=''}line+=ch}
 lines.push(line)}
 return lines
}
function pageCanvas(){const el=document.createElement('canvas');el.width=840;el.height=1120;return el}
function layerSize(l){
 return l.src?[l.scale*340,l.scale*340*l.ratio]:[l.scale*([1,6].includes(l.cat)?250:100),l.scale*([1,6].includes(l.cat)?58:100)]
}
const loopTitles=()=>tr(['爆米花','转动的黑胶','绽放的向日葵','海上落日','跳动的音符','沿途的小火车','发芽了','彩虹画笔','星光','花瓣雨'],['Popcorn','Spinning vinyl','Sunflower','Sunset','Melody','Train ride','Sprout','Rainbow brush','Starlight','Petals'])
function miniLoop(c,i,t=0){
 const {sin,cos,PI}=Math,a=2*PI,red='#e56b57',gold='#ffbf49',green='#52866c',ink='#483549',milk='#fff4d3',pink='#f3a6a6'
 function dot(x,y,w,col,h=w){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,a);c.fill()}
 function rect(x,y,w,h,col,r=3){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill()}
 function star(x,y,r,col){c.save();c.translate(x,y);c.rotate(.3*sin(t));path(c,[[0,-r],[r*.23,-r*.24],[r,0],[r*.23,r*.24],[0,r],[-r*.23,r*.24],[-r,0],[-r*.23,-r*.24]],col,col,.5);c.restore()}
 function petal(x,y,r,col,spin){c.save();c.translate(x,y);c.rotate(spin);for(let j=0;j<6;j++){c.rotate(a/6);dot(0,-r*.61,r*.38,col,r*.56)}dot(0,0,r*.3,gold);c.restore()}
 c.save();c.lineCap='round'
 if(i===0){
  for(let k=-3;k<=3;k++)dot(k*9,-14-22*Math.pow(Math.max(0,sin(t*2+k*2)),3),8,k%2?gold:milk)
  rect(-29,-12,58,49,red,7);for(let k=-1;k<=1;k++)rect(k*16-4,-10,8,45,milk);rect(-33,-15,66,8,'#a63d38')
 }else if(i===1){
  c.rotate(t);dot(0,0,41,ink);for(let j=21;j<41;j+=5){c.strokeStyle='#9781a0';c.beginPath();c.arc(0,0,j,.45,2);c.stroke();c.beginPath();c.arc(0,0,j,3.6,5);c.stroke()}dot(0,0,16,red);dot(0,0,4,milk);star(8,-6,5,milk)
 }else if(i===2){
  c.rotate(.17*sin(t));petal(0,0,35,gold,t*.42);petal(0,0,30,'#ffdc6b',t*.42+.5);dot(0,0,16,'#874a31');for(let x of [-6,6])dot(x,-2,1.8,milk);dot(0,5,3,milk,1.5)
 }else if(i===3){
  dot(0,-10+9*sin(t),24,'#ff925a')
  for(let j=0;j<4;j++)rect(-37+5*sin(t+j),4+j*9,74-j*4,7,j%2?'#84c5bf':'#458a9b')
  star(24,-22,7+3*cos(t*3),gold)
 }else if(i===4){
  for(let k=-1;k<=1;k++){let y=10+sin(t*3+k*2)*12,x=27*k,col=[ink,red,green][k+1];dot(x-3,y,9,col,7);rect(x+1,y-32,5,32,col);rect(x+1,y-32,13,7,col)}
 }else if(i===5){
  c.translate(3*sin(t*2),1.7*cos(t*6));rect(-39,-14,78,35,red,8);rect(-36,-26,34,26,green);rect(-40,-32,43,8,ink);rect(18,-27,12,15,ink);dot(27,-32,5+cos(t*4)*2,milk);for(let j=-1;j<=1;j++){let x=j*25;rect(x-7,-8,14,14,milk);dot(x,24,9,ink);dot(x+4*cos(t*5),24+4*sin(t*5),2,milk)}
 }else if(i===6){
  c.rotate(.12*sin(t));rect(-2,-18,5,32,green);for(let j of [-1,1]){c.save();c.rotate(j*.97);dot(0,-24,11,green,20+3*sin(t));c.restore()}rect(-20,12,40,27,'#bc643c');rect(-25,9,50,8,'#f59253');petal(0,-23,11+2*cos(t*3),pink,t*.3)
 }else if(i===7){
  for(let k=0;k<5;k++){c.beginPath();c.arc(0,18,39-k*6,PI,2*PI);c.strokeStyle=[red,gold,green,'#619ac8','#9665ad'][k];c.lineWidth=6;c.stroke()}star(39*cos(t),17-39*Math.abs(sin(t)),10,milk)
 }else for(let j=0;j<7;j++){
  const x=30*sin(8*j+t*.6),y=32*cos(6.9*j+t),r=8+4*sin(t*3+j)
  if(i===8)star(x,y,r,j%2?gold:'#e6964e');else petal(x,y,r*.68,j%2?pink:red,t+j)
 }
 c.restore()
}
function animatedFile(file){
 return new Promise((yes,no)=>{let r=new FileReader();r.onerror=no;r.onload=()=>yes(r.result);r.readAsDataURL(file)})
}
async function readLayer(file){
 const video=/^video\/(mp4|webm|quicktime)$/i.test(file.type),gif=file.type==='image/gif'
 if(!video&&!gif){
  if(!file.type.startsWith('image/'))throw Error()
  return photoFile(file)
 }
 if(file.size>20*1024*1024)throw Error('size')
 const motion=await animatedFile(file)
 if(gif)return {...await photoFile(file),motion}
 const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto'
 try{
  await new Promise((yes,no)=>{
   const timer=setTimeout(()=>no(Error()),15000)
   v.onloadeddata=()=>{clearTimeout(timer);yes()};v.onerror=()=>{clearTimeout(timer);no(Error())};v.src=motion;v.load()
  })
  const thumb=document.createElement('canvas')
  let scale=Math.min(1,1024/Math.max(v.videoWidth,v.videoHeight))
  thumb.width=v.videoWidth*scale;thumb.height=v.videoHeight*scale;thumb.getContext('2d').drawImage(v,0,0,thumb.width,thumb.height)
  return {src:thumb.toDataURL('image/jpeg',.89),motion,ratio:thumb.height/thumb.width}
 }finally{v.removeAttribute('src');v.load()}
}
function liveLayer(l,w,h){
 let node
 if(l.motion){
  node=document.createElement(l.motion.startsWith('data:video/')?'video':'img')
  if(node.tagName==='VIDEO'){node.autoplay=node.loop=node.muted=node.playsInline=true;node.poster=l.src}
  node.src=l.motion
 }else{
  node=document.createElement('canvas');node.width=node.height=240;node.dataset.loop=l.loop
 }
 Object.assign(node.style,{position:'absolute',left:l.x/8.4+'%',top:l.y/11.2+'%',width:w/8.4+'%',height:h/11.2+'%',transform:'translate(-50%,-50%) rotate('+l.angle+'rad)'})
 return node
}
function loopTick(b){
 if(!b.alive)return
 for(const el of document.querySelectorAll('.album-app canvas[data-loop]')){
  const c=el.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,240,240);c.translate(120,120);c.scale(2.4,2.4)
  miniLoop(c,+el.dataset.loop,performance.now()*.0016)
 }
 b.loopTimer=setTimeout(()=>loopTick(b),65)
}
function openMedia(l){
 modal(tr('日记影像','Diary media'),'<div class="media-view"></div>')
 const m=document.createElement(l.motion.startsWith('data:video/')?'video':'img')
 if(m.tagName==='VIDEO'){m.controls=true;m.playsInline=true;m.autoplay=true}
 m.src=l.motion;$('.media-view').append(m)
 note.addEventListener('close',()=>{m.pause?.();m.remove()},{once:true})
}

async function drawPage(entry,selected=-1,part=0,live=false){
 const canvas=pageCanvas(),over=[]
 let c=canvas.getContext('2d')
 paper(c,entry.paper,840,1120)
 c.fillStyle=entry.ink;c.font='25px Nunito, sans-serif';c.fillText(entry.date,60,74)
 c.font='bold 42px Joy, sans-serif';c.fillText(entry.title||tr('和妈妈的一天','A day with Mom'),60,143,711)
 c.fillStyle=entry.ink+'66';c.fillRect(60,167,718,2)
 c.font=entry.size+'px Joy, Nunito, sans-serif';c.fillStyle=entry.ink
 const lines=wrap(c,entry.text,716),height=entry.size*1.52,capacity=Math.floor(856/height)
 c.textAlign=entry.align
 const x=entry.align==='left'?60:entry.align==='center'?420:780
 lines.slice(part*capacity,(part+1)*capacity).forEach((line,j)=>c.fillText(line,x,222+j*height))
 if(!part)for(const [i,l] of entry.layers.entries()){
  const [w,h]=layerSize(l);c.save();c.translate(l.x,l.y);c.rotate(l.angle)
  c.shadowColor='#56321540';c.shadowBlur=7;c.shadowOffsetY=4
  if(live&&(l.motion||l.loop!=null)){
   c.restore()
   const top=pageCanvas()
   over.push(liveLayer(l,w,h),top)
   c=top.getContext('2d');c.save();c.translate(l.x,l.y);c.rotate(l.angle)
   if(l.motion)framePhoto(c,w,h,l.frame)
  }else if(l.loop!=null){c.scale(l.scale,l.scale);miniLoop(c,l.loop,1)}
  else if(l.src){const photo=await loadPhoto(l.src);c.drawImage(photo,-w/2,-h/2,w,h);c.shadowColor='transparent';framePhoto(c,w,h,l.frame)}
  else {c.scale(l.scale,l.scale);mark(c,l.cat,l.i,l.label)}
  c.restore()
  if(i===selected){c.save();c.translate(l.x,l.y);c.rotate(l.angle);c.strokeStyle='#137a6e';c.lineWidth=3;c.setLineDash([9,7]);c.strokeRect(-w/2-12,-h/2-12,w+24,h+24);c.restore()}
 }
 const count=Math.max(1,Math.ceil(lines.length/capacity))
 c.font='22px Nunito,sans-serif';c.textAlign='center';c.fillStyle=entry.ink;c.fillText('❧  '+(part+1)+' / '+count+'  ❧',420,1092)
 return {canvas,count,over}
}
function albumStatus(t){if(book?.alive)$('#save-info').textContent=t}
function diaryError(){albumStatus(tr('保存失败，请先导出备份并检查浏览器空间。','Save failed. Back up now and check browser storage.'))}
function storePage(b){
 const e=b.current
 e.updated=Date.now();if(!b.rows.includes(e))b.rows.unshift(e)
 b.rows.sort(byDate);albumStatus(tr('保存中…','Saving…'))
 const token=++b.sequence
 dbOp(s=>s.put(e)).then(()=>{if(book===b&&token===b.sequence)albumStatus(tr('已在本机保存','Saved on this device'))}).catch(diaryError)
}
function albumButton(label,fn,cls=''){const a=document.createElement('button');a.textContent=label;a.className=cls;a.onclick=fn;return a}
async function openBook(source){
 const b=book={alive:true,rows:[],sequence:0,part:0,pick:-1,cat:1,preview:0}
 const t=tr
 app.innerHTML='<div class="album-app"><div class="diary-nav"><a href="#home">'+icon('house')+t('首页','Home')+'</a><a href="#walk">'+t('花巷','Town')+'</a><a href="#actions">'+t('现实行动','Real life')+'</a><span class="wallet"><i class="coin"></i> <span id="money">'+g.coins+'</span></span>'+languageLink()+'</div><div id="journal-loading">'+t('正在翻开日记…','Opening diary…')+'</div></div>'
 try{b.rows=(await dbOp(s=>s.getAll(),'readonly')).sort(byDate)}catch{$('#journal-loading').textContent=t('浏览器不能使用本地存储，请允许网站存储后再打开日记。','Please allow website storage to open your diary.');return}
 if(book!==b)return
 $('#journal-loading').outerHTML='<div class="album-book"><div class="write-leaf"><div class="diary-title"><h1>'+t('我和妈妈的日记','Mom & Me')+'</h1><button id="fresh">'+t('＋ 新的一页','＋ New')+'</button></div><div class="journal-row"><select id="entries" aria-label="'+t('翻阅日记','Entries')+'"></select><input type="date" id="day" aria-label="'+t('日期','Date')+'"></div><input id="headline" maxlength="80" placeholder="'+t('给今天起个名字','Give today a name')+'"><textarea id="prose" placeholder="'+t('妈妈今天说了什么，让你想记下来？','What did Mom say today that you want to remember?')+'"></textarea><div class="journal-row"><input type="color" id="ink" aria-label="'+t('文字颜色','Ink color')+'"><select id="alignment"><option value="left">'+t('靠左','Left')+'</option><option value="center">'+t('居中','Center')+'</option><option value="right">'+t('靠右','Right')+'</option></select><select id="sizing"><option value="23">'+t('小字','Small')+'</option><option value="29">'+t('中号','Medium')+'</option><option value="37">'+t('大字','Large')+'</option></select><label class="photo-select">'+t('＋ 照片','＋ Photos')+'<input type="file" id="photos" accept="image/*" multiple></label></div><div class="palette-tabs"></div><div class="box-of-things"></div><div id="save-info" role="status"></div></div><div class="art-leaf"><div class="folio-nav"><button id="prev">'+t('上一篇','Older')+'</button><button id="part"></button><button id="next">'+t('下一篇','Newer')+'</button></div><div class="page-stack"><canvas id="scrap" width="840" height="1120"></canvas><div id="motion-layer"></div></div><div id="layer-tools"></div></div></div><div id="album-footer"></div><p class="private">'+t('照片、动图、视频和日记只保存在当前浏览器。清理网站数据前，请导出备份。','Private to this browser. Back up before clearing site data.')+'</p>'
 const q=$,canvas=q('#scrap')
 function picker(){
  let p=q('#entries');p.replaceChildren()
  if(!b.rows.includes(b.current))p.add(new Option(t('未写的新页','New page'),''))
  for(const e of b.rows)p.add(new Option(e.date+' · '+(e.title||e.text.slice(0,14)||t('无题','Untitled')),e.id))
  p.value=b.rows.includes(b.current)?b.current.id:''
  const i=b.rows.indexOf(b.current);q('#prev').disabled=i+1>=b.rows.length;q('#next').disabled=i<=0
 }
 async function preview(){
  const id=++b.preview
  try{
   let res=await drawPage(b.current,b.pick,b.part,true)
   if(!b.alive||id!==b.preview)return
   b.count=res.count
   if(b.part>=res.count){b.part=0;return preview()}
   canvas.getContext('2d').drawImage(res.canvas,0,0);q('#motion-layer').replaceChildren(...res.over)
   q('#part').textContent=(b.part+1)+' / '+b.count;q('#part').disabled=b.count===1
  }catch{albumStatus(t('有照片未能读取。','A photo could not be loaded.'))}
 }
 function update(save=true){if(save){storePage(b);picker()}preview()}
 function tools(){
  const bar=q('#layer-tools');bar.replaceChildren()
  let l=b.current.layers[b.pick]
  if(!l||b.part){bar.textContent=t('点选素材，可拖动、旋转和缩放。','Select an item to move, rotate or resize it.');return}
  const act=(txt,fn)=>bar.append(albumButton(txt,()=>{fn();update();tools()}))
  if(l.motion)bar.append(albumButton(t('播放','Play'),()=>openMedia(l)))
  act('−',()=>l.scale=Math.max(.17,l.scale*.85));act('＋',()=>l.scale=Math.min(4,l.scale*1.18))
  act('↶',()=>l.angle-=.18);act('↷',()=>l.angle+=.18)
  act(t('置顶','Front'),()=>{b.current.layers.push(...b.current.layers.splice(b.pick,1));b.pick=b.current.layers.length-1})
  act(t('置底','Back'),()=>{b.current.layers.unshift(...b.current.layers.splice(b.pick,1));b.pick=0})
  act(t('移除','Remove'),()=>{b.current.layers.splice(b.pick,1);b.pick=-1})
  act(t('完成','Done'),()=>b.pick=-1)
 }
 function select(e){
  b.current=e;b.pick=-1;b.part=0
  q('#day').value=e.date;q('#headline').value=e.title;q('#prose').value=e.text;q('#ink').value=e.ink;q('#sizing').value=e.size;q('#alignment').value=e.align
  picker();preview();tools();albumStatus(b.rows.includes(e)?t('本机日记','Local entry'):t('写下第一笔后自动保存','Autosaves when you start writing'))
 }
 function add(l){
  b.part=0
  const n=b.current.layers.length
  b.pick=b.current.layers.push({x:288+(n%2)*256,y:608+(n%3)*112,angle:n%2?.089:-.083,scale:1,...l})-1
  update();tools()
 }
 function apply(cat,i){
  if(cat===3){b.current.paper=i;update();tools();return}
  if(cat===2){let layer=b.current.layers[b.pick];if(!layer?.src){albumStatus(t('请先在右页点选照片。','Select a photo first.'));return}layer.frame=i;update();return}
  add({cat,i,label:cat===6?letters()[i]:''})
 }
 function supplies(cat){
  b.cat=cat
  const tabs=q('.palette-tabs'),shelf=q('.box-of-things');tabs.replaceChildren();shelf.replaceChildren()
  shelf.scrollTop=0
  for(const j of [1,2,3,5,7,8])tabs.append(albumButton(cats()[j],()=>supplies(j),j===cat?'chosen':''))
  if(cat===7){
   const row=document.createElement('div'),pick=document.createElement('select'),input=document.createElement('input')
   const labels=t(['表情与心情','人物与手势','动物与自然','食物与饮料','旅行与地点','活动','物品','符号','旗帜'],['Smileys','People','Nature','Food','Travel','Activities','Objects','Symbols','Flags'])
   labels.forEach((v,j)=>pick.add(new Option(v,j)))
   row.className='emoji-line';pick.setAttribute('aria-label',t('分类','Category'));input.placeholder=t('粘贴键盘 Emoji','Paste an emoji');input.maxLength=80
   function addEmoji(label){add({cat:7,i:0,label})}
   function submit(){
    const el=input.value.trim()
    if(!el||!/[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3]/u.test(el)||[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(el)].length!==1)return albumStatus(t('一次放入一个 Emoji。','Enter one emoji at a time.'))
    addEmoji(el);input.value=''
   }
   input.onkeydown=e=>{if(e.key==='Enter')submit()}
   row.append(pick,input,albumButton(t('添加','Add'),submit))
   function display(){
    shelf.replaceChildren(row);shelf.scrollTop=0
    const list=emojiShelf[+pick.value];let n=0
    function more(){
     let max=Math.min(n+96,list.length)
     while(n<max){const ch=list[n++];shelf.append(albumButton(ch,()=>addEmoji(ch),'emoji-tile'))}
     if(n<list.length){const next=albumButton(t('更多','More'),()=>{next.remove();more()});shelf.append(next)}
    }
    more()
   }
   pick.onchange=display;display();return
  }
  if(cat===8){
   const panel=document.createElement('div');panel.className='special-set'
   panel.innerHTML='<label class="photo-select">'+t('＋ 图片 / GIF / 视频','＋ Image / GIF / video')+'<input type="file" hidden multiple accept="image/*,video/mp4,video/webm,video/quicktime"></label><span>'+t('动图和视频每个最多 20 MB。选中视频可播放声音。','20 MB per GIF or clip. Select a clip to play with sound.')+'</span>'
   panel.querySelector('input').onchange=insertMedia;shelf.append(panel)
   for(let i of [8,9,0,1,2,3,4,5,6,7]){
    let owned=i>=8||g.real.includes(i)||g.remembered?.includes(i)
    const tile=albumButton('',()=>{
     if(owned)return add({loop:i,cat:8,i,scale:1.65})
     if(g.wishes.includes(i))invitation(i)
     else chooseWish(i)
    },'loop-tile')
    tile.innerHTML='<canvas width="240" height="240" data-loop="'+i+'"></canvas><span>'+loopTitles()[i]+'</span>'+(owned?'':'<small>'+t('完成邀请','Invitation')+'</small>')
    tile.title=owned?loopTitles()[i]:wishName(i)
    shelf.append(tile)
   }
   return
  }

  for(let i=0;i<amounts[cat];i++){
   const cost=priceFor(cat,i),tile=albumButton('',()=>{
    if(cat===2&&!b.current.layers[b.pick]?.src){albumStatus(t('请先选中一张照片。','Select a photo first.'));return}
    if(!cost)return apply(cat,i)
    if(g.coins<cost){albumStatus(t('金币不够，去小镇赚一些吧。','Not enough coins. Visit the town to earn more.'));return}
    modal(t('收藏这份装饰？','Keep this decoration?'),'<p>'+t('花费 ','Spend ')+cost+t(' 金币，永久重复使用。',' coins. Reuse it as often as you like.')+'</p><div id="confirm-art"></div>')
    q('#confirm-art').append(albumButton(t('购买并使用','Buy and use'),()=>{
     if(!priceFor(cat,i)||g.coins<cost)return
     g.coins-=cost;g.supplies.push(cat+'-'+i);save();updateHud();note.close();supplies(cat);apply(cat,i)
    },'paint'))
   })
   tile.setAttribute('aria-label',cats()[cat]+' '+(i+1)+(cost?' · '+cost:''))
   let pic=document.createElement('canvas');pic.width=130;pic.height=106
   let c=pic.getContext('2d');c.translate(65,53);if(cat===1||cat===6)c.scale(.49,.66)
   mark(c,cat,i);tile.append(pic);if(cost){let val=document.createElement('small');val.textContent='● '+cost;tile.append(val)}shelf.append(tile)
  }
 }
 const index=Number(source?.slice(1))
 let linked=source?.[0]==='w'&&g.wishes.includes(index)?wishName(index):source?.[0]==='s'&&Number.isInteger(index)&&index>=0&&index<g.done.length?keys[index]:''
 select(linked?(b.rows.find(e=>e.source===source)||{...freshPage(linked),source}):b.rows[0]||freshPage())
 loopTick(b);b.refresh=()=>supplies(b.cat)
 supplies(linked&&source[0]==='w'&&g.real.includes(index)?8:1)
 q('#entries').onchange=e=>select(b.rows.find(v=>v.id===e.target.value)||freshPage())
 q('#fresh').onclick=()=>{select(freshPage());q('#headline').focus()}
 q('#prev').onclick=()=>select(b.rows[b.rows.indexOf(b.current)+1])
 q('#next').onclick=()=>select(b.rows[b.rows.indexOf(b.current)-1])
 q('#part').onclick=()=>{b.part=(b.part+1)%b.count;b.pick=-1;preview();tools()}
 for(const [id,k] of Object.entries({day:'date',headline:'title',prose:'text',ink:'ink',sizing:'size',alignment:'align'}))q('#'+id).oninput=e=>{
  const val=e.target.value
  if(k==='date'&&!val)return
  b.current[k]=k==='size'?Number(val):val
  if(k==='text'){const c=canvas.getContext('2d');c.font=b.current.size+'px Joy,Nunito,sans-serif';b.part=Math.floor((wrap(c,val.slice(0,e.target.selectionStart),716).length-1)/Math.floor(856/(b.current.size*1.52)))}
  update();tools()
 }
 q('#photos').onchange=insertMedia
 async function insertMedia(e){
  const entry=b.current,files=[...e.target.files];e.target.value=''
  for(const file of files)try{
   const photo=await readLayer(file);if(!b.alive||b.current!==entry)return
   add({...photo,frame:0,scale:Math.min(1,1.66/photo.ratio)})
  }catch(err){albumStatus(err.message==='size'?t('文件超过 20 MB。','File exceeds 20 MB.'):t('当前浏览器无法读取，请尝试 JPG、GIF 或 MP4。','Try JPG, GIF or a supported MP4.'))}
 }
 function coordsFor(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*840/r.width,(e.clientY-r.top)*1120/r.height]}
 let drag
 canvas.onpointerdown=e=>{
  if(b.part)return
  let [x,y]=coordsFor(e)
  b.pick=b.current.layers.findLastIndex(l=>{
   const dx=x-l.x,dy=y-l.y,[w,h]=layerSize(l),cs=Math.cos(l.angle),sn=Math.sin(l.angle)
   return Math.abs(dx*cs+dy*sn)<w/2+9&&Math.abs(-dx*sn+dy*cs)<h/2+9})
  const l=b.current.layers[b.pick]
  if(l){drag={l,x:x-l.x,y:y-l.y};canvas.setPointerCapture(e.pointerId)}
  preview();tools()
 }
 canvas.onpointermove=e=>{if(!drag)return;const [x,y]=coordsFor(e);drag.l.x=Math.max(12,Math.min(828,x-drag.x));drag.l.y=Math.max(12,Math.min(1108,y-drag.y));preview()}
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{if(drag){drag=null;update()}}
 const footer=q('#album-footer')
 function control(label,fn){footer.append(albumButton(label,async()=>{try{await fn()}catch(err){console.error(err);albumStatus(t('操作失败，请检查存储空间或备份格式。','Operation failed. Check storage or backup format.'))}}))}
 control(t('导出 PDF','Export PDF'),()=>exportDialog(b,'PDF'))
 control(t('导出 Word','Export Word'),()=>exportDialog(b,'Word'))
 control(t('备份日记','Back up'),()=>downloadFile(new Blob([JSON.stringify({version:1,pages:b.rows,cover:g.cover,supplies:g.supplies,real:[...new Set([...g.real,...(g.remembered||[])])]})],{type:'application/json'}),'Mom-and-me-'+today()+'.json'))
 const restore=document.createElement('input');restore.type='file';restore.accept='.json';restore.hidden=true;footer.append(restore)
 control(t('恢复备份','Restore'),()=>restore.click())
 restore.onchange=async()=>{
  try{const file=restore.files[0];restore.value='';if(!file)return
   const data=JSON.parse(await file.text());validateBackup(data)
   modal(t('合并日记？','Merge entries?'),'<p>'+data.pages.length+t(' 篇。保留本机原文，重复的相同记录将跳过。',' entries. Existing entries stay. Identical duplicates are skipped.')+'</p><div id="merge-pages"></div>')
   q('#merge-pages').append(albumButton(t('确认恢复','Restore'),async()=>{
    try{const pages=[]
     for(const page of data.pages){
      const old=b.rows.find(x=>x.id===page.id)
      if(old&&JSON.stringify(old)===JSON.stringify(page))continue
      if(old)page.id=uniquePage()
      pages.push(page)
     }
     await dbOp(s=>{for(const page of pages)s.add(page)})
     g.supplies=[...new Set([...g.supplies,...(data.supplies||[]).filter(k=>typeof k==='string'&&/^[0-7]-\d{1,2}$/.test(k))])]
     if(Array.isArray(data.real))g.remembered=[...new Set([...(g.remembered||[]),...data.real.filter(x=>Number.isInteger(x)&&x>=0&&x<8)])]
     if(Number.isInteger(data.cover)&&inkSet[data.cover])g.cover=data.cover
     save();note.close();b.rows.push(...pages);b.rows.sort(byDate);select(b.rows[0]||freshPage());supplies(1)
     albumStatus(t('恢复完成','Restored'))
    }catch{note.close();diaryError()}
   },'paint'))
  }catch{albumStatus(t('无法读取这份备份。','Invalid backup file.'))}
 }
 control(t('删除本篇','Delete entry'),()=>{
  if(!b.rows.includes(b.current))return select(freshPage())
  modal(t('删除这一篇日记？','Delete this entry?'),'<p>'+t('正文和多媒体将从本机删除，无法撤销。','Its media and text will be removed from this browser. This cannot be undone.')+'</p><div id="delete-page"></div>')
  q('#delete-page').append(albumButton(t('确认删除','Delete'),async()=>{try{await dbOp(s=>s.delete(b.current.id));b.rows=b.rows.filter(x=>x!==b.current);note.close();bitmaps.clear();select(b.rows[0]||freshPage())}catch{diaryError()}},'paint rust'))
 })
}
function validateBackup(data){
 if(data.version!==1||!Array.isArray(data.pages)||!Array.isArray(data.supplies||[]))throw Error()
 for(const e of data.pages){
  if(![e.id,e.date,e.title,e.text,e.ink].every(x=>typeof x==='string')||!/^#[a-f0-9]{6}$/i.test(e.ink)||!['left','center','right'].includes(e.align)||![23,29,37].includes(e.size)||!Number.isInteger(e.paper)||!papers[e.paper]||!Array.isArray(e.layers))throw Error()
  for(const l of e.layers){
   if(l.loop!=null&&(!Number.isInteger(l.loop)||l.loop<0||l.loop>9||l.cat!==8))throw Error()
   if(l.motion!=null&&(!l.src||typeof l.motion!=='string'||l.motion.length>28000000||!/^data:(image\/gif|video\/(mp4|webm|quicktime));base64,[a-z0-9+/=]+$/i.test(l.motion)))throw Error()
   if(![l.x,l.y,l.angle,l.scale].every(Number.isFinite)||l.scale<.1||l.scale>5)throw Error()
   if(l.src){if(typeof l.src!=='string'||!/^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(l.src)||!Number.isFinite(l.ratio)||l.ratio<=0||!Number.isInteger(l.frame))throw Error()}
   else if(!Number.isInteger(l.cat)||!Number.isInteger(l.i)||!amounts[l.cat]||l.i<0||l.i>=amounts[l.cat])throw Error()
  }
 }
}
function downloadFile(blob,name){
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}

function exportDialog(b,format){
 modal(tr('导出纪念册','Export album')+' · '+format,'<p>'+tr('动图和视频在文档中显示为静态画面，备份日记可保留原文件。','Animations and video export as stills. Back up to keep the original files.')+'</p><p>'+ (format==='PDF'?tr('保留纸张、照片和装饰排版。','Preserves the page layout and decorations.'):tr('标题、日期与正文可编辑，照片可单独移动，附手账排版图。','Editable text and photos, plus a scrapbook preview.'))+'</p><div id="export-options" class="buttons"></div>')
 for(const all of [false,true]){
  if(all&&!b.rows.length)continue
  $('#export-options').append(albumButton(all?tr('整本日记','Whole book'):tr('仅这一篇','This entry'),async()=>{
   const pages=structuredClone(all?b.rows.slice().reverse():[b.current])
   note.close();albumStatus(tr('正在生成文件…','Preparing file…'))
   try{
    const blob=await (format==='PDF'?albumPDF(pages,all):albumWord(pages,all))
    downloadFile(blob,'Mom-and-me-'+today()+(format==='PDF'?'.pdf':'.docx'))
    albumStatus(tr('文件已生成','File ready'))
   }catch(err){console.error(err);albumStatus(tr('未能导出，请检查照片后再试。','Could not export. Please check your photos.'))}
  },'paint'))
 }
}
function lib(file,key){
 if(window[key])return Promise.resolve(window[key])
 return new Promise((ok,no)=>{const s=document.createElement('script');s.src=file;s.onload=()=>ok(window[key]);s.onerror=no;document.head.append(s)})
}
async function albumPDF(pages,cover){
 const {jsPDF}=await lib('jspdf.min.js','jspdf')
 const pdf=new jsPDF({unit:'pt',format:[630,840],compress:true})
 let n=0
 function add(c){if(n++)pdf.addPage([630,840]);pdf.addImage(c.toDataURL('image/jpeg',.94),'JPEG',0,0,630,840)}
 for(const e of pages){
  let part=0,more=1
  while(part<more){let {canvas,count}=await drawPage(e,-1,part++);more=count;add(canvas)}
 }
 return pdf.output('blob')
}
async function albumWord(pages,cover){
 const Zip=await lib('jszip.min.js','JSZip'),zip=new Zip()
 const schema='http://schemas.openxmlformats.org/',office=schema+'officeDocument/2006/relationships',pkg=schema+'package/2006/relationships',word=schema+'wordprocessingml/2006/main'
 const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
 const escapeXml=x=>String(x).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 zip.file('[Content_Types].xml',xml+'<Types xmlns="'+schema+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
 zip.file('_rels/.rels',xml+'<Relationships xmlns="'+pkg+'"><Relationship Id="rId1" Type="'+office+'/officeDocument" Target="word/document.xml"/></Relationships>')
 let rel='',body='',n=0
 function line(text,size,color,align='left',page=false){
  body+='<w:p><w:pPr>'+(page?'<w:pageBreakBefore/>':'')+'<w:jc w:val="'+align+'"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Arial Unicode MS" w:hAnsi="Arial Unicode MS" w:eastAsia="Arial Unicode MS" w:cs="Arial Unicode MS" w:hint="eastAsia"/><w:color w:val="'+color+'"/><w:sz w:val="'+size+'"/><w:lang w:val="en-US" w:eastAsia="zh-CN"/></w:rPr><w:t xml:space="preserve">'+escapeXml(text)+'</w:t></w:r></w:p>'
 }
 function pic(src,ratio,maxWidth){
  const id=++n,name='media/memory'+id+'.jpg',w=Math.round(Math.min(maxWidth,7640000/ratio)),h=Math.round(w*ratio),size=' cx="'+w+'" cy="'+h+'"'
  rel+='<Relationship Id="rId'+id+'" Type="'+office+'/image" Target="'+name+'"/>'
  zip.file('word/'+name,src.split(',')[1],{base64:true})
  body+='<w:p><w:pPr><w:spacing w:after="240"/><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline><wp:extent'+size+'/><wp:docPr id="'+id+'" name="Memory '+id+'"/><a:graphic><a:graphicData uri="'+schema+'drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+id+'" name="Picture '+id+'"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId'+id+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext'+size+'/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>'
 }
 for(const e of pages){
  line(e.date,21,'8F5B42','left',!!body);line(e.title||tr('和妈妈的一天','A day with Mom'),37,e.ink.slice(1))
  for(const text of e.text.split('\n'))line(text,Math.round(e.size*.88),e.ink.slice(1),e.align)
  for(const layer of e.layers)if(layer.src)pic(layer.src,layer.ratio,3950000)
  const page=await drawPage(e)
  line(tr('手账首页','Scrapbook page'),22,'8F5B42','center',true)
  pic(page.canvas.toDataURL('image/jpeg',.94),4/3,5100000)
 }
 zip.file('word/_rels/document.xml.rels',xml+'<Relationships xmlns="'+pkg+'">'+rel+'</Relationships>')
 zip.file('word/document.xml',xml+'<w:document xmlns:w="'+word+'" xmlns:r="'+office+'" xmlns:wp="'+schema+'drawingml/2006/wordprocessingDrawing" xmlns:a="'+schema+'drawingml/2006/main" xmlns:pic="'+schema+'drawingml/2006/picture"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080" w:header="400" w:footer="400" w:gutter="0"/></w:sectPr></w:body></w:document>')
 return zip.generateAsync({type:'blob',compression:'DEFLATE',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
}
