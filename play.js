const orders=[
 ['家具街 · 拼车送货','三家店都能等到傍晚，想少付点运费。',['每家一辆专车','同线合车','加急直送'],1,1,120,[1,2,3]],
 ['花房 · 一车鲜花','赶在开业前送到，花枝不能挤压。',['立放固定，优先直送','和书箱混装','等晚班拼车'],0,1,140,[2,3,1]],
 ['书店 · 防潮运输','书多又重，下午预报有雨。',['敞篷装车','纸箱放在车顶','防水厢车，分层码放'],2,1,150,[3,2,1]],
 ['剧场 · 大型布景','两套高大的道具必须一起到场。',['分成两天','大车同运，绑带固定','只运一套'],1,2,230,[1,3,2]],
 ['急件 · 联合展览','同时从两条街收货，展览中午开场。',['双车并行，提前分拣','一辆车绕行','闭馆后再送'],0,3,320,[2,1,3]]]
const stops=['仓库','家具街','花房','书店']
const coords=[[10,69],[27,19],[64,57],[88,18]]
const cost=(a,b)=>Math.round(Math.hypot(coords[a][0]-coords[b][0],coords[a][1]-coords[b][1])/4)
function office(){
 if(g.sold<3)return side('side3','还没开张',`<p>小丽还在家具街。结婚后，夫妻俩才一起开了物流公司。</p>${btn('去家具店',`go('game')`)}`)
 if(g.page>=4&&g.page<6)return side('side3','客户交给他了',`<p>这段时间丈夫在管公司。我想多陪陪孩子。等到第七章，我会再试着接单。</p>${row(btn('家庭日历',`go('calendar')`),btn('继续故事',`go('game')`,'leaf'))}`)
 let index=local.index??(g.sales%3), [name,req,options,answer,cap,fee,route]=orders[index]
 if(local.route){
 let r=local.route,prev=r.at(-1),distance=r.slice(1).reduce((s,b,i)=>s+cost(r[i],b),0)
 let path=r.map(i=>coords[i].join(',')).join(' '),budget=[38,41,48,40,43][index]
 side('side3','配送路线',`<p>${name} · 先到${stops[route[0]]}，${index>=3?"最后到"+stops[route[2]]:"再送完其余两站"}。限 ${budget} 分钟。</p><div class="roads"><svg viewBox="0 0 100 90" preserveAspectRatio="none">
 ${coords.map((a,i)=>coords.slice(i+1).map(b=>`<line x1="${a[0]}" x2="${b[0]}" y1="${a[1]}" y2="${b[1]}" stroke="#a9966a" stroke-dasharray="2 1" stroke-width="1"/>`).join('')).join('')}
 <polyline fill="none" stroke="#da4327" stroke-width="2" points="${path}"/></svg>
 ${coords.map(([x,y],i)=>`<button class="${r.includes(i)?'visited':''}" style="left:${x}%;top:${y/90*100}%" onclick="visit(${i})">${stops[i]}${r.includes(i)?' ✓':' · '+cost(prev,i)+'分'}</button>`).join('')}</div>
 <p>用时 ${distance} 分钟 · 运输成本 ${distance+12-(g.staff.includes(2)?10:0)} · 运费 ${fee}</p>
 ${row(btn('重新排线','local.route=[0];office()','rust'),btn(r.length===4?'交货结算':'返回订单',r.length===4?`settle(${distance},${budget})`:'local={};office()'))}`)
 return
 }
 let upgrades=[['升级大货车',130,g.truck===2],['招募司机',110,g.staff.includes(1)],['聘请仓管',100,g.staff.includes(2)]]
 let available=g.truck===2?(g.staff.includes(1)&&g.sales>=4?3:2):1
 side('side3',name,`<p>“${req}”</p><h3>运费 ${fee} · 选一个运输方案</h3>
 ${row(...options.map((o,j)=>btn(o,`quote(${index},${j})`,j===1?'leaf':j===2?'rust':'')))}
 <div class="rule"></div><p>公司资金 ${g.fund}　·　声誉 ${g.sales}　·　${g.truck===2?'大货车':'小货车'}</p>
 ${row(...upgrades.map(([n,v,ok],j)=>btn(ok?['已升级','司机在岗','仓管在岗'][j]:n+' '+v,`upgrade(${j})`,'mini')))}
 <small>大车开放布景订单。声誉到 4 且有大车、司机可接展览单。仓管每单节约 10 成本。</small>
 ${row(btn('换一单',`local.index=${(index+1)%(available===1?3:available===2?4:5)};office()`,'leaf'),btn('回小镇',`go('town')`))}`)
}
function quote(index,j){if(orders[index][3]!==j)return tip('再看看顾客最在意什么。');local={index,route:[0]};office();ring()}
function visit(j){
 if(local.route.includes(j))return
 if(local.route.length===1&&orders[local.index][6][0]!==j)return tip('先去约好的第一站')
 if(local.route.length===2&&local.index>=3&&orders[local.index][6][2]===j)return tip('这一站约好了最后到')
 local.route.push(j);ring();office()
}
function settle(distance,budget){
 if(distance>budget)return tip('用时超了，试试换个顺序')
 let fee=orders[local.index][5],profit=fee-distance-12+(g.staff.includes(2)?10:0)
 let pay=Math.round(profit*.45);g.fund+=profit-pay;g.sales++;local={}
 side('side3','货物签收了',`<p>这趟用时 ${distance} 分钟。扣除成本，赚了 ${profit}。公司留下 ${profit-pay}，我的钱包多了 ${pay} 金币。</p>${row(btn('再谈一单','office()'),btn('去试衣',`go('shop')`,'rust'))}`)
 award(pay)
}
function upgrade(i){
 if(i===0?g.truck===2:g.staff.includes(i))return tip('已经安排好了')
 let price=[130,110,100][i];if(g.fund<price)return tip('公司资金不够，先跑一单吧')
 g.fund-=price;if(i===0)g.truck=2;else g.staff.push(i);save();office();ring()
}
const errands=['见客户','接孩子','做晚饭','收衣服','读书休息']
function calendar(){
 if(g.sold<3)return side('room','未来的日历',`<p>婚后开启家庭时间安排。</p>${btn('回序章',`go('game')`)}`)
 let plan=local.plan??=Array(6).fill(null)
 side('room','给周四留一点空白',`<p>点选或拖动事项排进日历。四点小丽要见客户，孩子也要接。六点做饭，八点让小丽读会儿书。每人至少留一个空格或休息时间。</p>
 <div class="errands">${errands.map((s,i)=>plan.includes(i)?'':`<button draggable="true" class="${local.active===i?'active':''}" ondragstart="local.active=${i}" onclick="local.active=${i};calendar()">${s}</button>`).join('')}</div>
 <div class="week"><b>时间</b><b>小丽</b><b>丈夫</b>${plan.map((n,i)=>`${i%2?'':'<b>'+[16,18,20][i/2]+':00</b>'}<button class="${n===null?'':'filled'}" ondragover="event.preventDefault()" ondrop="event.preventDefault();setTimeSlot(${i})" onclick="setTimeSlot(${i})">${errands[n]||'＋'}</button>`).join('')}</div>
 <small>点已排好的事项可以撤回。这个练习不会改变故事结局。</small>${row(btn('排好了','evaluatePlan()'),btn('清空','local={};calendar()','rust'))}`)
}
function setTimeSlot(i){
 if(local.active!=null&&!local.plan.includes(local.active))local.plan[i]=local.active
 else local.plan[i]=null
 local.active=null;calendar()
}
function evaluatePlan(){
 let p=local.plan
 if(!errands.every((v,i)=>p.includes(i)))return tip('还有事情没排进日历')
 if(p[0]!==0||p[1]!==1)return tip('四点两个人要分头行动')
 if(!p.slice(2,4).includes(2))return tip('别忘了六点的晚饭')
 if(p[4]!==4||!p.some((v,i)=>i%2&&v===null))return tip('给小丽留出八点，也给丈夫留一个空格')
 local={};side('room','周四安排好了',`<p>四点，一人去见客户，一人去接孩子。晚上我终于能打开那本放了很久的书。</p>${row(btn('再排一次','calendar()'),btn('回故事',`go('game')`,'leaf'))}`);award(65)
}
const people=[
 ['阿棠','烘焙师','我以前只给别人做生日蛋糕。今年我想给自己做一个。','我最喜欢酸酸的柠檬挞，女儿偏喜欢草莓。','昨天我给自己做了柠檬挞，还留了一块给你。'],
 ['春燕','花农','我家的花都是清早剪的，怕过了露水最好的时候。','以前赶早市，老担心孩子迟到。后来我和他爸把一周分开了。','现在每逢周二，我都会带一本小说，卖完花去河边坐坐。'],
 ['林姐','书店店主','你说，开书店的人是不是最有空看书？我以前也这么觉得。','忙完盘点回家还要洗碗，一页都没读完就睡着了。','我和儿子约好了，周末一起读书。今天挑哪本呢？']]
function social(i){
 local.friend=i
 let n=people[i],h=g.friends[i],gifts=inventory()
 side(i===2?'room':'side1',n[0]+' · '+n[1],`<h3>相识进度　${Math.min(h,3)} / 3</h3><p>“${n[2+Math.min(2,Math.max(0,h-1))]}”</p>
 ${row(btn(!h?'打声招呼':h===1?'问问她最近的生活':h===2?'一起散步':'再聊一会儿',`chat(${i})`),btn('去烘焙',`go('bake')`,'leaf'),i!==2?btn('换位朋友',`social(${1-i})`,'rust'):btn('去画室',`go('studio')`,'rust'))}
 <p>${gifts.length?'送她一件礼物':'可以从花圃或烘焙店带一份礼物来。'}</p>
 ${row(...gifts.map((v,j)=>btn(v,`chat(${i},${j})`,'mini')))}<small>小镇朋友是故事里的虚构人物。</small>`)
}
function chat(i,j){
 let first=g.friends[i]<3
 if(j!=null)g.gifts[inventory()[j]]--
 g.friends[i]=Math.min(3,g.friends[i]+1);social(i);award(j!=null?30:first?25:0,'cafe')
}
const pantry=['鸡蛋','草莓','蜂蜜','蓝莓','柠檬','黄油','面粉']
function bake(){
 let r=local.recipe??0, ingredients=local.mix??=[]
 if(local.baked)return side('side1',recipes[r]+'出炉了',`<p>厨房里都是香气。今天想把它留给谁？</p>${row(btn('自己享用','eat(0)'),btn('留作礼物','eat(1)','leaf'),btn('卖出 +75','eat(2)','rust'))}`)
 let recipe=[0,r+1,r===1||r===2?6:5]
 side('side1','甜点烘焙室',`<p>翻开食谱，按顺序放三样食材。</p>
 ${row(...recipes.map((n,i)=>btn(n,`local={recipe:${i}};bake()`,r===i?'leaf':'mini')))}
 <h3>${recipe.map(j=>pantry[j]).join(' · ')}</h3><p>搅拌盆里　${ingredients.map(j=>pantry[j]).join('、')||'空空的'}</p>
 ${row(...pantry.map((n,i)=>btn(n,`if(local.mix.length<3)local.mix.push(${i});bake()`,'mini')))}
 ${row(btn('送进烤箱',`if(local.mix.join()=='${recipe.join()}'){local.baked=true;bake()}else tip('配料的顺序不太对，再看一眼食谱')`),btn('重新配料','local.mix=[];bake()','rust'))}`)
}
function eat(i){let n=recipes[local.recipe??0];unique(g.cakes,n);if(i===1)gift(n);if(!i)g.mood++;local={};bake();award(i===2?75:0)}
function studio(){
 side('room','小丽的画室',`<p>挑一支蜡笔，在纸上画点喜欢的东西。</p>
 <canvas width="640" height="384" id="drawing" aria-label="画纸"></canvas><div class="swatches">${['#16459d','#de3723','#ef9b13','#31844b','#522d26','#fa85a1','#fff9e9'].map((v,i)=>`<button aria-label="${['蓝色','红色','黄色','绿色','棕色','粉色','橡皮'][i]}" style="background:${v}" onclick="local.pen='${v}';document.querySelectorAll('.swatches button').forEach(x=>x.classList.remove('current'));this.classList.add('current')" class="${!i?'current':''}"></button>`).join('')}</div>${row(btn('收藏并挂上墙','hang()'),btn('重画','studio()','rust'))}
 <div class="album">${g.pictures.map((src,i)=>`<button onclick="g.wall=${i};save();go('room')"><img src="${src}">作品 ${i+1}</button>`).join('')}</div>`)
 let c=$('#drawing'),ctx=c.getContext('2d'),pos=e=>{let r=c.getBoundingClientRect();return [(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*384/r.height]}
 local.pen='#16459d';local.drawn=false;ctx.fillStyle='#fff9e9';ctx.fillRect(0,0,640,384);ctx.lineCap='round';ctx.lineJoin='round'
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...pos(e));local.drawn=true}
 c.onpointermove=e=>{if(!c.hasPointerCapture(e.pointerId))return;ctx.strokeStyle=local.pen;ctx.lineWidth=local.pen==='#fff9e9'?30:9;ctx.lineTo(...pos(e));ctx.stroke()}
}
function hang(){if(!local.drawn)return tip('先在纸上画几笔吧');if(g.pictures.length>=8){modal('画册装满了',`<p>可以选一幅旧画换成刚画的新作。被换下的旧画会从画册中移除。</p><div class="album">${g.pictures.map((src,i)=>'<button onclick="swapDrawing('+i+')"><img src="'+src+'" alt="画作 '+(i+1)+'">替换这一幅</button>').join('')}</div>${btn('保留原画，返回画室','note.close()')}`);return}g.wall=g.pictures.push($('#drawing').toDataURL('image/webp',.88))-1;award();go('room')}
const places={town,shop,room,garden,fish:fishing,office,calendar,cafe:()=>social(0),books:()=>social(2),bake,studio}
render()

function swapDrawing(i){g.pictures[i]=$('#drawing').toDataURL('image/webp',.88);g.wall=i;award();go('room')}
