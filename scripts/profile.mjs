import { chromium } from 'playwright'
import {pathToFileURL} from 'node:url'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const [name='test',count='1',mode='intro',file='docs/index.html',width=1280,height=720]=process.argv.slice(2)
fs.mkdirSync('proof',{recursive:true})
const sha256=createHash('sha256').update(fs.readFileSync(file)).digest('hex')
for(let n=0;n<+count;n++){
 const b=await chromium.launch({channel:'chrome',args:['--enable-gpu','--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({locale:'zh-CN',offline:true,viewport:{width:+width,height:+height}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,220))})
 await p.addInitScript((instrument)=>{
   window.audit={phases:[],hitches:[],steps:[],pre:[],stats:[],t0:0,ready:0,done:0}
   const a=window.audit
   const now=()=>Math.round(performance.now())
   if(instrument){
    a.slow=[];a.programs=[];a.uploads=0;a.details=[]
    let shader=new WeakMap,linked=new WeakMap
    for(const k of ['shaderSource','attachShader','linkProgram','getProgramInfoLog']){
      const proto=WebGL2RenderingContext.prototype
      const original=proto[k]
      proto[k]=function(o,s){
       if(k==='shaderSource')shader.set(o,s)
       if(k==='attachShader'){
        const t=shader.get(s)||''
        if(t.includes('gl_FragColor')){
          let d={type:t.match(/#define SHADER_TYPE (\w+)/)?.[1],len:t.length,lights:Array.from(t.matchAll(/uniform (?:DirectionalLight|PointLight|SpotLight|HemisphereLight) (\w+)\[ (\d+) \]/g),m=>m[1].slice(0,1)+m[2]),flags:Array.from(t.slice(0,2600).matchAll(/#define (USE_\w+|DOUBLE_SIDED|FLIP_SIDED|OPAQUE|PHYSICAL)/g),m=>m[1].replace('USE_','')),start:now()}
          linked.set(o,d);a.details.push(d)
        }
       }
       if(!a.info){const ext=this.getExtension('WEBGL_debug_renderer_info');a.info=[ext?this.getParameter(ext.UNMASKED_RENDERER_WEBGL):'',!!this.getExtension('KHR_parallel_shader_compile')]}
       const d=linked.get(o),start=now(),v=original.apply(this,arguments)
       if(d&&k==='getProgramInfoLog'){d.wait=now()-start;d.end=now()}
       return v
      }
    }
    for(const k of ['getProgramInfoLog','getShaderInfoLog','getActiveUniform','getActiveAttrib','checkFramebufferStatus','getError','getInternalformatParameter','clientWaitSync','getUniformBlockIndex','createProgram','linkProgram','getProgramParameter','getShaderParameter','getUniformLocation','texImage2D','texSubImage2D','bufferData','drawElements','useProgram','drawArrays','drawArraysInstanced','readPixels','getExtension','generateMipmap','getParameter']){
      const proto=WebGL2RenderingContext.prototype
      const old=proto[k]
      proto[k]=function(...args){
        const n=now(),r=old.apply(this,args),cost=now()-n
        if(cost>24)a.slow.push([k,n,cost])
        if(k==='linkProgram')a.programs.push(n)
        if(k==='texSubImage2D')a.uploads++
        return r
      }
    }
   }
   let prev,step,opening=-2
   let last=0
   const mark=()=>{let e=document.querySelector('#loading32 span');if(e&&step!==e.textContent){step=e.textContent;a.phases.push([now(),step])}}
   document.addEventListener('DOMContentLoaded',()=>{mark();new MutationObserver(mark).observe(document.querySelector('#loading32'),{childList:true,subtree:true})})
   document.addEventListener('click',e=>{if(e.target.closest('#start'))a.t0=now()},true)
   const sample=t=>{
      const n=now(),dt=n-last;last=n
      if(!a.ready&&window.booted&&!window.loading)a.ready=n
      if(a.t0){
        if(dt>90)a.hitches.push([n-a.t0,dt,+opening.toFixed(2)])
        if(!a.done)a.stats.push(dt)
        if(!window.loading&&window.render_game_to_text&&(!prev||n-prev>=90||dt>90)){
          const g=JSON.parse(render_game_to_text())
          if(g.mode==='play'){
            prev=n;opening=g.opening
            if(opening>=0)a.steps.push([n-a.t0,+opening.toFixed(2)])
            else if(!a.done)a.done=n
          }
        }
      }else if(dt>150)a.pre.push([n,dt])
      requestAnimationFrame(sample)
   }
   requestAnimationFrame(sample)
 },mode.includes('trace'))
 for(let j=0;j<(mode.includes('warm')?2:1);j++){
   await p.goto(pathToFileURL(file).href,{waitUntil:'commit',timeout:120000})
   await p.waitForFunction(()=>window.audit.ready>0,null,{timeout:200000,polling:50})
   if(!mode.includes('menu')){
     await p.click('#start',{timeout:75000})
     await p.waitForFunction(()=>window.audit.done>0,null,{timeout:200000,polling:100})
     await p.waitForTimeout(1200)
   }
   const result=await p.evaluate(()=>({...audit,tags:performance.getEntriesByType('mark').map(x=>[Math.round(x.startTime),x.name])}))
   result.errors=errors
   result.run={sha256,file,browser:b.version(),n,pass:j,width:+width,height:+height,gpu:await p.evaluate(()=>{
    const gl=document.querySelector('canvas').getContext('webgl2'),info=gl?.getExtension('WEBGL_debug_renderer_info')
    return info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'WebGL2'
   })}
   const stats=result.stats.sort((a,b)=>a-b);delete result.stats
   result.summary={ready:result.ready,play:result.done-result.t0,elapsed:result.done,p95:stats[Math.floor(stats.length*.95)],worst:stats.at(-1),over100:stats.filter(x=>x>100).length}
   fs.writeFileSync('proof/'+name+n+'-'+j+'.json',JSON.stringify(result,null,1))
   console.log(name,n,j,result.summary,result.phases,result.hitches.slice(0,18),errors)
   assert.deepEqual(errors,[])
   if(!mode.includes('menu'))assert(result.steps.length>20&&result.done>result.t0+35000,'This run did not include the entire prologue')
 }
 }finally{await b.close()}
}
