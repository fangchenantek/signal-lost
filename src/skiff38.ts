import * as T from 'three'
import {V,box,orb,tube,glow,texture} from './art'
import {at,bevel,steel,black,brass,ice,amber,pipe,print,face,flatten,lamp} from './atelier'
import {ivory,marine as navy,gilt as gold,ember as rust,lacquer,chassis,fittings,plating} from './outer39'
import {strut} from './skiff35'
import {avionics,champagne,graphite,titanium,ebony} from './salon39'
import {fang} from './fang26'
import {console38} from './log38'
const P=Math.PI,S=T.MathUtils.smoothstep
const seal=lacquer(0x0c151b)
const glass=new T.MeshPhysicalMaterial({color:0xb6a483,transparent:true,opacity:.204,roughness:.083,metalness:.38,clearcoat:1,side:T.DoubleSide,depthWrite:false})
function disc(g,m,x,y,z,r,d,r2=r){
 const a=box(g,m,x,y,z,1,1,1,new T.CylinderGeometry(r,r2,d,48))
 a.rotation.x=P/2;return a
}
function rim(g,m,x,y,z,r,w){
 return box(g,m,x,y,z,1,1,1,new T.TorusGeometry(r,w,8,56))
}
// Loft elliptical sections along the keel, with a real split along the canopy sill.
function sweep(g,m,rows,start=0,end=2*P,n=36){
 const xyz=[],uv=[],ix=[]
 for(let j=0;j<rows.length;j++){
  const [z,y,a,b]=rows[j]
  for(let i=0;i<=n;i++){
   const f=start+(end-start)*i/n,k=xyz.length/3
   xyz.push(a*Math.sin(f),y+b*Math.cos(f),z);uv.push(i/n,j/(rows.length-1))
   if(j&&i)ix.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals()
 return box(g,m,0,0,0,1,1,1,geo)
}
function engine(p,s){
 const g=at(p,1.179*s,-.032,-2.787)
 disc(g,navy,0,0,0,.57,2.05)
 disc(g,seal,0,0,-.598,.624,1.06)
 disc(g,ivory,0,0,.512,.577,1.012,.691)
 disc(g,ivory,0,0,1.233,.322,.451,.577)
 disc(g,steel,0,0,1.524,.258,.139,.328)
 disc(g,seal,0,0,1.598,.22,.016)
 for(const [z,r,w,m] of [[1.597,.219,.018,brass],[1.464,.326,.029,navy],[1.022,.577,.012,steel],[.396,.656,.009,navy],[.014,.688,.026,gold],[-.133,.631,.039,black],[-.512,.631,.036,steel],[-.917,.57,.044,rust],[-1.129,.545,.028,brass]] as any)rim(g,m,0,0,z,r,w)
 for(let i=0;i<24;i++){
  const o=at(g,0,0,0);o.rotation.z=i*P/12
  bevel(o,navy,0,.649,.467,.052,.019,.303,.009).rotation.x=.109
  bevel(o,steel,0,.59,-.321,.11,.106,.474,.013)
  bevel(o,black,0,.633,-.319,.066,.038,.326,.009)
  bevel(o,gold,0,.524,-1.064,.096,.055,.29,.015)
  // Segmented nickel exhaust petals and throat cooling loops.
  bevel(o,i%3?graphite:titanium,0,.622,-.882,.144,.048,.479,.018).rotation.x=-.022
  bevel(o,navy,0,.649,-.885,.093,.018,.348,.006)
  for(let j=0;j<4;j++)box(o,j===1&&i%3===0?ice:ebony,0,.659,-1.015+j*.082,.064,.011,.027)
  if(i%3===0){
   pipe(o,i%2?steel:gold,[[0,.54,-.768],[0,.704,-.551],[.068,.752,-.274],[.094,.735,.005],[.098,.638,.091]],.031)
   bevel(o,rust,.098,.682,.063,.127,.088,.212)
   for(let k of [0,1])disc(o,brass,.098,.686,.179+k*.045,.031,.022)
  }
  if(i%2===0)box(o,ice,0,.352,-1.18,.021,.083,.037)
 }
 for(const [i,m] of [graphite,gold,ebony,titanium,seal].entries())
  rim(g,m,0,0,-1.115+i*.042,.633,.021)
 rim(g,champagne,0,0,-.672,.649,.015)
 for(let i=0;i<10;i++)rim(g,i===3?ice:i%2?steel:black,0,0,-1.14-i*.007,.48-i*.039,.021)
 disc(g,black,0,0,-1.145,.501,.014)
 disc(g,ice,0,0,-1.22,.079,.018)
 glow(g,0x42cfff,0,0,-1.234,1.79,1.79,.64)
 for(let j=0;j<4;j++){
  const b=at(g,s*.595,0,.774+j*.056,P*.5*s-.111*s)
  bevel(b,graphite,0,.14,.012,.025,.164,.022,.008).rotation.z=-s*.121
 }
 bevel(g,navy,.605*s,-.121,.531,.136,.209,.67,.063)
 for(let j=0;j<5;j++)box(g,ice,.678*s,-.104,.363+j*.066,.014,.049,.036)
}
export function ship(parent){
 const g=at(parent,0,1.43,11.18,P/2),h=at(g,0,0,0)
 const lower=[[-3.83,.057,.09,.15],[-3.71,.059,.54,.51],[-3.23,.08,.792,.732],[-2.46,.093,1.036,.843],[-1.28,.088,1.141,.871],[.066,.062,1.135,.846],[.92,.047,1.069,.803],[1.89,.045,.961,.692],[2.76,.028,.748,.537],[3.517,-.004,.511,.346],[3.966,-.018,.272,.235],[4.14,-.016,.092,.108]]
 sweep(h,plating(navy,11),lower,P/2,P*1.5)
 const upper=lower.map(([z,y,w,b],i)=>[z,y,w,i===5?.958:i===6?1.011:i===7?.889:i===8?.616:b])
 sweep(h,plating(ivory,5),upper.slice(0,6),-P/2,P/2)
 sweep(h,plating(ivory,3),upper.slice(8),-P/2,P/2)
 const canopy=sweep(h,glass,upper.slice(5,9),-P/2,P/2,56)
 // Grazing reflections across the continuous transparent shell.
 const coat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.FrontSide,
  vertexShader:`varying vec3 n,v;void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;
  }`,
  fragmentShader:`varying vec3 n,v;
   void main(){
    vec3 N=normalize(n),V=normalize(v),R=reflect(-V,N);
    float edge=pow(max(0.,1.-abs(dot(N,V))),3.);
    float strip=smoothstep(.968,.999,cos(7.*R.y+1.15*R.z))*smoothstep(.02,.47,R.y);
    float foil=pow(max(0.,dot(R,normalize(vec3(.34,.74,.53)))),18.);
    gl_FragColor=vec4(mix(vec3(.31,.55,.71),vec3(.94,.85,.67),strip),.42*edge+.12*strip+.18*foil);
   }`})
 const coatMesh=new T.Mesh(canopy.geometry,coat);h.add(coatMesh)

 for(let j of [2,3,4,5,7,8,9,10]){
  const [z,y,w,b]=upper[j]
  const path=Array.from({length:33},(_,i)=>[w*Math.sin((i-16)*P/32),y+b*Math.cos((i-16)*P/32),z])
  pipe(h,j===7?gold:steel,path,j===7?.021:j===5?.064:j===8?.037:.009)
  if(j===5||j===8)pipe(h,gold,path.map(([x,y,z])=>[x,y,z+.078]),.014)
 }
 bevel(h,seal,0,-.317,1.32,1.252,.133,2.404)
 bevel(h,navy,0,.186,.036,1.469,1.292,.096,.055)
 for(let s of [-1,1]){
  for(let j=0;j<3;j++)pipe(h,[gold,black,ivory][j],lower.slice(1,-1).map(([z,y,w])=>[s*w,y-.044*j,z]),j===1?.028:.017)
  fittings(h,s,upper)
  engine(h,s)
  chassis(h,s,-2.42,true);chassis(h,s,1.426,false)
  const cheek=at(h,s*.964,-.185,1.663,s*P/2-.159*s)
  bevel(cheek,navy,0,0,0,1.639,.434,.121,.058)
  for(let j of [-1,1]){
   bevel(cheek,champagne,0,j*.189,.057,1.508,.012,.014,.005)
   bevel(cheek,graphite,j*.739,.009,.062,.076,.166,.016,.006)
   for(let k=-1;k<=1;k++)box(cheek,k?steel:gold,j*.739,.055*k,.071,.054,.017,.006)
  }
  print(cheek,'流 浪 号',0,.026,.065,.972,.234,'#f8e4be')
  print(cheek,'S   0 2    /    W A N D E R E R',0,-.117,.065,.666,.04,'#e6b986')
  for(let a of [-1,1])for(let b of [-1,1])disc(cheek,steel,a*.788,b*.134,.068,.021,.023)
  const trim=at(h,s*.583,.082,3.315,s*1.058)
  bevel(trim,navy,0,0,0,.732,.147,.078,.043)
  bevel(trim,black,0,0,.048,.574,.101,.037,.019)
  for(let i=-2;i<=2;i++)bevel(trim,i%2?steel:ice,i*.101,0,.07,.049,.053,.02,.009)
  const nose=at(h,s*.519,-.123,3.377,s*1.126)
  bevel(nose,steel,0,0,0,.613,.163,.095,.046)
  for(let i=0;i<3;i++){disc(nose,black,(i-1)*.153,0,.049,.068,.04);disc(nose,i===1?ice:steel,(i-1)*.153,0,.076,.043,.012)}
  const hatch=at(h,s*1.101,-.202,-.651,s*P/2)
  bevel(hatch,black,0,0,0,2.187,.571,.131,.054)
  bevel(hatch,steel,0,0,.07,2.124,.528,.064,.034)
  bevel(hatch,navy,0,0,.107,2.071,.478,.031,.031)
  for(let k of [-1,1]){
   bevel(hatch,gold,k*.63,.219,.145,.092,.137,.097)
   for(let i=0;i<5;i++)disc(hatch,steel,k*.983,(i-2)*.082,.127,.012,.012)
  }
  print(hatch,'07   /   TRANSFER',0,-.09,.129,.462,.061,'#c3d0d6')
  box(hatch,amber,.863,-.163,.137,.136,.012,.01)
  for(let i=-3;i<=3;i++){
   bevel(hatch,steel,i*.211,.12,.128,.139,.033,.012,.004)
   box(hatch,i===3?amber:black,i*.211,.12,.136,.109,.02,.01)
  }
  const rail=at(h,.822*s,.679,-1.062)
  for(let j=0;j<3;j++)tube(rail,black,0,-.059,.793*(j-1),.083,.192,.083)
  pipe(rail,steel,[[0,-.071,-.842],[0,.024,-.777],[0,.029,.776],[0,-.053,.846]],.028)
 }
 for(let [r,y,m] of [[.497,.889,black],[.45,.951,steel],[.386,1.023,gold],[.351,1.042,navy]] as any)tube(h,m,0,y,-1.105,r*2,.089,r*2)
 for(let i=0;i<12;i++)tube(h,brass,.403*Math.sin(i*.524),1.088,-1.105+.403*Math.cos(i*.524),.039,.029,.039)
 // Forward avionics and curved canopy seals.
 for(let i=0;i<6;i++)disc(h,[ebony,champagne,graphite,titanium,ebony,ice][i],0,-.016,4.108+i*.015,.136-.017*i,.019)
 for(let s of [-1,1]){
  pipe(h,graphite,[[.113*s,.136,4.018],[.22*s,.247,3.651],[.291*s,.412,3.134],[.324*s,.565,2.786]],.016)
  pipe(h,champagne,[[.172*s,.111,4.001],[.331*s,.218,3.583],[.441*s,.333,3.117],[.507*s,.464,2.775]],.008)
 }
 const fin=new T.Shape()
 fin.moveTo(-3.706,.279);fin.lineTo(-3.902,1.552);fin.lineTo(-3.241,1.552);fin.lineTo(-1.614,.588);fin.lineTo(-2.267,.42);fin.closePath()
 const blade=box(h,navy,-.073,0,0,1,1,1,new T.ExtrudeGeometry(fin,{depth:.146,bevelThickness:.025,bevelSize:.018,bevelSegments:2}));blade.rotation.y=-P/2;blade.position.x=.073
 bevel(h,rust,0,1.556,-3.556,.211,.125,.718)
 for(let s of [-1,1]){
  box(h,ice,.109*s,1.57,-3.547,.012,.019,.316)
  print(h,'S-02',.104*s,1.285,-3.389,.603,.152,'#ffeed0','',s*P/2)
  print(h,'E9',.104*s,1.03,-3.491,.293,.115,'#dca66e','',s*P/2)
 }
 for(let j=0;j<4;j++)disc(h,j%2?steel:black,0,0,-3.78-j*.064,.367-j*.041,.147)
 // A central service spine closes the gap between the exhaust bells.
 for(let s of [-1,1]){
  bevel(h,graphite,s*.299,-.013,-3.653,.195,.791,.42,.078)
  for(let j=0;j<7;j++)bevel(h,j===2?gold:titanium,s*.295,-.249+j*.084,-3.869,.12,.031,.04,.009)
 }
 for(let j=0;j<5;j++)bevel(h,j%2?gold:titanium,0,-.12+j*.063,-4.055,.211,.023,.017,.006)
 const dial=avionics(g)
 const screen=console38(g)
 lamp(g,0xffbf78,0,.776,1.39,.52,2.04)
 flatten(h)
 let pilot
 function draw(t,fold,v=99,renderer=null,voice=0){
  const seated=v>=-4&&v<33
  if(seated&&!pilot){
   pilot=fang(g);pilot.root.scale.setScalar(.00089);pilot.root.position.set(0,-.666,.912)
  }
  if(pilot){
   pilot.root.visible=seated&&v<3.74
   if(pilot.root.visible){
    pilot.pose(v,'helm');pilot.torso.rotation.x=-.42;pilot.head.rotation.x=.212+.084*S(v,1,3.65)
    for(let a of pilot.limbs)pilot.reach(a.upper,a.fore,a.glove,new V(a.s*541,78,376),new V(a.s*.753,-1,-.27),-1.262,0,0)
   }
  }
  dial(v,t);screen(v,renderer,t,voice)
 }
 return Object.assign(draw,{root:g})
}
