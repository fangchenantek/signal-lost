// [west,north,east,south], in metres. Passage 13 is upper-only.
export const rooms=[
 [45,66,67,78,'观景与休眠舱','OBSERVATION'],[43,30,69,54,'中央转运厅','TRANSIT'],
 [4,27,34,53,'货运舱','FREIGHT'],[78,28,108,52,'医疗与样本舱','BIO LAB'],
 [39,2,73,24,'聚变核心','FUSION'],[80,3,108,19,'舰首救援坞','RESCUE'],
 [53,54,59,66,'主通道','TRANSIT'],[34,39,43,45,'西廊','WEST'],[69,39,78,45,'东廊','EAST'],
 [13,53,19,57,'维修支路','SERVICE'],[93,52,99,57,'维修支路','SERVICE'],
 [13,57,99,63,'维修旁路','BYPASS'],[73,8,80,14,'应急通道','EXIT'],[53,24,59,30,'上层隔离桥','LOCK'],
 [73,65,98,79,'船员生活区','HABITAT'],[67,73,73,77,'生活区连廊','CREW'],
 [6,4,33,21,'导航舱','NAVIGATION'],[33,8,39,14,'导航连廊','NAV LINK']
]
export const bridges=[[10,39,102,42],[10,32,15,39],[97,32,102,39],[54,30,58,39],[53,24,59,30],[54,23,58,24],[42,19,70,23]]
export const ramps=[[27,42,31,51,-1],[47,42,51,51,-1],[61,42,65,51,-1],[81,42,85,51,-1],[43,10,47,19,1],[65,10,69,19,1]]
export const gates=[
 [53,65.5,59,66.5,0,'awake'],[13,54,19,55,0,'side'],[93,54,99,55,0,'side'],
 [51,57,52,63,0,'side'],[60,57,61,63,0,'side'],[37,39,38,42,4,'access'],[53,26,59,27,4,'both'],[74,8,75,14,0,'pilot'],[35,8,36,14,0,'cold'],[81,65,83,79,0,'suppression']
]
export const targets={
 suppression:[77,68,0,'按下干雾灭火按钮','F'],card:[94,68,0,'输入密码取卡','09'],pilot:[18,9,0,'关闭自动巡航','NAV'],
 awake:[56,69,0,'解除休眠舱锁','01'],hoist:[7,37,0,'移开悬吊货柜','A1'],cargo:[12.5,34,4,'接通备用电源','A2'],
 sample:[88,47.8,0,'扫描样本阵列','B1'],med:[103,31,0,'接入医疗主机','B2'],west:[42,5,0,'西侧冷却回路','C1'],
 east:[70,5,0,'东侧冷却回路','C2'],cold:[56,5,0,'切断自动回航','D'],rescue:[102,11,0,'释放救生舱','E']
}
export const crates=[[10,47,7,4,3],[21,37,6,4,3],[24,48,3,5,2.4],[9,29.5,6,3,2.6],[20,31,5,3,2.7],[31,34,4,6,5]]
export const beds=[[88,34],[94,34],[100,36],[89,46],[101,47],[87,39]]
export const pods=[47,50,62,65]
export const blocks=[
 [86,70,90,73,0],[94,74,97,78,0],[74,76,80,78,0],[85,65,91,66.5,0],
 [12,12,16,15,0],[22,12,26,15,0],[7,16,10,20,0],
 ...crates.map(([x,z,w,d])=>[x-w/2,z-d/2,x+w/2,z+d/2,0]),
 ...beds.map(([x,z])=>[x-1.5,z-1,x+1.5,z+1,0]),...pods.map(x=>[x-1,75,x+1,77,0]),
 [53,36,59,42,0],[52,8,60,16,0],[87,5,92,8,0],[87,14,92,17,0],
 [24,57,28,60,0],[38,60,42,63,0],[70,57,74,60,0],[84,60,88,63,0]
]
export const within=(r,x,z)=>x>=r[0]&&z>=r[1]&&x<r[2]&&z<r[3]
export function sector(p){return rooms.findIndex(r=>within(r,p.x,p.z))}
export function permitted(flag,q){
 return flag==='side'?q.cargo||q.med:flag==='access'?q.med:flag==='both'?q.med&&q.cargo:q[flag]
}
export function tasks(q){
 if(!q.awake)return ['awake']
 if(!q.suppression)return ['suppression']
 if(!q.card)return ['card']
 if(!q.med||!q.cargo)return [q.hoist||q.med?'cargo':'hoist',q.sample?'med':'sample'].filter(k=>!q[k])
 if(!q.west||!q.east)return ['west','east'].filter(k=>!q[k])
 return [!q.cold?'cold':!q.pilot?'pilot':'rescue']
}
// Registered from the same placement loops as the visible cabinets.
const fixtures=[]
export function cabinet(x,z,yaw,w,d,front=0){
 const c=Math.cos(yaw),s=Math.sin(yaw)
 x+=s*front;z+=c*front
 const a=(Math.abs(w*c)+Math.abs(d*s))*.5,h=(Math.abs(d*c)+Math.abs(w*s))*.5
 fixtures.push([x-a,z-h,x+a,z+h])
}
export function graph(logs=[]){
 const W=224,N=W*164,L=N*2
 const height=new Float32Array(L).fill(-10),cells=new Uint8Array(L),allowed=new Uint8Array(L)
 // A boot needs shoulder clearance. The blade only needs continuous floor,
 // open hatches and a clear ray to its target. Keep the two tests independent.
 const sealed=new Uint8Array(L)
 const close=i=>{sealed[i]=1;allowed[i]=0}
 const id=(x,z,k=0)=>Math.floor(z*2)*W+Math.floor(x*2)+k*N
 const X=i=>(i%W+.5)/2,Z=i=>(Math.floor((i%N)/W)+.5)/2
 const slope=(r,z)=>4*(r[4]>0?z-r[1]:r[3]-z)/(r[3]-r[1])
 function paint([w,n,e,s],k,h){
  for(let z=n;z<s;z+=.5)for(let x=w;x<e;x+=.5)height[id(x,z,k)]=typeof h==='function'?h(z+.25):h
 }
 rooms.filter((_,i)=>i!==13).forEach(r=>paint(r,0,0))
 bridges.forEach(r=>paint(r,1,4))
 blocks.forEach(r=>paint(r,r[4]?1:0,-10))
 for(const [x,z,r] of logs)cabinet(x,z,r,1.16,.62,-.16)
 for(const [w,n,e,s] of [...fixtures,[85,65,97.25,66.74],[74,76.44,79.33,78]]){
  // Snap to occupied cells before the normal half metre walk margin.
  paint([Math.floor(w*2)/2,Math.floor(n*2)/2,e,s],0,-10)
 }
 for(const [x,z,y] of Object.values(targets)){
  // The cryo control retracts into the deck after unlock.
  if(x===targets.awake[0]&&z===targets.awake[1])continue
  const at=Math.round((z-1.1)*2)/2
  paint([x-.5,at-.5,x+.5,at],y?1:0,-10)
 }
 for(let r of ramps)paint(r,0,z=>slope(r,z))
 const offsets=[1,-1,W,-W]
 function adjacent(i,d){
  const n=i+d
  if(Math.abs(height[n]-height[i])<.32)return n
  const m=n<N?n+N:n-N
  return Math.abs(height[m]-height[i])<.32?m:-1
 }
 const edges=new Int32Array(L*4).fill(-1)
 for(let i=0;i<L;i++)if(height[i]>=0){
  cells[i]=1
  for(let j=0;j<4;j++){
   let n=adjacent(i,offsets[j]);edges[4*i+j]=n
   if(n<0)cells[i]=0
  }
 }
 function refresh(q){
  allowed.set(cells);sealed.fill(0)
  if(!q.awake)for(let x=55;x<57;x+=.5)for(let z=67;z<69;z+=.5)close(id(x,z,0))
  gates.forEach(r=>{
   if(!permitted(r[5],q))for(let x=r[0];x<r[2];x+=.5)for(let z=r[1];z<r[3];z+=.5)close(id(x,z,r[4]?1:0))
  })
 }
 function locate(x,z,y){
  let n=id(x,z)
  if(allowed[n]&&Math.abs(height[n]-y)<.36)return n
  if(allowed[n+N]&&Math.abs(height[n+N]-y)<.36)return n+N
  return -1
 }
 function move(v,x,z,can=null){
  for(let k of ['x','z']){
   let tx=k==='x'?x:v.x,tz=k==='z'?z:v.z
   let i=locate(tx,tz,v.y)
   if(i<0||can&&!can(v,tx,tz))continue
   v.x=tx;v.z=tz;v.y=height[i]
   if(i<N&&v.y>0&&v.y<4){
    const r=ramps.find(r=>within(r,tx,tz))
    if(r)v.y=slope(r,tz)
   }
  }
 }
 const queue=new Int32Array(L)
 function flow(root,field=new Int32Array(L)){
  field.fill(-1)
  if(root<0||!allowed[root])return field
  let count=1;queue[0]=root;field[root]=root
  for(let i=0;i<count;i++){
   let cur=queue[i]
   for(let j=0;j<4;j++){
    let n=edges[4*cur+j]
    if(n>=0&&allowed[n]&&field[n]<0){field[n]=cur;queue[count++]=n}
   }
  }
  return field
 }
 const point=i=>[X(i),Z(i),height[i]]
 function path(i,field){
  let pts=[]
  if(i<0||field[i]<0)return pts
  let d=0
  while(field[i]!==i){
   let n=field[i]
   if(n-i!==d&&d)pts.push(point(i))
   d=n-i;i=n
  }
  pts.push(point(i));return pts
 }
 function bladeLine(a,b){
  const count=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)*8)
  for(let i=1;i<count;i++){
   const t=i/count,y=a.y+(b.y-a.y)*t
   const n=id(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t)
   if(!sealed[n]&&Math.abs(height[n]-y)<.36)continue
   if(!sealed[n+N]&&Math.abs(height[n+N]-y)<.36)continue
   return false
  }
  return true
 }
 function line(a,b){
  let steps=Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)*4)
  for(let j=1;j<steps;j++){
   let f=j/steps
   if(locate(a.x+(b.x-a.x)*f,a.z+(b.z-a.z)*f,a.y+(b.y-a.y)*f)<0)return false
  }
  return true
 }
 refresh({})
 function nearest(x,z,y){
  let best=locate(x,z,y)
  if(best>=0)return best
  let d=Infinity
  for(let i=0;i<L;i++)if(allowed[i]&&Math.abs(height[i]-y)<.36){
   const v=(X(i)-x)**2+(Z(i)-z)**2
   if(v<d){best=i;d=v}
  }
  return best
 }
 return {height,allowed,refresh,locate,nearest,move,flow,path,point,line,bladeLine,N}
}
