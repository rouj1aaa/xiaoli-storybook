let no3D=false,classicMode=false,leaveLane,guideTo='',lastVisit=null,streetSpawn=null,walkView,walkZone='',activityReturn=null
function stopStroll(){leaveLane?.();leaveLane=null;walkView=null}
function streetList(){
 const row=[
 ['w5','旅行车站','Station'],['w4','音乐厅','Concert hall'],['w1','唱片行','Record shop'],['w0','小电影院','Cinema'],
 ['fish','湖畔码头','Lakeside'],['studio','小镇画室','Art studio'],['bake','甜点烘焙室','Bakery'],['store','家具店','Furniture'],['office','物流公司','Logistics'],['house','小丽的家','Home'],
 ['shop','花样衣橱','Wardrobe'],['cafe','茶话会','Tea room'],['books','小镇书店','Bookshop'],['garden','花圃','Garden'],['school','学校','School'],
 ['w2','美术馆','Gallery'],['w7','私人画室','Private studio'],['w6','玻璃花房','Greenhouse'],['w3','日落海岸','Sunset beach']]
 return row.map(([id,zh,en],i)=>({id,label:tr(zh,en),x:(i-9)*6.4,price:dreams[+id[1]]?.[0],locked:/^w\d$/.test(id)&&!g.wishes.includes(+id[1])}))
}
function storyPlace(){return g.sold<3?'store':'chapter'+chapter()}
function walkLabel(id){
 const dest=streetList().find(d=>d.id===id)
 if(dest)return dest.label
 if(id.startsWith('chapter'))return story[+id.slice(7)]?.[0]
 return ({calendar:tr('家庭日历','Calendar'),room:tr('小丽的房间','Bedroom')})[id]||tr('花巷','Flower Lane')
}
function exitFor(id){
 if(id.startsWith('chapter'))return ['office','house','school','house','house','cafe','office','house','house','house','house'][+id.slice(7)]
 return ['room','calendar'].includes(id)?'house':id
}
function laneMenu(){
 const list=streetList()
 const current=walkZone
 const group=(arr)=>'<div class="lane-grid destinations">'+arr.map(d=>'<button data-route="'+d.id+'" '+(current===d.id?'disabled':'')+'>'+d.label+'<small>'+(current===d.id?tr('在这里','Here'):d.locked?dreams[+d.id[1]][0]+tr(' 金币',' coins'):tr('走过去','Walk here'))+'</small></button>').join('')+'</div>'
 const links=[...journalLinks(),['town',tr('地点总览','Town map')],['archive',tr('看见母亲','Survey')],['game',tr('继续故事','Story')]]
 modal(tr('沿着花巷走','Flower Lane'),'<p>'+tr('选个地方，小丽会走到门前。途中可用方向键或拖动接手。','Pick a destination. Move or drag to take over at any time.')+'</p>'+group(list.filter(d=>d.id[0]!=='w').sort((a,b)=>Math.abs(a.x)-Math.abs(b.x)))+'<h3>'+tr('愿望街','Wish district')+'</h3>'+group(list.filter(d=>d.id[0]==='w'))+'<div class="lane-grid">'+links.map(([to,label])=>'<a href="#'+to+'">'+label+'</a>').join('')+'</div>'+row(btn(tr('小丽的手账','Journal'),'profile()'),btn(tr('九把钥匙','Keys'),'record()','leaf')))
 note.querySelectorAll('[data-route]').forEach(b=>b.onclick=()=>{
  const id=b.dataset.route;note.close()
  walkView?.guide(id)
 })
}
function streetExit(next=''){
 guideTo=next
 streetSpawn=exitFor(walkZone)
 lastVisit=null;go('walk')
}
function activity(id,from=walkZone){
 activityReturn={id,from}
 go(id)
}
function openDestination(id){
 const d=streetList().find(v=>v.id===id)
 if(!d)return
 if(d.locked){chooseWish(+id[1]);return}
 lastVisit=null;go('walk/'+id)
}
function roamBack(){
 if(!activityReturn)return
 const dest=activityReturn.from
 activityReturn=null;go('walk'+(dest?'/'+dest:''))
}
function exploreShortcut(){
 const world=$('.world')
 if(!world||zone==='town'||no3D)return
 let dest=zone==='game'?storyPlace():zone==='wish'?'w'+local.id:zone
 if(!['shop','room','bake','garden','cafe','studio','office','calendar','fish','books','game','wish'].includes(zone))return
 const returning=activityReturn?.id===location.hash.slice(1)
 const a=document.createElement('button')
 a.className='explore-mode'
 a.textContent=returning?tr('继续走动','Resume walk'):tr('自由走动','Explore')
 a.onclick=()=>{if(returning)roamBack();else{lastVisit=null;go('walk/'+dest)}}
 world.append(a)
}
function meeting(person){
 const {name,lines,choices}=person
 let i=0
 function line(){
  modal(name,'<div class="talk-text"></div><div class="talk-buttons buttons"></div>')
  $('.talk-text').textContent='“'+lines[i]+'”'
  const buttons=$('.talk-buttons')
  function choice(label,fn,cls){
   const b=document.createElement('button');b.className='paint '+cls;b.textContent=label;b.onclick=fn;buttons.append(b)
  }
  if(i+1<lines.length)choice(tr('接着听','Listen'),()=>{i++;line()},'')
  for(const [label,fn] of choices)choice(label,()=>{note.close();fn()},'leaf')
  choice(tr('再见','Bye'),()=>note.close(),'rust')
 }
 line()
}
function exhibit(i){
 const cards=[
  [tr('蒙娜丽莎','Mona Lisa'),tr('列奥纳多·达·芬奇','Leonardo da Vinci')],
  [tr('星月夜','The Starry Night'),tr('文森特·梵高','Vincent van Gogh')],
  [tr('戴珍珠耳环的少女','Girl with a Pearl Earring'),tr('约翰内斯·维米尔','Johannes Vermeer')],
  [tr('向日葵','Sunflowers'),tr('文森特·梵高','Vincent van Gogh')],
  [tr('王菲 · 浮躁','Faye Wong · Fuzao'),tr('小镇原创致敬封套，非官方唱片。','An unofficial sleeve illustrated for this town.')]
 ]
 const [title,author]=cards[i]
 modal(title,'<div role="img" aria-label="'+title+'" class="art-print" style="background-image:url(media/'+(i===4?'faye':'gallery')+'.jpg);background-size:'+(i===4?'100%':'202%')+';background-position:'+(i%2?'100%':'0')+' '+(i>1?'100%':'0')+'"></div><p>'+(i===4?'':tr('Q 版重绘 · 原作 ','Chibi study after '))+author+'</p>'+(i===4?'':row(...cards.slice(0,4).map(([name],j)=>btn(name,'exhibit('+j+')',j===i?'leaf':'mini')))))
}
function actionFor(code){
 if(code.startsWith('print'))return exhibit(+code[5])
 if(code==='keys')return record()
 if(code==='closet')return activity('shop')
 if(code==='memory')return memory(+walkZone.slice(7))
 if(code==='walk-calendar')return go('walk/calendar')
 if(code==='walk-room')return go('walk/room')
 if(code==='story')return activity('game')
 if(code==='invitation')return invitation(+walkZone[1])
 if(code==='wish')return activity('wish/'+walkZone[1])
 if(code==='friend')return activity('cafe/1')
 activity(code)
}
function talkTo(p){
 let actions=p.options.map(([title,code])=>[title,()=>actionFor(code)])
 if(p.friend!=null){
  const idx=p.friend,progress=g.friends[idx],person=people[idx]
  const speak=person[2+Math.min(2,Math.max(0,progress-1))]
  actions.unshift([progress===0?tr('打招呼','Say hello'):progress<3?tr('再聊聊','Talk more'):tr('聊近况','Catch up'),()=>{
   const first=g.friends[idx]<3
   g.friends[idx]=Math.min(3,g.friends[idx]+1)
   award(first?25:0,'cafe')
   meeting({name:p.name,lines:[person[2+Math.min(2,g.friends[idx]-1)]],choices:[[tr('聊天与送礼','Chat & gifts'),()=>actionFor(['cafe','friend','books'][idx])]]})
  }])
  actions.push([tr('送礼物','Give a gift'),()=>actionFor(['cafe','friend','books'][idx])])
  return meeting({name:p.name,lines:progress?[speak]:[p.greeting,speak],choices:actions})
 }
 meeting({name:p.name,lines:[p.greeting,...(p.more?[p.more]:[])],choices:actions})
}
function inhabitants(id,cast=[]){
 const t=tr,visit=streetList().find(d=>d.id===id)
 const names={dad:t('丈夫','Husband'),baby:t('小儿子','Youngest son'),son:t('大儿子','Eldest son'),girl:t('女儿','Daughter'),teacher:t('老师','Teacher'),friend:t('老朋友','Old friend'),reader:people[2][0],grower:people[1][0],baker:people[0][0],driver:t('陈师傅','Driver Chen'),grandpa:t('爷爷','Grandpa'),grandma:t('奶奶','Grandma'),client:t('店员小岚','Lan'),pianist:t('钢琴师','Pianist')}
 const generic={
 dad:t('今天我来收拾。你的事也写进日历，别只记着我们。','I’ll tidy up today. Put your plans on the calendar too.'),
 baby:t('妈妈，我想给你看今天画的小船！','Mom, I drew a boat today. Want to see?'),
 son:t('妈，你以前是怎么把那么多家具送到不同地方的？','Mom, how did you get all that furniture to so many different places?'),
 girl:t('妈妈，等你有空了，听我说说学校里的事好吗？','Mom, can we talk about school when you have a moment?'),
 teacher:t('我们先听听孩子的想法，再一起商量怎样帮忙。','Let’s hear the children out, then find a way to help.'),
 friend:t('上次说好要一起喝茶，今天终于见到你啦。','We finally found time for tea together!'),
 reader:t('我给你留了窗边的位置。今天想翻哪本书？','I saved the window seat for you. What would you like to read?'),
 grower:t('早晨的花最精神，来帮我挑一包种子吧。','The flowers look lovely this morning. Help me choose some seeds.'),
 baker:t('早呀小丽，想不想尝一尝刚出炉的点心？','Morning, Xiaoli! Would you like to try something fresh from the oven?'),
 driver:t('仓库的货已经点好了。我们先走哪一条线？','The parcels are ready. Which route should we take first?'),
 grandpa:t('我们想挑一张能和孙子一起读书的沙发。','We need a sofa big enough to read with our grandson.'),
 grandma:t('沙发靠背软一点，孩子就能靠着听故事了。','A soft backrest would be perfect for story time.'),
 client:t('小丽，今天想挑点什么？我帮你看看。','What are you looking for today, Xiaoli?'),
 pianist:t('最后一首曲子，送给今晚给自己留了时间的你。','This last piece is for you, for setting aside time to come here.')
 }
 let out=[]
 function npc(role,x,z,greeting,options=[],friend,name){
  out.push({role,x,z,greeting:greeting||generic[role],options,friend,name:name||names[role]})
 }
 const story=[t('继续故事','Story'),'story'],calendar=[t('安排日历','Plan the day'),'calendar'],baking=[t('一起烘焙','Bake'),'bake'],garden=[t('照顾花圃','Garden'),'garden'],paint=[t('画一幅画','Paint'),'studio'],diary=[t('写日记','Write'),'diary']
 if(id==='house'){
  if(g.sold>=3)npc('dad',1.8,-.86,null,[calendar,story])
  if(g.sold>=3&&g.page>=1)npc('son',-2.16,1.79,null,[diary])
  if(g.sold>=3&&g.page>=2)npc('girl',3.42,1.16,null,[paint])
  if(g.sold>=3&&g.page>=4)npc('baby',.05,-1.63,null,[diary])
 }else if(id==='store'){
  if(g.sold===0){npc('grandpa',-.98,.23,sales[0][0],[story]);npc('grandma',1.29,.26,null,[story])}
  else if(g.sold===1)npc('client',-.87,.23,sales[1][0],[story],undefined,t('顾客','Customer'))
  else if(g.sold===2)npc('dad',-.97,.21,sales[2][0],[story],undefined,t('年轻的客人','Young customer'))
  else npc('grandma',-.97,.27,t('还记得你卖给我的那张蓝沙发吗？小孙子已经会自己讲故事了。','Remember that blue sofa you sold us? My grandson tells the stories now.'),[story,diary],undefined,t('老顾客','Old customer'))
 }else if(id==='office')npc('driver',-1.13,.11,g.sold<3?t('还没开张呢。先去家具店看看吧。','Not open yet. The furniture store is just down the street.'):null,[[t('查看订单','Orders'),'office'],story])
 else if(id==='shop')npc('client',-.34,-.36,t('新到的衣服都挂在后面了。试试喜欢的颜色？','The new outfits are on the rack. Want to try one?'),[[t('试衣和购物','Try on & shop'),'closet']])
 else if(id==='bake')npc('baker',-.94,-.18,null,[baking],0)
 else if(id==='cafe'){npc('baker',-.83,.04,null,[baking],0);npc('grower',2.58,.42,t('我把今天最后一枝花留在了这里。坐下来喝杯茶吧。','I brought my last flower here. Join me for tea?'),[garden],1)}
 else if(id==='books')npc('reader',-.86,-.29,null,[paint],2)
 else if(id==='garden')npc('grower',-.38,-.8,null,[garden],1)
 else if(id==='fish')npc('grandpa',-2.3,.23,t('看浮漂，等它进了黄色水域再收线。','Watch the float. Reel in when it enters the yellow area.'),[[t('抛竿钓鱼','Fish'),'fish']],undefined,t('湖边的爷爷','Lakeside angler'))
 else if(id==='studio')npc('friend',.03,-.38,t('把今天最想记住的一件小事画下来吧。','Paint a little moment you want to remember.'),[paint,diary],undefined,t('画室老师','Art teacher'))
 else if(id==='calendar')npc('dad',-.56,.01,null,[calendar])
 else if(id==='school')npc('teacher',-.74,.01,null,[story,calendar])
 else if(id.startsWith('chapter')){
  const ix=Number(id.slice(7)),opts=[ix===chapter()?story:[t('回忆这一章','Remember'),'memory']]
  const places=[[-1.15,.13],[-.075,1.04],[2.58,.12],[-2.39,1.55]]
  cast.forEach((role,j)=>{
   const [x,z]=places[j]
   npc(role,x,z,null,opts,null,ix===1&&role==='baby'?t('大儿子','Eldest son'):null)
   if(ix===1&&role==='baby')out.at(-1).greeting=t('妈妈，抱抱。','Mommy, up!')
   out.at(-1).more=storyLine(ix)
  })
 }else if(visit&&/^w/.test(id)){
  const i=Number(id[1]),roles=['client','friend','reader','friend','pianist','driver','grower','friend']
  const greetings=[t('想坐中间那排吗？灯就要暗下来了。','A seat in the middle? The lights are about to dim.'),t('挑一张唱片，让第一首歌慢慢响起。','Choose a record. Let’s hear the opening track.'),t('哪幅画让你停下了脚步？','Which painting made you stop?'),t('看，帆船快驶到太阳底下了。','Look, the boat is sailing into the sunset.'),generic.pianist,t('这次，去哪里由你选。','This time, the destination is up to you.'),t('花房的钥匙交给你了。','Here are the keys to your greenhouse.'),t('画架不用再搬走了，明天还可以接着画。','Leave your easel here. Come back to it tomorrow.')]
  npc(roles[i],[-1.65,-.37,-.48,2.17,-1.54,-1.38,-.42,0][i],[.69,.12,.07,.4,.28,.17,-.29,.25][i],greetings[i],[[t('欣赏场景','View wish'),'wish'],[t('现实邀请','Invitation'),'invitation'],...(i===6?[garden]:i===7?[paint]:[diary])],null,[t('检票员','Usher'),t('唱片店主','Record seller'),t('讲解员','Guide'),t('旅人','Traveler'),names.pianist,t('列车员','Conductor'),names.grower,t('画友','Artist')][i])
 }
 return out
}
function storyLine(i){return story[i][0]+' · '+(i<9&&g.done[i]!=null?story[i][2+g.done[i]][2]:story[i][1])}


function walkObjects(id){
 const t=tr
 const opts={
  house:[[-1,.14,t('翻开日记','Diary'),'diary'],[3.58,-2.44,t('小丽的房间','Bedroom'),'walk-room'],[-4.32,-2.8,t('家庭日历','Calendar'),'walk-calendar'],[0,-2.79,t('回忆相册','Memories'),'keys']],
  shop:[[1.46,-1.89,t('挑选衣服','Browse clothes'),'shop']],
  office:[[.93,-.95,t('查看订单','Orders'),'office']],
  studio:[[1.22,-.58,t('画架','Paint'),'studio']],
  books:[[1.37,.18,t('翻开日记','Diary'),'diary']],
  cafe:[[1.12,.25,t('做甜点','Bake'),'bake']],
  bake:[[1.12,.25,t('烘焙台','Bake'),'bake']],
  garden:[[1.22,.82,t('种花','Grow flowers'),'garden']],
  fish:[[.95,-.33,t('去钓鱼','Fish'),'fish']],
  calendar:[[0,-2.33,t('家庭日历','Calendar'),'calendar']],
  room:[[1.59,-.47,t('布置房间','Decorate'),'room']],
  school:[[1.36,.34,t('家庭日历','Calendar'),'calendar']],
  store:[[.04,-.77,t('家具订单','Sales'),'story']]
 }
 if(id==='w1')return [[-2.04,-2.75,t('王菲 · 浮躁','Faye Wong · Fuzao'),'print4'],[1.26,1.56,t('现实邀请','Invitation'),'invitation']]
 if(id==='w2')return [[-2.92,-2.65,t('细看名画','View paintings'),'print0'],[1.26,1.56,t('现实邀请','Invitation'),'invitation']]
 if(/^w/.test(id))return [[id==='w6'?.52:1.26,1.56,t('现实邀请','Invitation'),'invitation']]
 return opts[id]||[]
}
function streetUrl(id){return no3D?(id==='house'?'game':id):'walk'+(id?'/'+id:'')}
async function stroll(id=''){
 const street=streetList(),spot=street.find(d=>d.id===id)
 if(id&&!spot&&!['room','calendar'].includes(id)&&!( /^chapter(10|[0-9])$/.test(id)&&(id===storyPlace()||+id.slice(7)<g.done.length)))return go('walk')
 if(spot?.locked)return go('wishes')
 if(!id&&!streetSpawn&&lastVisit?.id)streetSpawn=exitFor(lastVisit.id)
 walkZone=id
 const en=english,here=id?walkLabel(id):tr('花巷','Flower Lane')
 const storyLabel=g.sold||g.receipt||g.done.length||g.choice!==null?tr('继续故事','Continue'):tr('开始故事','Story')
 app.innerHTML=`<section class="lane roaming">
  <div class="lane-stage"><span role="status">${tr('正在走进','Entering ')}${here}…</span></div>
  <div class="targets"></div>
  <div class="lane-top"><div><a href="#home" aria-label="${tr('回封面','Cover')}">${icon('house')}</a><button onclick="laneMenu()" class="places">${tr('小镇地图','Places')}</button></div>
  <b class="where">${here}</b>
  <div><button id="camera">${tr('斜俯视','Overhead')}</button>${languageLink()}</div></div>
  <div class="lane-tabs">${bookmarks()}</div>
  <div class="lane-bottom">
   <div class="route-progress" hidden><span></span><button id="cancel-route">${tr('停下','Stop')}</button></div>
   <div id="lane-actions">${id?'<button id="outside">'+tr('回花巷','Outside')+'</button>':'<a href="#game" class="main-story">'+icon('key')+storyLabel+'</a>'}<button id="door" hidden></button>${id==='house'?'<button onclick="activity(\'room\')">'+tr('布置房间','Decorate')+'</button>':''}${id.startsWith('chapter')?'<button onclick="activity(\'game\')">'+storyLabel+'</button>':''}${/^w/.test(id)?'<button onclick="actionFor(\'wish\')">'+tr('愿望纪念','My wish')+'</button>':''}</div>
   <div class="lane-hint">${id?tr('点人物或物品靠近　·　E 互动　·　C 视角','Tap a person or item  ·  E interact  ·  C view'):tr('点店门进店　·　拖动或方向键行走　·　C 视角','Tap a door  ·  Drag or use arrows  ·  C view')}</div>
  </div>
  <div class="stick" hidden><i></i></div><div id="tip" role="status" hidden></div></section>`
 const el=$('.lane')
 function fallback(){
  if(!el.isConnected)return
  no3D=true;stopStroll()
  el.querySelector('.lane-stage').innerHTML='<div role="alert">'+tr('当前设备暂时无法显示 3D 场景。','3D is unavailable on this device.')+'<br><a href="#town">'+tr('打开手绘地图','Illustrated map')+'</a></div>'
  el.querySelector('.lane-bottom').hidden=el.querySelector('#camera').hidden=true
 }
 try{
  const module=worldModule||await loadWorld()
  if(!el.isConnected)return
  const initial=streetSpawn;streetSpawn=null
  const restore=lastVisit?.id===id&&!initial?lastVisit:null
  const dest=guideTo;guideTo=''
  const api=module.mount(el,en,note,fallback,{...g,id,street,initial,restore,inhabitants,objects:walkObjects(id),exit:streetExit,interact:talkTo,use:actionFor,enter:openDestination,seed:g.plants[0]?.step})
  walkView=api
  leaveLane=()=>{lastVisit=api.leave();if(streetSpawn)lastVisit=null}
  if(dest&&!id)api.guide(dest)
  if(id.startsWith('w'))wishSound(+id[1])
 }catch(err){console.error(err);fallback()}
}
