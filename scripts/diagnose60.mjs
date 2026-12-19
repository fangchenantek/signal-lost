// Instrumentation lives outside the game and is opt-in. Link time, GPU driver
// waits and main-thread work are different quantities and can overlap.
export function measureStages(){
 const now=()=>Math.round(performance.now())
 const data=window.__diag60={steps:[],shaders:[],slow:[],frames:[],driver:'',stamp:[]}
 const mark=(s)=>data.steps.push([now(),s,data.shaders.length])
 let last
 document.addEventListener('DOMContentLoaded',()=>{
  const load=document.querySelector('#loading32')
  const read=()=>{
   const s=load.hidden?'ready':load.querySelector('span')?.textContent
   if(s!==last){last=s;mark(s)}
  }
  new MutationObserver(read).observe(load,{childList:true,attributes:true,attributeFilter:['hidden'],subtree:true});read()
 })
 const proto=WebGL2RenderingContext.prototype,lookup=new WeakMap,compiled=new WeakMap
 const source=proto.shaderSource,attach=proto.attachShader
 proto.shaderSource=function(shader,str){if(str.includes('gl_FragColor'))lookup.set(shader,str);return source.apply(this,arguments)}
 proto.attachShader=function(program,shader){
  const s=lookup.get(shader)
  if(s){
   if(!data.driver){const ext=this.getExtension('WEBGL_debug_renderer_info');data.driver=ext?this.getParameter(ext.UNMASKED_RENDERER_WEBGL):'-'}
   const lights=[...s.matchAll(/uniform (DirectionalLight|PointLight|SpotLight|HemisphereLight|RectAreaLight) \w+\[ (\d+) \]/g)].map(x=>x[1][0]+x[2]).join('')
   const shaderType=s.match(/#define SHADER_TYPE (\w+)/)?.[1]
   const flags=[...s.slice(0,3100).matchAll(/#define (USE_\w+|DOUBLE_SIDED|OPAQUE|FLIP_SIDED|PHYSICAL)/g)].map(x=>x[1].replace('USE_','')).join('+')
   const o={start:now(),lights,flags,shaderType}
   data.shaders.push(o);compiled.set(program,o)
  }
  return attach.apply(this,arguments)
 }
 for(const name of ['getProgramInfoLog','getProgramParameter','linkProgram','getUniformLocation','getActiveUniform','getShaderInfoLog','getError','getInternalformatParameter','texImage2D','texSubImage2D','bufferData','drawElements','drawElementsInstanced','drawArrays','readPixels','generateMipmap','getParameter']){
  const fn=proto[name]
  proto[name]=function(...args){
   const t=now(),v=fn.apply(this,args),elapsed=now()-t
   if(name==='getProgramInfoLog'){const row=compiled.get(args[0]);if(row){row.end=now();row.wait=elapsed}}
   if(elapsed>32)data.slow.push([t,name,elapsed])
   return v
  }
 }
 let t=now()
 const frame=()=>{const n=now();if(n-t>99)data.frames.push([n,n-t]);t=n;requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
}
