const topics={
 5:['年轻时的愿望','年轻时，72% 的受访者想拥有热爱的事业，66% 想拥有幸福的爱情与婚姻。这两种愿望可以同时被选中。',1],
 7:['生育决定权','一半的有效回答选择了最高分。这个问题同时问了要不要生育和何时生育，单个分数无法区分这两个决定。',1],
 8:['成为母亲的困难','睡眠不足与长期疲惫排在最前面。第二位是个人时间与兴趣空间减少。看看这两项多常被一起勾选。',5],
 9:['亲子关系与成长','85% 选了亲子关系带来的快乐。把这道题和困难放在一起看，在两题都有效的回答中，57% 同时勾选了亲子快乐与睡眠不足、长期疲惫。',2],
 10:['家里的大小事','家庭采购最常被提到。有些事很容易被漏算，比如记住家人哪天要去医院，或留心孩子的情绪。',3],
 11:['无偿劳动时间','每天花 1 至不足 2 小时、2 至不足 4 小时的回答最常见。另一些人没有固定时长，很难用一个平均数概括她们的一天。',5],
 12:['自己支配的时间','“4小时及以上”与“不固定”是最常见的两种回答。后者没有给出时长，不能把它当成没有空闲。',6],
 13:['对家庭分工的满意度','选择“一般”和“很满意”的比例相同。这里问的是她本人对分配的感受，没有询问每位家人分别做了多少。',3],
 14:['放弃或推迟的事','社交活动、旅行和休息与睡眠都排在前面。题目把“放弃”和“推迟”放在了一起，我们不知道这些计划里哪些后来又实现了。',6],
 15:['社会对母亲的期待','最常被感受到的要求是同时兼顾工作、家庭与外貌。感受到这种期待，并不代表认同它。',4],
 16:['期待的支持','情绪上的理解与支持排在首位。选项还包括学习、社交以及职业发展的机会。这里记录了受访者最想得到的几种支持。',4],
 17:['什么帮助最实际','55% 选了家人主动完成家务，不需要提醒。替她做掉一件事，也能省去开口、提醒和跟进的功夫。',8]
}
const analyses=[
 ['劳动与个人时间','家务和照护占去多久，她还剩多少自己的时间？','每天劳动至少 4 小时的组里，一半人可自由支配的时间不足 2 小时。劳动不足 2 小时的组里，这个比例为 17%。','每天家务与照护','自主时间'],
 ['职业与无偿劳动','下班以后，还有多少家务和照护？','全职工作组里，近三分之一每天还要做 2 至不足 4 小时的家务与照护。可比较的职业组有限，不能据此概括所有职业。','目前的职业状态','家务与照护'],
 ['分工满意度与时间','满意的分工，是否伴随更多个人时间？','满意度为“一般”的组里，25% 每天有至少 4 小时自主时间。“满意”和“很满意”两组分别为 71% 和 50%，比例没有随评分逐级上升。','对家庭分工的满意度','自主时间'],
 ['养育阶段与困难','不同养育阶段，哪些困难常被提到？','孩子读小学的这组中，情绪低落、责任分配不均、个人时间减少与教育压力并列。题目问的是曾经的困难，不能断定它发生在当前阶段。','目前的养育阶段','曾经遇到的困难'],
 ['社会期待与取舍','感受到某种期待时，哪些计划被推迟了？','在感受到“女性应该同时兼顾工作、家庭与外貌”的组里，一半选了职业晋升。两项都被提及，具体的取舍原因还需要进一步访谈。','感受到的社会期待','放弃或推迟的事']
]
const nets=[
 ['困难之间','哪些困难常常一起出现？','长期疲惫既和身体负担相连，也和个人时间减少相连。这两条线一样粗。','Q8'],
 ['看得见与看不见的家务','买菜、做饭之外，谁记着全家的安排？','把“家庭采购”连到“安排教育”，可以看到日常执行和提前规划常常落在同一个人身上。','Q10'],
 ['困难与支持','说起疲惫时，她们想得到什么？','从“睡眠疲惫”出发，最粗的线连向“情绪支持”。这里把希望得到的支持和曾经经历的困难放在一起读。','Q8 × Q16']
]
function archive(mode,id){
 let tab=[0,1,2].includes(+mode)?+mode:0
 let menu=tab===0?Object.entries(topics):Object.entries(tab===1?analyses:nets)
 let selected=menu.some(x=>x[0]===id)?+id:tab===0?5:0
 let art=tab===0?topics[selected][2]:tab===1?[5,1,3,4,6][selected]:[11,3,9][selected]
 app.innerHTML=`${header(true)}<section class="archive spread">
 <aside class="index"><h1>看见母亲</h1><img class="indexart" src="media/${art}.webp" alt="">
 <nav aria-label="问卷目录">${menu.map(([i,v])=>`<a href="#archive/${tab}/${i}" ${+i===selected?'aria-current="page"':''}>${v[0]}</a>`).join('')}</nav>
 <label class="pick">翻至<select aria-label="选择研究题目" onchange="location.hash=this.value">${menu.map(([i,v])=>`<option value="#archive/${tab}/${i}" ${+i===selected?'selected':''}>${v[0]}</option>`).join('')}</select></label></aside>
 <article class="reader"><nav class="tabs" aria-label="研究方法">${['问卷分布','交叉分析','Gephi 网络'].map((v,i)=>`<a href="#archive/${i}" ${tab===i?'aria-current="page"':''}>${v}</a>`).join('')}</nav>
 <div id="data">${tab===0?distribution(selected):tab===1?matrix(selected):network(selected)}</div>
 <div class="bridge"><h3>从问卷回到小丽的故事</h3>${tab===0?['她想再跑一趟车，也想看见孩子长大。家具店序章和物流订单让这两种愿望都留在故事里。','第一章，知道怀孕之后，小丽自己决定今天还去不去见客户。','在家庭日历里，接送和休息也要占用真实的时间。','第二章，小丽既想抱一抱儿子，也想坐下来歇一会儿。','在日历上排好接送、家务和休息，试试让更多人一起记住这些事。','第五章，把客户交出去以后，小丽还有做不完的家务。','小镇里的钓鱼、种花和画画，都是留给小丽自己的时间。','选择固定的家庭分工，看看它会如何改变小丽下周四的安排。','第六章，一句“下次再约”差点又推迟了小丽的计划。','第四章，老师的消息发给了小丽。关于女儿的教育，爸爸也能参与。','在第四章，家人愿不愿意停下来听一听，影响着这次谈话。','主动分担或认真倾听，都可以变成一把钥匙。'][Object.keys(topics).indexOf(String(selected))]:'游戏把问卷里的时间安排、家务分担和情绪支持写进了九次选择。结局规则是故事设定，不是对答卷的预测。'} <a href="#game" class="textlink">进入故事</a></div><footer>匿名问卷共 33 份 · 各图按该题或题组的有效回答计算　<button data-act="methods" class="textlink">方法与局限</button><details class="bases"><summary>查看本页的有效答卷基数</summary>${bases(tab,selected)}</details></footer>
 </article></section>`
 if(tab===2)drawNet(selected)
}
function bases(tab,id){
 if(tab===0)return `Q${id} 有效答卷 ${study.desc[id].base} 份。${id===9?'Q8 与 Q9 同时有效的答卷为 '+study.desc[8].base+' 份。':''}`
 if(tab===2)return `${nets[id][3]} 有效答卷 ${study.graphs[id].base} 份。工程文件中的边权为共同选择比例，单位为百分数。`
 const x=study.cross[id]
 return `两题同时有效 ${x.base} 份。各列分别计算。<br>${x.rows.map(([name],i)=>name+'　'+x.sizes[i]+' 份').join('<br>')}`
}
const meta=(info,t,p)=>`<div class="meta">${info}</div><h2>${t}</h2><p class="insight">${p}</p>`
function distribution(q){
 let d=study.desc[q],vals=d.vals.slice()
 if([5,8,9,10,14,15,16,17].includes(q))vals.sort((a,b)=>b[1]-a[1])
 const see=({8:[2,0,'查看困难之间的联系'],10:[2,1,'查看家庭事务之间的联系'],11:[1,0,'对照个人时间'],12:[1,2,'对照分工满意度'],13:[1,2,'对照自主时间'],14:[1,4,'对照社会期待'],15:[1,4,'对照推迟的计划'],16:[2,2,'对照遇到的困难'],17:[0,16,'看看她们期待的支持'],5:[0,14,'看看后来推迟的事'],7:[0,8,'看看成为母亲后的困难'],9:[0,8,'看看同时存在的困难']})[q]
 return meta('Q'+num(q)+'　'+d.kind,d.text,topics[q][1])+`<div class="chart">${vals.map(([label,v],i)=>`<div class="bar"><span>${q===13?(i+1)+' 分 · ':''}${label}</span><div><i style="width:${v}%"></i></div><b>${v}%</b></div>`).join('')}</div><small>按本题有效回答计算，取整显示。${[5,8,9,10,14,15,16,17].includes(q)?'同一人可以勾选多项，合计可能超过 100%。':'因四舍五入，合计可能不等于 100%。'}${q===13?'量表只标出了两端，中间三档是便于阅读的解释。':''}</small>
 <a class="textlink" href="#archive/${see[0]}/${see[1]}">${see[2]}</a>`
}
function matrix(id){
 let x=study.cross[id],a=analyses[id]
 return meta(`Q${x.q} × Q${x.r}`,a[1],a[2])+`<div class="axis">按“${a[3]}”分列，按“${a[4]}”分行。点选格子查看读法。</div>
 <div class="scrollgrid" tabindex="0"><table style="min-width:${118+x.rows.length*68}px" class="grid" aria-label="${a[0]}"><thead><tr><th scope="col">${a[4]}</th>${x.rows.map(([l])=>`<th scope="col">${l}</th>`).join('')}</tr></thead><tbody>
 ${x.labels.map((s,i)=>`<tr><th scope="row">${s}</th>${x.rows.map(([l,vs],j)=>`<td><button style="background:rgba(15,94,101,${.04+vs[i]*.0118});color:${vs[i]>49?'white':'#142d49'}" aria-label="${l}，${s}，${vs[i]}%" onclick="cell(this,${id},${j},${i})">${vs[i]}%</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <div class="readout" id="explain" aria-live="polite">每列的百分比都按该组内两道题均有效的受访者计算。颜色越深，占比越高。</div>
 <small>人数过少的组未列出。${id>2?'两题均为多选，组间可能重叠，组内比例之和可超过 100%。仅展示列出的选项。':'时间段按相邻区间合并，“不固定”单列。取整后各列合计可能不等于 100%。'}小组比例容易波动，只供探索。</small>`
}
function cell(el,id,j,i){
 let d=study.cross[id],a=analyses[id],r=d.rows[j]
 document.querySelectorAll('.grid button').forEach(b=>b.removeAttribute('aria-pressed'));el.setAttribute('aria-pressed','true')
 $('#explain').textContent=`在“${r[0]}”这一组中，${r[1][i]}% 的受访者${id>=3?"勾选了":a[4]+"为"}“${d.labels[i]}”。`
}
function network(k){
 let a=nets[k]
 return meta(a[3]+'　共同选择',a[1],a[2])+`<p class="axis">点选圆点或名称，查看与它一起被勾选的项目。圆越大，选择比例越高。橙线连接当前选项，线越粗，共同选择比例越高。</p><div id="net"></div>
 <small>${k===1?'蓝色表示日常执行，绿色表示规划与协调。这是本项目按任务内容所作的归类。':k===2?'蓝色表示遇到的困难，绿色表示希望的支持。这里只连接两题之间的选择。':'每个圆点代表一项具体困难。'} 选择比例以本网络对应题目均有效的答卷为分母。“同时选了”仅以选择当前项者为分母，各项可重叠。度中心性为相邻节点数除以网络其余节点数，加权度占比为该项相连边的权重之和占全图各节点加权度总和的比例。</small>
 <details class="geo" open><summary>Gephi 原图与下载</summary><a target="_blank" rel="noopener" href="network-${k+1}.svg"><img src="network-${k+1}.svg" alt="放大查看${a[0]}的 Gephi 布局图"></a><div class="exports">
 <a class="textlink" href="network-${k+1}.gephi" download>Gephi 工程</a>
 <a class="textlink" href="network-${k+1}.gexf" download>带坐标的 GEXF</a>
 <a class="textlink" href="network-${k+1}-nodes.csv" download>节点表</a>
 <a class="textlink" href="network-${k+1}-edges.csv" download>边表</a>
 <a class="textlink" href="network-${k+1}.svg" download>矢量图</a></div><small>在 Gephi 中用「文件 → 打开」选择下载的 .gephi 工程。在「预览」中点「刷新」查看中文标签。在「概览」中，底部的 T 可切换标签。点击上图可单独查看带字的矢量图。静态图由 Gephi Toolkit 0.11.4 从工程导出。上方交互图为方便点选重新排布，两图使用相同的节点和连线。</small></details>`
}
function drawNet(k,focus,restore=false){
 let {nodes,edges}=study.graphs[k], bi=k===2
 focus=focus??[802,1002,802][k]
 const byId=id=>nodes.find(x=>x.id===id),chosen=byId(focus)
 let adj=edges.filter(([a,b])=>a===focus||b===focus).map(([a,b,w])=>[byId(a===focus?b:a),w])
 adj.sort((a,b)=>b[1]-a[1])
 const H=bi?536:460,W=english?520:440,xy={}
 const split=nodes.findIndex(n=>n.id>=1600)
 const colY=(j,count)=>H/2+(j-(count-1)/2)*44
 nodes.forEach((n,i)=>{
 let a=i*2*Math.PI/nodes.length-Math.PI/2
 xy[n.id]=bi?[i<split?W*.32:W*.68,i<split?colY(i,split):colY(i-split,nodes.length-split)]:[W/2+146*Math.cos(a),H/2-9+174*Math.sin(a)]
 })
 const color=n=>(n.id>=1600 || (k===1 && [1005,1007,1008,1009,1010].includes(n.id)))?'#247458':'#275c8a'
 const line=([u,v,w])=>{let on=u===focus||v===focus
 return `<line x1="${xy[u][0]}" y1="${xy[u][1]}" x2="${xy[v][0]}" y2="${xy[v][1]}" stroke="${on?'#db6222':'#6083a6'}" stroke-opacity="${on?.83:bi?.09:.2}" stroke-width="${on?1+w*.53:.4+w*.13}"/>`}
 $('#net').innerHTML=`<div class="map ${bi?'two-columns':'ring'}" style="aspect-ratio:${W}/${H}"><svg aria-hidden="true" viewBox="0 0 ${W} ${H}">${edges.filter(e=>e[0]!==focus&&e[1]!==focus).map(line).join('')}${edges.filter(e=>e[0]===focus||e[1]===focus).map(line).join('')}</svg>${nodes.map(n=>{
 let [x,y]=xy[n.id],r=12+Math.sqrt(n.count)*5,on=n.id===focus
 return `<button class="node ${bi?x<W/2?'west':'east':''}" data-node="${n.id}" aria-label="${n.label}" aria-pressed="${on}" style="left:${x/W*100}%;top:${y/H*100}%;--node:${on?'#b34421':color(n)};--size:${r/W*100}cqw" onclick="drawNet(${k},${n.id},true)"><i></i><span>${n.name}</span></button>`
 }).join('')}</div>
 <section class="connections" aria-live="polite"><h3>${chosen.label}</h3><small>选择比例 ${(100*chosen.count/study.graphs[k].base).toFixed(1)}%<br>度中心性 ${chosen.dc.toFixed(1)}%<br>加权度占比 ${chosen.wc.toFixed(1)}%</small><b>选此项的受访者中，同时选了</b>
 ${adj.map(([n,w])=>`<button onclick="drawNet(${k},${n.id},true)" title="${n.label}">${n.name}<strong>${(100*w/chosen.count).toFixed(1)}%</strong></button>`).join('')||'没有共同选择'}</section>`
 if(restore)$(`[data-node="${focus}"]`).focus({preventScroll:true})
}
function methods(){
 modal('关于这本问卷手记',`<p>本项目使用《如果有一天，我成为了母亲》匿名问卷。样本来自自愿填写，规模有限，数字只描述参与者的回答，不能代表所有母亲。</p>
 <h3>哪些回答进入了图表？</h3><p>按发布版完整选项核对选择题。问卷分布选取 12 道题，职业与养育阶段用于交叉分析。空白、“不愿透露”、同时选择互斥项或超出限选数的回答，仅在涉及该题时剔除。Q10 的“目前较少承担家庭事务”允许与具体事务同时选择。Q16 和 Q17 最多选五项。网站不展示单份答卷和开放题原文。</p>
 <h3>怎样读百分比？</h3><p>单题以本题有效回答为分母。交叉分析以同组内两题均有效者为分母，时间段按图中区间合并。多选题每人每项只计一次。交叉分析仅列出占总样本 15% 以上的组。单题与交叉分析取整数，网络百分比保留一位小数。</p>
 <h3>关系网里的线代表什么？</h3><p>以具体选项为节点，排除“其他”、无明显困难或暂时不需要等非具体选项。两项被同一位受访者选中就连一条线，网页连线按共同选择次数绘制。工程、GEXF 与边表的权重为共同选择次数除以本网络有效答卷数，再乘 100，保留三位小数。同一张图内，线条粗细的排序一致。跨题网络只取两题均有效的回答。线表示共现，无法判断因果。</p><p>故事是基于亲身见闻的创作。图表依据问卷独立计算，游戏里的选择不会写入研究数据。</p>`)
}
