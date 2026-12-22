const tr=(zh,en)=>english?en:zh
function journalLinks(){return [['wishes',tr('愿望清单','Wishes')],['actions',tr('现实行动','Real life')],['diary',tr('日记本','Diary')]]}
function bookmarks(){return journalLinks().map(([id,t])=>'<a href="#'+id+'">'+t+'</a>').join('')}
let stageEnd,stageToken=0,stageKey,worldModule,worldLoading
function stopStage(keepCanvas=false){
 stageToken++;stageEnd?.(keepCanvas);stageEnd=null;stageKey=null;window.restartTake=null;stopSong()
}
function loadWorld(){
 return worldLoading??=import('./lane.js?v=9').then(m=>worldModule=m)
}
// Keep the live canvas attached while changing just the controls and text.
function scene(img,content,cls=''){
 const kind=zone==='game'?storyPlace():zone
 let el=app.querySelector('.world')
 if(!el){
  el=document.createElement('div')
  app.replaceChildren(el)
 }
 el.className='world '+cls+(kind==='town'?'':' rendered')
 el.style.setProperty('--bg',"url('media/"+img+".webp')")
 for(const child of [...el.childNodes])if(kind==='town'||!child.classList?.contains('set3d'))child.remove()
 el.insertAdjacentHTML('beforeend',hud()+content+'<div id="tip" role="status" hidden></div>')
 if(kind!=='town')showStage(kind)
 exploreShortcut()
}
function useIllustration(el){
 el.classList.remove('rendered')
 el.classList.add('illustrated')
}
async function showStage(kind){
 const el=$('.world,.cover')
 if(!el)return
 const data={look:local.trial??g.look,hat:g.hat,sold:g.sold,friend:local.friend,recipe:local.recipe||0,casting:local.casting,seed:g.plants[0]?.step,id:local.id}
 const key=JSON.stringify([kind,data])
 let host=el.querySelector('.set3d')
 if(stageEnd&&stageKey===key&&host?.querySelector('canvas')){
  if(kind==='shop')portraitRack()
  return
 }
 stopStage(!!host)
 const ticket=stageToken
 try{
  const m=worldModule||await loadWorld()
  if(ticket!==stageToken||!el.isConnected)return
  if(!host){host=document.createElement('div');host.className='set3d';el.prepend(host)}
  stageEnd=m.theatre(host,kind,data)
  stageKey=key
  if(kind==='shop')portraitRack()
 }catch(e){
  if(ticket!==stageToken||!el.isConnected)return
  console.error(e);host?.remove();useIllustration(el)
 }
}
async function portraitRack(){
 const el=$('.world'),ticket=stageToken
 if(!el)return
 try{
  const m=worldModule||await loadWorld()
  if(ticket!==stageToken||!el.isConnected||!['town','shop'].includes(zone))return
  el.querySelectorAll('.rack .doll,#walker .doll').forEach((d,i)=>{
   const src=m.portrait(zone==='shop'?i:g.look,g.hat)
   d.replaceChildren();d.style.background='url('+src+') center/contain no-repeat'
  })
  const land=el.querySelector('#land')
  if(!land)return
  const toggle=document.createElement('button')
  toggle.className='switch-drawing'
  toggle.onclick=()=>{
   const paper=!!land.querySelector('canvas')
   stopStage()
   if(!paper)stageEnd=m.miniature(land,points)
   el.classList.toggle('illustrated',paper)
   toggle.textContent=paper?tr('立体版','3D view'):tr('手绘版','Illustrated')
  }
  el.append(toggle);toggle.click()
 }catch(e){
  console.error(e)
  if(ticket===stageToken&&el.isConnected&&!el.querySelector('.set3d canvas'))useIllustration(el)
 }
}
async function memoryStage(i){
 const host=$('.recollection');if(!host)return
 const m=await loadWorld()
 if(!host.isConnected)return
 const img=new Image();img.src=m.still('chapter'+i,g);host.append(img)
}
const dreams=[
 [300,'一个人的电影院','A movie on my own','挑了一张正中的票。灯暗下来，整整两个小时，我只管跟着故事走。','I picked a seat in the middle. For two hours I could lose myself in a story.','让妈妈选一部喜欢的电影，陪她看完。','Let Mom pick a movie and watch it with her.','🎟️🎞️🍿'],
 [450,'收藏喜欢的唱片','A record of my own','唱针落下的那一刻，我又想起了第一次去家具街的早晨。','As the needle dropped, I remembered my first morning on Furniture Street.','问问妈妈喜欢哪些歌，为她做一份歌单。','Ask Mom for her favorite songs and make a playlist for her.','🎧🎵💿'],
 [600,'逛一次艺术展','A day at the gallery','这幅画前没有人催我。我看了好久，终于看见山脚下那一间蓝房子。','No one hurried me along. Eventually I spotted a blue house at the foot of the hill.','和妈妈一起欣赏一件作品，聊聊你们看到的细节，线上也可以。','Look at art together, in person or online. Compare the details you notice.','🖼️🎨🖌️'],
 [800,'去海边看日落','Sunset by the sea','太阳一点点落进水里。我脱掉鞋，踩了踩还带着暖意的沙。','The sun sank into the water. I slipped my shoes off and felt the warm sand.','和妈妈一起看一次日落，在家门口也可以。','Share a sunset with Mom, even from your doorstep.','🐚🌅🌊'],
 [1000,'听一场音乐会','A night of music','返场的第一段旋律我也会哼。下一次，我想约上老朋友。','I knew the encore well enough to hum along. Next time I’ll invite an old friend.','分享一首你喜欢的歌，也听听妈妈年轻时喜欢的音乐。','Share a song and listen to one Mom loved when she was young.','🎹🎻🎶'],
 [1500,'开启一场短途旅行','A little journey','这次车票上的目的地由我选。过了那座桥，我想下车走走。','This time I chose the destination. Just past the bridge I’ll get off and walk.','让妈妈选一个想去的地方，和她一起走走。','Let Mom choose a place and take a walk together.','🧳🚂🗺️'],
 [2000,'拥有自己的花房','My greenhouse','窗边第一排留给亲手种的花。明天早上，我想来这里喝茶。','The first row is for the flowers I grew. Tomorrow I’ll bring my morning tea.','一起种一株植物，记下它第一次长出新叶的日子。','Grow a plant together and note its first new leaf.','🌱🪴💐'],
 [2500,'拥有自己的画室','My own studio','画架终于不用在吃饭前收走了。今天没画完的那朵花，明天接着画。','I no longer need to pack up before dinner. The unfinished flower can wait until tomorrow.','和妈妈自由创作一次，可以画画、拍照或做手工。','Draw, take photos or make something together.','✏️🖍️🎨']
]
const wishName=i=>dreams[i][english?2:1],invite=i=>dreams[i][english?6:5]
function wishList(){
 const spent=g.wishes.reduce((v,i)=>v+dreams[i][0],0)
 scene('town','<section class="sheet wishes"><h2>'+tr('小丽的愿望清单','Xiaoli’s wishlist')+'</h2><p>'+g.wishes.length+' / 8　·　'+spent.toLocaleString('en-US')+' / 9,150 '+tr('金币','coins')+'</p><div class="wish-rows">'+dreams.map(([price],i)=>'<button onclick="chooseWish('+i+')"><i>'+num(i+1)+'</i><span>'+wishName(i)+'</span><b>'+(g.wishes.includes(i)?tr('重访','Revisit'):price+' <i class="coin"></i>')+'</b></button>').join('')+'</div><div class="bookmarks">'+bookmarks()+'</div></section>','activity')
}
function chooseWish(i){
 if(g.wishes.includes(i))return go('wish/'+i)
 const price=dreams[i][0],short=price-g.coins
 modal(wishName(i),'<p>'+tr('实现后可随时免费重访。现实邀请由你自由选择。','Return for free anytime. The real-life invitation is optional.')+'</p><p>'+invite(i)+'</p>'+(short>0?'<p>'+tr('还差 ','You need ')+short+tr(' 金币。每天首次采花、钓鱼和聊天各多得 45 金币。',' more coins. The first harvest, catch and chat each day add 45 coins each.')+'</p>'+row(btn(tr('去烘焙','Bake'),"go(\'bake\')"),btn(tr('去钓鱼','Fish'),"go(\'fish\')",'leaf')):row(btn(tr('确认花费 ','Spend ')+price+tr(' 金币',' coins'),'buyWish('+i+')'),btn(tr('再想想','Later'),'note.close()','leaf'))))
}
function buyWish(i){
 const price=dreams[i][0]
 if(g.wishes.includes(i)||g.coins<price)return
 g.coins-=price;g.wishes.push(i);save();go(zone==='walk'?'walk/w'+i:'wish/'+i)
}
let songTimer,songVoices=[]
function stopSong(){clearInterval(songTimer);songVoices.forEach(o=>{try{o.stop()}catch{}});songVoices=[]}
function wishSound(i){
 stopSong();if(!g.sound)return
 try{chime??=new AudioContext();chime.resume()
 const base=[220,196,293,174,261,246,329,233][i],melodies=[[0,7,3,10],[7,4,0,2],[4,7,12,11],[0,12,7,2],[0,4,7,12,16,14],[7,9,12,9,4],[12,16,14,7],[0,5,9,12,7]]
 let j=0
 const tone=()=>{let v=chime.createGain(),o=chime.createOscillator(),t=chime.currentTime;o.type=i%2?'sine':'triangle';o.frequency.value=base*2**(melodies[i][j++%melodies[i].length]/12);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.032,t+.07);v.gain.exponentialRampToValueAtTime(.0001,t+2);o.connect(v).connect(chime.destination);o.start();o.stop(t+2);songVoices.push(o);o.onended=()=>songVoices=songVoices.filter(a=>a!==o)}
 tone();songTimer=setInterval(tone,[900,720,1200,1450,470,630,980,840][i])
 }catch{}
}
function wishVisit(i){
 if(!g.wishes.includes(i))return go('wishes')
 local.id=i
 scene('room',speech(tr('愿望纪念 · ','A wish · ')+num(i+1),wishName(i),dreams[i][english?4:3],row(btn(tr('现实邀请','Invitation'),'invitation('+i+')'),btn(tr('写日记','Diary'),"go('diary/w"+i+"')",'leaf'),btn(tr('清单','Wishlist'),"go('wishes')",'rust')))+'<button class="again" onclick="this.parentNode.classList.toggle(\'scenic\')" aria-label="'+tr('欣赏风景','Toggle scenery')+'">'+icon('book')+'</button>','wish-view')
 wishSound(i)
}
function invitation(i){
 if(!g.wishes.includes(i))return
 const done=g.real.includes(i)
 modal(wishName(i),'<p>'+invite(i)+'</p><p>'+tr('也可以换成妈妈更喜欢的活动。不必消费，不用上传证明。','Adapt it to Mom’s preferences. No spending or proof needed.')+'</p><p>'+tr('日记限定动图 · ','Diary animation · ')+loopTitles()[i]+'</p>'+row(done?btn(tr('已完成 · 写日记','Done · Write'),"go('diary/w"+i+"')"):btn(tr('我和妈妈完成了','We did it'),'realDone('+i+')'),btn(tr('收起','Close'),'note.close()','leaf')))
}
function realDone(i){
 if(!g.wishes.includes(i)||g.real.includes(i))return
 g.real.push(i);save();ring(true);if(zone==='actions')actionList();if(zone==='diary')book?.refresh?.();invitation(i)
}
function actionList(){
 const rows=story.slice(0,9).map((s,i)=>{
 let c=g.done[i]??(i===g.page?g.choice:null)
 return c==null?'':'<button onclick="go(\''+(g.done.length>i?'diary/s'+i:'game')+'\')"><b>'+(g.done.length>i?'✓ ':'○ ')+keys[i]+' · '+(g.done.length>i?tr('写日记','Write'):tr('回主线确认','Confirm in story'))+'</b>'+s[c+2][1]+'</button>'}).join('')
 scene('room','<section class="sheet actions"><h2>'+tr('与妈妈的约定','Time with Mom')+'</h2><h3>'+tr('故事里的行动','Story actions')+'　'+g.done.length+'/9</h3>'+(rows||btn(tr('进入故事','Start story'),"go('game')"))+'<h3>'+tr('愿望邀请','Invitations')+'　'+g.real.length+'/8</h3>'+g.wishes.map(i=>'<button onclick="invitation('+i+')"><b>'+(g.real.includes(i)?'✓ ':'○ ')+wishName(i)+'</b>'+invite(i)+'</button>').join('')+'<div class="bookmarks">'+bookmarks()+'</div></section>','activity')
}
