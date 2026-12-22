import './three-r160.min.js'
let world
export function mount(el,en,note,fallback,data){
 if(!world||world.renderer.getContext().isContextLost())world=createWorld()
 return world.start(el,en,note,fallback,data)
}
function createWorld(){
const T=THREE,R=new T.WebGLRenderer({antialias:true,alpha:true}),C=new T.PerspectiveCamera(39,1,.05,90),S=new T.Scene()
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
function resize(){C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();R.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(2600000/(innerWidth*innerHeight))));R.setSize(innerWidth,innerHeight)}
function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
const G=(p,...a)=>put(p,new T.Group(),...a),home=G(S),hero=G(S),body=G(hero),head=G(body,0,1.32,0),mats={},geo={},wood=0x74432f,dark=0x482925,cream=0xffe6bd,rose=0xca6553,leaf=0x588252,hair=0x452821,skin=0xffc49b,gold=0xf6b537,blue=0x76a39a
function mesh(p,g,c,...a){let o=put(p,new T.Mesh(g,mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.93})),...a);o.castShadow=o.receiveShadow=true;return o}
function B(p,c,x,y,z,w,h,d,r=.045){let k=[w,h,d,r],g=geo[k];if(!g){r=Math.min(r,w*.48,h*.48,d*.48);g=geo[k]=new T.BoxGeometry(w,h,d,4,4,4);let v=g.attributes.position,n=g.attributes.normal,l=new T.Vector3(w/2-r,h/2-r,d/2-r);for(let i=0;i<v.count;i++){let t=new T.Vector3().fromBufferAttribute(v,i),q=t.clone().clamp(l.clone().negate(),l),u=t.sub(q).normalize();q.addScaledVector(u,r);v.setXYZ(i,...q);n.setXYZ(i,...u)}}return mesh(p,g,c,x,y,z)}
let ball=new T.SphereGeometry(1,24,16),small=new T.SphereGeometry(1,9,7)
function E(p,c,x,y,z,w,h=w,d=w){let o=mesh(p,w<.09?small:ball,c,x,y,z);o.scale.set(w,h,d);return o}
function Y(p,c,x,y,z,a,b,h){return mesh(p,geo[[a,b,h,'y']]??=new T.CylinderGeometry(a,b,h,32),c,x,y,z)}
function ring(p,c,x,y,z,r,t){return mesh(p,geo[[r,t,"torus"]]??=new T.TorusGeometry(r,t,10,40),c,x,y,z)}
function flower(p,x,y,z,s,c){for(let j=0;j<5;j++)E(p,c,x+s*Math.sin(j*1.257),y+s*Math.cos(j*1.257),z,s*.75,s*.78,s*.44);E(p,gold,x,y,z+s*.42,s*.59)}
E(head,hair,0,.055,-.07,.482,.47,.43);E(head,skin,0,-.03,.041,.445,.408,.405)
E(head,hair,-.13,.48,-.13,.223,.197,.21);E(head,gold,-.14,.382,-.09,.216,.063,.19)
flower(head,-.294,.412,.062,.052,cream)
head.scale.setScalar(.85);head.position.y=1.335;let legs=[],arms=[],eyes=[]
for(let i of [-1,1]){
 E(head,skin,i*.435,-.08,0,.068,.092,.062)
 E(head,hair,i*.398,.081,.133,.073,.23,.115).rotation.z=i*.16
 E(head,hair,i*.206,.275,.247,.269,.128,.123).rotation.z=-i*.51
 let eye=E(head,dark,i*.169,-.054,.419,.039,.058,.026);eyes.push(eye);E(head,0xffffff,i*.158,-.036,.445,.011)
 ring(head,0x653d31,i*.165,-.047,.452,.146,.013)
 E(head,0xf18f7d,i*.26,-.156,.338,.064,.031,.023).rotation.y=i*.62
 let l=G(hero,i*.129,.49,0);legs.push(l);E(l,cream,0,-.231,0,.089,.211,.088);B(l,wood,0,-.397,.036,.207,.164,.313,.079);B(l,dark,0,-.46,.036,.21,.052,.316)
 let a=G(body,i*.228,.848,0);arms.push(a);a.rotation.z=i*.29;E(a,gold,0,-.143,0,.104,.216,.11);Y(a,0xe99a24,0,-.294,0,.087,.083,.068);E(a,skin,0,-.368,0,.075,.089,.078)
}
B(head,wood,0,-.035,.454,.055,.018,.02);mesh(head,new T.TorusGeometry(.044,.009,8,16,2.5),dark,0,-.166,.426).rotation.z=3.46
let skirt=G(body,0,.62,0);Y(skirt,rose,0,-.109,0,.213,.356,.35);Y(skirt,cream,0,-.286,0,.36,.36,.023)
for(let j=0;j<26;j++){let a=j*2.4,y=-.24+j%3*.097,r=.249-y*.41,f=G(skirt,r*Math.sin(a),y,r*Math.cos(a));f.rotation.y=a;f.rotation.x=-.38;flower(f,0,0,0,.017,cream)}
E(body,gold,0,.778,0,.265,.253,.212)
for(let i=-6;i<=6;i++)E(body,0xffc548,i*.034,.762,.204*Math.sqrt(1-(i/7.6)**2),.012,.128,.011)
for(let i of [-1,1])E(body,cream,i*.077,.918,.153,.088,.051,.042)
const walls=[]
function block(p,x,z,w,d){walls.push([x,z,w/2+.31,d/2+.31])}
function plant(p,x,y,z,s=1){let a=G(p,x,y,z);a.scale.setScalar(s);Y(a,0xbf6543,0,.18,0,.236,.165,.36);Y(a,0xe29362,0,.34,0,.256,.256,.078);for(let j=-2;j<=2;j++){E(a,leaf,j*.09,.51,0,.077,.223,.083).rotation.z=-j*.48;flower(a,j*.114,.8-Math.abs(j)*.078,.058,.066,[cream,rose,gold][Math.abs(j)])}}
function windowAt(p,x,y,z){B(p,wood,x,y,z,1.72,1.69,.16);B(p,0xb6deda,x,y,z+.082,1.49,1.45,.04);B(p,wood,x,y,z+.133,.075,1.53,.07);B(p,wood,x,y+.19,z+.133,1.51,.082,.07);B(p,wood,x,y-.85,z,1.94,.13,.46)}
let seed=73,rand=()=> (seed=seed*16807%2147483647)/2147483647
for(let j=-8;j<=8;j++)for(let i=-2;i<=2;i++)B(home,[0xc28556,0xb8794d,0xd39762][(j+9)%3],i*2.83+j%2*.8,-.066,j*.52,2.82,.14,.515,.015)
B(home,cream,0,2.4,-4.2,12,4.8,.24)
for(let i=-11;i<=11;i++){B(home,0xf1cfaa,i*.5,2.5,-4.07,.095,4.6,.02);for(let j=0;j<5;j++){let x=i*.5,y=1.43+j*.72+i%2*.23;flower(home,x,y,-4.04,.054,rose);E(home,leaf,x+.064,y-.11,-4.04,.068,.031,.016).rotation.z=.6}}
for(let i of [-1,1]){B(home,wood,i*5.8,2.4,0,.25,4.8,8.6);B(home,wood,i*5.55,2.4,-4,.29,4.8,.32)}
for(let i=-19;i<=19;i++)B(home,wood,i*.3,.55,-4,.295,1.1,.16)
B(home,dark,0,1.11,-3.93,12,.12,.2);windowAt(home,3.49,2.48,-3.92)
for(let i of [-1,1])for(let j=0;j<4;j++)E(home,0xe7a26f,3.49+i*(.81+j*.102),2.43,-3.68,.102,1.21,.12)
for(let i=-3;i<=3;i++)for(let j=0;j<6;j++)if(Math.abs(i)>1||j>3)B(home,[0xa94932,0xba6041,0xc47753][(i+j+6)%3],i*.38,.149+j*.301,-3.51,.372,.294,.91)
B(home,dark,0,.63,-3.58,1.28,1.25,.29);B(home,wood,0,1.87,-3.48,3.02,.2,1.19)
for(let i=-2;i<=2;i++)E(home,0xff932c,i*.173,.35,-3.2,.133,.26+rand()*.24,.13)
mats[0xff932c].emissive.setHex(0xff6000);put(home,new T.PointLight(0xff9236,5,5),0,.73,-2.79);plant(home,.88,1.97,-3.44,.81);block(home,0,-3.53,2.9,1.1)
let clock=G(home,-4.48,0,-3.48);B(clock,wood,0,1.66,0,1.26,3.32,.73);B(clock,dark,0,1.13,.37,.86,1.83,.08);B(clock,gold,0,1.35,.44,.047,1.33,.05);E(clock,gold,0,.75,.45,.206,.206,.05);E(clock,cream,0,2.66,.39,.48,.48,.07);ring(clock,gold,0,2.66,.45,.47,.033);B(clock,dark,0,2.81,.48,.035,.32,.03);B(clock,dark,.115,2.66,.48,.24,.045,.03);block(home,-4.48,-3.48,1.3,.8)
for(let [r,c] of [[2.7,rose],[2.51,cream],[2.39,0xca795f],[2.24,0xedb190]])E(home,c,0,.014+(2.7-r)*.042,.65,r,.011,r*.71)
let sofa=G(home,-3.42,0,-.17);sofa.rotation.y=1.26;block(home,-3.42,-.17,1.76,3.46)
B(sofa,wood,0,.32,0,3.37,.39,1.33,.15);B(sofa,0xb75841,0,.92,-.54,3.36,1.32,.5,.24)
for(let i of [-1,1]){B(sofa,0xdf8863,i*.69,.62,.05,1.36,.36,1.22,.16);B(sofa,wood,i*1.54,.76,0,.34,.72,1.46,.16);let q=G(sofa,i*.91,1.09,-.14);q.rotation.z=i*.24;B(q,cream,0,0,0,.74,.73,.27,.134);flower(q,0,0,.15,.13,rose)}
let table=G(home,-.97,0,.18);Y(table,wood,0,.413,0,.119,.23,.82);Y(table,wood,0,.8,0,.94,.92,.139);plant(table,0,.87,0,.7);block(home,-.97,.18,1.65,1.65)
B(home,wood,3.65,.63,-3.21,3.1,1.26,1.05);block(home,3.65,-3.21,3.1,1.05)
for(let i of [-1,1])for(let j=0;j<3;j++){B(home,0xa55f3c,3.65+i*.746,.24+j*.39,-2.66,1.42,.34,.1);E(home,gold,3.65+i*.746,.24+j*.39,-2.56,.063)}
plant(home,2.59,1.26,-3.12);Y(home,wood,4.53,1.77,-3.12,.047,.091,1);Y(home,0xffd889,4.53,2.26,-3.12,.27,.53,.65);put(home,new T.PointLight(0xffbf68,6,5),4.53,2.01,-2.8)
let sun=put(S,new T.DirectionalLight(0xffe3b4,2.36),5,10,6);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:40});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.018;put(S,new T.HemisphereLight(0xfff6ec,0xffd4b4,1.66))
function batch(group){
 group.updateMatrixWorld(true)
 const bins=new Map()
 group.traverseVisible(o=>{
  if(!o.isMesh)return
  const id=o.geometry.uuid+o.material.uuid
  if(!bins.has(id))bins.set(id,[])
  bins.get(id).push(o)
 })
 for(const parts of bins.values()){
  if(parts.length<3)continue
  const obj=new T.InstancedMesh(parts[0].geometry,parts[0].material,parts.length)
  parts.forEach((part,i)=>{obj.setMatrixAt(i,part.matrixWorld);part.removeFromParent()})
  obj.castShadow=obj.receiveShadow=true
  group.add(obj)
 }
}
batch(home)

let follow=true,avenue
function buildStreet(destinations){
 const all=G(S),fronts=[]
 S.fog=new T.Fog(0xffe9cb,14,32)
 const colors=[0x536e84,0x8f4250,0x5d857f,0xb14d38,0x617f9f,0xbb794b,0xc66a53,0x92624a,blue,rose,0xc36283,0x70914e,0x96664d,0x558e77,0x69809c,0x996585,0xca7040,0x4f927c,0xd48745]
 const shades=[cream,0xffdcb1,0xc0dbcb,0xf5c9b8,0xffebb8,0xdaceb6]
 B(all,0x9cb968,0,-.21,0,160,.36,60)
 B(all,0x68afbc,0,-.051,8.2,147,.063,6.2)
 for(let j=-62;j<=62;j++){
  B(all,wood,j,.29,4.82,.144,.67,.14)
  B(all,0xc08752,j,.536,4.82,1.02,.112,.128)
  E(all,cream,j+.3,-.009,6+Math.sin(j*.79)*.53,.353,.017,.061)
 }
 batch(all)
 for(const [i,d] of destinations.entries()){
  const p=G(all),r=colors[i],c=shades[(i*5+3)%6]
  const outdoor=['garden','fish','w3','w5','w6'].includes(d.id)
  const y=-3.72
  for(let row=-5;row<=6;row++)for(let col=-3;col<=3;col++){
   if(row<0&&Math.abs(col)>1||row===6&&Math.abs(col)===2)continue
   B(p,[0xedceab,0xdebd97,0xf4d6af,0xe7cca8][(row+col+12)%4],col*6.4/7,.012,row*.71,.898,.077,.698,.033)
  }
  if(!outdoor){
   B(p,d.id==='house'?cream:c,0,1.757,y-1.48,6.21,3.52,3)
   for(const side of [-1,1]){
    B(p,wood,side*2.947,1.672,y+.09,.187,3.34,.163)
    windowAt(p,side*1.931,1.62,y+.103)
    B(p,r,side*1.94,.728,y+.227,1.716,.287,.486)
    for(let j=-2;j<=2;j++){
     E(p,leaf,side*1.94+j*.32,.935,y+.407,.202,.143,.15)
     flower(p,side*1.94+j*.32,1.045+Math.sin(j)*.043,y+.534,.083,[cream,rose,gold][(j+i+3)%3])
    }
   }
   B(p,wood,0,1.322,y+.07,1.826,2.655,.26)
   B(p,0x553529,0,1.245,y+.216,1.516,2.472,.056)
   for(let j=0;j<7;j++){
    B(p,r,0,3.29+j*.212,y+.442-j*.417,6.42,.192,.557,.083).rotation.x=.47
    if(j===0)for(let a=-9;a<=9;a++)B(p,r,a*.335,3.198,y+.551,.328,.161,.28,.071)
   }
   B(p,wood,0,3.077,y+.281,6.381,.174,.35)
   B(p,wood,2.192,4,y-1.42,.44,1.521,.45)
   if(i%3!==0||d.id==='bake')for(let k=-5;k<=5;k++){
    B(p,k%2?cream:r,k*.42,2.957,y+.543,.427,.116,1.054,.048).rotation.x=.337
    E(p,k%2?cream:r,k*.42,2.716,y+1.019,.213,.153,.077)
   }
   if(d.id==='books'||d.id==='store'||d.id==='studio'||d.id==='office'){
    for(let k=0;k<5;k++)B(p,d.id==='office'?0xbc8450:colors[(k+i)%colors.length],-2.47+k*.257,.436,-2.91,.228,.704+Math.sin(k)*.122,.35)
   }
  }else{
   B(p,d.id==='fish'||d.id==='w3'?0x76b8c2:0x88b664,0,-.037,-6,6.35,.066,5)
   for(let side of [-1,1]){
    B(p,wood,side*1.09,1.547,y,.242,3.11,.255)
    for(let j=0;j<5;j++)B(p,cream,side*(1.47+j*.35),.538,y,.142,1.113,.121)
    for(let j=0;j<2;j++)B(p,r,side*2.143,.368+j*.43,y+.093,2.04,.133,.137)
    E(p,leaf,side*2.383,.608,y-.65,.874,.72,.834)
    Y(p,wood,side*2.223,1.451,y-1.626,.153,.265,2.9)
    E(p,i%2?0xe7947f:leaf,side*2.223,2.902,y-1.626,1.29,1.48,1.256)
   }
   B(p,r,0,3.051,y,2.962,.33,.631,.119)
   for(let k=-4;k<=4;k++)flower(p,k*.296,2.947,y+.371,.098,k%2?gold:cream)
   for(let k=0;k<5;k++)B(p,wood,0,.036,y-k*.36,1.882,.084,.341)
  }
  for(let j of [-1,1]){
   Y(p,wood,j*1.096,2.05,-3.15,.053,.053,.3)
   E(p,0xffce72,j*1.096,1.833,-3.141,.124,.206,.124)
   B(p,dark,j*1.096,2.053,-3.145,.24,.079,.237)
   B(p,wood,j*2.104,.19,-2.193,1.921,.355,1.342)
   for(let a=-2;a<=2;a++)for(let k=0;k<2;k++){
    const x=j*2.104+a*.33,z=-2.494+k*.556
    E(p,leaf,x,.416,z,.294,.342,.31)
    flower(p,x,.748+.079*Math.cos(a*i),z+.216,.116,[rose,cream,gold,0xf39c9b][(k+a+6+i)%4])
   }
  }
  B(p,0xe8b98b,0,.088,-3.1,1.986,.153,.72)
  if(i%2){
   Y(p,wood,-2.93,.372,3.97,.135,.184,.762)
   Y(p,dark,-2.93,.779,3.97,.218,.215,.095)
   Y(p,0xffd17d,-2.93,.933,3.97,.163,.146,.244)
   Y(p,wood,-2.93,1.124,3.97,.047,.269,.168)
   E(p,gold,-2.93,1.236,3.97,.063)
  }
  for(let j=-2;j<=2;j++){E(p,leaf,j*.4,.171,4.51,.392,.291,.36);flower(p,j*.409,.488,4.416,.083,j%2?cream:rose)}
  // Batch in local space before moving this storefront.
  const parent=p.parent;p.removeFromParent();batch(p);parent.add(p)
  let pivot
  if(!outdoor){
   pivot=G(p,-.751,0,-3.415)
   for(let k=0;k<7;k++)B(pivot,d.id==='house'?0x537e6d:r,.105+k*.214,1.264,0,.212,2.446,.137,.038)
   E(pivot,gold,1.27,1.124,.114,.073)
   E(pivot,0xffe5af,.749,1.867,.084,.307,.307,.033)
   ring(pivot,wood,.749,1.867,.124,.314,.04)
   if(d.id==='books'||d.id==='store')B(pivot,cream,.75,.672,.091,.903,.054,.053)
  }
  p.position.x=d.x
  fronts.push({p,pivot,x:d.x})
 }
 return {root:all,update(x,z,dt){
  sun.position.set(x+5,10,6);sun.target.position.x=x
  for(const f of fronts){
   f.p.visible=Math.abs(f.x-x)<17
   if(f.pivot){
    const angle=Math.abs(f.x-x)<1.18&&z< -1.85?1.39:0
    f.pivot.rotation.y+=(angle-f.pivot.rotation.y)*(1-Math.exp(-9*dt))
   }
  }
 }}
}
function start(el,en,note,fallback,data){
 const {id,street}=data,streetMode=!id,house=id==='house',tr=(a,b)=>en?b:a
 const ctl=new AbortController(),listen=(target,name,fn)=>target.addEventListener(name,fn,{signal:ctl.signal})
 const canvas=R.domElement,cam=el.querySelector('#camera'),door=el.querySelector('#door'),stick=el.querySelector('.stick'),tags=el.querySelector('.targets'),progress=el.querySelector('.route-progress')
 el.querySelector('.lane-stage').replaceChildren(canvas)
 let ctx,scene=S,theme=id,cast=[],fixed=[],bounds=[-4.55,4.55,-2.91,3.96],height=.063
 if(streetMode){
  if(!avenue){S.add(sun.target);avenue=buildStreet(street)}
  bounds=[-60.45,60.45,-3.08,4.25]
  for(const [i,d] of street.entries()){
   for(const side of [-1,1])fixed.push([d.x+side*2.104,-2.232,1.269,1.13])
   if(i%2)fixed.push([d.x-2.93,3.97,.49,.53])
  }
 }else if(house){
  bounds=[-5.13,5.13,-3.35,3.62];fixed=walls.map(v=>v.slice())
  sun.position.set(5,10,6);sun.target.position.x=0
 }else{
  const wish=/^w\d$/.test(id)
  ctx=makeSet(wish?'wish':id,{...data,id:wish?Number(id[1]):id,explore:true})
  ;({scene,theme,cast}=ctx)
  if(['fish','travel'].includes(theme)){bounds=[-5.8,5.8,-.91,4.48];height=.083}
  if(theme==='sunset'){bounds=[-5.34,5.34,-.37,4.73];height=.142}
  if(['glass','garden'].includes(theme)){bounds=[-4.82,4.82,theme==='glass'?-1.1:-3.29,4.85];height=-.022}
  fixed=ctx.obstacles
 }
 if(avenue)avenue.root.visible=streetMode
 home.visible=house
 S.background=new T.Color(house?0xedcba8:0xffedcd)
 let heroModel=original.clone()
 dress(heroModel,data.look,data.hat);scene.add(heroModel)
 const torso=heroModel.children[0],face=torso.children[0],feet=heroModel.children.slice(1),hands=torso.children.slice(1,3),hem=torso.children[3]
 const crowd=G(scene),visitors=[],targets=[]
 const people=data.inhabitants(id,cast)
 if(streetMode)for(let d of street)targets.push({type:'door',x:d.x,z:-2.97,top:2.39,label:d.label,range:1.56,d})
 function spot(type,x,z,top,label,range,extra){targets.push({type,x,z,top,label,range,...extra})}
 for(let person of people){
  const a=actor(crowd,person.role,person.x,person.z)
  a.position.y=height
  const v={a,person,x:person.x,z:person.z}
  visitors.push(v);spot('talk',person.x,person.z,2.073*a.scale.x,person.name,1.78,{v})
 }
 for(let [x,z,label,code] of data.objects)spot('item',x,z,1.17,label,1.57,{code})
 const exitZ=bounds[3]-.18
 if(!streetMode){
  B(crowd,0x976249,0,height+.013,exitZ,1.963,.05,.65)
  for(const dx of [-.81,.81])B(crowd,0xf6d395,dx,height+.046,exitZ,.065,.025,.63)
  spot('out',0,exitZ,.22,tr('出门','Exit'),.91,{code:'exit'})
 }
 const p=heroModel.position
 const spawn=street.find(s=>s.id===data.initial)
 const valid=(x,z)=>x>=bounds[0]&&x<=bounds[1]&&z>=bounds[2]&&z<=bounds[3]&&!fixed.some(([a,b,w,h])=>Math.abs(x-a)<w&&Math.abs(z-b)<h)&&!visitors.some(v=>Math.hypot(v.x-x,v.z-z)<.72)
 let yaw=0,phase=0,walk=0,keys={},dx=0,dz=0,drag,near,raf,last=performance.now(),route=[],intent,turn=null,settle=0,leaving=false,elapsed=0
 const saved=data.restore
 if(saved&&valid(saved.x,saved.z)){p.set(saved.x,height,saved.z);yaw=saved.yaw}
 else if(streetMode)p.set(spawn?.x||0,height,spawn?-1.48:.65)
 else p.set(0,height,Math.min(2.57,exitZ-1.23))
 if(!valid(p.x,p.z))p.set(0,height,3)
 const mark=ring(crowd,0xffe9a7,0,height+.028,0,.229,.034);mark.rotation.x=-Math.PI/2;mark.visible=false
 // A small navigation grid routes around furniture and people. Nearest reachable cell wins.
 const step=.22
 function pathTo(x,z){
  const nx=Math.ceil((bounds[1]-bounds[0])/step)+1,nz=Math.ceil((bounds[3]-bounds[2])/step)+1
  const seen=new Int32Array(nx*nz).fill(-2),blocked=new Int8Array(nx*nz)
  const originX=p.x-Math.floor((p.x-bounds[0])/step)*step,originZ=p.z-Math.floor((p.z-bounds[2])/step)*step
  const sx=Math.round((p.x-originX)/step),sz=Math.round((p.z-originZ)/step)
  const root=sz*nx+sx,q=[root];seen[root]=-1
  function open(a,b){if(a<0||b<0||a>=nx||b>=nz)return false
   let k=b*nx+a
   if(!blocked[k])blocked[k]=valid(originX+a*step,originZ+b*step)?1:-1
   return blocked[k]>0
  }
  let winner=root,best=Infinity
  for(let j=0;j<q.length;j++){
   let k=q[j],a=k%nx,b=Math.floor(k/nx),dist=Math.hypot(originX+a*step-x,originZ+b*step-z)
   if(dist<best){winner=k;best=dist;if(dist<.142)break}
   const sign=x>originX+a*step?1:-1
   for(let [u,v] of [[sign,0],[0,1],[0,-1],[-sign,0],[sign,1],[sign,-1],[-sign,1],[-sign,-1]]){
    let i=(b+v)*nx+a+u
    if(seen[i]!==-2||!open(a+u,b+v)||(u&&v&&(!open(a+u,b)||!open(a,b+v))))continue
    seen[i]=k;q.push(i)
   }
  }
  const path=[]
  for(let k=winner;k!==root;k=seen[k])path.push({x:originX+(k%nx)*step,z:originZ+Math.floor(k/nx)*step})
  path.reverse()
  return path.filter((v,i)=>{const a=path[i-1]||p,b=path[i+1];return !b||Math.abs(2*v.x-a.x-b.x)+Math.abs(2*v.z-a.z-b.z)>.0001})
 }
 function cancel(){
  intent=null;route=[];turn=null;mark.visible=false;progress.hidden=true
 }
 function resetInput(){keys={};dx=dz=0;drag=null;stick.hidden=true}
 function reach(t){return Math.hypot(p.x-t.x,p.z-t.z)<=t.range&&(t.type!=='door'||Math.abs(t.x-p.x)<1.08)}
 function activate(t){
  if(!t||leaving||note.open||!reach(t))return
  cancel();resetInput();turn=t
  if(t.type==='door'){data.enter(t.d.id)}
  else if(t.type==='talk'){t.v.a.rotation.y=Math.atan2(p.x-t.x,p.z-t.z);data.interact(t.v.person)}
  else if(t.type==='out')data.exit(t.next)
  else data.use(t.code)
 }
 function guide(t){
  if(!t||leaving||note.open)return
  cancel();resetInput()
  if(reach(t))return activate(t)
  const destination=t.type==='door'?t.z+.032:t.type==='talk'?t.z+.965:t.z
  navigate(t.x,destination,t)
 }
 function navigate(x,z,t){
  cancel()
  route=pathTo(x,z);intent=t
  if(route.length){
   if(t){progress.querySelector('span').textContent=tr('走向','Walking to ')+t.label;progress.hidden=false}
   let end=route.at(-1);mark.position.set(end.x,height+.04,end.z);mark.visible=true
  }else if(t){cancel();if(reach(t))activate(t)}
 }
 function faceTarget(a,b,v){return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*v}
 function placeLabel(t){
  const b=document.createElement('button')
  b.className='float-tag '+t.type
  b.textContent=t.label
  if(t.d?.locked){b.classList.add('locked');b.textContent+=' · '+t.d.price}
  b.onclick=()=>guide(t);b.hidden=true;tags.append(b);t.button=b
 }
 targets.forEach(placeLabel)
 function toggle(){follow=!follow;cameraLabel()}
 function cameraLabel(){cam.textContent=follow?tr('斜俯视','Overhead'):tr('跟随','Follow')}
 function interact(){if(near)activate(near)}
 listen(cam,'click',toggle);listen(door,'click',interact);listen(el.querySelector('#cancel-route'),'click',cancel)
 if(id)listen(el.querySelector('#outside'),'click',()=>guide(targets.find(t=>t.type==='out')))
 listen(window,'keydown',e=>{
  if(note.open||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault()
  if(/^(Key[WASD]|Arrow)/.test(e.code))cancel()
  keys[e.code]=1
  if(!e.repeat){
   if(e.code==='KeyE'||e.code==='Space')interact()
   if(e.code==='KeyC')toggle()
   if(e.code==='Escape')cancel()
  }
 })
 listen(window,'keyup',e=>keys[e.code]=0)
 const exhibits=[]
 scene.traverse(o=>{if(o.userData.exhibit!=null)exhibits.push(o)})
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),-height)
 function groundTap(e){
  const r=canvas.getBoundingClientRect()
  ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},C)
  for(let t of targets)if(t.v&&ray.intersectObject(t.v.a,true).length)return guide(t)
  const artwork=ray.intersectObjects(exhibits,false)[0]
  if(artwork)return data.use('print'+artwork.object.userData.exhibit)
  if(streetMode){
   const hit=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,0,1),3.45),new T.Vector3())
   if(hit&&hit.y>.04&&hit.y<3.64){
    const target=targets.find(t=>Math.abs(t.x-hit.x)<2.93)
    if(target)return guide(target)
   }
  }
  const v=ray.ray.intersectPlane(plane,new T.Vector3())
  if(v&&!streetMode){
   const obj=targets.find(t=>t.type==='item'&&Math.hypot(v.x-t.x,v.z-t.z)<.59)
   if(obj)return guide(obj)
  }
  if(v)navigate(v.x,v.z)
 }
 listen(canvas,'pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  cancel();canvas.setPointerCapture(e.pointerId)
  drag=[e.clientX,e.clientY];stick.style.left=e.clientX+'px';stick.style.top=e.clientY+'px'
 })
 listen(canvas,'pointermove',e=>{
  if(!drag||!e.isPrimary)return
  let x=e.clientX-drag[0],z=e.clientY-drag[1]
  if(!drag[2]&&Math.hypot(x,z)<8)return
  drag[2]=true;stick.hidden=false;dx=x/48;dz=z/48
  let f=31/Math.max(1,Math.hypot(dx,dz))
  stick.firstElementChild.style.transform='translate('+dx*f+'px,'+dz*f+'px)'
 })
 listen(canvas,'pointerup',e=>{if(e.isPrimary&&drag){if(!drag[2])groundTap(e);resetInput()}})
 for(let ev of ['pointercancel','lostpointercapture'])listen(canvas,ev,resetInput)
 listen(window,'blur',()=>{resetInput();cancel()});listen(window,'resize',resize);listen(canvas,'webglcontextlost',fallback)
 const pressed=(a,b)=>+(keys['Key'+a]||keys['Arrow'+b]||0)
 const project=new T.Vector3()
 function labels(){
   let best,dist=Infinity
   for(const t of targets){
    let a=Math.hypot(t.x-p.x,t.z-p.z)
    if(reach(t)&&a<dist){best=t;dist=a}
    const b=t.button
    if(a>16){b.hidden=true;continue}
    project.set(t.x,t.top,t.z).project(C)
    const xx=(1+project.x)*.5*innerWidth,yy=(1-project.y)*.5*innerHeight
    b.hidden=project.z>1||project.z< -1||xx<18||xx>innerWidth-18||yy>innerHeight-55||yy<12
    if(!b.hidden){
     const gap=innerWidth>=700&&yy<255?Math.min(210,innerWidth*.24):55
     b.style.left=Math.min(innerWidth-55,Math.max(gap,xx))+'px'
     b.style.top=Math.max(innerWidth<690?151:110,yy)+'px'
    }
   }
   if(best!==near){
    near?.button.classList.remove('nearby');near=best
    door.hidden=!near||near.type==='out'
    if(near){near.button.classList.add('nearby');door.textContent=near.type==='talk'?tr('和'+near.label+'说话','Talk to '+near.label):near.type==='door'?tr('进入','Enter ')+near.label:near.label}
   }
 }
 function frame(now){
  if(now>last&&now-last<15){raf=requestAnimationFrame(frame);return}
  const dt=Math.max(0,Math.min(.065,(now-last)/1000));last=now;elapsed+=dt
  if(note.open){resetInput();if(route.length)cancel()}
  let x=dx+pressed('D','Right')-pressed('A','Left'),z=dz+pressed('S','Down')-pressed('W','Up')
  let n=Math.hypot(x,z),auto=route.length>0,speed=(keys.ShiftLeft||keys.ShiftRight)?5.45:3.21
  if(auto){
   x=route[0].x-p.x;z=route[0].z-p.z;n=Math.hypot(x,z);speed=Math.min((streetMode?6.19:3.52),n/Math.max(dt,.00001))
  }
  let moving=false
  if(!note.open&&(auto||n>.1)){
   turn=null
   const amount=dt*speed/(auto?Math.max(n,.00001):Math.max(n,1)),u=x*amount,v=z*amount
   const ox=p.x,oz=p.z
   if(valid(p.x+u,p.z+v)){p.x+=u;p.z+=v}
   else if(valid(p.x+u,p.z))p.x+=u
   else if(valid(p.x,p.z+v))p.z+=v
   moving=Math.hypot(p.x-ox,p.z-oz)>.0001
   if(moving)yaw=faceTarget(yaw,Math.atan2(x,z),1-Math.exp(-15*dt))
   if(auto){
    if(Math.hypot(route[0].x-p.x,route[0].z-p.z)<.024)route.shift()
    if(!moving&&n>.05){settle+=dt;if(settle>.22)cancel()}else settle=0
    if(intent&&reach(intent)&&(intent.type==='door'?p.z< -2.58:intent.type==='out'?p.z>exitZ-.54:Math.hypot(intent.x-p.x,intent.z-p.z)<1.29))activate(intent)
    else if(!route.length){let target=intent;cancel();if(target&&reach(target))activate(target)}
   }else if(streetMode&&z<-.15&&p.z< -2.832){
    const entrance=targets.find(t=>reach(t)&&Math.abs(t.x-p.x)<.76)
    if(entrance)activate(entrance)
   }else if(!streetMode&&z>.1&&p.z>exitZ-.065&&Math.abs(p.x)<.868)activate(targets.at(-1))
  }
  if(turn)yaw=faceTarget(yaw,Math.atan2(turn.x-p.x,turn.z-p.z),1-Math.exp(-13*dt))
  heroModel.rotation.y=yaw;walk+=((moving?1:0)-walk)*(1-Math.exp(-14*dt));phase+=dt*(speed>4?14:10.7)*walk
  let f=Math.sin(phase)*walk
  feet.forEach((l,i)=>{let swing=i?f:-f;l.rotation.x=swing*.597;l.position.y=.49+Math.max(0,-Math.cos(phase)*(i?1:-1))*.072*walk;hands[i].rotation.x=-swing*.54})
  torso.position.y=.042*Math.abs(f)+.008*Math.sin(elapsed*3);torso.rotation.z=f*.04;face.rotation.z=-f*.058;hem.rotation.y=.119*f
  for(const e of face.children)if(e.isMesh&&e.position.z===.419)e.scale.y=elapsed%4.12>4?.008:.058
  visitors.forEach(({a,x,z},i)=>{
   const v=elapsed*2.24+i*1.3,b=a.children[0],h=b.children[0],close=Math.hypot(x-p.x,z-p.z)<2.46
   a.rotation.y=faceTarget(a.rotation.y,close?Math.atan2(p.x-x,p.z-z):.21*Math.sin(v*.44),1-Math.exp(-7*dt))
   b.position.y=.014*Math.sin(v);h.rotation.z=.066*Math.sin(v*.7);h.rotation.x=note.open?.09*Math.sin(v*1.8):0
   b.children[1].rotation.z=-.29-(close&&!note.open?.99*Math.max(0,Math.sin(v*1.5)):0)
   for(const o of h.children)if(o.isMesh&&o.position.z===.419)o.scale.y=(elapsed+i*.54)%4.53>4.4?.008:.058
  })
  if(streetMode)avenue.update(p.x,p.z,dt)
  ctx?.moves.forEach(fn=>fn(elapsed))
  const exhibitRoom=theme==='gallery'||theme==='record'
  const k=Math.max(exhibitRoom?1.26:1,Math.min(1.65,(exhibitRoom?1.27:.78)/C.aspect)),h=streetMode?(follow?4.81:9.57):follow?3.96:7.68,d=streetMode?(follow?9.42:9.81):follow?6.43:7.32
  const cx=p.x+(follow?0:Math.min(1.29,bounds[1]-p.x))
  C.position.set(cx,h*k,p.z+d*k);C.lookAt(p.x,streetMode?1.33:exhibitRoom?1.94:1.011,p.z);C.updateMatrixWorld()
  labels();R.render(scene,C);raf=requestAnimationFrame(frame)
 }
 cameraLabel();resize();frame(last)
 return {guide:id=>guide(streetMode?targets.find(t=>t.d?.id===id):{...targets.at(-1),next:id}),
 leave(){leaving=true;cancelAnimationFrame(raf);ctl.abort();resetInput();cancel();heroModel.removeFromParent();crowd.removeFromParent();ctx?.dispose();canvas.remove();return {id,x:p.x,z:p.z,yaw}}}
}


// The cast shares Xiaoli's proportions and joint pivots, with individual hair, clothes and props.
const outfits=[[gold,rose],[0xdde8ee,0x4680ae],[0xc9dfa2,0x4e865f],[0xffebbe,0x9d85ba],[0x63789e,0x383c66],[0xf6a09a,blue],[0xffc9a2,0xb32d3b],[0x92d5db,0x326595],[0xffe69d,0xe98332]]
function material(c){return mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.93})}
const original=hero.clone();hero.removeFromParent()
// The body, arms and legs keep their original animation pivots.
function tailor(a,i,npc){
 const b=a.children[0],s=b.children[3],arms=b.children.slice(1,3),legs=a.children.slice(1)
 const white=0xfff6e2,navy=0x243e60,denim=0x426f99,moss=0x467560,pink=0xe78995,red=0xad3042
 function tint(o,c){o.material=material(c)}
 function band(parent,c,y,rt,rb,h,depth=.82){
  const v=Y(parent,c,0,y,0,rt,rb,h);v.scale.z=depth;return v
 }
 function bow(parent,x,y,z,c,r=.065){
  for(const j of [-1,1])E(parent,c,x+j*r*.86,y,z,r,r*.72,r*.45).rotation.z=j*.32
  E(parent,gold,x,y,z+.028,r*.44)
 }
 function frock(c,hi,lo,rt,rb,trim,pleat=0){
  const shape=band(s,c,(hi+lo)/2-.62,rt,rb,hi-lo)
  if(pleat){
   const key='folds'+[hi,lo,rt,rb,pleat]
   if(!geo[key]){
    const g=new T.CylinderGeometry(rt,rb,hi-lo,96,4),v=g.attributes.position
    for(let k=0;k<v.count;k++){
     let x=v.getX(k),z=v.getZ(k),f=1+pleat*Math.cos(16*Math.atan2(z,x))*(.66-v.getY(k)/(hi-lo))
     v.setXYZ(k,x*f,v.getY(k),z*f)
    }
    g.computeVertexNormals();geo[key]=g
   }
   shape.geometry=geo[key]
  }
  if(trim)band(s,trim,lo-.62,rb*.995,rb+.005,.026)
 }
 function strap(x,y,z,c,w,h,tilt=0){B(b,c,x,y,z,w,h,.036,.015).rotation.z=tilt}
 function shoes(shoe,sole,boots=false){
  for(const l of legs){tint(l.children[1],shoe);tint(l.children[2],sole)
   if(boots){band(l,shoe,-.277,.116,.105,.192,1.02);band(l,sole,-.19,.122,.12,.036,1)}
   else B(l,sole,0,-.35,.14,.114,.023,.066,.01)
  }
 }
 function pants(c,short=false){
  band(b,c,.512,.232,.243,.15)
  for(const l of legs){
   band(l,c,short?-.048:-.134,.129,.115,short?.198:.376,1.08)
   band(l,white,short?-.137:-.292,.119,.12,.03,1.1)
  }
 }
 function shirt(c,cuff=c,short=false){
  tint(b.children[4],c)
  for(const arm of arms){
   tint(arm.children[0],c);tint(arm.children[1],cuff)
   if(short){
    arm.children[0].scale.set(.116,.135,.122);arm.children[0].position.y=-.074
    arm.children[1].position.y=-.178
    E(arm,skin,0,-.274,0,.077,.144,.079)
   }
  }
 }
 function bib(c){
  for(const j of [-1,1]){
   strap(.114*j,.833,.192,c,.055,.247,-j*.28)
   E(b,gold,.103*j,.788,.235,.022)
   B(b,c,.112*j,.814,-.177,.053,.237,.04).rotation.z=j*.24
  }
  B(b,c,0,.681,.167,.298,.236,.114,.043)
  B(b,c,0,.681,-.166,.298,.236,.103,.044)
 }
 if(!i&&!npc)return
 for(let o of b.children.slice(5,20))o.visible=false
 s.clear()
 if(npc==='grower'){
  shirt(0xee9778,0xffe8bc,true);pants(0x834831)
  band(b,0xf3bc62,.608,.25,.269,.057)
  B(b,0xffdc9f,0,.512,.201,.407,.189,.092,.042)
  flower(b,.077,.512,.264,.037,rose)
  shoes(0x714124,0x442718,true);return
 }
 if(npc){
  const ci=outfits[i][1]
  frock(ci,.662,.326,.23,.327,cream)
  for(let k=0;k<3;k++)E(b,cream,0,.864-k*.082,.213,.019)
  if(npc==='baker'){
   bib(white)
   B(b,cream,0,.479,.235,.35,.225,.096,.045)
   flower(b,0,.496,.29,.042,gold)
  }
  return
 }
 if(i===1){
  // Denim bib overalls
  shirt(white,denim,true);pants(denim);bib(denim)
  B(b,navy,0,.675,.233,.174,.114,.024,.012);flower(b,0,.693,.256,.035,white)
  for(let j of [-1,1])B(b,denim,j*.224,.435,0,.095,.148,.17,.032)
  shoes(red,white)
 }else if(i===2){
  // Botanical smock, apron and rubber boots
  shirt(0xf1e6b5,moss);frock(0x325c4e,.659,.286,.247,.385,0xdcac59)
  bib(0x6b9658);band(b,wood,.624,.271,.283,.048)
  B(b,0x759852,0,.474,.218,.433,.264,.151,.067)
  B(b,0x315f4c,0,.469,.302,.229,.129,.035)
  for(let j of [-1,1])E(b,0xffd067,j*.034,.481,.327,.025,.049,.012).rotation.z=-j*.67
  bow(b,0,.63,-.245,0xe5b269,.087);shoes(0xa66531,0x512e22,true)
 }else if(i===3){
  // Oversized hooded sweatshirt, shorts and trainers
  shirt(0xa496db,white);pants(0x534d82,true)
  E(b,0xaba2e5,0,.712,0,.306,.267,.257)
  E(b,0x8a78c5,0,.872,-.202,.293,.18,.147)
  band(b,0x8471b9,.52,.274,.27,.075)
  B(b,0x9284cf,0,.638,.22,.287,.126,.063)
  for(let j of [-1,1])strap(j*.058,.802,.248,white,.014,.15,j*.1)
  for(let l of legs)band(l,0xb09bdb,-.203,.095,.095,.037,1)
  shoes(white,0x7565b5)
 }else if(i===4){
  shirt(0x282650,0xd9bc73,true)
  frock(0x302752,.69,.16,.222,.45,gold)
  frock(0x564483,.673,.34,.247,.403,0xd8b56c)
  band(b,gold,.663,.248,.255,.05)
  for(let j=0;j<14;j++){let t=j*6.283/14;E(s,0xffe8a8,Math.cos(t)*.374,-.221,Math.sin(t)*.308,.017,.031,.017)}
  E(b,cream,0,.882,.201,.035);bow(b,0,.652,-.22,0xc5a0df,.122);shoes(gold,wood)
 }else if(i===5){
  shirt(0xf6ede0,navy)
  for(let k=0;k<4;k++)band(b,navy,.7+k*.058,.269-Math.pow(k-1.35,2)*.009,.269-Math.pow(k-1.35,2)*.009,.024)
  pants(0x725448);bib(0xc77646);frock(0xbd6a3d,.651,.375,.253,.312,null)
  B(b,0xf4c080,0,.521,.233,.332,.18,.069)
  for(let j of [-1,0,1]){strap(j*.078,.639,.264,wood,.018,.16,j*.14);E(b,[blue,rose,gold][j+1],j*.064,.731,.266,.024,.045,.022)}
  shoes(0x663d30,0x352526)
 }else if(i===6){
  shirt(red,0x642234);frock(red,.823,.312,.247,.355,0x771b32)
  for(let j of [-1,1]){
   strap(j*.105,.823,.211,0xf6d6a9,.104,.226,-j*.53)
   for(let k=0;k<3;k++)E(b,gold,j*.092,.725-k*.122,.217+k*.026,.026)
  }
  band(b,0x542630,.597,.306,.309,.045)
  B(b,gold,0,.597,.262,.099,.069,.033)
  shoes(0x492636,0x231628,true)
 }else if(i===7){
  shirt(white,navy,true);frock(navy,.645,.342,.225,.352,null,.079)
  band(b,navy,.657,.253,.252,.043)
  for(let j of [-1,1])strap(j*.094,.846,.19,navy,.095,.266,-j*.7)
  B(b,navy,0,.827,-.192,.355,.242,.065)
  bow(b,0,.765,.237,red,.073)
  for(const l of legs)for(let k=0;k<2;k++)band(l,navy,-.191-k*.049,.091,.092,.019,1)
  shoes(navy,white)
 }else{
  shirt(0xf6ad3b,white,true)
  frock(0xf39935,.815,.219,.232,.408,white)
  for(let k=0;k<3;k++)frock([0xffc454,0xff873e,0xe96244][k],.591-.112*k,.45-.112*k,.31+.038*k,.386+.038*k,white,.035)
  for(let j of [-1,1])E(b,white,j*.1,.85,.18,.116,.054,.052).rotation.z=j*.46
  flower(b,-.121,.673,.23,.055,white);shoes(0xfa9253,cream)
 }
}

function dress(actor,idx,hat,npc=null){
 const top=actor.children[0],face=top.children[0],sk=top.children[3],pal=outfits[idx]||outfits[0]
 function tint(o,c){o.material=material(c)}
 top.traverse(o=>{
  if(o.material===mats[gold]&&o.parent!==face&&o.parent?.parent!==sk)tint(o,pal[0])
  if(o.material===mats[0xffc548]||o.material===mats[0xe99a24])tint(o,idx?pal[0]:o.material.color.getHex())
 })
 if(sk)sk.children[0].material=material(pal[1])
 tailor(actor,idx,npc)
 if(hat===5){for(let j of [-1,1])E(face,rose,.295+.073*j,.33,.24,.096,.068,.055);E(face,gold,.295,.33,.28,.04)}
 if(hat===6)for(let j of [-1,1]){E(face,gold,j*.424,-.132,.1,.023);E(face,0xfff5dd,j*.432,-.181,.112,.038)}
 if(hat===7){B(top,wood,.219,.535,.22,.27,.2,.12,.052);B(top,dark,0,.76,.217,.035,.58,.039).rotation.z=.76;E(top,gold,.219,.54,.293,.027)}
 if(hat===8)for(let leg of actor.children.slice(1)){tint(leg.children[1],0x945ca5);flower(leg,0,-.36,.19,.027,gold)}
}
function actor(p,role,x,z,look=0,hat=0){
 let a=original.clone(),b=a.children[0],h=b.children[0],sk=b.children[3],size=1
 let boy=['dad','son','baby','grandpa','driver','pianist'].includes(role),child=['son','girl','baby'].includes(role)
 const colors={dad:4,son:1,girl:5,baby:8,baker:6,grower:2,reader:3,friend:7,grandpa:2,grandma:3,teacher:4,driver:7,pianist:4,client:5}
 dress(a,role==='xl'?look:colors[role]??2,role==='xl'?hat:0,role==='xl'?null:role)
 if(role!=='xl'){
  let hc=role.startsWith('grand')?0x95857b:({baker:0x963e24,grower:0x50281c,reader:0x28222c,friend:0x593c33,girl:0x643328})[role]||0x38272a
  h.traverse(o=>{if(o.material===mats[hair])o.material=material(hc)})
  if(!['grandpa','reader','son','teacher'].includes(role))h.children.forEach(o=>{if(o.geometry?.type==='TorusGeometry'&&o.geometry.parameters.arc>5||o.isMesh&&o.position.z===.454)o.visible=false})
  if(!['grandma','teacher'].includes(role))for(let i=2;i<10;i++)h.children[i].visible=false
  if(boy){
   sk.visible=false
   B(b,0x3d4c62,0,.527,0,.425,.185,.314,.075)
   for(let l of a.children.slice(1))l.children[0].material=material(0x424f63)
   for(let j=-2;j<=2;j++)E(h,hc,j*.14,.328-Math.abs(j)*.035,.206,.178,.134,.151).rotation.z=.31
   if(role==='grandpa')for(let j of [-1,1])E(h,hc,j*.069,-.133,.418,.085,.03,.024).rotation.z=-j*.26
   if(role==='dad')for(let i=0;i<3;i++)E(b,cream,0,.842-.091*i,.22,.019)
  }else{
   for(let j of [-1,1]){
    E(h,hc,j*.392,-.029,-.052,.145,.31,.234)
    if(role==='girl'){E(h,hc,j*.493,.094,-.09,.155,.169,.154);flower(h,j*.463,.152,.071,.046,rose)}
   }
   if(role==='reader'||role==='friend')E(h,hc,0,-.162,-.201,.474,.32,.259)
  }
  if(role==='baker'){Y(h,cream,0,.488,0,.36,.337,.201);for(let j=-1;j<=1;j++)E(h,cream,j*.2,.603,0,.21,.179,.273);B(b,cream,0,.638,.2,.32,.38,.071,.048)}
  if(role==='grower'||role==='client'){Y(h,0xe8b65c,0,.373,0,.629,.64,.067);E(h,0xebbb72,0,.407,0,.38,.226,.381);Y(h,rose,0,.459,0,.366,.39,.064);flower(h,-.29,.454,.276,.06,cream)}
  if(role==='driver'){E(h,blue,0,.352,0,.45,.217,.453);E(h,blue,0,.316,.35,.387,.041,.283)}
  if(child){size=role==='son'?.808:role==='girl'?.691:.515;h.scale.multiplyScalar(1.09)}
  if(role==='dad')size=1.06
 }
 p.add(a);a.position.set(x,.045,z);a.scale.setScalar(size);return a
}
// A thumbnail must never change the size or pixels of the visible canvas.
let preview
function previewRenderer(w,h){
 if(!preview||preview.getContext().isContextLost()){
  preview=new T.WebGLRenderer({antialias:true,alpha:true})
  preview.shadowMap.enabled=true;preview.shadowMap.type=T.PCFSoftShadowMap
 }
 if(preview.domElement.width!==w||preview.domElement.height!==h)preview.setSize(w,h,false)
 return preview
}
const thumbs=new Map()
function portrait(i,hat){
 let k=i+'-'+hat
 if(thumbs.has(k))return thumbs.get(k)
 const s=new T.Scene(),c=new T.PerspectiveCamera(34,1,.05,24)
 actor(s,'xl',0,0,i,hat);put(s,new T.HemisphereLight(0xffffff,0xffd8b7,2.1));put(s,new T.DirectionalLight(0xfff0ce,2),3,5,5)
 c.position.set(.25,1.5,3.52);c.lookAt(0,1,0)
 const target=previewRenderer(240,240)
 target.render(s,c)
 const url=target.domElement.toDataURL();thumbs.set(k,url);return url
}
const prints=new Map()
function framed(set,id,x,y,z,w){
 const p=G(set,x,y,z)
 B(p,0x553122,0,0,0,w+.23,w+.23,.127)
 B(p,0xd49d4e,0,0,.067,w+.163,w+.163,.055)
 B(p,cream,0,0,.099,w+.121,w+.121,.028)
 if(!prints.has(id)){
  const map=new T.TextureLoader().load(id===4?'media/faye.jpg':'media/gallery.jpg')
  map.colorSpace=T.SRGBColorSpace
  if(id!==4){map.repeat.set(.493,.493);map.offset.set(.0035+.5*(id%2),.0035+.5*(1-Math.floor(id/2)))}
  prints.set(id,new T.MeshBasicMaterial({map}))
 }
 const face=put(p,new T.Mesh(geo.print??=new T.PlaneGeometry(1,1),prints.get(id)),0,0,.119)
 face.scale.set(w,w,1);face.userData.exhibit=id
 B(p,0xe4b066,0,-w/2-.226,.024,.586,.118,.058)
}
function makeSet(kind,data){
 const chapterNo=kind.startsWith('chapter')?Number(kind.slice(7)):-1
 const d=kind==='wish'?data.id:-1
 const theme=['cinema','record','gallery','sunset','concert','travel','glass','atelier'][d]||
 ['office','nursery','school','dinner','kitchen','cafe','depot','calendar','letter','together','late'][chapterNo]||kind
 const scene=new T.Scene(),set=G(scene),motion=G(scene),actors=[],moves=[]
 const outdoor=['fish','garden','sunset','travel','glass','cover','wishes'].includes(theme)
 const evening=['late','cinema','concert','sunset','record','letter'].includes(theme)
 let light=put(scene,new T.DirectionalLight(evening?0xffc698:0xffe6bc,evening?1.75:2.33),4,8,4)
 light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.normalBias=.018;Object.assign(light.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:32})
 put(scene,new T.HemisphereLight(evening?0xf9dcf4:0xfff5e7,0xffdbb4,evening?1.23:1.73))
 scene.background=new T.Color(evening?0xf8a086:outdoor?0xb4e2e9:0xf5d7b5)
 const box=(c,x,y,z,w,h,l,r)=>B(set,c,x,y,z,w,h,l,r)
 const orb=(c,x,y,z,w,h,l)=>E(set,c,x,y,z,w,h,l)
 const vase=(x,y,z,s)=>plant(set,x,y,z,s)
 const palette=[0x517e86,0xcb654b,0xefaf49,0x99ad67,0x86484b,cream]
 function art(x,y,z,w,seed=0){
  const p=G(set,x,y,z);p.scale.setScalar(w)
  B(p,wood,0,0,0,1,.86,.086);B(p,cream,0,0,.05,.91,.78,.035);B(p,seed%2?0x97beba:0xffd599,0,0,.078,.8,.65,.027)
  E(p,seed%2?cream:rose,-.167,.129,.102,.104,.104,.016)
  for(let j=0;j<3;j++)E(p,palette[(j+seed)%5],(j-1)*.191,-.16+j*.016,.112+j*.021,.202,.143+j*.021,.018)
  for(let j=-1;j<=1;j++)flower(p,j*.22,-.189+j*.04,.18,.038,cream)
 }
 const obstacles=[]
 function obstacle(x,z,w,d){obstacles.push([x,z,w/2+.30,d/2+.30])}
 function counter(x,z,w=2.3,height=.9,c=wood){
  obstacle(x,z,w,1.04)
  for(let j of [-1,1])for(let k of [-1,1])box(c,x+j*(w/2-.142),height/2,z+k*.34,.126,height,.127)
  box(c,x,height,z,w,.13,1.04,.057)
 }
 function cup(x,y,z,c=cream){Y(set,c,x,y+.109,z,.118,.094,.21);Y(set,dark,x,y+.213,z,.097,.096,.01);ring(set,c,x+.126,y+.12,z,.06,.019)}
 function stack(x,y,z,n){for(let i=0;i<n;i++){box(palette[i%6],x,y+i*.094+.035,z,.59,.086,.388).rotation.y=i*.15}}
 function library(x,n=3){
  box(wood,x,1.56,-2.98,1.98,3.16,.442)
  for(let k=0;k<n;k++){
   let y=.49+k*.79;box(0xb67c4b,x,y,-2.65,2.02,.112,.47)
   for(let j=0;j<10;j++){let h=.32+rand()*.308;box(palette[(k+j)%6],x-.826+j*.181,y+.064+h/2,-2.61,.165,h,.321);box(cream,x-.826+j*.181,y+.158,-2.44,.14,.028,.018)}
  }
  vase(x-.32,3.15,-2.92,.71)
 }
 function cake(x,y,z,r,c){Y(set,cream,x,y,z,r*1.18,r*1.08,.052);Y(set,0xe9a863,x,y+.147,z,r,r,.25);Y(set,cream,x,y+.268,z,r*1.01,r,.09);for(let i=0;i<8;i++)orb(c,x+r*.76*Math.cos(i*.785),y+.356,z+r*.76*Math.sin(i*.785),.068,.09,.064)}
 function bench(x,z,c,w=2){
  obstacle(x,z,w,.94)
  box(wood,x,.24,z,w,.293,.89,.11);box(c,x,.465,z,w,.238,.894,.1);box(c,x,.784,z-.375,w,.89,.247,.118)
  for(let j of [-1,1])box(c,x+j*(w/2-.072),.603,z,.229,.475,.93,.111)
 }
 function tree(x,z,c=leaf){Y(set,wood,x,1.146,z,.132,.263,2.34);for(let j=-1;j<=1;j++)orb(c,x+j*.73,2.67-.489*Math.abs(j),z,1.006,1.125,.966);for(let j=-2;j<=2;j++)flower(set,x+j*.45,2.52+Math.sin(j),z+.924,.102,cream)}
 function boat(x,z){const p=G(motion,x,.162,z);B(p,wood,0,0,0,1.49,.247,.418,.121);Y(p,wood,0,.62,0,.029,.029,1.23);B(p,cream,.255,.771,0,.475,.816,.06).rotation.z=.122;B(p,rose,-.194,.64,0,.302,.55,.05);moves.push(t=>{p.position.x=x+Math.sin(t*.27)*1.36;p.rotation.z=.05*Math.sin(t*2)})}
 if(outdoor){
  scene.fog=new T.Fog(scene.background,11,30)
  const sea=['fish','sunset','travel'].includes(theme)
  box(sea?0x77bfc3:0x99b867,0,-.22,-2,55,.36,44)
  for(let i=-8;i<=8;i++)orb(i%2?0x86aaa0:0x789782,i*2.86,.44,-11-rand()*3,3.91,1.78+rand()*2.29,3.33)
  if(sea){
   let sky=theme==='sunset'
   if(sky){scene.background.setHex(0xf49970);let disk=orb(0xffdc81,1.16,2.32,-6,1.44,1.44,.11);disk.material=material(0xffda7e);disk.material.emissive.setHex(0xffa349);moves.push(t=>disk.position.y=2.18+.29*Math.cos(t*.28))}
   for(let j=0;j<65;j++){let wave=E(motion,sky?0xffce90:0xd3f4df,rand()*20-10,.004,-1.26-rand()*9,.1+rand()*.52,.016,.054);moves.push(t=>wave.scale.x=.3+.17*Math.sin(t*1.6+j))}
   boat(2.48,-4.16)
   if(sky){
    orb(0xf5cf96,0,-.187,2.11,14,.332,3.4)
    for(let j=0;j<34;j++)orb(j%2?cream:rose,rand()*9-4.5,.144,rand()*3-.84,.064,.051,.096)
   }else{
    for(let j=0;j<18;j++)box(j%2?0xbf8659:0xb87a4a,0,0,j*.382-1.32,14,.149,.37)
    for(let j=-4;j<=4;j++){Y(set,wood,j*1.77,.22,-1.34,.113,.143,.811);Y(set,cream,j*1.77,.48,-1.34,.127,.134,.098)}
   }
   if(theme==='fish'){
    tree(-3.4,-1.3);B(motion,wood,.9,1.3,.32,.055,2.55,.055).rotation.z=-1.07
    let float=E(motion,rose,1.923,.187,-2.08,.108,.18,.108);moves.push(t=>float.position.y=.131+.082*Math.sin(t*3))
    B(motion,cream,1.98,1.054,-.87,.013,.016,3.12).rotation.x=-.647
    Y(set,blue,-1,.31,.36,.335,.249,.55)
   }
   if(theme==='travel'){
    const train=G(motion,0,0,-3.15)
    for(let i=-1;i<2;i++){
     B(train,0x497c76,i*5.1,1.19,0,5.02,2.02,1.49,.18);B(train,cream,i*5.1,2.21,0,5.06,.24,1.59,.118)
     for(let j=-2;j<=2;j++)B(train,0xb4e1df,i*5.1+j*.89,1.47,.762,.722,.74,.092,.045)
     B(train,gold,i*5.1,.79,.774,4.96,.085,.05)
    }
    moves.push(t=>train.position.x=3.1*Math.sin(t*.34));box(0xb15637,.85,.44,.12,.67,.83,.39,.128);box(dark,.85,.886,.12,.286,.093,.14)
   }
  }else if(theme==='cover'||theme==='wishes'){
   for(let j=-9;j<11;j++)for(let k=-1;k<=1;k++)box([0xe5cda9,0xf0dcbb,0xd9be9f][(j+12)%3],k*.94,.006,j*.63,.922,.07,.601)
   for(let side of [-1,1]){
    const p=G(set,side*3.94,0,-3.22);p.rotation.y=-side*.23
    B(p,side<0?0xf6c880:cream,0,1.418,0,4.1,2.87,2.89);B(p,wood,0,1.084,1.48,1.21,2.174,.18);windowAt(p,-side*1.32,1.51,1.54)
    for(let k=-1;k<=1;k+=2)B(p,side<0?rose:blue,0,3.33,k*.863,4.63,.263,2.31,.115).rotation.x=k*.56
    tree(side*2.44,-5.98,side>0?0xdf8c81:0x76a458)
    for(let j=0;j<24;j++){let x=side*(1.54+rand()*2.24),z=rand()*3-1.062;orb(j%2?leaf:0x8ab561,x,.21,z,.437,.292,.419);flower(set,x,.48+rand()*.17,z+.174,.091,palette[j%6])}
   }
  }else{
   for(let j=-4;j<=4;j++){tree(j*2.62,-5.43,j%2?leaf:0x91ab59)}
   for(let j of [-1,1])for(let k=0;k<5;k++){box(wood,j*2.29,.242,1.9-k*1.1,2.18,.51,.92);for(let l=-1;l<=1;l++)vase(j*2.29+l*.58,.45,1.9-k*1.1,.79+rand()*.49)}
   if(theme==='glass'){
    for(let j=-4;j<=4;j++){box(blue,j*1.15,2.01,-3.64,.096,4.02,.097);box(cream,j*1.15,4,-.42,.082,.091,6.7)}
    for(let j=0;j<4;j++)box(blue,0,1+j,-3.64,10,.083,.096)
    for(let j=-3;j<=3;j++)vase(j*.62,0,-1.72,1.21)
   }else if(data.seed!=null)vase(.66,.03,.5,.5+data.seed*.31)
  }
  for(let j=0;j<16;j++){let petal=E(motion,cream,0,0,0,.044,.022,.069);moves.push(t=>{petal.position.set(Math.sin(t*.51+j)*3,4-(j*.74+t*.28)%4,-.48+Math.cos(j)*1.74);petal.rotation.z=t+j})}
 }else{
  const wall=evening?0x70546b:['books','school','studio','shop','office'].includes(theme)?0x9cc1af:0xf0cca2
  for(let j=-8;j<=17;j++)box([0xc18356,0xc99161,0xd29c72][(j+9)%3],0,-.07,j*.526,34,.144,.518)
  box(wall,0,3.24,-3.81,34,6.5,.2);box(wood,0,.528,-3.65,34,1.07,.19);box(dark,0,1.08,-3.53,34,.096,.16)
  for(let j=-9;j<=9;j++){box(wood,j*2.55,2.8,-3.64,.106,5.66,.12);if(Math.abs(j)>=2)windowAt(set,j*2.55+1.17,2.17,-3.42)}
  for(let j of [-1,1]){vase(j*3.54,0,-1.15,1.38);if(!['gallery','record'].includes(theme))art(j*3.77,2.16,-3.49,1.49,j+2)}
  orb(evening?0x994454:0xda815e,0,.016,.019,2.97,.018,1.67);orb(cream,0,.028,.019,2.83,.016,1.56);orb(evening?0x8d4052:0x97b9a0,0,.04,.019,2.74,.014,1.49)
  put(scene,new T.PointLight(0xffbb68,5,6),-1.9,2.92,-2)
  for(let j of [-1,1]){const lift=theme==="gallery"||theme==="record"?.99:0;Y(set,wood,j*1.928,4.34+lift,-2.44,.024,.024,2.54);Y(set,0xffcd75,j*1.928,3.12+lift,-2.44,.113,.396,.373);orb(0xffeaa6,j*1.928,2.96+lift,-2.44,.128)}
  if(['office','depot'].includes(theme)){
   windowAt(set,1.28,2.19,-3.48);counter(.77,-1.53,2.71);stack(.26,.967,-1.52,3);cup(1.81,.973,-1.51)
   for(let j=0;j<7;j++){let x=-2.41+j%2*.879,y=.389+Math.floor(j/2)*.777;box(0xd2985d,x,y,-2.12,.86,.76,.91);box(cream,x,y,-1.658,.131,.73,.018);box(cream,x+.227,y,-1.65,.225,.133,.019)}
   art(-.61,2.127,-3.59,1.2)
   if(theme==='depot'){box(0xb34435,1.29,.41,.491,1.27,.66,.604,.1);box(cream,1.935,.34,.491,.56,.56,.61);for(let j of [1,1.94])orb(dark,j,.181,.794,.192,.19,.08)}
  }else if(['bake','kitchen','dinner','cafe'].includes(theme)){
   windowAt(set,0,2.26,-3.49);counter(0,-2.37,6.72,1.01);box(0xbb8056,0,.496,-2.39,6.55,.972,.97)
   for(let j=-3;j<=3;j++){box(0xe7b978,j*.902,.52,-1.882,.838,.789,.117);orb(wood,j*.902,.751,-1.792,.064)}
   for(let j of [-2,-1,1,2])cup(j,1.08,-2.11,palette[j+2])
   if(theme==='bake'||theme==='kitchen'){box(0x4b5051,0,.55,-1.79,1.31,1,.17);box(0x382e28,0,.48,-1.694,1.116,.54,.081);box(cream,0,.875,-1.61,1.1,.077,.085)}
   vase(-2.81,1.082,-2.23,.94);counter(1.12,.042,1.43,.74)
   if(theme==='bake'||theme==='cafe')cake(1.105,.82,.18,.32,[rose,gold,0x5b507b,0xffde58][data.recipe||0])
   else {cup(.91,.819,.08,rose);cup(1.41,.819,.08,blue)}
  }else if(['books','school','letter'].includes(theme)){
   library(-1.986,4);library(1.997,4);windowAt(set,0,2.31,-3.49)
   counter(1.425,.018,1.516,.69);stack(1.77,.76,.029,3);box(cream,1.055,.802,.141,.542,.024,.424).rotation.y=.245
   if(theme==='school'){box(wood,0,1.96,-2.41,2.36,1.667,.16);box(0x31594b,0,1.96,-2.31,2.222,1.529,.092);for(let j=0;j<4;j++)box(cream,-.22,2.408-j*.273,-2.245,1.49-j*.13,.033,.027)}
  }else if(['studio','atelier','gallery','actions'].includes(theme)){
   if(theme==='gallery'){
    for(let i=0;i<4;i++)framed(set,i,(i-1.5)*2.19,2.39,-3.38,1.81)
   }else for(let i=-1;i<=1;i++)art(i*2.42,2.2,-3.51,1.91,2+i)
   if(theme!=='gallery'){for(let j of [-1,1])box(wood,1.17+j*.392,1.172,-.763,.093,2.51,.096).rotation.z=j*.221
    art(1.16,1.63,-.652,1.503,4);counter(-1.902,-.734,1.71,.84);for(let j=0;j<5;j++)cup(-2.531+j*.32,.905,-.716,palette[j])
   }else{for(let j of [-1,1]){Y(set,cream,j*1.968,.507,-.612,.422,.433,1.019);ring(set,gold,j*1.968,1.419,-.612,.371,.121)}}
  }else if(theme==='shop'){
   box(wood,0,2.57,-2.32,6.12,.088,.085)
   for(let i=-4;i<=4;i++){
    let p=G(set,i*.666,0,-2.32);Y(p,wood,0,2.4,0,.017,.017,.361)
    let outfit=original.clone();dress(outfit,i+4,0)
    outfit.children[0].children[0].visible=false
    for(const arm of outfit.children[0].children.slice(1,3))arm.children[2].visible=false
    for(const leg of outfit.children.slice(1))leg.children.slice(0,3).forEach(o=>o.visible=false)
    outfit.scale.set(.72,1.18,.78);outfit.position.y=1.11;p.add(outfit)
   }
   vase(-1.36,0,-.456,1.11);vase(1.36,0,-.456,1.11)
  }else if(theme==='cinema'||theme==='concert'){
   for(let side of [-1,1])for(let j=0;j<6;j++)orb(j%2?0x972d3c:0xb83d46,side*(2.17+j*.347),2.1,-2.96,.293,2.88,.389)
   if(theme==='cinema'){
    box(0x392933,0,2.41,-3.28,4.81,2.791,.21);box(0xffdfa7,0,2.41,-3.128,4.48,2.55,.17)
    for(let j=-2;j<=2;j++)orb(blue,j*.83,1.646,-2.958,.627,.441,.127)
    let star=E(motion,rose,0,2.77,-2.915,.371,.371,.044);moves.push(t=>star.position.x=1.52*Math.sin(t*.48))
    for(let j=-4;j<=4;j++){bench(j*1.13,-1.13,0x962737,.919)}
    Y(set,rose,1.042,.35,.481,.335,.216,.605);for(let i=0;i<17;i++)orb(cream,.836+rand()*.398,.628+rand()*.151,.29+rand()*.352,.089)
   }else{
    box(dark,.43,1.25,-1.53,2.98,1.86,.85);for(let i=0;i<22;i++){let x=-.922+i*.128;box(cream,x,1.034,-.867,.117,.088,.571);if(i%3)box(dark,x+.062,1.121,-1,.067,.083,.372)}
    for(let j=0;j<10;j++){let n=G(motion,Math.sin(j)*1.89,2,-1.1);E(n,gold,0,0,0,.086,.063,.047);B(n,gold,.067,.122,0,.035,.25,.026);moves.push(t=>n.position.y=1.955+(j*.343+t*.34)%1.61)}
   }
  }else if(theme==='record'){
   framed(set,4,-1.34,2.35,-3.36,2.09);counter(1.14,-.692,2.18,.943)
   for(let i=0;i<2;i++){
    const y=1.34+i*1.235
    box(wood,2.01,y,-3.25,3.54,.108,.49)
    for(let k=0;k<6;k++){
     const x=.68+k*.534
     box(palette[(k+3*i)%6],x,y+.459,-3.21,.495,.814,.104)
     orb(dark,x,y+.48,-3.139,.208,.208,.019);orb(cream,x,y+.48,-3.116,.069,.069,.014)
    }
   }
   const rec=G(motion,1.071,1.679,-.672);E(rec,0x24283a,0,0,0,.64,.64,.067);E(rec,rose,0,0,.079,.192,.192,.021);E(rec,cream,0,.111,.101,.043)
   for(let j=0;j<4;j++)ring(rec,0x4f4650,0,0,.051,.348+j*.067,.006)
   moves.push(t=>rec.rotation.z=-t*1.47)
   for(let j of [-1,1]){box(wood,1.08+j,1.436,-.637,.486,.794,.39);orb(dark,1.08+j,1.445,-.409,.207,.217,.035)}
  }else{
   windowAt(set,0,2.293,-3.51);art(-1.89,2.17,-3.53,1.48);art(1.89,2.17,-3.53,1.48,1)
   bench(-1.176,-1.49,theme==='store'?0x4a7894:rose,2.81);bench(1.61,-1.36,gold,1.26);vase(-2.984,0,-1.4,1.21)
   if(theme==='room'){library(3.14,3);vase(1.698,0,.04,.931)}
   if(theme==='nursery'){for(let j=0;j<5;j++)box(palette[j],1.42+j*.248,.191,.51,.244,.36,.311);orb(blue,-1.62,.27,.392,.241)}
   if(theme==='calendar'||theme==='together'||theme==='late'){
    box(cream,0,2.1,-2.779,1.81,1.71,.109);box(rose,0,2.84,-2.698,1.818,.27,.05)
    for(let j=0;j<20;j++)box(j===8?rose:blue,j%5*.319-.638,2.493-.315*Math.floor(j/5),-2.697,.124,.105,.043)
    ring(set,rose,.319,2.19,-2.651,.144,.021)
   }
   if(theme==='store'){Y(set,wood,.074,.707,-.94,.72,.691,.128);Y(set,wood,.074,.352,-.94,.109,.217,.702);vase(.08,.774,-.926,.58)}
  }
 }


 const cast={store:[['grandpa','grandma'],['client'],['dad']][Math.min(data.sold,2)],nursery:['baby','dad'],school:['son','teacher'],dinner:['girl','dad'],kitchen:['dad','baby'],cafe:[chapterNo>=0?'friend':data.friend===1?'grower':'baker'],books:['reader'],letter:['son'],office:[chapterNo>=0?'dad':'driver'],calendar:['dad'],depot:['driver'],together:['dad','son','girl','baby'],late:['son','girl','baby'],concert:['pianist'],bake:['baker'],garden:['grower']}[theme]||[]
 if(data.explore){
  if(!outdoor)for(const side of [-1,1]){
   obstacle(side*3.54,-1.15,.63,.63)
   box(wood,side*5.17,1.16,.33,.14,2.36,8.31)
   box(cream,side*5.17,2.36,.33,.21,.13,8.31)
   for(let j=-3;j<=4;j++)box(0x955f3e,side*5.069,.557,j,.091,1.12,.085)
  }
  if(['office','depot'].includes(theme))obstacle(-2,-2.12,1.73,.94)
  if(theme==='depot')obstacle(1.48,.49,1.92,.72)
  if(['books','letter','school'].includes(theme)){
   for(let j of [-1,1])obstacle(j*1.99,-2.97,1.9,.86)
   if(theme==='school')obstacle(0,-2.38,2.36,.26)
  }
  if(['studio','atelier'].includes(theme))obstacle(1.17,-.76,1.16,.48)
  if(theme==='gallery')for(let j of [-1,1])obstacle(j*1.968,-.612,.85,.85)
  if(theme==='shop'){
   obstacle(0,-2.32,6,.51)
   for(let j of [-1,1])obstacle(j*1.36,-.456,.54,.52)
  }
  if(theme==='cinema')obstacle(1.042,.481,.57,.55)
  if(theme==='concert')obstacle(.43,-1.53,3,1.08)
  if(theme==='record')obstacle(2,-3.23,3.5,.43)
  if(theme==='room'){obstacle(1.698,.04,.5,.5);obstacle(3.14,-2.97,2,.86)}
  if(theme==='store')obstacle(.074,-.94,1.38,1.38)
  if(['garden','glass'].includes(theme))for(let j of [-1,1])obstacle(j*2.56,-.3,2.58,5.35)
  if(theme==='fish'){obstacle(-1,.36,.59,.53);obstacle(-3.4,-1.3,.47,.46)}
  if(theme==='travel')obstacle(.85,.12,.69,.41)
  if(theme==='nursery')obstacle(1.93,.51,1.2,.31)
  batch(set)
  return {scene,theme,cast,moves,obstacles,dispose(){scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.shadow)o.shadow.dispose?.()})}}
 }
 const group=['xl',...cast],spacing=group.length>3?.84:1.16
 group.forEach((role,i)=>{
  const x=(i-(group.length-1)/2)*spacing
  const a=actor(motion,role,x,i%2?-.036:.314,data.look,data.hat)
  a.rotation.y=group.length===1?-.08:i?-.444:.45
  if(theme==='sunset')a.rotation.y=2.82
  if(theme==='bake'&&role==='baker')a.position.z=-.643
  if((theme==='kitchen'||theme==='dinner')&&i===2){a.position.z=1.064;a.position.x=.987}
  if(theme==='school'&&role==='teacher'){a.position.z=.975;a.position.x=1.36}
  if(theme==='sunset')a.position.x=-.68
  if(theme==='depot'&&role==='driver')a.position.x=.324
  if(theme==='travel')a.rotation.y=.32
  if(theme==='bake'&&role==='baker')moves.push(t=>a.children[0].children[2].rotation.x=-.91+.31*Math.sin(t*2.1))
  if(theme==='dinner'&&role==='girl')moves.push(t=>a.children[0].children[0].rotation.x=.19+.18*Math.cos(t*.87))
  if(theme==='letter'&&role==='xl')moves.push(t=>a.children[0].children[0].rotation.x=.22+.07*Math.cos(t*.72))
  if(theme==='shop')moves.push(t=>a.rotation.y=.58*Math.sin(t*.92))
  actors.push(a)
 })
 if(theme==='atelier'){
  for(let j=-2;j<=2;j++){const k=G(motion,-1.22+j*.234,1.295,-.64);B(k,wood,0,0,0,.043,.748,.043);E(k,palette[j+2],0,.409,0,.059,.107,.049);k.rotation.z=j*.165}
  vase(-1.2,0,.092,.813)
  for(let j=0;j<8;j++){const petal=E(motion,palette[j%5],1.16+.226*Math.cos(j*.785),1.64+.226*Math.sin(j*.785),-.329,.135,.154,.03);moves.push(t=>petal.visible=t%8>j*.36)}
 }
 if(theme==='concert'){
  const pianist=actors[1];pianist.position.set(.92,.046,-.25);pianist.rotation.y=-2.99
  actors[0].rotation.y=2.08
  moves.push(t=>{for(let i of [1,2])pianist.children[0].children[i].rotation.x=-1.32+Math.sin(9*t+3*i)*.22})
 }
 if(theme==='letter'||theme==='late'){const p=actors[0];B(p,cream,.224,.76,.323,.52,.315,.023).rotation.z=.122;B(p,rose,.287,.78,.344,.092,.076,.021)}
 if(theme==='fish'){
  actors[0].rotation.y=.88
  moves.push(t=>actors[0].children[0].children[2].rotation.x=data.casting?-1.14+.28*Math.sin(t*3.2):-.84)
 }
 if(theme==='glass'){
  for(let i=0;i<4;i++){const plantHolder=G(motion,(i-1.5)*.86,1.89,-1.19);Y(plantHolder,wood,0,1.21,0,.018,.018,2.42);plant(plantHolder,0,0,0,.77);moves.push(t=>plantHolder.rotation.z=.073*Math.sin(i+t))}
 }
 if(theme==='together'||theme==='late')actors.forEach((a,i)=>{if(i>=2)a.position.z+=.51})
 if(theme==='cafe'||theme==='bake'||theme==='dinner')actors[1].position.x-=.13
 if(theme==='travel'||theme==='sunset')actors[0].position.y=.139
 batch(set)
 const camera=new T.PerspectiveCamera(38,1,.06,65)
 const plot=chapterNo>=0||theme==='store'||kind==='wish',cover=theme==='cover',solo=kind==='room',side=!plot&&!cover&&!solo
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 function draw(t,w,h,still=false,wide=false,renderer=R){
  const narrow=w/h<1.05||w<740
  let xRatio=side&&!narrow?.245:.5,yRatio=cover?(narrow?.549:.574):wide||solo?.51:plot||side&&narrow?(narrow?.257:.309):.52
  let dist=cover?(narrow?6.95:6.42):wide?6.41:plot?8.24:solo?6.38:side&&narrow?9.46:5.59
  if(still){dist=5.91;yRatio=xRatio=.5}
  const need=(group.length*spacing+.38)/(.66*(w/h)*(side&&!narrow?.48:.96))
  dist=Math.max(dist,need)
  if(reduced)t=0
  const pan=plot?Math.sin(t*.448)*.067:.055
  camera.aspect=w/h;camera.position.set(pan*dist,1+dist*(theme==='sunset'?.086:cover?.21:.234),dist+(plot?.54*Math.exp(-t*.94):0))
  camera.lookAt(0,1,0);camera.setViewOffset(w,h,w*(.5-xRatio),h*(.5-yRatio),w,h)
  actors.forEach((a,i)=>{
   const b=a.children[0],h=b.children[0],v=t*2.87+i*1.3
   b.position.y=.012*Math.sin(v)
   h.rotation.z=.047*Math.sin(v*.62);h.rotation.y=.133*Math.sin(v*.42)
   h.rotation.x=.055*Math.sin(v)
   for(let j of [1,2]){let arm=b.children[j];arm.rotation.x=-.17+.11*Math.sin(v+j*2.88);if(j===1&&(i===0||theme==='cafe'))arm.rotation.z=-.31-(.52+.244*Math.sin(t*6))*Math.pow(Math.max(0,Math.cos(t*.912+i)),4)}
   for(const e of h.children)if(e.isMesh&&e.position.z===.419)e.scale.y=t>0&&(t+i*.52)%4<.127?.009:.058
  })
  moves.forEach(f=>f(t));renderer.render(scene,camera)
 }
 return {draw,dispose(){scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.shadow)o.shadow.dispose?.()})}}
}
function theatre(host,kind,data){
 const ctx=makeSet(kind,data)
 if(R.domElement.parentNode!==host)host.append(R.domElement)
 let start=performance.now(),frame,last=-Infinity
 window.restartTake=()=>start=performance.now()
 function paint(now){
  last=now
  ctx.draw(Math.max(0,now-start)/1000,host.clientWidth||innerWidth,host.clientHeight||innerHeight,false,host.parentElement?.classList.contains('scenic'))
 }
 // Assigning canvas.width or height clears WebGL, even for identical dimensions.
 const size=new T.Vector2()
 function refresh(){
  const w=host.clientWidth||innerWidth,h=host.clientHeight||innerHeight
  const ratio=Math.min(1.6,devicePixelRatio,Math.sqrt(2250000/(w*h)))
  R.getSize(size)
  if(size.x!==w||size.y!==h||R.getPixelRatio()!==ratio){
   R.setDrawingBufferSize(w,h,ratio)
   paint(performance.now())
  }
 }
 function loop(now){
  if(now-last>32)paint(now)
  frame=requestAnimationFrame(loop)
 }
 refresh()
 if(last===-Infinity)paint(start)
 const observe=new ResizeObserver(refresh);observe.observe(host)
 frame=requestAnimationFrame(loop)
 return keepCanvas=>{
  observe.disconnect();cancelAnimationFrame(frame);ctx.dispose()
  if(!keepCanvas)R.domElement.remove()
 }
}
function still(kind,data){
 const target=previewRenderer(620,329),ctx=makeSet(kind,data)
 try{
  ctx.draw(1,620,329,true,false,target)
  return target.domElement.toDataURL('image/webp',.85)
 }finally{ctx.dispose()}
}

function miniature(host,spots){
 const land=new T.Scene(),model=G(land),cam=new T.OrthographicCamera(-10,10,6,-6,.1,100)
 cam.position.set(0,24,18);cam.lookAt(0,0,0)
 const l=put(land,new T.DirectionalLight(0xffe3ae,2.2),6,12,6)
 l.castShadow=true;l.shadow.normalBias=.023;l.shadow.mapSize.set(1536,1536);Object.assign(l.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:45})
 put(land,new T.HemisphereLight(0xfffbf2,0xffe4bb,1.8))
 B(model,0xa5c66e,0,-.157,0,28,.29,23)
 const palette=[0xc36247,0x528e83,0xd18676,0xb9563c,0x7c675d,0x82a668,0xe19a45]
 function bush(x,z,s){
  const p=G(model,x,0,z);p.scale.setScalar(s)
  Y(p,wood,0,.471,0,.121,.173,.938)
  E(p,rand()>.5?0x79a84d:0x61904c,0,1.21,0,.69,.891,.69)
  for(let j=0;j<4;j++)E(p,rand()>.5?gold:rose,Math.sin(j*1.57)*.485,1.43+j*.079,Math.cos(j*1.57)*.48,.125)
 }
 for(let j=-11;j<=11;j++)bush(j,-6.2-rand(),.97+rand()*.49)
 for(let side of [-1,1])for(let j=-6;j<=6;j++)bush(side*(9.31+rand()*.42),j*1.1,1.063)
 for(let j=0;j<55;j++){
  let x=rand()*16-8,z=rand()*13-6
  if(Math.abs(x)>2.45&&Math.abs(x)<4.61&&Math.abs(z)>1.18)bush(x,z,.43+rand()*.67)
 }
 for(let j=-5;j<=4;j++){
  E(model,0xead19c,j*1.74,.019,.292,1.27,.045,.67)
  E(model,0xe7c48f,0,.015,j*1.31,.748,.051,1.24)
 }
 for(let j=0;j<340;j++){
  let x=rand()*20-10,z=rand()*15-7.5
  if(Math.abs(z)>.87&&Math.abs(x)>1.04){E(model,leaf,x,.109,z,.108,.132,.102);flower(model,x,.244,z+.049,.058,[gold,cream,rose][j%3])}
 }
 spots.forEach(([,name,px,py],i)=>{
  const x=(px-50)/5,z=(py-50)*.15-.51,p=G(model,x,0,z)
  E(p,0xe7c896,0,.012,.58,1.99,.059,1.59)
  if(i===7){
   E(p,0x69bec4,0,.114,-.27,2.59,.12,1.96)
   for(let j=0;j<7;j++)B(p,wood,-.94,.262,j*.244-.35,1.26,.16,.229)
   for(let j=0;j<5;j++){E(p,leaf,1+.612*Math.cos(j),.241,-.56+Math.sin(j),.293,.032,.247);flower(p,1+.612*Math.cos(j),.315,-.56+Math.sin(j),.097,cream)}
   return
  }
  if(i===5){
   for(let j=-2;j<=2;j++)for(let k=-1;k<=1;k++)plant(p,j*.65,0,k*.676,.69+rand()*.38)
   for(let j=-2;j<=2;j++)B(p,cream,j*.741,.526,-1.24,.118,1.055,.117)
   B(p,cream,0,.675,-1.238,3.56,.129,.118);return
  }
  const roof=palette[i]
  B(p,[cream,0xc6dada,0xffd0b2,0xffe3b9,0xc6e5ca,cream,0xffcd85][i],0,.772,0,3.027,1.546,1.88)
  B(p,wood,0,.593,.971,.751,1.197,.152);B(p,i===0?blue:roof,0,.557,1.055,.633,1.129,.087);E(p,gold,.211,.612,1.121,.048)
  for(let j of [-1,1]){
   let frame=G(p,j*.953,.826,.975);frame.scale.setScalar(.484);windowAt(frame,0,0,0)
   plant(p,j*1.252,0,1.056,.538)
   for(let k=-5;k<=5;k++)B(p,roof,k*.314,1.886,j*.563,.326,.214,1.438,.096).rotation.x=j*.543
  }
  B(p,wood,1.046,2.146,-.346,.313,.843,.346)
  if(i===3||i===2)for(let j=-4;j<=4;j++)B(p,j%2?cream:rose,j*.317,1.371,1.246,.32,.074,.74).rotation.x=.322
  if(i===1){B(p,cream,1.498,.426,1.46,1.33,.72,.636);B(p,blue,.629,.344,1.46,.548,.563,.635);for(let j of [.646,1.863])E(p,dark,j,.196,1.756,.181)}
 })
 batch(model);host.prepend(R.domElement)
 function renderMap(){R.setPixelRatio(Math.min(1.6,devicePixelRatio));R.setSize(host.clientWidth,host.clientHeight);R.render(land,cam)}
 const ro=new ResizeObserver(renderMap);ro.observe(host);renderMap()
 return ()=>{ro.disconnect();model.traverse(o=>{if(o.isInstancedMesh)o.dispose()});l.shadow.dispose();R.domElement.remove()}
}


return {renderer:R,start,theatre,portrait,still,miniature}
}
const ready=()=>world??=createWorld()
export const theatre=(...a)=>ready().theatre(...a)
export const portrait=(...a)=>ready().portrait(...a)
export const still=(...a)=>ready().still(...a)
export const miniature=(...a)=>ready().miniature(...a)
