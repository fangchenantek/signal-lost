import {Vector4} from 'three'

// Tiny cameras whose picture lives on a display or a print. Render through
// the normal display transform just before the main image overwrites it.
// A canvas transfer works with antialiasing, software rendering and fractional
// device pixel ratios, and avoids a second set of PBR materials in linear RGB.
export function projection60(width:number,height:number){
 const film=document.createElement('canvas')
 film.width=width;film.height=height
 const ctx=film.getContext('2d',{alpha:false})
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high'
 const capture=(renderer,scene,cam)=>{
  const src=renderer.domElement
  const dpr=renderer.getPixelRatio(),scale=Math.min(1,src.width/width,src.height/height)
  const w=Math.max(1,Math.floor(width*scale)),h=Math.max(1,Math.floor(height*scale))
  const view=renderer.getViewport(rect)
  try{
   renderer.setViewport(0,0,w/dpr,h/dpr)
   renderer.render(scene,cam)
   ctx.drawImage(src,0,src.height-h,w,h,0,0,width,height)
  }finally{renderer.setViewport(view)}
 }
 const rect=new Vector4()
 return {film,capture}
}
