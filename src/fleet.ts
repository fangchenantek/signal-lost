import {rupture} from './rupture'
import * as T from 'three'
import {ark} from './ark'
import {reflections} from './materials'
import {refit,plate} from './shipwright'
import {sky,box,group,label,batch,glow,tube,metal,rnd} from './art'

// Consecutive octagonal stations define a continuous tapered pressure hull.
export function loft(p,m,stations){
 const verts=[],uv=[],ids=[]
 const section=[[1,.58],[.66,1],[-.66,1],[-1,.58],[-1,-.58],[-.66,-1],[.66,-1],[1,-.58]]
 for(let i=0;i<stations.length-1;i++){
  const A=stations[i],B=stations[i+1]
  for(let k=0;k<8;k++){
   let b=verts.length/3
   for(let station of [A,B])for(let side of [k,(k+1)%8]){
    let [x,y,z,h,w]=station,[u,v]=section[side]
    verts.push(x,y+u*h,z+v*w);uv.push(station===A?0:1,side===k?0:1)
   }
   ids.push(b,b+1,b+2,b+2,b+1,b+3)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(ids);geo.computeVertexNormals()
 let mesh=new T.Mesh(geo,typeof m==='string'?new T.MeshBasicMaterial({color:m}):m)
 p.add(mesh);return mesh
}
export function fleet(scene){
 sky(scene);reflections(scene);scene.environmentIntensity=.3
 const sun=new T.DirectionalLight(0xffe2bb,3.6),rim=new T.DirectionalLight(0x97c7ff,2.38)
 sun.position.set(5,8,-12);rim.position.set(-3,.4,2)
 scene.add(sun,rim,new T.HemisphereLight(0xbce8ff,0x1a3e6a,.54))
 const g=group(scene),ink=metal(0x141d2a),silver=plate(0xb2b9b9),mid=plate(0x5e7180),orange=plate(0xbe5629)
 const spine=(m,...a)=>loft(g,m,a.map(([x,y,h,w])=>[x,y,0,h,w]))
 spine(ink,[-3.6,0,0,0],[-3.45,0,.45,.71],[-2,0,.66,.89],[1.6,0,.48,.62],[4.8,.04,.09,.14],[4.84,0,0,0])
 spine(silver,[-3.47,.04,0,0],[-3.16,.09,.47,.76],[-1.84,.1,.68,.96],[-1.22,.13,.66,.89],[.32,.14,.46,.68],[.48,.12,0,0])
 spine(mid,[-2.8,.41,0,0],[-2,.61,.23,.49],[-.76,.71,.26,.48],[1.6,.37,.09,.27],[2,.23,0,0])
 spine(ink,[-1.68,.76,0,0],[-1.13,.87,.21,.49],[-.45,.89,.18,.45],[.46,.63,0,0])
 spine(silver,[-1.46,.97,0,0],[-1.01,1.07,.09,.47],[-.56,1.05,.08,.42],[.3,.74,0,0])
 spine(silver,[.17,.08,0,0],[.38,.06,.53,.7],[1.96,.08,.46,.63],[3.82,.12,.23,.41],[4.73,.06,.12,.19],[4.85,.04,0,0])
 spine(orange,[1.95,.08,.465,.64],[2.18,.085,.442,.614])
 spine(mid,[-2,-.37,0,0],[-1.7,-.47,.26,.74],[.36,-.37,.21,.59],[3.55,-.14,0,0])
 for(let s of [-1,1]){
  function flank(m,...a){return loft(g,m,a.map(([x,y,z,h,w])=>[x,y,z*s,h,w]))}
  flank(mid,[-3.25,-.25,1.58,0,0],[-2.74,-.14,1.47,.19,1.11],[-1.6,-.12,1.28,.25,.99],[.2,-.09,.73,.11,.42],[1,-.1,.56,0,0])
  flank(silver,[-3.2,-.15,1.95,0,0],[-2.94,-.05,1.79,.32,.43],[-1.8,-.02,1.66,.43,.42],[-.4,-.05,1.4,.28,.3],[1.98,.02,.96,.08,.095],[2.1,.02,.93,0,0])
  flank(orange,[-2.44,-.03,1.75,.395,.45],[-2.22,-.025,1.71,.42,.45])
  flank(ink,[-2.94,-.02,2.24,0,0],[-2.59,-.02,2.18,.124,.06],[-1.37,-.04,2,.088,.064],[.94,0,1.32,0,0])
  flank(silver,[-3.1,.08,1.76,0,0],[-3,.71,2.21,.15,.04],[-2.67,.59,2.11,.18,.061],[-1.19,.21,1.6,0,0])
  flank(ink,[-3.5,-.06,.45,.39,.4],[-3,-.04,.51,.44,.44],[-1.8,.1,.61,.34,.41],[.62,.08,.71,0,0])
  for(let j=0;j<17;j++){
   box(g,j%4?'#d3fcff':ink,-1.24+j*.055,.947,.482*s,.043,.031,.032)
   box(g,ink,-2.82+j*.075,.344+j*.005,s*(1.81-j*.008),.04,.025,.37).rotation.y=s*.27
   box(g,j%5?'#fff6ca':ink,2.34+j*.081,.05,s*(.613-j*.01),.042,.024,.025)
  }
  for(let j=0;j<6;j++){
   let x=-1.85+j*.29
   flank(j===2?orange:mid,[x,.08,1.04-j*.039,.21,.077],[x+.18,.12,1-j*.039,.32,.11],[x+.24,.13,.95-j*.039,.31,.1])
  }
  for(let [x,y,z,r] of [[-3.61,0,.46,.436],[-3.28,-.07,1.83,.34]]){
   for(let i=0;i<8;i++)tube(g,i%2?mid:ink,x+i*.064,y,s*z,r*(2.03+i*.018),.066,r*(2.03+i*.018)).rotation.z=Math.PI/2
   if(s===1&&z>1)continue
   for(let [i,c] of ['#0c1f34','#21cbff','#d8ffff'].entries())tube(g,c,x-.04-i*.008,y,z*s,r*(1.78-.36*i),.02,r*(1.78-.36*i)).rotation.z=Math.PI/2
   const jet=glow(g,0x29bfff,x-.11,y,z*s,1.79,1.46,1.14);jet.material.depthTest=true
   let flare=glow(g,0x33adff,x-.35,y,z*s,2.04,.099,.94);flare.material.rotation=.35;flare.material.depthTest=true
  }
 }
 for(let i=0;i<32;i++){
  let x=-2.2+rnd()*1.25,z=(rnd()-.5)*.76
  box(g,mid,x,.76,z,.022,.07+rnd()*.35,.022)
 }
 for(let i=0;i<7;i++)box(g,mid,-1.14+i*.045,1.14,(rnd()-.5)*.4,.014,rnd()*.72,.014)
 for(const side of [-1,1]){
  // Armoured ferry band spanning the two rings, with the badge on the outer face.
  box(g,ink,1.104,.04,side*1.193,2.05,.444,.287)
  box(g,ink,1.104,.04,side*1.342,1.98,.386,.018)
  label(g,'E9   /   NEW EARTH',1.104,.04,side*1.357,1.85,.329,'#bdd4da',side<0?Math.PI:0)
 }
 
 refit(g);ark(g);batch(g)
 sun.target=g;sun.castShadow=true;sun.shadow.mapSize.set(1536,1536)
 Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:48})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.008;sun.shadow.bias=-.00018
 g.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.castShadow=o.receiveShadow=true})
 rupture(g)
 g.rotation.set(.25,.49,.19)
 return g
}
