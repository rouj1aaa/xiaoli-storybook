const topics={
 5:['Early Aspirations','When they were younger, 72% wanted a career they loved and 66% wanted a happy relationship and marriage. Respondents could select both.',1],
 7:['Reproductive Decisions','Half of the valid responses gave the highest score. The question covers both whether and when to have children, so the scores cannot distinguish those decisions.',1],
 8:['Challenges of Motherhood','Lack of sleep and long-term fatigue ranked first, followed by less time for themselves and their interests. Explore how often the two were selected together.',5],
 9:['Joy and Growth','85% selected the joy of bonding with their children. Among valid responses to both questions, 57% selected both that joy and lack of sleep or long-term fatigue.',2],
 10:['Household Responsibilities','Shopping was the most common response. Some tasks are easy to overlook, such as remembering a medical appointment or noticing how a child is feeling.',3],
 11:['Time Spent on Unpaid Work','The most common answers were 1 to under 2 hours and 2 to under 4 hours per day. Some respondents said their hours vary, which makes a single daily average difficult to interpret.',5],
 12:['Time of Their Own','Four hours or more and variable were the most common answers. A variable amount of time could be short or long.',6],
 13:['Satisfaction With the Division of Labor','The same share chose neutral and very satisfied. The question asked how mothers felt about the arrangement at home.',3],
 14:['Plans Put on Hold','Social activities, travel, rest and sleep ranked high. The question grouped plans that were postponed and plans that were given up, so we cannot tell which were eventually realized.',6],
 15:['Social Expectations','The most common expectation was to balance work, family and appearance. Respondents reported which expectations they encountered.',4],
 16:['Support Mothers Want','Emotional understanding and support ranked first. Respondents could also choose opportunities for learning, socializing and career development.',4],
 17:['What Would Help Most?','55% chose family members doing chores without reminders. Taking responsibility for a task can spare someone the work of asking and following up.',8]
}
const analyses=[
 ['Unpaid Work and Personal Time','How much personal time is left after housework and care?','Of those doing at least 4 hours of unpaid work a day, half had under 2 hours of personal time. The share was 17% among those doing under 2 hours of unpaid work.','Daily housework and care','Personal time'],
 ['Employment and Unpaid Work','How much housework and care comes after paid work?','Nearly a third of respondents working full-time spent 2 to under 4 hours a day on chores and care. The survey has enough responses to compare only a few employment groups.','Employment status','Housework and care'],
 ['Satisfaction and Personal Time','Do mothers who are satisfied with the arrangement have more time of their own?','Daily personal time of 4 hours or more was reported by 25% of the neutral group, 71% of the satisfied group and 50% of the very satisfied group.','Satisfaction With the Division of Labor','Personal time'],
 ['Parenting Stage and Challenges','Which difficulties came up at different stages of parenting?','Low mood, unequal responsibilities, less personal time and pressure over schooling tied in the primary school group. The question asked about past difficulties, which may have occurred at other stages.','Current parenting stage','Challenges experienced'],
 ['Expectations and Trade-offs','What did mothers put on hold when facing social expectations?','Half of those who felt they were expected to balance work, family and appearance selected career advancement. Interviews could explore why they made these choices.','Expectations experienced','Plans Put on Hold']
]
const nets=[
 ['Overlapping Challenges','Which challenges occur together?','Long-term fatigue is connected to both physical strain and lost personal time. The two lines have the same weight.','Q8'],
 ['Visible and Invisible Work','Beyond shopping and cooking, who keeps track of family plans?','Shopping and organizing children’s education were often selected together. Everyday chores and the work of planning can fall to the same person.','Q10'],
 ['Challenges and Support','What support do mothers want when they are tired?','Fatigue has its strongest link to emotional support. This view compares support mothers want with difficulties they have experienced.','Q8 × Q16']
]
function archive(mode,id){
 let tab=[0,1,2].includes(+mode)?+mode:0
 let menu=tab===0?Object.entries(topics):Object.entries(tab===1?analyses:nets)
 let selected=menu.some(x=>x[0]===id)?+id:tab===0?5:0
 let art=tab===0?topics[selected][2]:tab===1?[5,1,3,4,6][selected]:[11,3,9][selected]
 app.innerHTML=`${header(true)}<section class="archive spread">
 <aside class="index"><h1>Hear Their Voices</h1><img class="indexart" src="media/${art}.webp" alt="">
 <nav aria-label="Survey topics">${menu.map(([i,v])=>`<a href="#archive/${tab}/${i}" ${+i===selected?'aria-current="page"':''}>${v[0]}</a>`).join('')}</nav>
 <label class="pick">Go to<select aria-label="Choose a topic" onchange="location.hash=this.value">${menu.map(([i,v])=>`<option value="#archive/${tab}/${i}" ${+i===selected?'selected':''}>${v[0]}</option>`).join('')}</select></label></aside>
 <article class="reader"><nav class="tabs" aria-label="Research views">${['Distributions','Cross-tabulations','Gephi Networks'].map((v,i)=>`<a href="#archive/${i}" ${tab===i?'aria-current="page"':''}>${v}</a>`).join('')}</nav>
 <div id="data">${tab===0?distribution(selected):tab===1?matrix(selected):network(selected)}</div>
 <div class="bridge"><h3>From the Survey to Xiaoli’s Story</h3>${tab===0?['Xiaoli wants to make another delivery and see her children grow up. Both wishes show up in her choices.','In Chapter 1, Xiaoli finds out she is pregnant and decides when to see her client.','The family calendar reserves time for pickup, chores and breaks.','In Chapter 2, Xiaoli wants to hold her son and sit down for a moment.','Plan pickup, chores and rest in the family calendar. Try sharing the work of remembering and organizing.','In Chapter 5, Xiaoli hands over her client list and still has a full evening of chores.','Fishing, gardening and drawing give Xiaoli time of her own.','Make a lasting arrangement and see what happens to Xiaoli’s plans next Thursday.','In Chapter 6, “Another time” almost puts off Xiaoli’s plans again.','In Chapter 4, the teacher messages Xiaoli. Their daughter’s father can take part too.','In Chapter 4, the conversation turns on whether everyone makes time to listen.','Taking on a task and listening closely can both earn a key.'][Object.keys(topics).indexOf(String(selected))]:'Nine choices explore time, household work and emotional support. The two endings follow fictional story rules.'} <a href="#game" class="textlink">Enter the story</a></div><footer>33 anonymous responses · Each chart uses valid responses to its question or question pair　<button data-act="methods" class="textlink">Methods and limitations</button><details class="bases"><summary>View the denominators for this page</summary>${bases(tab,selected)}</details></footer>
 </article></section>`
 if(tab===2)drawNet(selected)
}
function bases(tab,id){
 if(tab===0)return `Q${id} valid responses: ${study.desc[id].base}  responses. ${id===9?'Q8 and Q9 had  '+study.desc[8].base+'  responses.':''}`
 if(tab===2)return `${nets[id][3]} valid responses: ${study.graphs[id].base}  responses. The project uses percentages for edge weights.`
 const x=study.cross[id]
 return `Valid answers to both: ${x.base}  responses. Each column uses its own denominator.<br>${x.rows.map(([name],i)=>name+'　'+x.sizes[i]+'  responses').join('<br>')}`
}
const meta=(info,t,p)=>`<div class="meta">${info}</div><h2>${t}</h2><p class="insight">${p}</p>`
function distribution(q){
 let d=study.desc[q],vals=d.vals.slice()
 if([5,8,9,10,14,15,16,17].includes(q))vals.sort((a,b)=>b[1]-a[1])
 const see=({8:[2,0,'See which difficulties overlap'],10:[2,1,'See how tasks overlap'],11:[1,0,'Compare personal time'],12:[1,2,'Compare satisfaction with the division of labor'],13:[1,2,'Compare personal time'],14:[1,4,'Compare social expectations'],15:[1,4,'Compare postponed plans'],16:[2,2,'Compare difficulties'],17:[0,16,'See the support they want'],5:[0,14,'See what they put off'],7:[0,8,'See challenges after becoming a mother'],9:[0,8,'See which difficulties occurred alongside the benefits']})[q]
 return meta('Q'+num(q)+'　'+d.kind,d.text,topics[q][1])+`<div class="chart">${vals.map(([label,v],i)=>`<div class="bar"><span>${q===13?(i+1)+'  pt · ':''}${label}</span><div><i style="width:${v}%"></i></div><b>${v}%</b></div>`).join('')}</div><small>Percentages use valid answers and are rounded to whole numbers. ${[5,8,9,10,14,15,16,17].includes(q)?'Responses can include multiple choices, so totals may exceed 100%.':'Rounding may cause totals to differ from 100%.'} ${q===13?'Only the endpoints were labeled in the survey. Descriptions for the middle three points are for readability.':''}</small>
 <a class="textlink" href="#archive/${see[0]}/${see[1]}">${see[2]}</a>`
}
function matrix(id){
 let x=study.cross[id],a=analyses[id]
 return meta(`Q${x.q} × Q${x.r}`,a[1],a[2])+`<div class="axis">Columns: ${a[3]}. Rows: ${a[4]}. Select a cell to see how to read it.</div>
 <div class="scrollgrid" tabindex="0"><table style="min-width:${118+x.rows.length*68}px" class="grid" aria-label="${a[0]}"><thead><tr><th scope="col">${a[4]}</th>${x.rows.map(([l])=>`<th scope="col">${l}</th>`).join('')}</tr></thead><tbody>
 ${x.labels.map((s,i)=>`<tr><th scope="row">${s}</th>${x.rows.map(([l,vs],j)=>`<td><button style="background:rgba(15,94,101,${.04+vs[i]*.0118});color:${vs[i]>49?'white':'#142d49'}" aria-label="${l}，${s}，${vs[i]}%" onclick="cell(this,${id},${j},${i})">${vs[i]}%</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <div class="readout" id="explain" aria-live="polite">Each percentage uses valid answers to both questions within its column group. Darker cells show higher percentages.</div>
 <small>Groups with too few valid answers are omitted. ${id>2?'Both questions accept multiple answers. Groups can overlap and totals may exceed 100%. The table shows the listed options only.':'Neighboring time ranges are grouped. Variable time is shown separately. Rounding may cause totals to differ from 100%.'} Small-group percentages can vary widely. Treat them as exploratory.</small>`
}
function cell(el,id,j,i){
 let d=study.cross[id],a=analyses[id],r=d.rows[j]
 document.querySelectorAll('.grid button').forEach(b=>b.removeAttribute('aria-pressed'));el.setAttribute('aria-pressed','true')
 $('#explain').textContent=`In the group “${r[0]}”, ${r[1][i]}% of respondents ${id>=3?"selected":"reported"} “${d.labels[i]}”.`
}
function network(k){
 let a=nets[k]
 return meta(a[3]+'　Selected together',a[1],a[2])+`<p class="axis">Select a dot or label to explore the options chosen with it. Larger dots were selected more often. Thicker orange lines show more frequent joint selections.</p><div id="net"></div>
 <small>${k===1?'Blue shows everyday tasks. Green shows planning and coordination. These categories reflect how the project classified the tasks.':k===2?'Blue shows challenges. Green shows requested support. Lines connect options across the two questions.':'Each node represents one specific challenge.'} The selection rate uses responses valid for the network’s questions. The joint selections listed for a node use only respondents who chose that node. Choices can overlap. Degree centrality divides the number of neighboring nodes by the other nodes in the network. Weighted degree share divides the sum of weights connected to the node by the sum of all nodes’ weighted degrees.</small>
 <details class="geo" open><summary>Gephi Figure and Downloads</summary><a target="_blank" rel="noopener" href="en/network-${k+1}.svg"><img src="en/network-${k+1}.svg" alt="View the full Gephi figure for ${a[0]}"></a><div class="exports">
 <a class="textlink" href="en/network-${k+1}.gephi" download>Gephi Project</a>
 <a class="textlink" href="en/network-${k+1}.gexf" download>GEXF with Coordinates</a>
 <a class="textlink" href="en/network-${k+1}-nodes.csv" download>Node CSV</a>
 <a class="textlink" href="en/network-${k+1}-edges.csv" download>Edge CSV</a>
 <a class="textlink" href="en/network-${k+1}.svg" download>SVG Figure</a></div><small>Open the .gephi file with File → Open in Gephi. To see labels, use Preview → Refresh, or toggle labels with the bottom T in Overview. The figure opens at full size when clicked. It was exported from the project using Gephi Toolkit 0.11.4. The interactive view above rearranges the same nodes and edges.</small></details>`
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
 <section class="connections" aria-live="polite"><h3>${chosen.label}</h3><small>Selection rate ${(100*chosen.count/study.graphs[k].base).toFixed(1)}%<br>Degree centrality ${chosen.dc.toFixed(1)}%<br>Weighted degree share ${chosen.wc.toFixed(1)}%</small><b>Among respondents who chose this, also selected</b>
 ${adj.map(([n,w])=>`<button onclick="drawNet(${k},${n.id},true)" title="${n.label}">${n.name}<strong>${(100*w/chosen.count).toFixed(1)}%</strong></button>`).join('')||'No joint selections'}</section>`
 if(restore)$(`[data-node="${focus}"]`).focus({preventScroll:true})
}
function methods(){
 modal('About the Survey',`<p>If One Day I Became a Mother used anonymous, voluntary responses. The small sample describes the people who answered the survey.</p>
 <h3>Which Answers Were Included?</h3><p>We checked all options against the published questionnaire. The distributions cover 12 questions, with employment and parenting stage included in cross-tabulations. We excluded blanks, prefer not to answer, contradictory answers and answers over the stated limit from the analyses involving the affected question. In Q10, doing few household tasks could be chosen with specific tasks. Q16 and Q17 allowed at most five choices. The site displays aggregate results.</p>
 <h3>How Are Percentages Calculated?</h3><p>Each distribution uses valid responses to the question. Each cross-tab column uses valid answers to both questions in that group. Some adjacent time bands are grouped. Each option counts once per respondent. The tables show groups comprising at least 15% of the overall sample. Distributions and cross-tabulations are rounded to whole percentages. Networks use one decimal place.</p>
 <h3>What Do the Edges Mean?</h3><p>Nodes represent specific options. General answers such as other, no obvious difficulties and no extra needs are excluded. An edge means that at least one respondent chose both options. Edge thickness on the web uses joint selection counts. Project, GEXF and edge table weights use percentages of valid answers to the network’s questions, rounded to three decimals. Cross-question graphs require a valid response to both. Joint selection alone cannot establish causation.</p><p>The story draws on a family experience. All charts come from the survey. Game choices are separate from the analysis.</p>`)
}
