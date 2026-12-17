// Deck 04. World coordinates in metres, including both lanes around P-02.
export const pass=(x,z)=>(x>=41.25&&x<=50.53&&Math.abs(z+8.7)<(x<46.45?1.29:1.74))||
 (x>=47.06&&x<=50.54&&z<-7&&z>-17.8)||
 (x>=46.96&&x<=70.64&&z<=-16.83&&z>=-30.5&&!(x>53.34&&x<64.26&&z>-26.11&&z< -21.29))||
 (x>=67.06&&x<=70.54&&z<-7&&z>-17.8)||
 (x>=67.08&&x<82&&Math.abs(z+8.7)<(x>81.18?1.34:1.73))
const nodes=[[48.8,-8.7],[48.8,-18.7],[48.8,-28.7],[68.8,-28.7],[68.8,-18.7],[68.8,-8.7],[52.57,-20.48],[52.57,-26.88],[65.03,-26.88],[65.03,-20.48]]
export function clear(x,z,a,b){
 const n=Math.ceil(Math.hypot(x-a,z-b)*3)
 for(let i=1;i<n;i++)if(!pass(x+(a-x)*i/n,z+(b-z)*i/n))return false
 return true
}
const costs=nodes.map(([x,z])=>nodes.map(([a,b])=>clear(x,z,a,b)?Math.hypot(a-x,b-z):Infinity))
for(let k=0;k<nodes.length;k++)for(const row of costs)for(let j=0;j<nodes.length;j++)row[j]=Math.min(row[j],row[k]+costs[k][j])
let clock=-1,from=[]
export function steer(b,me,v,time){
 const {x,z}=b.g.position
 if(clear(x,z,me.x,me.z))return v.length()
 if(clock!==time){
  clock=time
  const d=nodes.map(([a,c])=>clear(me.x,me.z,a,c)?Math.hypot(me.x-a,me.z-c):Infinity)
  from=costs.map(row=>Math.min(...row.map((r,j)=>r+d[j])))
 }
 let dist=Infinity,best=-1
 nodes.forEach(([a,c],i)=>{
  const n=Math.hypot(x-a,z-c)
  if(n>.16&&n+from[i]<dist&&clear(x,z,a,c)){dist=n+from[i];best=i}
 })
 if(best>=0)v.set(nodes[best][0]-x,0,nodes[best][1]-z)
 return dist
}
export function waypoint(x,z,clear){
 if(x<47.64)return ['左转　·　进入 P-02 水循环大厅',48.8,-8.7]
 if(x<52.6&&z> -17.41)return ['穿过左舷检修廊',48.8,-18.81]
 if(x<53.34&&z< -20.89&&z> -26.4)return ['绕过换热塔　·　南北两路可通行',51.93,z< -23.7?-28.7:-18.7]
 if(x<67.29)return ['穿过水循环大厅　·　前往东侧出口',68.8,z<-23.7?-28.7:-18.7]
 if(z< -10)return ['穿过东廊　·　返回舰艏中轴',68.8,-8.7]
 return [clear?'手动开启 B-09 舰桥隔离门':'清除残敌　·　解除舰桥生物闭锁',81.9,-8.7]
}
