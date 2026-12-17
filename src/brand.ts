import svg from './E9.svg'
// The same vector master supplies the DOM and every baked hull / UI decal.
const paths=Array.from(svg.matchAll(/<path fill="([^"]+)" d="([^"]+)"/g),m=>[m[1],new Path2D(m[2])] as const)
export function emblem(c,x,y,size,back=true){
 c.save()
 c.translate(x,y);c.scale(size/157,size/157)
 if(back){
  c.fillStyle='#edf6f4';c.beginPath();c.ellipse(78.5,75.5,78,75,0,0,2*Math.PI);c.fill()
 }
 for(const [color,path] of paths){c.fillStyle=color;c.fill(path)}
 c.restore()
}
