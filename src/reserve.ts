import * as T from 'three'
import {birthday} from './keepsake58'
import {fang} from './fang26'
import {at,bevel,flatten,brass,steel,black,ice,oak,print,lamp,ao,pipe} from './atelier'
import {box,tube} from './art'
export function reserve(s){
 const g=at(s,4.018,0,.507,-Math.PI/2)
 const stand=at(g,0,0,0)
 bevel(g,black,0,1.298,-.321,1.31,2.563,.212,.036)
 for(let i=-7;i<=7;i++)bevel(g,steel,i*.081,1.26,-.215,.048,2.336,.046,.009)
 for(let k of [-1,1]){
  bevel(g,oak,k*.617,1.281,.031,.087,2.52,.746,.027)
  bevel(g,black,k*.592,1.32,.359,.081,2.394,.127,.019)
  box(g,brass,k*.606,1.33,.428,.013,2.21,.017)
  box(g,ice,k*.554,1.36,.348,.011,1.951,.02)
  for(let i=0;i<4;i++)bevel(g,steel,k*.54,.392+i*.59,.002,.135,.057,.641,.011)
  pipe(g,black,[[k*.257,2.38,-.09],[k*.422,2.1,-.086],[k*.452,1.67,.025],[k*.355,1.49,-.06]],.026)
 }
 for(let y of [.094,2.47])bevel(g,black,0,y,.039,1.337,.195,.88,.036)
 tube(g,steel,0,.183,.037,1.106,.066,.764)
 ao(g,0,.212,.048,1.12,.83)
 box(g,'#fff1dd',0,2.35,.128,.792,.017,.362)
 print(g,'E9    /    EVA    02      ·      备用舱外服',0,2.467,.484,1.11,.112,ice)
 print(g,'FANG   /   CTO        97 %     READY',0,.11,.484,.889,.083,ice)
 lamp(g,0xffe3c1,0,2.245,.599,1.857,2.54)
 lamp(g,0x83dffe,.42,.736,.658,.65,1.58)
 const suit=fang(stand)
 suit.pose(0,'idle');suit.root.position.set(0,.221,.077)
 // Freeze the articulated suit on its service rack. Merge static triangles once.
 flatten(g)
 birthday(g)
}
