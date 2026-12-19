import hull from './hull55.svg'
const source='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(hull)
export default source

// Plan coordinates are in the SVG viewBox. Bow right, starboard down.
export const mainDeck=[105,132,2.04,1.52],scienceDeck=[367,202,2.21,2.21]
const locate=([x,y,w,h],u,v)=>[x+w*u,y+h*v]
export const port57={
 ice:locate(scienceDeck,17.55,-8.15),pump:locate(scienceDeck,61.44,-23.7),
 bridge:locate(scienceDeck,94,-8.7),cargo:locate(mainDeck,19,40),
 manifold:locate(mainDeck,93,40), // medical / sample deck
 berth:[300,251],equipment:[273,262], // LSV-09 starboard berth, aft stores B-03
 breach:[487,251]
}
export const hullImage=new Image()
hullImage.src=source
export function projection(x,y,width){
 const scale=width/620
 return {
  point:([u,v])=>[x+u*scale,y+v*scale],
  paint(c){if(hullImage.naturalWidth)c.drawImage(hullImage,x,y,width,388*scale)}
 }
}
