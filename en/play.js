const orders=[
 ['Furniture Street · Shared Delivery','Three shops can wait until evening and want a lower delivery fee.',['One truck per shop','Share a truck','Express delivery'],1,1,120,[1,2,3]],
 ['Flower Shop · Fresh Flowers','Deliver before opening without crushing the stems.',['Secure upright and deliver directly','Stack with boxes of books','Wait for the evening truck'],0,1,140,[2,3,1]],
 ['Bookshop · Rain on the Way','The books are heavy, and rain is forecast this afternoon.',['Use an open truck','Put boxes on the roof','Use a covered truck and stack in layers'],2,1,150,[3,2,1]],
 ['Theater · Stage Scenery','Both tall sets must arrive together.',['Deliver over two days','Use a large truck and secure both sets','Deliver only one set'],1,2,230,[1,3,2]],
 ['Urgent · Joint Exhibition','Pick up on two streets. The exhibition opens at noon.',['Sort early and send two trucks','Send a single truck on a longer route','Deliver after closing'],0,3,320,[2,1,3]]]
const stops=['Warehouse','Furniture Street','Flower Shop','Bookshop']
const coords=[[10,69],[27,19],[64,57],[88,18]]
const cost=(a,b)=>Math.round(Math.hypot(coords[a][0]-coords[b][0],coords[a][1]-coords[b][1])/4)
function office(){
 if(g.sold<3)return side('side3','Before the Company',`<p>Xiaoli is still working on Furniture Street. After she marries, she and her husband start a logistics company.</p>${btn('Visit the furniture shop',`go('game')`)}`)
 if(g.page>=4&&g.page<6)return side('side3','Handing Over the Clients',`<p>My husband is running the company while I spend more time with the children. In Chapter 7, I’ll try taking deliveries again.</p>${row(btn('Family Calendar',`go('calendar')`),btn('Continue the story',`go('game')`,'leaf'))}`)
 let index=local.index??(g.sales%3), [name,req,options,answer,cap,fee,route]=orders[index]
 if(local.route){
 let r=local.route,prev=r.at(-1),distance=r.slice(1).reduce((s,b,i)=>s+cost(r[i],b),0)
 let path=r.map(i=>coords[i].join(',')).join(' '),budget=[38,41,48,40,43][index]
 side('side3','Delivery Route',`<p>${name} · Start at ${stops[route[0]]}, ${index>=3?"finish at "+stops[route[2]]:"then visit the two remaining stops"}. Time limit: ${budget} minutes.</p><div class="roads"><svg viewBox="0 0 100 90" preserveAspectRatio="none">
 ${coords.map((a,i)=>coords.slice(i+1).map(b=>`<line x1="${a[0]}" x2="${b[0]}" y1="${a[1]}" y2="${b[1]}" stroke="#a9966a" stroke-dasharray="2 1" stroke-width="1"/>`).join('')).join('')}
 <polyline fill="none" stroke="#da4327" stroke-width="2" points="${path}"/></svg>
 ${coords.map(([x,y],i)=>`<button class="${r.includes(i)?'visited':''}" style="left:${x}%;top:${y/90*100}%" onclick="visit(${i})">${stops[i]}${r.includes(i)?' ✓':' · '+cost(prev,i)+' min'}</button>`).join('')}</div>
 <p>Travel time: ${distance} min · Cost ${distance+12-(g.staff.includes(2)?10:0)} · Delivery fee ${fee}</p>
 ${row(btn('Start over','local.route=[0];office()','rust'),btn(r.length===4?'Complete delivery':'Back to order',r.length===4?`settle(${distance},${budget})`:'local={};office()'))}`)
 return
 }
 let upgrades=[['Upgrade truck',130,g.truck===2],['Hire a driver',110,g.staff.includes(1)],['Hire a dispatcher',100,g.staff.includes(2)]]
 let available=g.truck===2?(g.staff.includes(1)&&g.sales>=4?3:2):1
 side('side3',name,`<p>“${req}”</p><h3>Delivery fee ${fee} · Choose a delivery plan</h3>
 ${row(...options.map((o,j)=>btn(o,`quote(${index},${j})`,j===1?'leaf':j===2?'rust':'')))}
 <div class="rule"></div><p>Company funds ${g.fund}　· Reputation ${g.sales}　·　${g.truck===2?'Large truck':'Small truck'}</p>
 ${row(...upgrades.map(([n,v,ok],j)=>btn(ok?['Upgraded','Driver on duty','Dispatcher on duty'][j]:n+' '+v,`upgrade(${j})`,'mini')))}
 <small>The large truck unlocks stage deliveries. An exhibition order needs a large truck, a driver and reputation of 4. A dispatcher saves 10 on each order.</small>
 ${row(btn('Change order',`local.index=${(index+1)%(available===1?3:available===2?4:5)};office()`,'leaf'),btn('Back to town',`go('town')`))}`)
}
function quote(index,j){if(orders[index][3]!==j)return tip('Think about what matters most to the client.');local={index,route:[0]};office();ring()}
function visit(j){
 if(local.route.includes(j))return
 if(local.route.length===1&&orders[local.index][6][0]!==j)return tip('Visit the agreed first stop.')
 if(local.route.length===2&&local.index>=3&&orders[local.index][6][2]===j)return tip('This stop has to come last.')
 local.route.push(j);ring();office()
}
function settle(distance,budget){
 if(distance>budget)return tip('You’re over the time limit. Try a different order.')
 let fee=orders[local.index][5],profit=fee-distance-12+(g.staff.includes(2)?10:0)
 let pay=Math.round(profit*.45);g.fund+=profit-pay;g.sales++;local={}
 side('side3','Delivery Complete',`<p>The trip took  ${distance}  minutes. Profit after costs:  ${profit}. The company kept  ${profit-pay}, and Xiaoli earned  ${pay} coins.</p>${row(btn('Take another order','office()'),btn('Try on clothes',`go('shop')`,'rust'))}`)
 award(pay)
}
function upgrade(i){
 if(i===0?g.truck===2:g.staff.includes(i))return tip('Already arranged')
 let price=[130,110,100][i];if(g.fund<price)return tip('Company funds are low. Make a delivery first.')
 g.fund-=price;if(i===0)g.truck=2;else g.staff.push(i);save();office();ring()
}
const errands=['Meet the client','Pick up the child','Cook dinner','Bring in laundry','Read and rest']
function calendar(){
 if(g.sold<3)return side('room','A Calendar for Later',`<p>The family calendar opens after the wedding.</p>${btn('Back to prologue',`go('game')`)}`)
 let plan=local.plan??=Array(6).fill(null)
 side('room','Make Room on Thursday',`<p>Click or drag tasks into the calendar. Xiaoli meets a client at 4, and someone must pick up the child then. Dinner is at 6. Xiaoli wants to read at 8. Leave a free slot or a break for each adult.</p>
 <div class="errands">${errands.map((s,i)=>plan.includes(i)?'':`<button draggable="true" class="${local.active===i?'active':''}" ondragstart="local.active=${i}" onclick="local.active=${i};calendar()">${s}</button>`).join('')}</div>
 <div class="week"><b>Time</b><b>Xiaoli</b><b>Husband</b>${plan.map((n,i)=>`${i%2?'':'<b>'+[16,18,20][i/2]+':00</b>'}<button class="${n===null?'':'filled'}" ondragover="event.preventDefault()" ondrop="event.preventDefault();setTimeSlot(${i})" onclick="setTimeSlot(${i})">${errands[n]||'＋'}</button>`).join('')}</div>
 <small>Click a scheduled task to remove it. This exercise is separate from the story ending.</small>${row(btn('Check the plan','evaluatePlan()'),btn('Clear','local={};calendar()','rust'))}`)
}
function setTimeSlot(i){
 if(local.active!=null&&!local.plan.includes(local.active))local.plan[i]=local.active
 else local.plan[i]=null
 local.active=null;calendar()
}
function evaluatePlan(){
 let p=local.plan
 if(!errands.every((v,i)=>p.includes(i)))return tip('Some tasks are still unscheduled.')
 if(p[0]!==0||p[1]!==1)return tip('The two adults need to handle different things at 4.')
 if(!p.slice(2,4).includes(2))return tip('Remember dinner at 6.')
 if(p[4]!==4||!p.some((v,i)=>i%2&&v===null))return tip('Keep 8 free for Xiaoli and leave her husband a free slot.')
 local={};side('room','Thursday Is Sorted',`<p>At four, one of us met the client, and the other picked up our child. That evening I finally opened the book I had been saving.</p>${row(btn('Plan again','calendar()'),btn('Back to the story',`go('game')`,'leaf'))}`);award(65)
}
const people=[
 ['Atang','Baker','I used to make birthday cakes only for other people. This year I want one of my own.','I love tangy lemon tarts. My daughter prefers strawberries.','I made a lemon tart yesterday and saved you a slice.'],
 ['Chunyan','Flower Grower','I cut my flowers early, before the dew dries.','I used to worry about my child being late when I went to market. His dad and I split up the week.','Every Tuesday I bring a novel and sit by the river after selling my flowers.'],
 ['Lin','Bookseller','You would think someone who runs a bookshop has plenty of time to read. I used to think so, too.','After counting stock and washing the dishes at home, I would fall asleep before getting through a page.','My son and I read together on weekends. What should we pick today?']]
function social(i){
 local.friend=i
 let n=people[i],h=g.friends[i],gifts=inventory()
 side(i===2?'room':'side1',n[0]+' · '+n[1],`<h3>Friendship　${Math.min(h,3)} / 3</h3><p>“${n[2+Math.min(2,Math.max(0,h-1))]}”</p>
 ${row(btn(!h?'Say hello':h===1?'Ask how she’s been':h===2?'Take a walk together':'Chat a little longer',`chat(${i})`),btn('Go to the bakery',`go('bake')`,'leaf'),i!==2?btn('Visit another friend',`social(${1-i})`,'rust'):btn('Go to the studio',`go('studio')`,'rust'))}
 <p>${gifts.length?'Give her a gift':'Bring a gift from the garden or the bakery.'}</p>
 ${row(...gifts.map((v,j)=>btn(v,`chat(${i},${j})`,'mini')))}<small>The people in town are fictional.</small>`)
}
function chat(i,j){
 let first=g.friends[i]<3
 if(j!=null)g.gifts[inventory()[j]]--
 g.friends[i]=Math.min(3,g.friends[i]+1);social(i);award(j!=null?30:first?25:0,'cafe')
}
const pantry=['Eggs','Strawberries','Honey','Blueberries','Lemon','Butter','Flour']
function bake(){
 let r=local.recipe??0, ingredients=local.mix??=[]
 if(local.baked)return side('side1',recipes[r]+' is ready',`<p>The kitchen smells wonderful. Who should have this one?</p>${row(btn('Enjoy it yourself','eat(0)'),btn('Keep as a gift','eat(1)','leaf'),btn('Sell +75','eat(2)','rust'))}`)
 let recipe=[0,r+1,r===1||r===2?6:5]
 side('side1','The Bakery',`<p>Open the recipe and add three ingredients in order.</p>
 ${row(...recipes.map((n,i)=>btn(n,`local={recipe:${i}};bake()`,r===i?'leaf':'mini')))}
 <h3>${recipe.map(j=>pantry[j]).join(' · ')}</h3><p>In the bowl　${ingredients.map(j=>pantry[j]).join('、')||'empty'}</p>
 ${row(...pantry.map((n,i)=>btn(n,`if(local.mix.length<3)local.mix.push(${i});bake()`,'mini')))}
 ${row(btn('Bake',`if(local.mix.join()=='${recipe.join()}'){local.baked=true;bake()}else tip('Check the recipe and add the ingredients in order.')`),btn('Start over','local.mix=[];bake()','rust'))}`)
}
function eat(i){let n=recipes[local.recipe??0];unique(g.cakes,n);if(i===1)gift(n);if(!i)g.mood++;local={};bake();award(i===2?75:0)}
function studio(){
 side('room','Xiaoli’s Studio',`<p>Pick a crayon and draw something you like.</p>
 <canvas width="640" height="384" id="drawing" aria-label="Drawing paper"></canvas><div class="swatches">${['#16459d','#de3723','#ef9b13','#31844b','#522d26','#fa85a1','#fff9e9'].map((v,i)=>`<button aria-label="${['Blue','Red','Yellow','Green','Brown','Pink','Eraser'][i]}" style="background:${v}" onclick="local.pen='${v}';document.querySelectorAll('.swatches button').forEach(x=>x.classList.remove('current'));this.classList.add('current')" class="${!i?'current':''}"></button>`).join('')}</div>${row(btn('Save and hang it up','hang()'),btn('Start again','studio()','rust'))}
 <div class="album">${g.pictures.map((src,i)=>`<button onclick="g.wall=${i};save();go('room')"><img src="${src}">Drawing ${i+1}</button>`).join('')}</div>`)
 let c=$('#drawing'),ctx=c.getContext('2d'),pos=e=>{let r=c.getBoundingClientRect();return [(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*384/r.height]}
 local.pen='#16459d';local.drawn=false;ctx.fillStyle='#fff9e9';ctx.fillRect(0,0,640,384);ctx.lineCap='round';ctx.lineJoin='round'
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...pos(e));local.drawn=true}
 c.onpointermove=e=>{if(!c.hasPointerCapture(e.pointerId))return;ctx.strokeStyle=local.pen;ctx.lineWidth=local.pen==='#fff9e9'?30:9;ctx.lineTo(...pos(e));ctx.stroke()}
}
function hang(){if(!local.drawn)return tip('Draw something first.');if(g.pictures.length>=8){modal('The Sketchbook Is Full',`<p>Choose an old drawing to replace. The old picture will be removed from the sketchbook.</p><div class="album">${g.pictures.map((src,i)=>'<button onclick="swapDrawing('+i+')"><img src="'+src+'" alt="Drawing  '+(i+1)+'">Replace this drawing</button>').join('')}</div>${btn('Keep it and return to the studio','note.close()')}`);return}g.wall=g.pictures.push($('#drawing').toDataURL('image/webp',.88))-1;award();go('room')}
const places={town,shop,room,garden,fish:fishing,office,calendar,cafe:()=>social(0),books:()=>social(2),bake,studio}
render()

function swapDrawing(i){g.pictures[i]=$('#drawing').toDataURL('image/webp',.88);g.wall=i;award();go('room')}
