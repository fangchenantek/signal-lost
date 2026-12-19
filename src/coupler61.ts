import * as T from 'three'
import {at,bevel,black,steel,flatten} from './atelier'
import {copper,dark,box,hot} from './hull53'
import {berth61 as B} from './flight61'

// Radial latches are part of the forward section. The launch model bakes them
// shut. During the return shot the very same parts slide off the aft flange.
export const latches61=12
export function latch61(parent,i:number,actuated:boolean){
 const bearing=at(parent,B.hinge-.441,0,0)
 bearing.rotation.x=i*Math.PI*2/latches61
 const shoe=at(bearing,0,3.003,0)
 bevel(shoe,dark,.154,0,0,1.522,.467,.644,.061)
 bevel(shoe,copper,.294,.274,0,1.22,.19,.55,.062)
 for(let j=-1;j<=1;j++)box(shoe,black,.117+.145*j,.371,0,.075,.023,.483).rotation.y=.285
 bevel(shoe,steel,-.486,.111,0,.168,.55,.747,.046)
 if(actuated)flatten(shoe)
 const lamp=actuated?new T.MeshBasicMaterial({color:0xff9826}):hot
 box(shoe,lamp,.773,.389,0,.132,.027,.354)
 return {bearing,shoe,lamp}
}
