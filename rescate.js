import * as T from './three.js'
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js'

const $ = id => document.getElementById(id)
const renderer = new T.WebGLRenderer({antialias:true})
document.body.append(renderer.domElement)
const scene = new T.Scene()
const camera = new T.PerspectiveCamera(42,1,.1,100)
function resize(){
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))
  renderer.setSize(innerWidth,innerHeight)
  camera.aspect = innerWidth/innerHeight
  camera.updateProjectionMatrix()
}
resize()
addEventListener('resize',resize)
scene.add(new T.HemisphereLight(0xfffaff,0xffc5bc,1.85))
const sun = new T.DirectionalLight(0xffedce,2.4)
sun.position.set(-5,9,4)
scene.add(sun)
const rim = new T.DirectionalLight(0xffc181,2)
rim.position.set(4,4,-4)
scene.add(rim)
const sphere = new T.SphereGeometry(1,20,14)
const materials = new Map()
function mesh(parent,geometry,color,x,y,z){
  if(!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,roughness:.54}))
  const object = new T.Mesh(geometry,materials.get(color))
  object.position.set(x,y,z)
  parent.add(object)
  return object
}
function ball(parent,color,x,y,z,w,h=w,d=w){
  const obj = mesh(parent,sphere,color,x,y,z)
  obj.scale.set(w,h,d)
  return obj
}
function box(parent,color,x,y,z,w,h,d){
  return mesh(parent,new RoundedBoxGeometry(w,h,d,2,.14),color,x,y,z)
}
function group(parent,x=0,y=0,z=0){
  const g = new T.Group()
  parent.add(g)
  g.position.set(x,y,z)
  return g
}
const ink=0x201934, denim=0x52738b, skin=0xf5b689, hair=0xa56838, gold=0xffad0a
const pao=group(scene)
const body=group(pao,0,.67)
ball(body,denim,0,.14,0,.29,.42,.22)
ball(body,0xffcb38,.08,.12,.15,.16,.33,.14)
ball(body,hair,-.13,.86,-.09,.54,.57,.5)
ball(body,skin,.04,.81,.04,.46,.48,.45)
const locks=[]
for(let i=0;i<7;i++){
  const root=group(body,-.27,.98-i*.069,.27-i*.1)
  locks.push(root)
  const points=[]
  for(let j=0;j<=8;j++){
    points.push(new T.Vector3(-j*.127,-.076*j+.09*Math.sin(.84*j+i*.6),.04*Math.sin(j+i)))
  }
  const strand=new T.CatmullRomCurve3(points)
  mesh(root,new T.TubeGeometry(strand,20,.11,8,false),[hair,0xb67841,0x92542d][i%3],0,0,0)
  ball(root,hair,...points.at(-1).toArray(),.12,.108,.108)
}
for(const side of [-1,1]){
  const lapel=box(body,0x7896ac,.08+side*.14,.27,.213,.091,.33,.065)
  lapel.rotation.z=-side*.32
}
for(let i=0;i<3;i++)ball(body,gold,-.09,.16-i*.1,.208,.025)
ball(body,hair,-.15,1.17,.26,.4,.18,.22).rotation.z=.32
const legs=[],arms=[]
for(const side of [-1,1]){
  const x=.13+side*.18
  ball(body,ink,x,.83,.465-Math.abs(x)*.31,.053,.086,.048)
  ball(body,0xffffff,x+.012,.86,.51-Math.abs(x)*.31,.019)
  ball(body,0xed805e,x,.69,.43-Math.abs(x)*.32,.075,.035,.03)
  const leg=group(pao,0,.61,side*.13)
  legs.push(leg)
  ball(leg,denim,0,-.25,0,.119,.32,.115)
  box(leg,0x347747,.065,-.5,0,.38,.19,.235)
  box(leg,0xfff4df,.065,-.575,0,.39,.08,.24)
  const arm=group(body,0,.35,side*.25)
  arms.push(arm)
  ball(arm,denim,0,-.18,0,.1,.25,.1)
  ball(arm,skin,0,-.41,0,.102)
}
mesh(body,new T.TorusGeometry(.082,.015,8,16,Math.PI),hair,.14,.69,.45).rotation.z=Math.PI
const shadow=ball(scene,ink,0,0,0,.44,.018,.24)
shadow.material=new T.MeshBasicMaterial({color:0x15203d,transparent:true,opacity:.24})
const bike=group(scene)
for(const x of [-.87,.87]){
  mesh(bike,new T.TorusGeometry(.39,.11,12,32),ink,x,.52,0)
  mesh(bike,new T.TorusGeometry(.29,.04,8,32),0xf03136,x,.52,0)
  for(let i=0;i<4;i++) box(bike,0x71819a,x,.52,0,.61,.05,.06).rotation.z=i*Math.PI/4
  box(bike,ink,x*.8,.82,0,.11,.88,.14).rotation.z=x*.56
}
ball(bike,ink,0,.78,0,.5,.34,.27)
box(bike,0xe21525,-.26,1.08,0,1.63,.32,.47).rotation.z=-.2
box(bike,ink,-.45,1.27,0,.78,.13,.45)
ball(bike,0xfffafa,.26,1.14,0,.51,.32,.31)
ball(bike,0xef1926,.24,1.27,0,.44,.25,.32)
box(bike,0xdf0b28,.75,1.37,0,.48,.46,.42).rotation.z=.48
ball(bike,0xffef99,.98,1.34,0,.1,.16,.18)
box(bike,ink,.5,1.58,0,.1,.1,.76)
const hazards=[]
function addHazard(p,x,type){
  const model=group(p,x)
  const rabbit=type===0
  const fox=type===1
  if(rabbit||fox){
    const fur=rabbit?0xfff3dc:0xe56120
    ball(model,fur,.1,.33,0,.4,.28,.26)
    ball(model,fur,-.21,.56,0,.31,.3,.28)
    for(const side of [-1,1]){
      const ear=ball(model,fur,-.16,.85,side*.15,.105,rabbit?.31:.17,.09)
      ear.rotation.z=-.22
      ball(model,0xffada6,-.19,.87,side*.15+.045,.056,rabbit?.21:.105,.047)
      ball(model,ink,-.32,.61,side*.245,.045)
      for(const foot of [-.16,.29])ball(model,fur,foot,.088,side*.15,.14,.088,.09)
    }
    ball(model,0xffefd8,-.45,.48,.06,.14,.115,.17)
    ball(model,ink,-.56,.51,.07,.052)
    ball(model,fur,.54,.44,0,fox?.32:.15,.16,.15).rotation.z=.6
    if(fox)ball(model,0xffefd8,.78,.61,0,.13)
  }else{
    for(const side of [-1,1])box(model,0x573325,side*.42,.43,0,.14,.86,.19)
    box(model,0xb74f1c,0,.54,0,1.23,.44,.26)
    for(const dx of [-.39,0,.39])box(model,0xffde83,dx,.54,.14,.19,.39,.045).rotation.z=-.4
  }
  hazards.push({model,x,type})
}
const stages=[
  ['Jardín',0x91dcff,0x60cc53,0xaf5634,[0,.5,1,.2,.8,0]],
  ['Atardecer',0xffb793,0xffbe31,0xa7435b,[0,1,.4,1.5,.8,1.6,.5]],
  ['Aurora',0x9283ed,0x31ddca,0x513493,[0,.8,1.8,.4,1.6,.7,1.8,1]]
]
const landscape=group(scene)
let stage=0, platforms=[], stars=[], gate, end, checkpoint, floor, jumps, vy, time=0
const held=new Set()
function spawn(){
  floor=checkpoint
  pao.position.set(floor.position.x-floor.half+1.25,floor.position.y,0)
  jumps=vy=0
}
function build(){
  const [name,sky,grass,rock,heights]=stages[stage]
  scene.background=new T.Color(sky)
  scene.fog=new T.Fog(sky,12,35)
  landscape.traverse(o=>{if(o.geometry && o.geometry!==sphere)o.geometry.dispose()})
  landscape.clear()
  hazards.length=0
  platforms=[]
  stars=[]
  let x=0
  heights.forEach((y,i)=>{
    const last=i===heights.length-1
    const trail=!last && i%2===0
    const width=last?5:trail?16+stage*2:3.45-stage*.28
    if(i)x+=width/2+platforms[i-1].half+1.45+stage*.37
    const p=group(landscape,x,y)
    p.half=width/2
    p.base=y
    p.moving=stage>0 && i%2===1 && !last
    platforms.push(p)
    if(trail){
      box(p,0xc88045,0,-.036,.07,width-.05,.09,1.72)
      for(let k=0;k<width;k++){
        ball(p,0xffc786,k-width/2+.4,.016,.48+.21*Math.cos(k*14),.12,.015,.057)
        ball(p,grass,k-width/2+.5,-.4,1.23,.55,.19+.12*Math.sin(k),.14)
      }
      addHazard(p,-width/2+4,(stage+i/2)%2)
      addHazard(p,width/2-4,2)
    }
    box(p,rock,0,-1.05,0,width-.18,1.8,2.55)
    box(p,grass,0,-.22,0,width,.45,2.75)
    box(p,rock,0,-2,0,width*.68,.84,1.95)
    for(let j=0;j<5;j++){
      const u=(j-2)*width*.17
      ball(p,grass,u,-.4,1.23,.25,.18+j%3*.1,.15)
      ball(p,0x098975,u,.12,-.99,.33,.24,.24)
      ball(p,j%2?0xff4982:0xfff8da,u,.36,-.95,.1)
    }
    if(!last && i%2===1){
      const star=group(p,0,1.18)
      mesh(star,new T.OctahedronGeometry(.36),gold,0,0,0).scale.y=1.35
      mesh(star,new T.TorusGeometry(.48,.025,8,28),0xfff4bb,0,0,0)
      stars.push(star)
    }
    if(trail && i>0){
      box(p,ink,-p.half+.4,.85,-.8,.06,1.7,.06)
      box(p,0xff354f,-p.half+.74,1.5,-.8,.72,.39,.06)
    }
  })
  end=platforms.at(-1)
  bike.position.set(x+.6,end.base,0)
  gate=group(end,.6,0,0)
  if(stage<2){
    mesh(gate,new T.TorusGeometry(1,.16,12,36),gold,0,1.1,0)
    mesh(gate,new T.TorusGeometry(.79,.08,12,36),0x39ffe1,0,1.1,0)
  }else{
  for(let i=-2;i<=2;i++)box(gate,0x324161,i*.68,1.1,.61,.09,2.2,.12)
  box(gate,gold,0,2.2,.61,3,.21,.25)
  }
  for(let i=-4;i<x/4+3;i++){
    const hill=group(landscape,i*4,-6,-11-i%3*3)
    const height=7+Math.cos(i*13)*3
    ball(hill,rock,0,0,0,4,height,4)
    ball(hill,grass,0,height*.73,0,3,height*.31,3)
    const tree=group(landscape,i*4,-3,-4-Math.abs(i%3))
    box(tree,rock,0,2,0,.5,4,.5)
    for(let j=0;j<3;j++)ball(tree,j===1?grass:0x167b79,j-.9,4+Math.sin(i*7)+j%2,0,1.24,1.6,1.2)
    for(let j=0;j<3;j++)ball(landscape,0xfff5ee,i*6+j*1.6,8+i%4+j%2,-16,2,1.15,1.3)
  }
  checkpoint=platforms[0]
  spawn()
  $('tip').textContent='Esquiva los animales · Recoge los diamantes'
  score()
}
function score(){
  $('level').textContent=(stage+1)+' · '+stages[stage][0]+'   ◆ '+stars.filter(s=>!s.visible).length+'/'+stars.length
}
let mode='play'
function dialog(state,title,label){
  $('finish').dataset.mode=state
  mode=state
  held.clear()
  $('finish').hidden=false
  $('finish').querySelector('h2').textContent=title
  $('next').textContent=label
}
$('next').onclick=()=>{
  if(mode==='win'){
    stage=(stage+1)%stages.length
    build()
  }
  mode='play'
  $('finish').hidden=true
  $('next').blur()
}
function pause(){
  if(mode==='play')dialog('pause','En pausa','Continuar')
}
$('pause').onclick=pause
addEventListener('blur',pause)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
function press(key){
  if(mode!=='play')return
  held.add(key)
  if((key==='Space'||key==='ArrowUp')&&jumps<2){
    vy=9
    floor=null
    jumps++
  }
}
for(const b of document.querySelectorAll('[data-key]')){
  b.onpointerdown=e=>{
    b.setPointerCapture(e.pointerId)
    press(b.dataset.key)
  }
  b.onlostpointercapture=()=>held.delete(b.dataset.key)
}
addEventListener('keydown',e=>{
  if(e.code==='Escape')pause()
  if(!e.repeat && mode==='play'){
    if(e.code==='Space')e.preventDefault()
    press(e.code)
  }
})
addEventListener('keyup',e=>held.delete(e.code))
build()
function step(dt){
  time+=dt
  const pos=pao.position
  const dir=Number(held.has('ArrowRight'))-Number(held.has('ArrowLeft'))
  pos.x=T.MathUtils.clamp(pos.x+dir*5.6*dt,1-platforms[0].half,end.position.x+2)
  if(dir)pao.rotation.y=dir>0?.33:Math.PI-.33
  for(const p of platforms){
    if(p.moving)p.position.y=p.base+.48*Math.sin(time*2+p.position.x)
  }
  const under=platforms.find(p=>Math.abs(p.position.x-pos.x)<p.half+.1)
  if(floor && floor!==under){floor=null;jumps=1}
  if(!floor){
    const old=pos.y
    vy-=22*dt
    pos.y+=vy*dt
    if(under && vy<0 && old>=under.position.y-.04 && pos.y<=under.position.y){
      floor=under
      jumps=vy=0
      if(!floor.moving && floor!==end && floor.position.x>checkpoint.position.x)checkpoint=floor
    }
  }
  if(floor)pos.y=floor.position.y
  for(const [index,lock] of locks.entries()){
    lock.rotation.z=(dir||!floor?-.22:.45)+.11*Math.sin(time*6+index*.4)
  }
  for(const {model,x,type} of hazards){
    const wave=time*2+x
    if(type!==2){
      model.position.x=x+.48*Math.sin(wave)
      model.position.y=type===0?.25*Math.abs(Math.cos(wave*1.6)):0
      model.rotation.y=Math.cos(wave)>0?Math.PI+.24:-.24
    }
    const dx=pos.x-model.parent.position.x-model.position.x
    if(Math.abs(dx)<.72 && pos.y<model.position.y+.82 && pos.y>-.5){
      spawn()
      $('tip').textContent='Salta sobre los animales y las vallas'
      break
    }
  }
  if(pos.y< -4)spawn()
  shadow.visible=!!under && pos.y>=under.position.y
  if(under)shadow.position.set(pos.x,under.position.y+.022,0)
  legs.forEach((leg,i)=>{
    leg.rotation.z=(i?1:-1)*(floor?dir*.73*Math.sin(time*16):.61)
    arms[i].rotation.z=floor?-leg.rotation.z:1.95
  })
  body.position.y=.67+.04*Math.sin(time*(dir?16:3))
  if(pos.x>checkpoint.position.x-checkpoint.half+2.4 && floor!==end && $('tip').textContent)$('tip').textContent=''
  for(const s of stars){
    s.rotation.y=time*3
    s.position.y=1.2+.16*Math.sin(time*4)
    if(s.visible && Math.abs(pos.x-s.parent.position.x)<.72 && Math.abs(pos.y-s.parent.position.y)<1.35){
      s.visible=false
      score()
    }
  }
  if(floor===end && pos.x>=end.position.x-1.35){
    if(stars.some(s=>s.visible))$('tip').textContent='← Recoge los diamantes para abrir la jaula'
    else{
      gate.visible=false
      const final=stage===stages.length-1
      dialog('win',final?'¡Rescataste a Tokio, Pao!':'¡Paso desbloqueado!',final?'Jugar de nuevo':'Siguiente isla →')
    }
  }
  bike.visible=stage===2
  if(stage<2)gate.visible=true
}
let last=performance.now()
function render(now){
  let dt=Math.min(.05,(now-last)/1000)
  last=now
  while(dt>0 && mode==='play'){
    step(Math.min(dt,1/100))
    dt-=1/100
  }
  const focus=Math.min(pao.position.x+1.8,end.position.x)
  const distance=Math.max(10,11/camera.aspect)
  scene.fog.near=distance+2
  scene.fog.far=distance+23
  camera.position.set(focus+.6,2+distance*.24,distance)
  camera.lookAt(focus,1.9,0)
  renderer.render(scene,camera)
  requestAnimationFrame(render)
}
render(last)
