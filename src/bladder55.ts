import * as T from 'three'
// Refraction through a closed, turbid sac. Trace the refracted ray in unit
// ellipsoid space instead of rendering the level a second time per frame.
const sap=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.235,metalness:.04,ior:1.37,
 clearcoat:.94,clearcoatRoughness:.095,envMapIntensity:1.7})
sap.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 sacPos; varying vec3 sacEye;\n'+s.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 sacPos=position;
 sacEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
 `)
 s.fragmentShader=`varying vec3 sacPos; varying vec3 sacEye;
 float foam(vec3 q){
  q=fract(q*.1031);q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float veil(vec3 p){
  vec3 f=fract(p),q=floor(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(foam(q),foam(q+vec3(1,0,0)),f.x),mix(foam(q+vec3(0,1,0)),foam(q+vec3(1,1,0)),f.x),f.y),
    mix(mix(foam(q+vec3(0,0,1)),foam(q+vec3(1,0,1)),f.x),mix(foam(q+vec3(0,1,1)),foam(q+vec3(1,1,1)),f.x),f.y),f.z);
 }
 `+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec3 n=normalize(sacPos),ray=normalize(sacPos-sacEye);
 vec3 r=refract(ray,n,1./1.37);
 float chord=-2.*dot(r,n);
 vec3 p=n+r*chord*.27;
 float pulp=veil(p*4.3)+.42*veil(p*11.)+.19*veil(p*32.);
 float clot=smoothstep(.56,1.15,pulp);
 float vein=abs(veil(n*6.+.81*veil(19.*n))-.49);
 float grain=veil(n*68.);
 float wall=smoothstep(.016,.067,vein+.03*grain);
 vec3 tint=mix(vec3(.013,.066,.019),vec3(.48,.79,.076),clot);
 tint=mix(tint,vec3(.062,.139,.025),.68*(1.-wall));
 float fleck=smoothstep(.84,.98,veil(p*56.));
 diffuseColor.rgb=tint*(.71+.48*grain)+.47*fleck;
 `).replace('#include <emissivemap_fragment>',`
 #include <emissivemap_fragment>
 totalEmissiveRadiance+=tint*(.06+.33*clot)*exp(-chord*.29)+vec3(.13,.24,.09)*pow(1.+dot(n,ray),3.);
 `)
}
export function bladder55(parent){
 const geo=new T.SphereGeometry(1,52,32),p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=1+.037*Math.sin(13*z+3*x)*Math.cos(8*y)+.012*Math.cos(23*y+6*x+3*z)
  p.setXYZ(i,x*w,y*w,z*w)
 }
 geo.computeVertexNormals()
 const sac=new T.Mesh(geo,sap);parent.add(sac);sac.scale.set(.65,.565,.93);sac.position.set(0,.27,-.303)
}
