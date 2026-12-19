import {rooms,sector} from './layout'

// One atomic record protects both decks. Older releases' slots are read-only.
type Point = Record<string, any>
export const JOURNAL_KEY = 'e9-homebound-autosave-v1'
const numbers = (list: unknown[]) => list.every(Number.isFinite)
function record(p: any) {
 return p && typeof p === 'object' && !Array.isArray(p)
}
const v3 = (a:any) => Array.isArray(a) && a.length===3 && numbers(a) && a.every(n=>Math.abs(n)<512)
const tag = (v:any) => v==null || typeof v==='string' && v.length<=180 && !/[<>]/.test(v)
const kinds=['base','dart','ram','carrier','bile','fan']
const flat = (o:any) => record(o) && Object.values(o).every(v=>v==null||typeof v==='boolean'||Number.isFinite(v)||tag(v))
function base(p: Point) {
 return record(p) && [p.difficulty,p.density].every(i=>i==null||[0,1,2].includes(i))
   && [p.yaw,p.pitch,p.hp,p.ammo,p.time,p.volume,p.travel,p.charge,p.rounds,p.kills,p.bladeKills,p.angle,p.lag].every(n=>n==null||Number.isFinite(n)&&Math.abs(n)<1e9)
   && [p.name,p.selected].every(tag) && (p.invulnerable==null||typeof p.invulnerable==='boolean')
}
function unit(r:any){
 return Array.isArray(r)&&r.length>=2&&r.length<=10&&numbers([r[0],r[1]])&&
  Math.abs(r[0])<=128&&Math.abs(r[1])<=128&&[r[3],r[4],r[5]].every(n=>n==null||Number.isFinite(n))&&
  (r[7]==null||kinds.includes(r[7]))
}
function remains(v:any){
 return v==null||Array.isArray(v)&&v.length<=96&&v.every(r=>record(r)&&v3(r.from)&&v3(r.end)&&kinds.includes(r.kind)&&
  Number.isFinite(r.yaw)&&[r.seed,r.roll,r.twist,r.sign].every(n=>n==null||Number.isFinite(n))&&
  (r.mode==null||[0,1,2,3].includes(r.mode)))
}
function deck(p: Point) {
 return base(p) && v3(p.feet) && p.feet[0]>=0 && p.feet[0]<=112 && p.feet[2]>=0 && p.feet[2]<=82 &&
   p.feet[1]>=0 && p.feet[1]<=4.01 && flat(p.q) && (p.wave==null||flat(p.wave)) &&
   (p.bugs==null || Array.isArray(p.bugs)&&p.bugs.length<=192&&p.bugs.every(unit))
}
function cabin(p: Point) {
 if(!base(p)||p.postOnly||p.review55||![p.bodies34,p.bodies35].every(remains))return false
 if(p.duct60!=null&&![0,1,2,3].includes(p.duct60))return false
 if(p.final60)return p.rescue36===10&&['echo','lift55','sever55','seal55','counter','branch55','sterile','check55'].includes(p.final60)
 if(p.rescue36)return [1,2,3,5,6,8,9,10].includes(p.rescue36)
 if(p.end36)return true
 return numbers([p.h,p.x,p.z]) && (p.h===0||p.h===8||Math.abs(p.h-14.86)<.001) && Math.abs(p.x)<120 && Math.abs(p.z)<60
}
export function decode60(raw:string){
 if(typeof raw!=='string'||raw.length>262144)return null
 try{
  const a=JSON.parse(raw)
  if(!record(a)||a.game!=='E9-NE01'||a.version!==1||!a.deck&&!a.cabin)return null
  if(a.deck!=null&&!deck(a.deck)||a.cabin!=null&&!cabin(a.cabin))return null
  return {deck:a.deck??null,cabin:a.cabin??null}
 }catch{return null}
}
export const HANDOFF_KEY='e9-homebound-handoff-v1'
export function flightLog(warn:(corrupt:boolean)=>void,key=JOURNAL_KEY){
 let alerted=false,unwritten=false
 function warning(bad=false){if(!alerted||bad)warn(bad);if(!bad)alerted=true}
 function read(key:string){
  let raw
  try{raw=localStorage.getItem(key)}catch{warning();return null}
  if(raw==null)return null
  try{return JSON.parse(raw)}catch{warning(true);return null}
 }
 const stored=read(key)
 const inbound=stored?.version===1?stored:key!==JOURNAL_KEY?{deck:null,cabin:null}:{deck:read('e9-director32-main'),cabin:read('e9-director32-cabin')}
 let main=deck(inbound.deck)?inbound.deck:null
 let home=cabin(inbound.cabin)?inbound.cabin:null
 if((inbound.deck&&!main)||(inbound.cabin&&!home)||(stored&&stored.version!==1))warning(true)
 function write(){
  try{
   localStorage.setItem(key,JSON.stringify({version:1,deck:main,cabin:home}))
   unwritten=false
   return true
  }catch{unwritten=true;warning();return false}
 }
 return {
  get deck(){return main},get cabin(){return home},get needsBackup(){return unwritten},
  backup(){return JSON.stringify({game:'E9-NE01',version:1,deck:main,cabin:home})},
  restore(next:ReturnType<typeof decode60>){if(!next)return false;main=next.deck;home=next.cabin;return write()},
  setDeck(p:Point){main=p;home=null;return write()},
  setCabin(p:Point){home=p;return write()},
  // The previous save on disk survives even a crash during the new intro.
  fresh(){main=home=null;unwritten=false}
 }
}

export function checkpointTitle(cp: Point, onDeck: boolean){
 const L=(en:string,zh:string)=>document.documentElement.lang==='en'?en:zh
 if(!cp)return ''
 if(!onDeck){
  if(cp.depth==='D02')return 'D–02   /   '+L('Pump room','泵房')
  if(cp.depth==='X07')return 'X–07   /   '+L('Containment','隔离处置')
  if(cp.final60==='branch55')return 'X–07   /   '+L('Valves sealed','隔离阀已锁闭')+'   '+(cp.duct60||0)+' / 3'
  if(cp.final60)return 'X–07   /   '+(cp.final60==='echo'?L('Beacon 09','九号信标'):cp.final60==='check55'?L('Quarantine','全舰复检'):L('Containment','隔离处置'))
  if(cp.end36)return L('Homecoming','归航')
  if(cp.rescue36>=9)return L('Containment','隔离处置')
  if(cp.rescue36)return L('Return capsule','归途号')
  if(cp.h>11)return L('Service bridge','回转检修桥')
  if(cp.h===0)return L('Living quarters','居住甲板')
  if(cp.bulk35)return L('Main bridge','主舰桥')
  if(cp.bridge34)return L('Life support','生命保障区')
  if(cp.gate33||cp.archive)return L('Cold-chain transfer','冷链转运')
  if(cp.h>4)return L('Research deck','科研甲板')
  return L('Living quarters','居住甲板')
 }
 const q=cp.q
 const here=sector({x:cp.feet[0],z:cp.feet[2]})
 if(here>=0&&rooms[here])return rooms[here][4]
 return q.pilot?L('Rescue bay','舰首救援坞'):q.cold?L('Navigation','导航舱'):
 q.cargo&&q.med?L('Fusion core','聚变核心'):q.med?L('Freight','货运舱'):
 q.cargo?L('Medical bay','医疗舱'):q.card?L('Transit hall','转运厅'):L('Observation','观景舱')
}

export function restartGuard(){
 const modal=document.createElement('dialog')
 modal.id='restart60'
 modal.setAttribute('aria-labelledby','confirmTitle60')
 modal.innerHTML='<small>NE–01　/　FLIGHT LOG</small><h2 id="confirmTitle60">从头开始任务？</h2><p></p><div><button autofocus>取消</button><button>开始新任务</button></div>'
 document.body.append(modal)
 const [cancel,go]=modal.querySelectorAll('button')
 let confirm:()=>void
 cancel.onclick=()=>modal.close()
 go.onclick=()=>{modal.close();confirm()}
 modal.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.code==='Escape'){e.preventDefault();modal.close()}
 })
 return (stage:string, fn:()=>void,back=false)=>{
  confirm=fn
  modal.querySelector('h2').textContent=back?'返回主甲板检查点？':'从头开始任务？'
  go.textContent=back?'返回主甲板':'开始新任务'
  modal.querySelector('p').textContent=(stage?stage+'　 /　 ':'')+(back?'到达下一个检查点时，将替换后续甲板的进度。':stage?'进入新的检查点后，将替换当前进度。':'当前任务将从开场重新开始。')
  modal.showModal()
  cancel.focus()
 }
}

// Optional local file. Import is restricted to the title, and is previewed
// before replacing the active record. Never upload or evaluate its contents.
export function logDesk(log:ReturnType<typeof flightLog>,atTitle:()=>boolean,refresh:()=>void,active=()=>log){
 const menu=document.querySelector<HTMLElement>('#menu .tools')
 const open=document.createElement('button')
 open.id='records60';open.type='button';open.title='任务存档'
 open.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18v13H3z M2 3h20v4H2z M9 11h6"/></svg><span>存档</span>'
 menu.prepend(open)
 const dlg=document.createElement('dialog')
 dlg.id='desk60';dlg.setAttribute('aria-labelledby','logTitle60')
 dlg.innerHTML='<small>NE–01　 /　 FLIGHT LOG</small><button type="button" data-close autofocus aria-label="关闭">×</button><h2 id="logTitle60">任务存档</h2><strong></strong><p></p><section><button data-export>导出进度</button><button data-import>导入进度</button><input type="file" accept=".json,application/json" hidden></section><article hidden><div></div><button data-cancel>取消</button><button data-use>使用这份存档</button></article><output role="status"></output>'
 document.body.append(dlg)
 const [close,output,input,cancel,accept]=dlg.querySelectorAll('button')
 const file=dlg.querySelector('input'),stage=dlg.querySelector('strong'),hint=dlg.querySelector('p'),say=dlg.querySelector('output')
 const row=dlg.querySelector('section'),ask=dlg.querySelector('article')
 let proposed=null,cycle=0
 function reset(){
  cycle++;proposed=null;say.textContent='';file.value=''
  const current=active()
  stage.textContent=current.deck||current.cabin?'当前检查点　·　'+checkpointTitle(current.cabin||current.deck,!current.cabin):'还没有检查点'
  hint.textContent=current!==log?'接管进度独立保存。可以在这里导出，正篇进度不变。':atTitle()?'进度自动保存在当前浏览器。更换电脑或移动游戏前，可导出最近的检查点。':'可以带走最近的检查点。要导入其他存档，请返回封面。'
  output.disabled=!current.deck&&!current.cabin;input.hidden=!atTitle()
  ask.hidden=true;row.hidden=false
 }
 open.onclick=()=>{reset();dlg.showModal();close.focus()}
 close.onclick=()=>dlg.close()
 dlg.addEventListener('close',()=>cycle++)
 dlg.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.code==='Escape'){
   e.preventDefault()
   if(ask.hidden)dlg.close()
   else {reset();input.focus()}
  }
 })
 output.onclick=()=>{
  const data=active().backup()
  if(!decode60(data)){say.textContent='存档数据不完整，无法导出';return}
  const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type:'application/json'}))
  a.href=url;a.download=(active()===log?'E9-Homebound-':'E9-Handoff-')+new Date().toISOString().slice(0,19).replace(/[^0-9]/g,'')+'.json'
  a.click();setTimeout(()=>URL.revokeObjectURL(url),60000)
 }
 input.onclick=()=>{file.value='';file.click()}
 file.onchange=async()=>{
  const f=file.files?.[0],id=++cycle
  if(!f||!atTitle())return
  try{proposed=f.size<=262144?decode60(await f.text()):null}catch{proposed=null}
  if(id!==cycle||!dlg.open)return
  if(!proposed){say.textContent='无法读取这份存档，现有进度未变。';return}
  say.textContent=''
  ask.querySelector('div').textContent='导入检查点　·　'+checkpointTitle(proposed.cabin||proposed.deck,!proposed.cabin)
  hint.textContent=log.deck||log.cabin?'导入后将替换当前进度。':'确认后可从封面继续任务。'
  ask.hidden=false;row.hidden=true;cancel.focus()
 }
 cancel.onclick=()=>{reset();input.focus()}
 accept.onclick=()=>{
  if(!proposed||!atTitle())return
  log.restore(proposed);refresh();dlg.close()
 }
}

