import * as T from 'three'
import midnight from './midnight.svg'
import bluehour from './bluehour.svg'
import {at,bevel,face,black,brass,lamp} from './atelier'
export function paintings(p){
 const imgs=[midnight,bluehour].map(svg=>{
  const im=new Image()
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
  return im
 })
 for(const [index,x,y,z,yaw,w] of [[0,1.671,1.866,3.424,Math.PI,.971],[1,2.887,1.866,3.424,Math.PI,.971]]){
  const g=at(p,x,y,z,yaw),h=w*9/7
  const tex=new T.Texture(imgs[index])
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  imgs[index].onload=()=>tex.needsUpdate=true
  bevel(g,black,0,0,0,w+.162,h+.165,.087)
  bevel(g,brass,0,0,.042,w+.12,h+.12,.028,.006)
  bevel(g,0xe9dfc3,0,0,.059,w+.105,h+.105,.012,.003)
  face(g,new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.26,roughness:.77}),0,0,.067,w,h)
  bevel(g,brass,0,h*.5+.188,.158,w*.62,.047,.057)
  for(let k of [-1,1])bevel(g,black,k*.17,h*.5+.188,.069,.028,.031,.199)
  bevel(g,'#fff1c5',0,h*.5+.163,.156,w*.58,.008,.021)
  lamp(g,0xffdeab,0,h*.5+.114,.359,1.57,1.716)
 }
}
