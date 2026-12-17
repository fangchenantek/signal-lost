import * as T from 'three'

// The same thin silver coating on both helmets. Use scene lighting and the
// ship's environment map, with broad ceiling panels reflected at grazing angles.
export const silver=new T.MeshStandardMaterial({
 name:'Crew visor',color:0xbac3cd,metalness:.965,roughness:.136,
 envMapIntensity:1.08,transparent:true,opacity:.54,depthWrite:false,fog:false
})
silver.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye=normalize(vViewPosition);
   vec3 mirrorDir=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
   float facing=clamp(dot(normal,eye),0.,1.);
   float rim=1.-smoothstep(.24,.98,facing);
   float y=mirrorDir.y, x=mirrorDir.x;
   float top=smoothstep(.17,.73,y);
   float lum=.039+.24*top+.06*smoothstep(.05,.93,-y);
   float panel=1.-smoothstep(.042,.094,abs(y-.62-.078*x));
   panel*=smoothstep(-.04,.28,mirrorDir.z);
   float grate=smoothstep(.19,.32,abs(sin(7.9*x+1.4*mirrorDir.z)));
   float strips=1.-smoothstep(.01,.036,abs(abs(x)-.862));
   strips*=smoothstep(-.29,.04,y)*(1.-smoothstep(.33,.65,y));
   float spec=panel*(.06+.34*grate)+strips*.54+.21*exp(-abs(y-.401-.04*x)*77.);
   vec3 polish=vec3(.86,.94,1.)*(lum+spec+.18*rim);
   outgoingLight=polish+min(outgoingLight,vec3(1.35))*.41;
   diffuseColor.a=clamp(.59+.28*rim+.245*top+.42*spec,.0,.985);
   #include <opaque_fragment>
 `)
}

