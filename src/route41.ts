// Deck coordinates in metres. A waypoint with a station waits for the
// actual proximity test. X/Z are camera targets, not teleport positions.
export const walk41=[
 [0,5.26],[1.31,6.49,'cockpit35',1.34,8.22],[-2.51,5.76,'memo35',-2.86,7.31],
 [0,5.11],[0,2.31],[-2.62,2.24,'tank',-3.96,1.82],[-2.14,2.22],[-.3,2.21],[-.28,-1.18],[-2.46,-1.21,'amp',-4.06,-.91],[.1,-1.34,'poem',-.09,-3.01],[1.42,-1.46,'log',1.46,-3.03],
 [3.7,-1.13,'suit',4.018,.507],[4,-1.15],[5.45,-1.22],[8,-1.19,'cola',8,.36],[13,-1.26,'lift',13,-2.35],
 [18.38,-1.26,'locker',19.81,-1.25],[17.55,-1.75,'ice',17.55,-3.67],
 [19.36,-1.37],[19.36,-2.435,'seal',19.36,-3.82],
 [19.36,-4.78],[14.34,-4.85],[14.36,-8.1],[13.33,-8.1,'hoist',12.85,-8.1],
 [14.92,-8.12,'gear',16,-8.15],[14.92,-8.12,'jog',16,-8.15],
 [14.92,-8.12,'beam',16,-8.15],[13.33,-8.1,'hoist',12.85,-8.1],
 [14.36,-8.1],[14.36,-4.83],[19.36,-4.83],[19.36,-1.22],
 [16.13,-1.22],[16.13,2.16],[14,2.19],[14,6.23],[15.77,6.74,'holo',17.55,6.95],
 [15.77,6.74,'plots33',17.55,6.95],[14,6.23],[14,2.19],[16.26,1.94],[19.27,1.94],
 [19.27,2.23,'scope33',19.04,3.82],[19.27,2.35,'micro',19.04,3.82],[19.27,1.94],[17.02,1.94],[17.02,2.35,'trace',17.04,3.84],
 [17.03,-1.2],[19.36,-1.26],[19.36,-4.86],[21.16,-4.89],[21.16,-11.68],
 [18.79,-11.65,'tape',18.85,-12.53],[21.39,-11.55],[21.47,-8.71,'pass',22.97,-8.7],
 [25.17,-8.71,'defend',33,-8.7],[29.5,-8.71],[37.31,-7.51,'crate',40.14,-7.43],[37.27,-9.84,'label',40.14,-9.95],
 [37.91,-8.7],[40.91,-8.7,'gate34',42.09,-8.7],
 [48.8,-8.7],[48.8,-18.65],[52,-18.4],[61,-18.4],[68.8,-18.64],[68.8,-8.7],
 [76.67,-8.7,'defend',80,-8.7],[80.54,-8.7,'bulk35',82,-8.7],
 [86.68,-8.7],[87.28,-11.2,'radio34',88.73,-11.2],[87.28,-6.2,'bus34',88.73,-6.2],
 [87.28,-8.7],[91.72,-8.7,'view35',94,-8.7],[91.72,-8.7,'turn34',94,-8.7],
 [91.72,-8.7,'fly34',94,-8.7],[91.72,-8.7,'seal34',94,-8.7],[91.72,-8.7,'pod',94,-8.7]
] as Array<[number,number,string?,number?,number?]>

// Edits between authored cameras. No walking, weapon logic, or puzzle UI.
export const cuts41=[
 'memo35','poem','log','cola','locker','ice','seal','gear','crack','beam','holo','plots33','micro','trace','tape','crate','delivery','call34','turn34','clamp34','seal34','pod'
]
export function drive41(id,t,keys,key,m,angle,gear,selection){
 keys.clear()
 switch(id){
  case 'jog':
   if(t>2.6&&Math.abs(Math.atan2(Math.sin(angle),Math.cos(angle)))>.08)keys.add('KeyA')
   break
  case 'repair':
   if(gear<2&&t>(gear?3.91:2.64))key('KeyE')
   if(gear===2&&t>5.12)key('KeyA')
   break
  case 'micro':if(t>=1.98)key('KeyQ');break
  case 'label':
   if(t>4.38)key('KeyE')
   else if(t>3.11&&selection===0)key('KeyA')
   break
  case 'radio34':
   if(t>1.45&&m.lag<183.6)keys.add('KeyD')
   else if(t>3.76)key('KeyE')
   break
  case 'bus34':
   if(t>5.4)key('KeyE')
   else if(t>4.31&&!m.shed[2])key('KeyE')
   else if(t>3.54&&m.cursor===1)key('KeyS')
   else if(t>2.8&&m.cursor===0)key('KeyS')
   else if(t>2&&!m.shed[0])key('KeyE')
   break
  case 'view35':
   if(t>7.75)key('KeyE')
   else if(m.pane<Math.min(4,Math.floor(t/1.56)))key('KeyD')
   break
  case 'fly34':
   if(Math.abs(m.dx+.13*m.vx)>.047)keys.add(m.dx>0?'KeyD':'KeyA')
   if(Math.abs(m.dy+.13*m.vy)>.047)keys.add(m.dy>0?'KeyW':'KeyS')
   if(t>1.9&&m.range>10)keys.add('Space')
   break
 }
}
