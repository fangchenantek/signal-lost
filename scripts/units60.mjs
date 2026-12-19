import {build} from 'esbuild'
import * as THREE from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const mod=async file=>{
 const b=await build({entryPoints:['src/'+file+'.ts'],bundle:true,write:false,format:'esm',minify:true})
 return import('data:text/javascript;base64,'+Buffer.from(b.outputFiles[0].contents).toString('base64'))
}
const {trace60,echoTiming:clock,echoInstrument}=await mod('echo60')
const {mergedFixtures}=await mod('geometry60')
const {decode60,flightLog,JOURNAL_KEY}=await mod('flightLog60')
const {suitMotion}=await mod('suit60')
const {stop60,course60}=await mod('cabinGuide60')
const {walk41}=await mod('route41')
const {verse,readVerse,poemTime,lastLine60}=await mod('verse')
const cuts=JSON.parse(fs.readFileSync('src/cuts55.json','utf8'))
let passed=0
const ok=(condition,label)=>{assert(condition,label);passed++;console.log('PASS',label)}
const delta=(a,b)=>a.reduce((n,x,i)=>Math.max(n,Math.abs(x-b[i])),0)

let peaks=[]
for(let k=0;k<5;k++){
 const at=k/clock.frequency
 let top=[0,0]
 for(let i=0;i<1100;i++)for(let j=0;j<2;j++){
  const t=at+i/1000
  if(trace60(t,!!j)>trace60(at+top[j],!!j))top[j]=i/1000
 }
 peaks.push(Math.round((top[1]-top[0])*1000))
}
ok(peaks.every(a=>a===184),'Five independent peak pairs differ by 184 ms')
for(const fps of [15,24,30,60,144]){
 for(const source of ['pilot','film','crew']){
  const taps=[]
  const meter=echoInstrument(f=>taps.push([time,f]))
  let time=0
  assert.equal(meter.compare(5.498),false)
  for(let i=0;i<19*fps;i++){
   time=(i+1)/fps
   if(source==='pilot'&&time>5.7)meter.compare(time)
   meter.tick(time,1/fps,source==='film')
   if(time>=9)assert(meter.aligned)
  }
  assert.equal(meter.text().source,source)
  const a=taps.filter(x=>x[1]===98),b=taps.filter(x=>x[1]===147)
  assert(a.length===5&&b.length>a.length)
  assert(a.every(([t],i)=>Math.abs(b[i][0]-t-.184)<=1/fps+1e-7))
  assert.equal(meter.compare(8.31),false)
  meter.reset();assert.equal(meter.tap,-1)
 }
}
ok(true,'Beacon audio and auto comparison before confirmation at 15–144 Hz')
let eye
assert(readVerse(poemTime,(p,f,l)=>eye=[...p,...f,l]).includes(verse[3][1]))
ok(delta(eye,lastLine60)<1e-6,'Same typewriter eye and focus in cabin and credits')

const meshes=[]
for(let i=0;i<26;i++){
 const g=[new THREE.BoxGeometry(.41,1,.73),new THREE.SphereGeometry(.31,18,8),new THREE.CylinderGeometry(1,.38,.1,18)][i%3]
 const p=new THREE.Mesh(g)
 p.rotation.set(i*2.57,i*.428,i*.71)
 p.position.set(Math.cos(i)*36,i*.26,Math.sin(i)*9.41)
 p.scale.set((i%2?1:-1)*1.27,.6+i*.03,i*.021+.05)
 p.updateMatrix();meshes.push(p)
}
const compare=items=>{
 const legacy=mergeGeometries(items.map(o=>o.geometry.clone().applyMatrix4(o.matrix)))
 const g=mergedFixtures(items)
 for(const slot of ['position','normal','uv','color']){
  if(!legacy.attributes[slot])continue
  assert(g.attributes[slot].count===legacy.attributes[slot].count)
  assert(delta(legacy.attributes[slot].array,g.attributes[slot].array)<.00001,slot)
 }
 assert(g.index.count===legacy.index.count)
 assert(delta(g.index.array,legacy.index.array)===0)
 return g
}
compare(meshes)
ok(compare(Array.from({length:30},()=>meshes).flat()).index.array instanceof Uint32Array,'Static mesh batch matches three.js positions, normals and indices across 65,535 vertices')
for(const {geometry:g} of meshes)g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(.5),3))
compare(meshes)
ok(true,'Custom vertex attributes keep their data on fallback')

const log=new Map(),issues=[]
globalThis.localStorage={getItem:k=>log.get(k)??null,setItem:(k,v)=>log.set(k,v)}
const parse=entry=>decode60(JSON.stringify({game:'E9-NE01',version:1,...entry}))
for(const [key,v] of Object.entries(cuts)){
 if(key.startsWith('d'))assert(parse({deck:v}),key)
 else{
  assert(parse({cabin:v}),key)
  const goal=stop60(v,v.h)
  assert(goal==='pump'||walk41.some(a=>a[2]===goal),key+' '+goal)
 }
}
for(const id of ['echo','lift55','sever55','seal55','counter','branch55','sterile','check55'])assert(parse({cabin:{rescue36:10,final60:id}}))
for(const duct60 of [0,1,2,3,4,1.25,'2',-1])assert.equal(!!parse({cabin:{rescue36:10,final60:'branch55',duct60}}),[0,1,2,3].includes(duct60))
ok(true,Object.keys(cuts).length+' authored positions, 8 X07 checkpoint types and 4 isolation valve states decode')
for(const deck of [{...cuts.d0,feet:[0,0]},{...cuts.d0,feet:[0,0,null]},{...cuts.d0,bugs:[{}]},{...cuts.d0,density:8},{...cuts.d0,name:'<h1>'},{...cuts.d0,bugs:[[0,0,false,0,5,0,true,'?']]}])assert(!parse({deck}))
for(const cabin of [{...cuts.c1,review55:'echo'},{...cuts.c1,postOnly:true},{...cuts.c1,h:6},{...cuts.c1,bodies34:[null]},{...cuts.c1,bodies35:[{kind:'base'}]},{rescue36:1,final60:'?'}])assert(!parse({cabin}))
log.set('e9-director32-main',JSON.stringify(cuts.d6))
const slot=flightLog(a=>issues.push(a))
slot.setCabin(cuts.c11)
const before=log.get(JOURNAL_KEY)
slot.fresh();assert.equal(log.get(JOURNAL_KEY),before)
assert(decode60(before.replace('{"version"','{"game":"E9-NE01","version"')))
slot.setDeck(cuts.d1);assert.equal(JSON.parse(log.get(JOURNAL_KEY)).cabin,null)
assert.equal(log.get('e9-director32-main'),JSON.stringify(cuts.d6))
assert.equal(issues.length,0)
globalThis.localStorage.setItem=()=>{throw new Error('storage denied')}
assert.equal(slot.setDeck(cuts.d6),false)
assert.equal(issues.at(-1),false)
assert.equal(slot.needsBackup,true)
assert(decode60(slot.backup()).deck.q.card)
ok(true,'Invalid records ignored, disk and legacy progress retained, memory backup works when writing fails')

globalThis.matchMedia=()=>({matches:false})
globalThis.document={createElement:()=>({querySelector(){return{}},classList:{},hidden:false}),body:{append(){}}}
for(const fps of [30,60,90,120]){
 let impacts=0
 const boots=suitMotion(()=>{},()=>impacts++)
 assert(boots.jump(4));assert(!boots.jump(4))
 let peak=0
 for(let i=0;i<fps;i++){
  boots.tick(1/fps,4);peak=Math.max(peak,boots.height)
  if(i===Math.floor(fps*.23)){
   assert.equal(boots.dodge({kind:'ram',size:1.1}),false)
   assert.equal(boots.dodge({kind:'carrier',size:1}),false)
   assert.equal(boots.dodge({kind:'base',size:.9}),true)
   const enemy={kind:'base',size:.9,wind:.3,cd:.11}
   boots.strike(false,true,enemy);assert(!enemy.wind&&enemy.cd>=.8)
  }
 }
 assert(Math.abs(peak-.66)<.003);assert.equal(boots.height,0);assert.equal(impacts,1);assert(boots.grounded)
 for(const incline of [-.78,1.48]){
  boots.clear();assert(boots.jump(4))
  for(let i=1;i<=fps;i++){
   boots.tick(1/fps,4+i/fps*incline)
   assert(boots.height>=0&&boots.height<=.821)
  }
  assert.equal(boots.height,0);assert(boots.grounded)
 }
}
ok(true,'Jump apex, evasion, stagger, gravity, one landing and both slope directions at 30–120 Hz')
const {graph,gates}=await mod('layout')
const deck=graph()
const ac={x:58.7114277594,y:4,z:39.74913522},bc={x:56.222309,y:4,z:38.74828}
assert(!deck.line(ac,bc))
assert(deck.bladeLine(ac,bc)&&deck.bladeLine(bc,ac))
assert.equal(deck.locate(58.03,39.47,4),-1)
for(const gate of gates){
 const [l,t,r,b,y]=gate,x=(l+r)*.5,z=(t+b)*.5
 const dx=r-l<b-t?(r-l)*.5+.2:0,dz=dx?0:(b-t)*.5+.2
 const a={x:x-dx,y,z:z-dz},end={x:x+dx,y,z:z+dz}
 deck.refresh({})
 assert(!deck.bladeLine(a,end),'Closed gate '+gate.at(-1))
 deck.refresh({awake:true,med:true,cargo:true,cold:true,pilot:true,suppression:true})
 assert(deck.bladeLine(a,end),'Open gate '+gate.at(-1))
}
assert(!deck.bladeLine({x:46,y:4,z:38},{x:46,y:4,z:40}))
assert(!deck.bladeLine({x:85,y:0,z:71},{x:91,y:0,z:71}))
ok(true,'First strike at the bridge, unmodified boot margin, solid crates, missing floor and ten closed/open gates')
const can=(x,z)=>x>=0&&x<=8&&z>=0&&z<=10&&!(x>3&&x<5&&z<7.5)
const route=course60(1,2,7,2,can)
let x=1,z=2
for(const [a,b] of route){
 for(let i=0;i<=100;i++)assert(can(x+(a-x)*i/100,z+(b-z)*i/100))
 x=a;z=b
}
ok(x===7&&z===2&&route.length>1,'Optional floor guidance turns corners without crossing a blocked aisle')
console.log('PASS ·',passed,'subsystems')
