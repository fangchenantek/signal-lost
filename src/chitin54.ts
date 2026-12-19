import * as T from 'three'

// Tangent U runs from the joint to the tip. The two sides of a scute
// share a growth centre, but shift the pigment independently per plate.
function maps(bone=false){
 const n=384,N=n*n, pi=Math.PI
 const color=new Uint8Array(4*N),surface=new Uint8Array(4*N),normal=new Uint8Array(4*N),z=new Float32Array(N)
 let seed=bone?13501:15251
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 const smooth=t=>t*t*(3-2*t)
 const data=Float32Array.from({length:128*128},rand)
 const f=(x,y)=>data[(y&127)*128+(x&127)]
 function noise(x,y){
  const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j)
  return (f(i,j)*(1-u)+f(i+1,j)*u)*(1-v)+(f(i,j+1)*(1-u)+f(i+1,j+1)*u)*v
 }
 const byte=x=>Math.min(255,Math.max(0,Math.floor(x*255)))
 for(let i=0;i<N;i++){
  const u=(i%n)/n,v=Math.floor(i/n)/n,t=v*2-1
  const coarse=noise(6*u,5*v),fine=noise(37*u,34*v),mottle=.58*coarse+.24*noise(16*u,19*v)+.18*fine
  const wrinkle=noise(27*u,110*v),grain=rand()-.5
  const ridges=u+.186*t*t+.021*coarse+.003*fine
  const ring=(.5+.5*Math.cos(2*pi*19*ridges))**4
  const threads=(.5+.5*Math.cos(2*pi*(69*v+2.8*u*t+coarse+.44*fine)))**3
  const pit=Math.max(0,1-6.4*(1-noise(72*u,65*v)))
  const wear=Math.max(0,(.31-mottle)*3)
  const h=bone?.34*mottle+.248*threads+.074*wrinkle:.24*coarse+.21*fine+.25*ring+.067*threads+.164*wrinkle
  z[i]=h+grain*.076-pit*.62
  const value=.57+.62*mottle+.11*grain-.35*pit+(bone?.083*threads:.132*ring-.072*threads)
  const k=i*4
  color[k]=byte(value+wear*.41);color[k+1]=byte(value+.053*coarse-wear*.09);color[k+2]=byte(value+.093*(fine-.5)-wear*.41);color[k+3]=255
  surface[k]=255;surface[k+1]=byte(.32+.72*noise(9*u,12*v)+.16*pit+.14*ring);surface[k+2]=255;surface[k+3]=255
 }
 for(let i=0;i<N;i++){
  const x=(z[i%n?i-1:i]-z[(i+1)%n?i+1:i])*2.24,y=(z[i<n?i:i-n]-z[i>=N-n?i:i+n])*2.24
  const k=i*4,d=.5/Math.hypot(x,y,1)
  normal[k]=byte(.5+x*d);normal[k+1]=byte(.5+y*d);normal[k+2]=byte(.5+d);normal[k+3]=255
 }
 const tex=(array,albedo=false)=>{
  const a=new T.DataTexture(array,n,n)
  a.magFilter=T.LinearFilter;a.minFilter=T.LinearMipmapLinearFilter;a.generateMipmaps=true
  a.anisotropy=4
  if(albedo)a.colorSpace=T.SRGBColorSpace
  a.needsUpdate=true;return a
 }
 return {map:tex(color,true),normalMap:tex(normal),roughnessMap:tex(surface)}
}
const scale=maps(),tooth=maps(true)
export const plates=new T.MeshStandardMaterial({...scale,normalScale:new T.Vector2(.64,.67),vertexColors:true,roughness:.81,metalness:.115,side:T.DoubleSide})
export const cuticle=new T.MeshStandardMaterial({...scale,color:0x34273a,normalScale:new T.Vector2(.93,.94),roughness:.94,metalness:.04})
export const dentin=new T.MeshStandardMaterial({...tooth,color:0xf1d5a6,normalScale:new T.Vector2(.57,.51),roughness:.788,metalness:.053})
export const tendon=new T.MeshStandardMaterial({...tooth,color:0xb59261,roughness:.74,metalness:.074})

