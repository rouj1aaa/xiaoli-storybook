const $=s=>document.querySelector(s), app=$('#app'),note=$('#note')
const icon=id=>`<svg aria-hidden="true" class="ico"><use href="#${id}"/></svg>`
const english=document.documentElement.lang==='en'
const translateSave=(value,toEnglish)=>typeof convertSaveNames==='function'?convertSaveNames(value,toEnglish):value
const title="If One Day I Became a Mother"
const num=i=>String(i).padStart(2,'0')
const languageLink=()=>`<a class="language" href="${(english?'./':'en.html')+location.hash}" lang="${english?'zh-CN':'en'}" hreflang="${english?'zh-CN':'en'}">${english?'中文':'English'}</a>`
function home(){
 app.innerHTML=`<section class="cover">${languageLink()}
 <a class="stroll-entry" href="#walk">${icon("house")} Explore in 3D</a>
 <h1>If One Day<br>I Became a <span>Mother</span></h1>
 <p class="tag">One mother’s story, many mothers’ voices</p>
 <a href="#game" class="portal left"><span>${icon('key')}Become a Mother</span><small>${g.page===9?'Revisit the ending':g.sold===3||g.done.length||g.choice!==null?'Continue · Chapter '+num(g.page+1):'Start the story'}</small></a>
 <a href="#archive" class="portal right"><span>${icon('book')}Hear Their Voices</span><small>Read the survey</small></a>
 <div class="bookmarks">${bookmarks()}</div></section>`
 showStage("cover")
}
function header(research=false){
 return `<header><a href="#home">${icon('house')}Cover</a><nav>${research?`<button data-act="methods">${icon('info')}About</button><a href="#game">${icon('key')}Become a Mother</a>`:`<button data-act="help">${icon('info')}How to play</button><a href="#archive">${icon('book')}Hear Their Voices</a>`}${languageLink()}</nav></header>`
}
function modal(t,body){
 note.innerHTML=`<button class="close" aria-label="Close" data-act="close">${icon('close')}</button><h2 id="notetitle">${t}</h2>${body}`
 if(!note.open)note.showModal()
}
note.onclick=e=>{if(e.target===note){let r=note.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)note.close()}}
const dataKey='zhou.little.town.v2'
const defaults=()=>({sold:0,receipt:false,page:0,done:[],choice:null,coins:100,fund:120,sales:0,staff:[],truck:1,look:0,closet:[0],wishes:[],real:[],supplies:[],milestones:[],cover:0,plants:[],flowers:[],fish:[],cakes:[],gifts:{},friends:[0,0,0],pictures:[],wall:null,items:[],placed:{},daily:{},ach:[],mood:0,sound:false,hat:0})
let g=defaults(),stored=true
try{
 let storedData=JSON.parse(localStorage.getItem(dataKey))
 if(storedData)Object.assign(g,translateSave(storedData,english))
 else{let prev=JSON.parse(localStorage.getItem('zhou.book.v1'))
 if(prev&&(prev.done.length||prev.choice!==null))Object.assign(g,{page:prev.page,done:prev.done,choice:prev.choice})}
}catch{stored=false}
let chime,toastId,zone='',timer,local={},currentFrame
delete g.skills
const save=()=>{try{localStorage.setItem(dataKey,JSON.stringify(translateSave(g,false)))}catch{stored=false;tip('Storage is full. This progress could not be saved.')}}
const btn=(t,a,style='')=>`<button class="paint ${style}" onclick="${a}">${t}</button>`
const row=(...x)=>`<div class="buttons">${x.join('')}</div>`
function tip(txt){let el=$('#tip');if(!el)return;el.innerText=txt;el.hidden=false;clearTimeout(toastId);toastId=setTimeout(()=>el.hidden=true,2900)}
function ring(win=false){
 if(!g.sound)return
 try{chime??=new AudioContext();chime.resume()
 ;(win?[523,659,784]:[620]).forEach((f,i)=>{let o=chime.createOscillator(),v=chime.createGain(),t=chime.currentTime+i*.09;o.frequency.value=f;v.gain.setValueAtTime(.055,t);v.gain.exponentialRampToValueAtTime(.001,t+.24);o.connect(v).connect(chime.destination);o.start(t);o.stop(t+.25)})}catch{}
}
function award(pay=0,job=''){
 let day=new Date().toDateString()
 if(g.daily.day!==day)g.daily={day}
 let extra=0
 if(job&&!g.daily[job]){extra=45;g.daily[job]=true}
 g.coins+=pay+extra
 save();ring(true);updateHud()
 if(pay+extra)tip(tr('金币 +','Coins +')+(pay+extra)+(extra?tr('（含今日委托 45）',' (daily bonus 45)'):''))
}
const full=(n=g)=>[2,4,7].filter(i=>n.done[i]===1).length>=2
const chapter=(n=g)=>n.page<9?n.page:full(n)?9:10
function narr(n=g){
 let i=n.page,t=story[chapter(n)][1]
 if(i===7)t=(n.done[6]?'The shops agreed to share a truck. ':'The client with the urgent order was still waiting. ')+t
 if(i===8)t=(n.done[6]?'The shops got all their goods in one trip. ':'The urgent delivery arrived on time. ')+t
 if(i===9){
 let transition=full(n)?(n.done[7]?'Thursday’s pickup was already arranged. ':'With two regular duties covered, we planned pickup for next Thursday. '):n.done[7]?'The person doing pickup could not make it, and no one was free to help. ':''
 t=(n.done[8]?'My son was still thinking about the map I had opened. ':'Once he heard about my old job, my son wanted to know about the next order. ')+transition+t}
 return t
}
function hud(){
 return `<div class="navstrip"><div><a href="#home" aria-label="Cover">${icon('house')}</a>${zone!=='town'?`<button onclick="go('town')">Town</button>`:`<button onclick="go('game')">Story</button>`}<button onclick="profile()">Journal</button></div><div><button onclick="profile()" aria-label="Personal coins"><i class="coin"></i> <span id="money">${g.coins}</span></button><button onclick="record()">${icon('key')} ${g.done.length}/9</button><button id="audio" onclick="audio()" aria-label="Toggle sound">${icon(g.sound?'sound':'mute')}</button><button aria-label="Help and settings" onclick="settings()">${icon('info')}</button>${languageLink()}</div></div>`
}
function updateHud(){if($('#money'))$('#money').textContent=g.coins}
function scene(img,content,cls=''){
 app.innerHTML=`<div class="world ${cls}" style="--bg:url('media/${img}.webp')">${hud()}${content}<div id="tip" role="status" hidden></div></div>`
 showStage(zone==='game'?(g.sold<3?'store':'chapter'+chapter()):zone)
 exploreShortcut(zone)
}
function replay(){window.restartTake?.();ring()}
function audio(){g.sound=!g.sound;save();$('#audio').innerHTML=icon(g.sound?'sound':'mute');if(zone==='wish')wishSound(local.id);else ring()}
function settings(){
 modal('Walk with Xiaoli',`<p>Help Xiaoli make three sales in her furniture shop before she gets married. From Chapter 1 onward, choose what she does and try one small action for your mom in real life. Come back to mark it done.</p><p>Tap a door, person or spot to walk there. You can also drag or use WASD. Press C to switch views and E to interact nearby. On the town map, click a destination or walk up and press Space. Spend coins in town. Keys come from the story. Two of the three choices about regular chores need to stick for Xiaoli to take Thursday’s order.</p><p>The story draws on a family experience. Dialogue, deliveries and endings are fictional. ${stored?'Progress is saved in this browser.':'Progress could not be saved.'}</p>${row(btn('Restart the story','resetStory()','rust'),btn('Read the survey',`go('archive')`))}`)
}
function resetStory(){
 modal('Start again at the furniture shop?',`<p>This clears your story choices and keys. Your coins, collections and town progress are kept.</p>${row(btn('Restart',`Object.assign(g,{sold:0,receipt:false,page:0,done:[],choice:null});save();go('game')`),btn('Cancel','note.close()','rust'))}`)
}
function record(){
 modal('The Nine Keys',`<p>${keys.map((k,i)=>`<span class="stamp ${g.done.length>i?'got':''}">${icon('key')} ${k}</span>`).join('')}</p><h3>At home</h3>${[2,4,7].map((i,j)=>`<p>${['School communication','Tidying the living room','School pickup'][j]}　${g.done[i]===1?['Dad handles it regularly','Dad tidies every night',g.page===9&&!full()?'The pickup plan fell through':'Two Thursdays planned'][j]:g.done[i]===0?(i===7&&g.page===9&&full()?'The family made a new plan':'Covered once'):'Still to discuss'}</p>`).join('')}<h3>Story album</h3><div class="album">${g.done.map((n,i)=>`<button onclick="memory(${i})"><span class="memory-key">${icon("key")} ${num(i+1)}</span>${story[i][0]}</button>`).join('')||'Find the first key to revisit the scene.'}</div>`)
}
function memory(i){modal(story[i][0],`<div class="recollection"></div><p>${story[i][2+g.done[i]][2]}</p>${btn('Back to album','record()')}`);note.querySelector('.recollection').insertAdjacentHTML('afterend',btn(tr('走进回忆','Explore memory'),"go('walk/chapter"+i+"')",'leaf'));memoryStage(i)}
function speech(label,t,p,options){return `<div class="speech"><span class="ribbon">${label}</span><h2>${t}</h2><p>${p}</p>${options}</div>`}
function opening(){
 let j=g.sold,receipted=g.receipt
 let [q,...products]=sales[j]
 let buy=[1,2,0][j]
 let content=receipted?speech('Sold · +'+[30,25,40][j]+' coins',j===2?'Then We Started a Logistics Company':'Another Sale',products[3]+(j===2?' We got married, said goodbye to the shop, and started a delivery company with one small truck.':''),row(btn(j===2?(g.page||g.done.length||g.choice!==null?'Resume the story':'Start Chapter 1'):'Next customer','nextSale()'))):
 speech('Prologue ·  '+(j+1)+' / 3',j===0?(g.page||g.done.length||g.choice!==null?'The furniture shop · Your story progress is saved':'I’m Zhou Xiaoli. I run a shop on Furniture Street.'):j===2?'Just before closing, another customer came in.':'The next customer opened the door.',`“${q}”`,row(...[0,1,2].map((x,i)=>btn(products[(x+3-buy)%3],`sell(${(x+3-buy)%3})`,['','leaf','rust'][i]))))
 scene('store',content,'intro')
}
function sell(i){
 if(g.receipt)return
 if(i!==g.sold)return tip(['Look for something that seats three.','Look for a bright chair with armrests.','Find a small tea table with rounded edges.'][g.sold])
 g.receipt=true;let price=[30,25,40][g.sold];opening();award(price)
}
function nextSale(){if(!g.receipt)return;g.sold++;g.receipt=false;save();render()}
function game(){
 if(g.sold<3)return opening()
 let i=g.page,f=chapter()+1
 scene(f,`<button class="again" onclick="replay()" aria-label="Replay clip">${icon('repeat')}</button><div id="script"></div>`,'plot')
 lines()
}
function lines(){
 let i=g.page,s=story[chapter()],out
 if(i===9)out=speech(full()?'Ending · As Planned':'Ending · The Missed Order',s[0],narr(),row(btn('Read the survey',`go('archive/0/17')`),btn('Go to town',`go('town')`,'leaf'),btn('Read again','resetStory()','rust')))
 else if(g.done.length>i)out=speech('Key '+num(i+1)+' ·',icon('key')+' '+keys[i],s[2+g.done[i]][2],row(btn(i===8?'See the ending':'Next chapter','advance()'),btn('View family tasks','record()','leaf')))
 else if(g.choice!==null)out=speech('Off-screen action · '+keys[i],'Do something for your mom',s[g.choice+2][1],row(btn('I did it','finish()'),btn('Later · Go to town',`go('town')`,'leaf'),btn('Choose again','pick(null)','rust')))
 else out=speech('Chapter '+num(i+1)+' · Zhou Xiaoli',s[0],narr(),row(...s.slice(2).map((a,j)=>btn(a[0],`pick(${j})`,j?'leaf':''))))
 $('#script').innerHTML=out; if(i<9&&g.done.length>i)$('#script .buttons').insertAdjacentHTML('beforeend',btn(tr('写进日记','Write a diary entry'),`go('diary/s${i}')`,'rust')); window.restartTake?.()
}
function pick(i){g.choice=i;save();lines();ring()}
function finish(){
 if(g.choice===null||g.done.length!==g.page)return
 const earned=!g.milestones.includes(g.page);if(earned){g.milestones.push(g.page);g.coins+=150}g.done.push(g.choice);g.choice=null;save();lines();ring(true);$('.navstrip').outerHTML=hud();if(earned)tip(tr('首次完成 · 金币 +150','First time · +150 coins'))
}
function advance(){if(g.done.length>g.page){g.page++;save();render()}}
function go(target){if(target==='town' && !classicMode)target='walk';if(location.hash==='#'+target)render();else location.hash=target}
function render(){
 stopStroll(); stopStage();closeBook()
 clearInterval(timer);cancelAnimationFrame(currentFrame);if(note.open)note.close()
 let [name,method,id]=location.hash.slice(1).split('/');zone=name;local={}
 if(activityReturn?.id!==location.hash.slice(1))activityReturn=null
 if(name==='town')classicMode=true
 if(name==='walk'||!name||name==='home')classicMode=false
 document.title=(name==='archive'?'Hear Their Voices · ':name&&name!=='home'?'Become a Mother · ':'')+title
 document.body.classList.toggle('playing',!['','home','archive'].includes(name))
 if(name==='archive')archive(method,id)
 else if(name==='walk')stroll(method)
 else if(name==='cafe'&&method==='1')social(1)
 else if(name==='wishes')wishList()
 else if(name==='wish')wishVisit(Number(method))
 else if(name==='diary')openBook(method)
 else if(name==='actions')actionList()
 else if(name==='game')game()
 else if(Object.hasOwn(places,name))places[name]()
 else home()
 scrollTo(0,0)
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b?.dataset.act==='methods')methods();if(b?.dataset.act==='close')note.close()})
window.addEventListener('hashchange',render)
