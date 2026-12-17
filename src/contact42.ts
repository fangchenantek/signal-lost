// Player capsule vs the load-bearing body, not individual animated feet.
export const clearance=b=>.32+1.08*b.size
function onDeck(b,y){
 return b.hp>0&&b.g.visible&&Math.abs(b.g.position.y-y)<1.35&&(!b.cling||b.body.position.y<1.9)
}
export function permits(bugs,x,z,y,ox,oz){
 for(const b of bugs){
  if(!onDeck(b,y))continue
  const p=b.g.position,dx=x-p.x,dz=z-p.z,r=clearance(b)
  const d=dx*dx+dz*dz
  if(d<r*r&&d<(ox-p.x)**2+(oz-p.z)**2)return false
 }
 return true
}
// Apply after confinement. For drops and restores, choose a legal landing on the ring.
export function repel(b,player,legal,px?,pz?){
 const a=b.g.position,dx=a.x-player.x,dz=a.z-player.z,r=clearance(b)
 if(dx*dx+dz*dz>=r*r||!onDeck(b,player.y))return
 const yaw=Math.atan2(dx,dz)
 for(let i=0;i<=16;i++){
  const t=yaw+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/8
  const x=player.x+Math.sin(t)*(r+.001),z=player.z+Math.cos(t)*(r+.001)
  if(legal(x,z)){a.x=x;a.z=z;return}
  if(!i&&px!=null&&(px-player.x)**2+(pz-player.z)**2>=r*r){a.x=px;a.z=pz;return}
 }
}
