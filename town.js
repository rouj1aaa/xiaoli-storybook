const looks=["初见 · 针织碎花裙", "蓝莓 · 牛仔背带裤", "春芽 · 园艺罩裙", "云朵 · 卫衣短裤", "星夜 · 缎面礼服", "调色盘 · 画匠工装", "红枫 · 双排扣大衣", "海风 · 水手百褶裙", "柑橘 · 荷叶边长裙"]
const prices=[0,180,220,260,320,280,300,240,260]
const items=['日落唱片','小鱼挂画','蜜糖台灯','珊瑚盆花','小镇诗集','蝴蝶发夹','珍珠耳坠','莓果挎包','星星舞鞋']
const rates=[40,45,65,30,25,30,20,45,35]
const things=[
 '<circle cx="50" cy="52" r="43" fill="#18345a"/><circle cx="50" cy="52" r="31" fill="none" stroke="#95cbe9" stroke-width="3"/><circle cx="50" cy="52" r="19" fill="#e64c2a"/><circle cx="50" cy="52" r="5" fill="#ffda53"/>',
 '<rect x="4" y="13" width="92" height="75" rx="3" fill="#56b3d0" stroke="#c46622" stroke-width="8"/><path d="M75 33 75 68 54 55Q23 75 20 51Q21 28 56 44Z" fill="#f75627"/><circle cx="31" cy="47" r="3"/>',
 '<path d="M27 94Q23 80 46 80V30H55V80Q72 80 75 94" fill="#28386c"/><path d="M25 13L72 10 91 58 9 58Z" fill="#ffbc06" stroke="#d33d25" stroke-width="3"/><path d="M40 13 33 58M55 12 64 58" stroke="#fff8ce" stroke-width="7"/>',
 '<path d="M50 80Q50 38 21 25M49 73V25M50 75Q59 34 80 28" fill="none" stroke="#006b3d" stroke-width="6"/><path d="M24 60H78L70 96H32Z" fill="#144c95"/><circle cx="21" cy="24" r="16" fill="#fd704a"/><circle cx="50" cy="19" r="15" fill="#ffd032"/><circle cx="80" cy="29" r="14" fill="#f43221"/>',
 '<path fill="#f75b43" d="M14 15 78 6 90 84 21 97Z"/><path d="M24 21 32 95M36 33 71 28M40 44 62 42" fill="none" stroke="#ffd463" stroke-width="6"/>',
 '<path d="M50 53Q-4 -38 9 79L50 61Q105 108 90 18Q65 21 50 53Z" fill="#ed3428"/><circle cx="50" cy="50" r="13" fill="#ffd528"/>',
 '<path d="M31 28v24m37-24v24" stroke="#be8b40" stroke-width="5"/><circle cx="31" cy="59" r="12" fill="#fff3db" stroke="#b98b52" stroke-width="3"/><circle cx="68" cy="59" r="12" fill="#fff3db" stroke="#b98b52" stroke-width="3"/><path d="M27 55l3-1m34 1l3-1" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
 '<path d="M70 93Q92 10 42 14Q4 13 20 64" fill="none" stroke="#933d25" stroke-width="6"/><rect x="6" y="42" rx="12" width="83" height="53" fill="#c02e52"/><circle cx="48" cy="62" r="6" fill="#f6ca41"/>',
 '<path d="M4 83Q-2 59 48 59L82 32 96 78Q45 97 4 83" fill="#003d91"/><path d="M41 50 48 63 64 62 53 74 56 88 41 80 27 87 31 73 20 63 36 63Z" fill="#ffc522"/>'
]
const itemPic=i=>`<svg viewBox="0 0 100 100" aria-hidden="true">${things[i]}</svg>`
// Ear landmarks in pixels within each of the nine 418px square sprites.
const earPositions=[[192,239,71],[189,230,70],[174,223,71],[190,239,70],[185,229,70],[179,222,72],[189,234,69],[185,229,69],[179,222,73]]
function pearls(look){
 const [left,right,y]=earPositions[look]
 return [left,right].map(x=>`<i class="pearl" style="left:${x/4.18}%;top:${(y-5)/4.18}%"></i>`).join('')
}
const doll=(look=g.look)=>`<div aria-label="周小丽 · ${looks[look]}" class="doll" style="background-position:${look%3*50}% ${Math.floor(look/3)*50}%">${g.hat===6?pearls(look):g.hat?`<i class="accessory a${g.hat}">${itemPic(g.hat)}</i>`:''}</div>`
const points=[
 ['game','小丽的家',16,30],['office','物流公司',48,28],['shop','花样衣橱',80,32],['cafe','茶话会',18,57],['books','小镇书店',84,59],['garden','花圃',18,86],['studio','画室',49,87],['fish','钓鱼',80,84]]
let pos=[49,52],near=-1
function town(){
 let pins=points.map(([a,b,x,y],i)=>`<button class="pin" style="left:${x}%;top:${y}%" onclick="walk(${i})"><span>${b}</span></button>`).join('')
 scene('town',`<a class="switch-lane" href="#walk">逛 3D 小镇</a><div class="panorama"><div class="land" id="land">${pins}<div id="walker" style="left:${pos[0]}%;top:${pos[1]}%">${doll()}</div></div></div><div class="dock"><button class="pan" aria-label="向左看" onclick="panTown(-1)">‹</button>${btn('房间' ,`go(streetUrl('room'))`)}${btn('日历',`go(streetUrl('calendar'))`,'leaf')}${btn('烘焙',`go(streetUrl('bake'))`,'rust')}<button id="near" onclick="interact()">点地点出发 · WASD 移动</button><button class="pan" aria-label="向右看" onclick="panTown(1)">›</button></div>`,'village')
 centerTown(); portraitRack()
 $('.panorama').onscroll=townEdges
 $('#land').onclick=e=>{if(e.target.closest('button'))return;let r=e.currentTarget.getBoundingClientRect();move([(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height])}
 nearby()
}
function townEdges(){
 let el=$('.panorama')
 if(!el||!el.clientWidth)return
 $('.pan:first-child').disabled=el.scrollLeft<=1
 $('.pan:last-child').disabled=el.scrollLeft+el.clientWidth>=el.scrollWidth-1
}
function centerTown(){
 let el=$('.panorama')
 if(el){el.scrollLeft=el.scrollWidth*pos[0]/100-el.clientWidth/2;townEdges()}
}
function panTown(delta){
 let el=$('.panorama')
 el.scrollBy({left:delta*el.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
}
addEventListener('resize',()=>{if(zone==='town')centerTown()})
function nearby(){
 near=points.findIndex(([a,b,x,y])=>Math.hypot(pos[0]-x,pos[1]-y)<10)
 $('#near').innerText=near<0?'点击地点或用方向键移动':'进入'+points[near][1]
}
function interact(){if(near>=0)go(streetUrl(near===0?'house':points[near][0]));else settings()}
function walk(i){let [a,b,x,y]=points[i];move([x,y+5],streetUrl(a==='game'?'house':a))}
function move(dest,to,instant=false){
 cancelAnimationFrame(currentFrame);let el=$('#walker'),from=pos.slice(),start=performance.now()
 dest=[Math.max(5,Math.min(95,dest[0])),Math.max(13,Math.min(96,dest[1]))]
 let length=instant||matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(780,Math.hypot(dest[0]-pos[0],dest[1]-pos[1])*16)
 function step(t){let f=Math.max(0,Math.min((t-start)/length,1));pos=from.map((v,j)=>v+(dest[j]-v)*f);el.style.left=pos[0]+'%';el.style.top=pos[1]+'%';if(f<1)currentFrame=requestAnimationFrame(step);else{nearby();if(to&&!note.open)go(to)}}
 if(instant){step(start+2);centerTown()}else currentFrame=requestAnimationFrame(step)
}
addEventListener('keydown',e=>{
 if(zone!=='town'||note.open||e.altKey||e.ctrlKey||e.metaKey)return
 let dir={w:[0,-1],a:[-1,0],s:[0,1],d:[1,0],arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[e.key.toLowerCase()]
 if(dir){e.preventDefault();move(pos.map((x,j)=>x+dir[j]*2.4),null,true)}
 if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();interact()}
})
function shop(){
 let i=local.trial??g.look,owned=g.closet.includes(i),price=prices[i]
 let more=local.goods?`<h3>小物与配饰</h3><div class="shelf">${items.map((n,j)=>`<button onclick="buyItem(${j})">${itemPic(j)}${n}<small>${g.items.includes(j)?j<5?'已收藏':g.hat===j?'摘下':'戴上':rates[j]+' 金币'}</small></button>`).join('')}</div>`:
 `<h3>${['家具街','花园来信','把天空穿在身上','怪趣艺术家','海边的假日'][Math.ceil(i/2)]}</h3><h2>${looks[i]}</h2>
 <div class="rack">${looks.map((name,j)=>`<button title="${name}" aria-label="试穿${name}" aria-pressed="${i===j}" onclick="local.trial=${j};shop()">${doll(j)}</button>`).join('')}</div>
 ${row(btn(owned?i===g.look?'正在穿':'穿这套':price+' 金币 · 买下穿上',`wear(${i})`),btn('回房间',`go('room')`,'leaf'))}`
 scene('room',`<div class="model">${doll(i)}</div><section class="sheet boutique">${row(btn('试衣间','local.goods=false;shop()'),btn('小物铺','local.goods=true;shop()','rust'))}${more}</section>`,'closet')
}
function wear(i){
 if(!g.closet.includes(i)){
 if(g.coins<prices[i])return tip('还差 '+(prices[i]-g.coins)+' 金币，去小镇接点活吧')
 g.coins-=prices[i];g.closet.push(i)}
 g.look=i;save();shop();ring(true);tip('换好了，去小镇走走吧！')
}
function buyItem(j){
 if(!g.items.includes(j)){if(g.coins<rates[j])return tip('金币不够啦');g.items.push(j);g.coins-=rates[j]}
 if(j>=5)g.hat=g.hat===j?0:j
 save();shop();ring();tip(j<5?'已收藏，可以回房间摆放':'已更新配饰')
}
function room(){
 scene('room',`<div class="decor">${g.wall!==null&&g.pictures[g.wall]?`<img class="framed" src="${g.pictures[g.wall]}" alt="我画的画">`:''}${Object.entries(g.placed).map(([id,p])=>`<button style="left:${p[0]}%;top:${p[1]}%" onclick="locate(event,${id})" aria-label="移动${items[id]}">${itemPic(+id)}</button>`).join('')}${g.bouquet?`<span class="bouquet">${flowerPic(g.bouquet)}</span>`:''}</div><div class="portrait">${doll()}</div><div class="dock">${btn('衣柜',`go('shop')`)}${btn('布置房间','decorate()','leaf')}${btn('画室',`go('studio')`,'rust')}</div>`,'ownroom')
 $('.decor').onclick=e=>{if(local.moving==null)return;let r=e.currentTarget.getBoundingClientRect();g.placed[local.moving]=[Math.max(6,Math.min(94,(e.clientX-r.left)*100/r.width)),Math.max(16,Math.min(84,(e.clientY-r.top)*100/r.height))];local.moving=null;save();room()}
}
function locate(e,j){e?.stopPropagation();local.moving=j;note.close();tip('点房间里的空位，放下'+items[j])}
function decorate(){
 let mine=g.items.filter(i=>i<5)
 modal('留给自己的角落',`<p>选好一件小物，再点房间里的位置。已摆好的物件也可以点选移动。</p><div class="shelf">${mine.map(i=>`<button onclick="locate(event,${i})">${itemPic(i)}${items[i]}</button>`).join('')}</div>${row(btn('逛小物铺',`note.close();go('shop');setTimeout(()=>{if(zone==='shop'){local.goods=true;shop()}},80)`),btn('收起摆件','g.placed={};g.wall=null;g.bouquet=null;save();note.close();room()','rust'))}<p>种出的花可以带回家，亲手画的画也能挂上墙。</p>`)
}
const flowers=['雏菊','金盏花','绣球花','风铃草'],fishNames=['小银鱼','金鱼','锦鲤','蓝鳍鱼'],recipes=['草莓蛋糕','蜂蜜松饼','蓝莓派','柠檬挞']
const flowerPic=n=>`<img src="flower.svg" alt="${n}" style="filter:hue-rotate(${[325,28,203,248][flowers.indexOf(n)]}deg)">`
const unique=(list,n)=>{if(!list.includes(n))list.push(n)}
const gift=n=>g.gifts[n]=(g.gifts[n]||0)+1
function profile(){
 let ok=g.daily.day===new Date().toDateString()?g.daily:{}
 modal(tr('小丽的手账','Xiaoli’s journal'),`<p>${tr('金币','Coins')} ${g.coins} · ${tr('公司资金','Company funds')} ${g.fund} · ${tr('物流订单','Deliveries')} ${g.sales}</p><div class="bookmarks">${bookmarks()}</div>
 <h3>今日委托 · 每项另奖 45 金币</h3>${row(...[['花圃采花','garden'],['湖边钓鱼','fish'],['找人聊天','cafe']].map(([n,j])=>btn((ok[j]?'✓ ':'')+n,`go('${j}')`,'leaf')))}
 ${g.pictures.length?'<h3>我的画册</h3><p>点选一幅画挂上墙。</p><div class="album">'+g.pictures.map((src,i)=>'<button onclick="g.wall='+i+';save();go(&quot;room&quot;)"><img src="'+src+'" alt="我的画 '+(i+1)+'"></button>').join('')+'</div>':''}
 <h3>我的成就</h3><p>${[[g.sold>0||g.receipt,'第一笔生意'],[g.sales>=3,'物流熟手'],[g.flowers.length===4,'花园达人'],[g.pictures.length,'墙上的画'],[g.fish.length===4,'湖畔常客'],[g.closet.length>=3,'穿搭收藏家'],[g.friends.some(x=>x>=3),'小镇知己']].map(([v,n])=>`<span class="stamp ${v?'got':''}">${n}</span>`).join('')}</p>
 <h3>图鉴与背包</h3>${[['花卉',g.flowers,4],['湖鱼',g.fish,4],['甜点',g.cakes,4],['衣橱',g.closet.map(i=>looks[i]),9],['伙伴',people.filter((n,i)=>g.friends[i]).map(n=>n[0]),3]].map(([n,set,max])=>`<p>${n} ${set.length}/${max}　${set.join('、')||'等你发现'}</p>`).join('')}<p>礼物　${inventory().map(n=>n+' × '+g.gifts[n]).join('、')||'还没有，可从花圃或烘焙店带回来'}</p>${row(btn('回忆相册','record()'),btn('家庭日历',`go('calendar')`,'leaf'),btn('看见母亲',`go('archive')`,'rust'))}`)
}
function inventory(){return Object.keys(g.gifts).filter(n=>g.gifts[n]>0)}
function side(bg,head,body,cls=''){scene(bg,`<section class="sheet ${cls}"><h2>${head}</h2>${body}</section>`,'activity')}
function garden(){
 let seed=g.plants[0]
 side('side2','花圃里的四季',seed?`<div class="plant" style="--growth:${.4+.2*seed.step}">${flowerPic(seed.name)}</div><p>${seed.name} · ${['刚埋下种子，土有点干。','叶子冒出来了，给它一点阳光。','花苞沉甸甸的，再浇点水吧。','开花了！留一枝放在窗前吗？'][seed.step]}</p>${seed.step===3?row(btn('带回房间',`harvest(0)`),btn('留作礼物','harvest(1)','leaf'),btn('出售 +65','harvest(2)','rust')):row(btn('浇水','grow(0)'),btn('晒太阳','grow(1)','leaf'))}`:`<p>挑一包种子，种好后可以送人、装饰房间或出售。</p><div class="shelf">${flowers.map((s,i)=>`<button onclick="sow(${i})">${flowerPic(s)}${s}<small>${(i+3)+' 金币'}</small></button>`).join('')}</div>`)
}
function sow(i){if(g.coins<i+3)return tip('金币不够，可以免费钓鱼赚金币');g.coins-=i+3;g.plants=[{name:flowers[i],step:0}];save();garden()}
function grow(i){if(g.plants[0].step%2!==i)return tip('看看泥土和叶子的状态');g.plants[0].step++;save();garden();ring()}
function harvest(i){
 let n=g.plants.pop().name;unique(g.flowers,n);if(!i)g.bouquet=n;if(i===1)gift(n);garden();award(i===2?65:0,'garden')
}
function fishing(){
 side('side0','湖边钓鱼',`<p>${local.catch||'盯住浮漂，进入黄色水域时收线。越靠近中间，鱼越稀有。'}</p><div class="pond"><i></i><b id="bob"></b></div>${row(btn(local.casting?'收线':'抛竿','cast()'),btn('鱼类图鉴','profile()','leaf'))}`,'low')
}
function cast(){
 if(!local.casting){local.casting=true;local.start=performance.now();fishing()
 const tick=t=>{if(!local.casting)return;local.x=50+47*Math.sin((t-local.start)/510-1.57);$('#bob').style.left=local.x+'%';currentFrame=requestAnimationFrame(tick)};tick(local.start)}
 else{cancelAnimationFrame(currentFrame);local.casting=false;let dist=Math.abs(local.x-50)
 if(dist>21){local.catch='鱼溜走了。下次等浮漂进了黄色区域再收线。';return fishing()}
 let i=dist<3?3:dist<8?2:dist<14?1:0,n=fishNames[i]
 unique(g.fish,n);local.catch='钓到了'+n+'！卖给湖边的小铺，得到 '+(35+i*15)+' 金币。';fishing();award(35+i*15,'fish')}
}
