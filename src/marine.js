// Reef V6.1 parametric geometry, reduced subdivisions for a shared FPS scene.
import * as THREE from 'three'
export function marine(){
const T=THREE,V=T.Vector3,{PI:P,sin:S,cos:C,sqrt:Q,pow:pow,abs:A,min,max}=Math,U=P*2,vec=(...a)=>new V(...a),mix=(a,b,k)=>a+(b-a)*k,cl=(v,a=0,b=1)=>max(a,min(b,v));
let seed=6129;function R(a=0,b=1){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return mix(a,b,seed/4294967296)}
const pick=a=>a[Math.floor(R(0,a.length))],rgb=c=>typeof c=='number'?new T.Color(c):c,tint=(c,f)=>rgb(c).clone().multiplyScalar(f),blend=(a,b,f)=>rgb(a).clone().lerp(rgb(b),f);
const sand=(x,z)=>.26+.037*S(3*x+z)+.022*C(z*5-x*3)+.012*S(z*14+x+S(x*4))+.08*(1-z*.45)+.12*C(x*1.6+z)*C(z*.8);
let pos=[],idx=[],cols=[],uvs=[],props=[];
function grid(a,b,fn,color,k=0,flip=false){let h=pos.length/3;for(let j=0;j<=b;j++)for(let i=0;i<=a;i++){
 let u=i/a,v=j/b,p=fn(u,v),c=rgb(typeof color==='function'?color(u,v,p):color);
 pos.push(p.x,p.y,p.z);cols.push(c.r,c.g,c.b);uvs.push(u,v);props.push(k);
 if(i*j){let t=h+j*(a+1)+i,r=t-a-1;if(flip)idx.push(r-1,t-1,r,r,t-1,t);else idx.push(r-1,r,t-1,t-1,r,t)}
}}
function ball(x,y,z,a,b,c,m,k=0,l=6,h=4){grid(l,h,(u,v)=>vec(x+a*C(U*u)*S(P*v),y-b*C(P*v),z+c*S(U*u)*S(P*v)),m,k,true)}
function tube(pts,r,m,k=0,a=7,b=pts.length*2){let path=new T.CatmullRomCurve3(pts),F=path.computeFrenetFrames(b,false),q=path.getPoints(b);grid(a,b,(u,v)=>{let j=Math.round(v*b),w=typeof r==='function'?r(v):r;return q[j].clone().addScaledVector(F.normals[j],w*C(u*U)).addScaledVector(F.binormals[j],w*S(u*U))},m,k)}
function geom(){let g=new T.BufferGeometry();for(let [key,arr,d] of [['position',pos,3],['clr',cols,3],['uv',uvs,2],['kind',props,1]])g.setAttribute(key,new T.Float32BufferAttribute(arr,d));g.setIndex(idx);g.computeVertexNormals();pos=[];cols=[];uvs=[];props=[];idx=[];return g}
let rocks=[];
function rock(x,y,z,a,b,c){
 rocks.push({x,y,z,a,b,c});let f=R(0,50),m=pick([0x635a60,0x645b5a,0x705958,0x485954]);
 grid(22,14,(u,v)=>{let i=C(u*U)*S(v*P),j=-C(v*P),l=S(u*U)*S(v*P),t=1+.14*S(5*i+f)*S(6*j+1)*C(5*l)+.091*S(13*i+9*l)*C(j*11+f)+.047*S(23*j+11*l)*C(23*i+f);return vec(x+a*i*t,y+b*j*t,z+c*l*t)},(u,v,p)=>tint(blend(m,0x943e67,cl(S(p.x*8+f)+C(p.z*9+p.y*6)-.63)*.72),R(.64,1.17)),2,true)
}
grid(80,44,(u,v)=>vec(9*u-4.5,sand(9*u-4.5,2-v*4),2-v*4),0xe8c79f,1);
for(let s of [-1,1]){
 grid(120,3,(u,v)=>vec(u*9-4.5,v*sand(u*9-4.5,2*s),2*s),0xa98664,1);
 grid(60,3,(u,v)=>vec(s*4.5,v*sand(s*4.5,4*u-2),4*u-2),0xa98664,1)
}
for(let j=0;j<340;j++){let x=R(-4.46,4.46),z=R(-1.97,1.97),r=.004+.019*R()**5;ball(x,sand(x,z)-r*.09,z,r,r*(.38+.11*C(x*11)),r*(.71+.17*S(z*71)),tint(pick([0xe0b887,0xebdccc,0xaf9579,0xfff3db]),R(.72,1.15)),0,6,4)}
for(let a of [[-2.6,.65,-.5,1.6,.78,1.08],[-3.13,1.48,-.68,.81,.91,.72],[-1.94,1.35,-.33,.64,.81,.74],[-2.58,2.03,-.8,.8,.45,.54],[-1.14,.6,-.55,.89,.64,.79],[-3.59,.69,.19,.7,.65,.62],[2.68,.73,-.65,1.44,.68,.95],[3.25,1.31,-.77,.75,.63,.67],[1.84,.68,.19,.87,.57,.73],[2.69,.58,.76,.7,.37,.47]])rock(...a);
for(let j=0;j<17;j++){let x=pick([-1,1])*R(1,4.16),z=R(.19,1.08),r=R(.15,.43);rock(x,sand(x,z),z,r,r*R(.68,1.35),r*.82)}
function branch(o,d,len,r,h,m){
 function smoothCup(x){x=cl(x);return x*x*(3-2*x)}
 let mid=o.clone().addScaledVector(d,len*.56),e=o.clone().addScaledVector(d,len);mid.x+=R(-.18,.18)*len;mid.z+=R(-.2,.2)*len;
 tube([o,mid,e],v=>r*(1-.3*v)*(.985+.049*S(v*21+e.x*33)),(_,v)=>blend(m,0xffedc2,h===0?v**4*.58:v*.13),3,9,6);
 if(h>=1)for(let i=1;i<=2;i++){
  const v=i*.159,a=i*2.4+e.x*4,axis=(v<.5?mid.clone().sub(o):e.clone().sub(mid)).normalize();
  const out=vec(C(a),.14,S(a));out.addScaledVector(axis,-out.dot(axis)).normalize();
  const pt=(v<.5?o.clone().lerp(mid,v*2):mid.clone().lerp(e,v*2-1)).addScaledVector(out,r*(.71-v*.25));
  const front=out.clone().addScaledVector(axis,.55+.28*S(a)).normalize(),side=vec().crossVectors(axis,out).normalize(),rim=vec().crossVectors(front,side);
  grid(8,4,(u,t)=>{
   const ang=u*U,b=r*.31*(1+.07*S(ang*4))*(1-.23*t)*(1-smoothCup((t-.75)*4));
   return pt.clone().addScaledVector(front,r*(.83*S(t*2.16)-.29*smoothCup((t-.75)*4))).addScaledVector(side,b*C(ang)).addScaledVector(rim,b*S(ang))
  },(_,t)=>blend(tint(m,.79),blend(m,0xffefce,.32),S(P*t)**.5),3)
 }
 if(!h){
  const axial=e.clone().sub(mid).normalize(),X=vec().crossVectors(axial,vec(0,0,1)).normalize(),Z=vec().crossVectors(axial,X);
  grid(9,5,(u,v)=>{
    const a=U*u,rad=r*(.72+.048*S(5*a)-.72*smoothCup((v-.55)/.45));
    return e.clone().addScaledVector(axial,r*(.66*S(v*P)-.13)).addScaledVector(X,rad*C(a)).addScaledVector(Z,rad*S(a))
  },(_,v)=>blend(blend(m,0xffebc5,.45+.38*S(v*P)),tint(m,.55),smoothCup((v-.55)/.45)),3);
  return
 }
 for(let j=0;j<3;j++){let a=j*U/3+R(-.9,.9);branch(j===2?mid:e,vec(d.x*.48+C(a)*R(.3,1),R(.31,1),d.z*.46+S(a)*.7).normalize(),len*R(.58,.84),r*.7,h-1,m)}
}
for(let [x,y,z,r,m] of [[-3.04,2.05,-.84,.52,0xa26ae5],[-1.87,1.85,-.43,.51,0xff6743],[-.89,.92,-.54,.35,0xffb852],[3.19,1.68,-.75,.52,0xf085ab],[2.26,1.19,-.98,.42,0x55cec0]]){
 for(let j=-1;j<=1;j++)branch(vec(x,y,z),vec(j*.96,.92,R(-.46,.46)).normalize(),r,.079,2,m)
}
function brain(x,y,z,r,m){grid(82,48,(u,v)=>{let a=C(U*u)*S(P*v),b=-C(P*v),c=S(U*u)*S(P*v),t=r*(1+.036*S(34.68*(y+b*r*.79)+4.1*S(.26*51*(x+a*r)+1.4*S(.23*51*(z+c*r)))+3.6*S(.32*51*(z+c*r)+1.2*C(.26*51*(y+b*r*.79)))));return vec(x+a*t,y+b*t*.79,z+c*t)},m,4,true)}
brain(-2.31,1.06,.64,.62,0x99bf4e);brain(3.29,1.12,.26,.63,0xe9894c);
const polyps=[];
// Raised oral disk, radial septa and staggered rings of bulb tentacles.
{
 const disk=(u,v)=>{let a=U*u,r=.61*v*(1+.054*C(7*a));return vec(1.74+r*C(a),1.225-.22*v*v+.033*S(a*9)*v+.009*S(a*64)*v,.58+r*.89*S(a))};
 grid(56,14,disk,(u,v)=>blend(0x813954,0x277e64,cl(v*1.5+.12*C(64*U*u))),25,true);
 grid(56,14,(u,v)=>vec(1.74+C(U*u)*(.115+.021*S(P*v))*(1-v),1.235+.029*S(U*v)-.027*v,.58+.061*S(U*u)*(1-v)),(_,v)=>blend(0xffab87,0x34172d,cl(v*1.7)),25);
 grid(64,18,(u,v)=>{let q=disk(u,1);return vec(1.74+(q.x-1.74)*(.65+.35*v),.56+(q.y-.56)*v,.58+(q.z-.58)*(.65+.35*v))},(u,v)=>tint(0x694347,.65+.33*v+.19*C(u*U*41)),25);
 const keep=seed;
 for(let ring=0;ring<6;ring++){
  let num=11+ring*7;
  for(let j=0;j<num;j++){
   const a=U*(j+R(-.19,.19))/num+ring*.542,r=.29+.135*ring+R(-.035,.035),p=disk(a/U,r);
   const dx=C(a)*r*.33+R(-.046,.046),dz=S(a)*r*.33+R(-.046,.046),h=R(.42,.69)*(1.1-.44*r);
   polyps.push({center:vec(p.x+dx*.8,p.y+h*.76,p.z+dz*.8),data:[[p.x,p.y-.01,p.z,h],[dx,dz,R(.024,.036),R(0,U)],[R(),R(),R(),0]]})
  }
 }
 seed=keep;for(let i=0;i<1500;i++)R()
}

for(let {data:[[x,y,z,h],[dx,dz,r,phase]]} of polyps){
 grid(7,8,(u,v)=>{let a=u*U,b=r*(.74+.51*S(2.2*v))*Q(1-v**9)
 return vec(x+dx*v+.049*S(v*5+phase)*v+C(a)*b,y+v*h,z+dz*v+S(a)*b)},(_,v)=>blend(0x1fac8c,0xffbf9a,v**3),34)
}
function isolateShell(key,x,z,build){build()}
isolateShell('clam',-.48,1.12,()=>{ball(-.48,.218,1.12,.35,.182,.24,0x937e60,0,30,16);for(let s of [-1,1])grid(64,14,(u,v)=>{let a=(u-.5)*P,fl=.8+.2*C(14*a),r=Q(v)*.44*fl;return vec(-.48+.56*S(a)*(.28+.72*Q(v)),.052+v*.559+.067*C(14*a)*v+.063*S(P*v)+.08*S(a)**2,1.12+s*r*C(a)*(1+.062*S(64*a)+.04*C(117*v)))},(u,v)=>tint(blend(0xaa8562,0xffe5a3,v),.83+.107*S(177*v+3*S(14*u))+.056*S(324*u)),0,s>0);
grid(66,17,(u,v)=>{let a=(u-.5)*P;return vec(-.48+.54*S(a),.609+.058*C(14*a)+.036*C(U*v)+.015*S(6*U*v)+.08*S(a)**2,1.12+.442*(2*v-1)*C(a)*(.9+.1*C(14*a)))},(u,v)=>blend(0x28229c,0x19e4dc,.5+.5*C(v*41+S(42*u)*3+S(u*96))),5);});
// Foliose corals with irregular whorls and a pale growing margin
for(let [x,y,z,r,col] of [[-3.43,1.39,.06,.66,0xe84d27],[-1.78,1.31,.23,.47,0xf69846],[2.69,1.29,-.16,.53,0xb066bc],[3.84,.76,.11,.44,0x69c290]]){
 for(let j=0;j<4;j++){
  let f=R(0,5),a=r*(1-j*.135);
  grid(89,13,(u,v)=>{let t=u*U,b=v*a*(1+.14*S(4*t+f)+.068*S(9*t+f)+.02*C(19*t));
   return vec(x+b*C(t)-j*.033,y+j*.119+.137*v*v+.043*v*S(7*t+f)+.014*v*C(21*t)+.06*v*S(t),z+b*S(t)-j*.054)},
   (u,v)=>blend(tint(col,.39+.71*v+.079*S(u*352)),0xffd2a2,v**17),3,true)
 }
}
// Encrusting coralline growth and piles of shell grit
// Tubular filter sponges
for(let [x,y,z] of [[-1.66,.61,.91],[3.63,.68,.63],[-3.88,.72,.63]]){
 for(let j=0;j<10;j++){
 let a=j*2.4,l=R(.16,.46),r=R(.037,.081);
 grid(10,9,(u,v)=>{let h=v<.85?v/.85:1-(v-.85)*1.67,w=r*(.87+.13*h+.052*S(6*U*u))*(v>.85?.69:1);return vec(x+C(a)*(.089+h*.14)+w*C(U*u),y+h*l+.012*S(U*u),z+S(a)*(.092+h*.105)+w*S(U*u))},(_,v)=>v>.91?0x501535:v>.73?0xffbf54:0xef6124,3)
 }}

const restoreSeed=seed;
// Seagrass from small rhizome clusters. Arc-length centerline, tapered folded ribbon.
for(let [x,z,L,bunches] of [[-4.02,-1.48,3.48,9],[-3.96,.12,1.94,4],[3.91,-1.49,3.43,9],[4.04,.11,1.77,4],[.41,-1.42,1.92,6],[-.42,-1.49,1.24,4],[1.04,.36,.79,3],[-2.61,.91,.55,3],[2.86,1.11,.66,3],[-1.1,.9,.48,2]]){
 for(let i=0;i<bunches;i++){
 let X=x+R(-.27,.27),Z=z+R(-.19,.19),a=R(0,U);
 for(let j=0;j<8;j++){
 let dir=a+2.4*j,m=pick([0x427931,0x849930,0x387545,0x69a54a,0x25704e]),len=L*R(.81,1.07)*(1-.078*j),wide=R(.032,.064)*min(1,L+.12),phase=R(0,U),curl=.32+j*.196;
 let start=vec(X+.031*C(dir),sand(X,Z)-.055,Z+.031*S(dir)),line=[start];
 for(let k=1;k<=26;k++){let v=k/26,ang=curl*v**1.65+.19*S(6*v+phase),p=line[k-1].clone().addScaledVector(vec(S(ang)*C(dir)+.095*S(5*v+phase),C(ang),S(ang)*S(dir)*.76).normalize(),len/26);
 p.x=cl(p.x,-4.21,4.21);p.z=cl(p.z,-1.83,1.74);line.push(p)}
 grid(4,14,(u,v)=>{let k=Math.round(26*v),q=line[k],t=line[min(26,k+1)].clone().sub(line[max(0,k-1)]).normalize(),a=dir+v*1.92+.48*S(phase+v*5.),side=vec(C(a),0,S(a)),f=side.clone().cross(t).normalize();side=t.clone().cross(f).normalize();
 let w=wide*(.64+.39*S(v*P))*(1-.97*v**9);
 return q.clone().addScaledVector(side,(2*u-1)*w).addScaledVector(f,w*(.3*A(2*u-1)+.079*S(v*23+phase)*u))},
 (u,v)=>blend(tint(m,.38+.86*Q(v)),0xd1c164,.28*v**4+.081*C(21*u)+.04),13)
 }
 }}

function scallop(x,z,r,angle,tone,open){
 const H=sand(x,z)+r*.253,span=open?.29:.038;
 function shellPoint(i,j,h){return vec(x+r*(C(angle)*i+S(angle)*(j-.57)),H+r*h,z+r*(C(angle)*(j-.57)-S(angle)*i))}
 function shell(u,v,side,inner=0){
  let theta=(u-.5)*2.04,groove=C(U*17*u),l=v*(1.12-.24*(2*u-1)**4+.014*groove);
  let j=l*C(theta),i=l*S(theta)+.073*(2*u-1)*(1-v);
  let dome=.201*S(P*v)*S(P*u)**.58,flute=.032*(1-C(U*v))*.5*groove+.006*v*S(166*v);
  let h=side*(dome+flute+.015-inner*.014);
  let a=side===1?span:0;
  return shellPoint(i,j*C(a)-h*S(a),j*S(a)+h*C(a))
 }
 for(let side of [-1,1]){
  for(let inner of [0,1])grid(156,39,(u,v)=>shell(u,v,side,inner),(u,v)=>inner?blend(0xf1b996,0xffeed9,v):tint(blend(0xffdcc4,tone,.37+.32*v+.16*S(v*32)+.08*C(87*v)),.92+.17*C(U*17*u)+.07*S(136*v)),8);
  grid(156,2,(u,v)=>shell(u,1,side,v),0xffece1,8);
  for(let d of [-1,1])grid(16,9,(u,v)=>shellPoint(d*(.061+u*.267),v*(.24-.17*u),side*.01+(side>0?span*v*.12:0)),(u,v)=>tint(tone,.91+.15*C(u*44)),8)
 }
 tube([shellPoint(-.32,0,0),shellPoint(.32,0,0)],r*.026,0xeab48f,8);
 grid(92,9,(u,v)=>shell(u,.91,-1,1).lerp(shell(u,.91,1,1),v),(_,v)=>blend(0x631f17,0xf28c41,A(v-.5)*2),8);
 if(open)for(let j=1;j<35;j++){let p=shell(j/36,.925,-1,1).lerp(shell(j/36,.925,1,1),.39);ball(p.x,p.y,p.z,.005,.005,.005,0x126583,10,6,4)}
}
isolateShell('scallop',-2.23,1.64,()=>scallop(-2.23,1.64,.269,-.36,0xfa6651,true));
isolateShell('scallop',1.44,1.61,()=>scallop(1.44,1.61,.29,-.19,0xf79744,true));
isolateShell('scallop',-3.88,1.66,()=>scallop(-3.88,1.66,.19,-.79,0xe7adcf,false));
isolateShell('scallop',3.89,.96,()=>scallop(3.89,.96,.152,1.38,0xf18058,false));

const seabed=geom()
function fishShape(clown){
 const stations=clown?
 [[0,.063,-.062,.022],[.08,.067,-.067,.027],[.19,.115,-.125,.048],[.34,.177,-.178,.088],[.54,.212,-.202,.116],[.7,.213,-.187,.125],[.81,.183,-.161,.118],[.905,.116,-.12,.087],[.97,.048,-.077,.049],[1,-.013,-.036,.003]]:
 [[0,.036,-.069,.029],[.08,.043,-.076,.032],[.17,.072,-.103,.043],[.31,.143,-.167,.071],[.48,.213,-.201,.094],[.61,.241,-.202,.107],[.73,.236,-.179,.112],[.84,.205,-.13,.106],[.925,.151,-.067,.082],[.97,.111,-.007,.059],[.991,.089,.025,.036],[1,.065,.05,.002]];
  function sample(x,key){
   x=cl(x);let j=1;while(stations[j][0]<x)j++;
   let a=stations[j-1],b=stations[j],p=stations[max(0,j-2)],q=stations[min(stations.length-1,j+1)];
   let len=b[0]-a[0],t=(x-a[0])/len;
   return mix(a[key],b[key],t*t*(3-2*t))+len*t*(1-t)*((1-t)*(b[key]-p[key])/(b[0]-p[0])-t*(q[key]-a[key])/(q[0]-a[0]))
 }
 function flank(x,y,s){
  let top=sample(x,1),bt=sample(x,2),r=(y-bt)*2/(top-bt)-1;
  return vec(x-.43,y,s*sample(x,3)*pow(max(0,1-r*r),.52))
 }
 const eyeX=clown?.849:.885,eyeY=clown?.058:.068,eyeR=clown?.046:.044;
 for(const side of [-1,1]){
  grid(20,42,(u,x)=>flank(x,mix(sample(x,2),sample(x,1),.5-.5*C(P*u)),side),0xffffff,0,side>0);
  grid(16,3,(u,v)=>{let p=flank(0,mix(sample(0,2),sample(0,1),u),side);p.z*=1-v;p.x-=v*(.016+.024*S(P*u));return p},0xffffff,31);
  // Curved cornea fitted to the local surface
  grid(40,10,(u,v)=>{
    let r=eyeR*v,a=u*U,p=flank(eyeX+r*C(a),eyeY+r*S(a),side);
    p.z+=side*(.002+.017*(1-v*v));return p
  },0xffffff,6,side>0);
  // Lips and dark line between them
  let mouth=(v,h)=>{let x=clown?.923+.077*v:.938+.062*v,p=flank(x,(clown?-.024+.002*v:.029+.029*v)-.006*S(P*v)+h*(.5+.5*v),side);p.z+=side*(clown?.002:.004);p.z*=1.-cl((v-.91)/.09);return p};
  for(const k of [4,5,3])tube(Array.from({length:14},(_,i)=>mouth(i/13,k==4?.004:k==5?-.004:0)),k==3?(clown?.0027:.0035):.0038,k==3?0x361c23:clown?0xe67237:0x70c8c5,k,6,15);
  // Pectoral fan, attached behind the operculum
  grid(22,7,(u,v)=>{
   let a=(u-.5)*1.53+(clown?.31:-.18),h=v*(clown?.246:.185)*(.55+.45*pow(max(0,S(P*u)),.46));
   return vec(.236-h*C(a),-.022-h*S(a)+.064*(.5-u),side*(sample(.666,3)*.96+.055*v+.025*S(v*P)))
  },0xffffff,2);
  grid(16,7,(u,v)=>vec(.185-.06*u-v*(.09+.105*u),(clown?-.165:-.17)-v*((clown?.084:.045)+.016*S(P*u)),side*(.033+.052*v)),0xffffff,8);
  // Short spines, a dip and a soft rounded second lobe
  grid(36,7,(u,v)=>{
   let x=side>0?.755-u*.585:.536-u*.38;
   let h=side>0?.074+.033*S(P*u)+.043*Math.exp(-(((u-.81)/.17)**2))-.036*Math.exp(-(((u-.56)/.09)**2)):.082;
   if(!clown){
     x=side>0?.722-u*.58:.492-u*.295;
     h=(side>0?.032:.049)+.014*S(P*u);
   }
   h*=pow(max(.001,S(P*u)),.48);
   return vec(x-.43-v*(.052+.032*u)*S(P*u),sample(x,side>0?1:2)+side*(-.019+v*(h+.005*C(34*P*u))),.003*S(34*P*u)*v)
  },0xffffff,1)
 }
 grid(48,12,(u,v)=>{
  let r=2*u-1,len=clown?.28-.092*pow(A(r),3):.151+.185*pow(A(r),1.6);
  if(!clown)return vec(-.396-v*(.18+.211*pow(A(r),1.82)),r*(.047+.135*v)-.016+.01*v*S(P*u),.003*v*C(38*P*u));
  return vec(-.398-v*len,r*((clown?.056:.037)+v*(clown?.119:.149)),.003*v*C(38*P*u))
 },0xffffff,7);
 const g=geom();g.userData.flank=flank;g.userData.eye=flank(eyeX,eyeY,1);g.userData.eye.z+=.019;return g
}

return {seabed,forms:[fishShape(false),fishShape(true)]}
}
