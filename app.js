const $=s=>document.querySelector(s), app=$('#app'),note=$('#note')
const icon=id=>`<svg aria-hidden="true" class="ico"><use href="#${id}"/></svg>`
const english=document.documentElement.lang==='en'
const translateSave=(value,toEnglish)=>typeof convertSaveNames==='function'?convertSaveNames(value,toEnglish):value
const title="如果有一天，我成为了母亲"
const num=i=>String(i).padStart(2,'0')
const languageLink=()=>`<a class="language" href="${(english?'./':'en.html')+location.hash}" lang="${english?'zh-CN':'en'}" hreflang="${english?'zh-CN':'en'}">${english?'中文':'English'}</a>`
function home(){
 app.innerHTML=`<section class="cover">${languageLink()}
 <a class="stroll-entry" href="#walk">${icon("house")} 逛 3D 小镇</a>
 <h1 aria-label="${title}"><img src="media/title.png" alt="${title}" class="ink"><img src="media/title.png" alt="" class="scarlet"></h1>
 <p class="tag">一个母亲的故事，许多母亲的回答</p>
 <a href="#game" class="portal left"><span>${icon('key')}成为母亲</span><small>${g.page===9?'重温结局':g.sold===3||g.done.length||g.choice!==null?'继续故事 · 第 '+num(g.page+1)+' 节':'进入互动故事'}</small></a>
 <a href="#archive" class="portal right"><span>${icon('book')}看见母亲</span><small>翻开问卷手记</small></a>
 <div class="bookmarks">${bookmarks()}</div></section>`
 showStage("cover")
}
function header(research=false){
 return `<header><a href="#home">${icon('house')}回到封面</a><nav>${research?`<button data-act="methods">${icon('info')}研究说明</button><a href="#game">${icon('key')}成为母亲</a>`:`<button data-act="help">${icon('info')}玩法</button><a href="#archive">${icon('book')}看见母亲</a>`}${languageLink()}</nav></header>`
}
function modal(t,body){
 note.innerHTML=`<button class="close" aria-label="关闭" data-act="close">${icon('close')}</button><h2 id="notetitle">${t}</h2>${body}`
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
const save=()=>{try{localStorage.setItem(dataKey,JSON.stringify(translateSave(g,false)))}catch{stored=false;tip('本机空间不足，本次进度暂未保存')}}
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
 if(i===7)t=(n.done[6]?'几家店说好了拼车。':'急单的客户还等着呢。')+t
 if(i===8)t=(n.done[6]?'几家店的货一趟全送到了。':'那笔急单按时送到了。')+t
 if(i===9){
 let transition=full(n)?(n.done[7]?'周四的接送早就排好了。':'有了前两项固定分工，我们一起排出了下周四的接送时间。'):n.done[7]?'原定接孩子的人临时有事，没有人能补位。':''
 t=(n.done[8]?'儿子还惦记着我摊开的地图。':'听完以前的故事，儿子也关心起了下一单。')+transition+t}
 return t
}
function hud(){
 return `<div class="navstrip"><div><a href="#home" aria-label="回封面">${icon('house')}</a>${zone!=='town'?`<button onclick="go('town')">小镇</button>`:`<button onclick="go('game')">主线</button>`}<button onclick="profile()">手账</button></div><div><button onclick="profile()" aria-label="个人金币"><i class="coin"></i> <span id="money">${g.coins}</span></button><button onclick="record()">${icon('key')} ${g.done.length}/9</button><button id="audio" onclick="audio()" aria-label="切换声音">${icon(g.sound?'sound':'mute')}</button><button aria-label="玩法与设置" onclick="settings()">${icon('info')}</button>${languageLink()}</div></div>`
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
 modal('这一路，陪她一起走',`<p>婚前，先帮小丽做成三笔家具生意。婚后从第一章开始，替她决定故事的走向，再到现实里为妈妈做一件事。做完回来确认，无需上传任何证明。</p><p>等候期间可以去小镇逛逛。点店门、人物或地面，小丽会自己走过去。也可以拖动或按方向键行走，按 C 切换视角，靠近后按 E 互动。地点总览上可以点击地点，也可以走近后按空格进入。金币可以买东西，无法购买钥匙。三项长期分工中落实两项，才有稳定的时间接下周四的订单。</p><p>故事取材于亲人经历。人物对话、订单与结局为创作。${stored?'进度仅保存在此浏览器。':'当前无法保存进度。'}</p>${row(btn('重新读主线','resetStory()','rust'),btn('查看问卷',`go('archive')`))}`)
}
function resetStory(){
 modal('从婚前再走一遍？',`<p>清空当前故事的选择与钥匙，保留金币、收藏和支线成长。</p>${row(btn('确认重读',`Object.assign(g,{sold:0,receipt:false,page:0,done:[],choice:null});save();go('game')`),btn('取消','note.close()','rust'))}`)
}
function record(){
 modal('九把钥匙',`<p>${keys.map((k,i)=>`<span class="stamp ${g.done.length>i?'got':''}">${icon('key')} ${k}</span>`).join('')}</p><h3>家里的分工</h3>${[2,4,7].map((i,j)=>`<p>${['家校沟通','收拾客厅','接送孩子'][j]}　${g.done[i]===1?['爸爸固定跟进','爸爸每晚收拾',g.page===9&&!full()?'原定接送临时落空':'两个周四已排好'][j]:g.done[i]===0?(i===7&&g.page===9&&full()?'家人重新排班':'只安排了这一次'):'还没商量'}</p>`).join('')}<h3>回忆相册</h3><div class="album">${g.done.map((n,i)=>`<button onclick="memory(${i})"><span class="memory-key">${icon("key")} ${num(i+1)}</span>${story[i][0]}</button>`).join('')||'收下第一把钥匙后，就能回看这一段故事。'}</div>`)
}
function memory(i){modal(story[i][0],`<div class="recollection"></div><p>${story[i][2+g.done[i]][2]}</p>${btn('回相册','record()')}`);note.querySelector('.recollection').insertAdjacentHTML('afterend',btn(tr('走进回忆','Explore memory'),"go('walk/chapter"+i+"')",'leaf'));memoryStage(i)}
function speech(label,t,p,options){return `<div class="speech"><span class="ribbon">${label}</span><h2>${t}</h2><p>${p}</p>${options}</div>`}
function opening(){
 let j=g.sold,receipted=g.receipt
 let [q,...products]=sales[j]
 let buy=[1,2,0][j]
 let content=receipted?speech('成交  ·  +'+[30,25,40][j]+' 金币',j===2?'后来，我们一起跑起了物流':'又做成了一笔',products[3]+(j===2?' 我们结了婚，告别家具店，从一辆小货车开始做物流。':''),row(btn(j===2?(g.page||g.done.length||g.choice!==null?'回到上次的故事':'翻开第一章'):'迎接下一位客人','nextSale()'))):
 speech('婚前序章  ·  '+(j+1)+' / 3',j===0?(g.page||g.done.length||g.choice!==null?'婚前的家具店 · 结束后续读原存档':'我叫周小丽，在家具街做生意。'):j===2?'快打烊了，又来了一位客人。':'下一位客人推门进来了。',`“${q}”`,row(...[0,1,2].map((x,i)=>btn(products[(x+3-buy)%3],`sell(${(x+3-buy)%3})`,['','leaf','rust'][i]))))
 scene('store',content,'intro')
}
function sell(i){
 if(g.receipt)return
 if(i!==g.sold)return tip(['想想哪件家具能让三个人一起坐？','找找颜色亮、带扶手的椅子。','泡茶用的小桌子，最好没有尖角。'][g.sold])
 g.receipt=true;let price=[30,25,40][g.sold];opening();award(price)
}
function nextSale(){if(!g.receipt)return;g.sold++;g.receipt=false;save();render()}
function game(){
 if(g.sold<3)return opening()
 let i=g.page,f=chapter()+1
 scene(f,`<button class="again" onclick="replay()" aria-label="重播短片">${icon('repeat')}</button><div id="script"></div>`,'plot')
 lines()
}
function lines(){
 let i=g.page,s=story[chapter()],out
 if(i===9)out=speech(full()?'终章 · 如约':'终章 · 错过',s[0],narr(),row(btn('看看妈妈们的回答',`go('archive/0/17')`),btn('去小镇',`go('town')`,'leaf'),btn('再读一次','resetStory()','rust')))
 else if(g.done.length>i)out=speech('第 '+num(i+1)+' 把钥匙',icon('key')+' '+keys[i],s[2+g.done[i]][2],row(btn(i===8?'去看结局':'下一章','advance()'),btn('看看分工','record()','leaf')))
 else if(g.choice!==null)out=speech('现实行动 · '+keys[i],'现在，为自己的妈妈做件事',s[g.choice+2][1],row(btn('我完成了','finish()'),btn('稍后做，先去小镇',`go('town')`,'leaf'),btn('重新选择','pick(null)','rust')))
 else out=speech('第 '+num(i+1)+' 章  ·  周小丽',s[0],narr(),row(...s.slice(2).map((a,j)=>btn(a[0],`pick(${j})`,j?'leaf':''))))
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
 document.title=(name==='archive'?'看见母亲 · ':name&&name!=='home'?'成为母亲 · ':'')+title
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
