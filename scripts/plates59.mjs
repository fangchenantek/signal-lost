// Bake clean orthographic line plates from the actual game meshes. Offline build
// step only. The boot screen never needs to instantiate the rigs or a GL context.
import fs from 'node:fs'
import {deflateSync,crc32} from 'node:zlib'
import {build} from 'esbuild'
import {chromium} from 'playwright'
const program=await build({stdin:{resolveDir:process.cwd()+'/src',contents:`
import * as T from 'three'
import {returnBoat} from './return53'
import {fang} from './fang26'
import {exhibit} from './gear27'
import {boom} from './vault32'
import {head} from './optics322'
const gl=new T.WebGLRenderer({antialias:false,alpha:true})
const normal=new T.MeshNormalMaterial({side:T.DoubleSide})
const scene=new T.Scene()
scene.overrideMaterial=normal
const group=()=>new T.Group()
const boat=returnBoat(group(),true,true).root
const suit=fang(group()).root
const rig=group(),line={value:-100}
boom(rig,rig,line)
const sensor=group();head(group(),sensor)
const objects={boat,suit,rig,sensor,drive:line.drive.clone(),arc:exhibit(group(),true),powder:exhibit(group(),false)}
window.project=([name,key,w,h,angle,tilt])=>{
 const g=objects[key];scene.clear();scene.add(g)
 g.traverse(o=>{if(o.isSprite||o.isPoints||o.material?.transparent&&o.material?.depthWrite===false)o.visible=false})
 const pivot=group();scene.add(pivot);pivot.add(g)
 pivot.rotation.order='XYZ';pivot.rotation.y=angle;pivot.rotation.x=tilt
 const bounds=new T.Box3()
 pivot.updateMatrixWorld(true)
 pivot.traverseVisible(o=>{if(o.isMesh){o.geometry.computeBoundingBox();bounds.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}})
 const size=bounds.getSize(new T.Vector3),center=bounds.getCenter(new T.Vector3)
 const d=Math.max(size.y,size.x*h/w)*1.03,depth=size.z+2*d
 const cam=new T.OrthographicCamera(-d*w/h/2,d*w/h/2,d/2,-d/2,.001,depth*1.2)
 cam.position.copy(center);cam.position.z+=depth*.5
 const W=w*2,H=h*2,rt=new T.WebGLRenderTarget(W,H)
 gl.setRenderTarget(rt);gl.autoClear=false;gl.setClearColor(0,0);gl.clear();gl.render(scene,cam)
 const a=new Uint8Array(W*H*4);gl.readRenderTargetPixels(rt,0,0,W,H,a)
 scene.overrideMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
 gl.clear();gl.render(scene,cam)
 const z=new Uint8Array(a.length);gl.readRenderTargetPixels(rt,0,0,W,H,z)
 scene.overrideMaterial.dispose();scene.overrideMaterial=normal;gl.setRenderTarget(null);rt.dispose()
 const bytes=new Uint8Array((w/2+1)*h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let sum=0
  for(const i of [0,1,W,W+1]){
   const k=((H-2-y*2)*W+2*x+i)*4
   if(!a[k+3]||!z[k]&&!z[k+1])continue
   let q=.064+.064*a[k+1]/255
   for(let j of [k-4,k-4*W,k+4,k+4*W]){
    if(!a[j+3]){q=1;break}
    const step=Math.abs(z[k]-z[j]+(z[k+1]-z[j+1])/256)
    const n=Math.abs(a[k]-a[j])+Math.abs(a[k+1]-a[j+1])+Math.abs(a[k+2]-a[j+2])
    q=Math.max(q,Math.min(.96,(n-8)*.0135),Math.min(.97,(step-.19)*.85))
   }
   sum+=q
  }
  bytes[y*(w/2+1)+1+(x>>1)]|=Math.round(sum*3.75)<<(x%2?0:4)
 }
 let s='';for(let k=0;k<bytes.length;k+=8192)s+=String.fromCharCode(...bytes.subarray(k,k+8192))
 return [btoa(s),size.toArray()]
}
`},plugins:[{name:'scan',setup(b){b.onLoad({filter:/vault32\.ts$/},a=>({contents:fs.readFileSync(a.path,'utf8')+'\nexport {boom}',loader:'ts'}))}}],
 loader:{'.svg':'text'},define:{__LITE__:'true'},write:false,bundle:true})
const u=n=>{const a=Buffer.alloc(4);a.writeUInt32BE(n);return a}
const chunk=(tag,data)=>{const b=Buffer.concat([Buffer.from(tag),data]);return Buffer.concat([u(data.length),b,u(crc32(b))])}
const palette=[],alpha=[]
for(let k=0;k<16;k++){let f=k/15;palette.push(25+142*f,102+135*f,145+110*f);alpha.push(k===0?0:k<4?36+19*k:Math.min(255,91+16*k))}
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({offline:true});p.on('pageerror',e=>console.error(e.stack.slice(0,600)))
 await p.addScriptTag({content:program.outputFiles[0].text})
 const right=Math.PI/2
 for(const a of [
 ['berth','boat',1480,404,0,0],['aft','boat',414,414,-right,0],['port','boat',886,256,0,.76],
 ['front','suit',460,912,0,0],['side','suit',412,912,right,0],['back','suit',460,912,Math.PI,0],
 ['arc','arc',1136,414,right,0],['kinetic','powder',1136,414,right,0],
 ['optic','arc',306,306,0,0],['muzzle','powder',306,306,0,0],
 ['scan','rig',772,900,1.19,.28],['motor','drive',600,406,-.7,.32],['head','sensor',560,358,2.69,.18]
 ]){
  const [name,,w,h]=a,[data,size]=await p.evaluate(a=>window.project(a),a)
  const png=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([u(w),u(h),Buffer.from([4,3,0,0,0])])),chunk('PLTE',Buffer.from(palette)),chunk('tRNS',Buffer.from(alpha)),chunk('IDAT',deflateSync(Buffer.from(data,'base64'),{level:9})),chunk('IEND',Buffer.alloc(0))])
  console.log(name,png.length,size.map(n=>n.toFixed(2)))
  fs.writeFileSync('src/plates59/'+name+'.png',png)
 }
}finally{await browser.close()}
