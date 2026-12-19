// One sixth of a pressure shutter, in radii. A leaf has a circular edge of
// radius R. Its centre rotates about the pin (0,H) on the stationary rim.
// At radius r the edge meets a concentric circle at angles bearing +/- half.
// The next leaf trims the visible face to at most one sixth of a turn.
// This models only the exposed metal, not six overlapping hidden disks.
const R=1.014,H=1.032,D=Math.PI/3
export function throw61(travel:number){
 const d=R+Math.min(1,Math.max(0,travel))
 const swing=Math.atan2(H,R)+Math.asin((d*d-R*R-2*H*H)/(2*H*Math.hypot(H,R)))
 const c=Math.cos(swing),s=Math.sin(swing)
 const bearing=Math.atan2(H+R*s-H*c,R*c+H*s)
 return {d,s,c,bearing,swing}
}
export function edge61(sweep:ReturnType<typeof throw61>,r:number){
 const {d,bearing}=sweep
 const half=Math.acos(Math.min(1,Math.max(-1,(r*r+(d-R)*(d+R))/(2*d*Math.max(1e-9,r)))))
 return {lo:bearing+Math.max(-half,half-D),hi:bearing+half}
}
export function tooling61(sweep:ReturnType<typeof throw61>,x:number,y:number){
 // Inverse hinge transform. Milling, paint and screws stay bolted to the
 // plate even as the exposed shape changes under the overlapping neighbour.
 const {c,s}=sweep
 return [x*c+(y-H)*s,H+(y-H)*c-x*s]
}
