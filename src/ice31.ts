import * as T from 'three'
// V12 ice cell / ray distance test in the local space of the frozen fragment.
export function frost(line){
 const m=new T.MeshPhysicalMaterial({color:0x79bed9,metalness:.19,roughness:.17,clearcoat:.87,transparent:true,opacity:.41,depthWrite:false,side:T.DoubleSide,flatShading:true})
 m.onBeforeCompile=shader=>{
 shader.uniforms.scanHeight=line
 shader.vertexShader='varying vec3 frozen;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n frozen=position;')
 shader.fragmentShader=`varying vec3 frozen;uniform float scanHeight;
 float sampleHash(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
 }
 float fleck(vec3 p){
 vec3 q=floor(p),r=fract(p);r=r*r*(3.-2.*r);
 vec3 i=vec3(1,0,0),j=i.yxz,k=i.zyx;
 return mix(mix(mix(sampleHash(q),sampleHash(q+i),r.x),mix(sampleHash(q+j),sampleHash(q+i+j),r.x),r.y),
 mix(mix(sampleHash(q+k),sampleHash(q+k+i),r.x),mix(sampleHash(q+k+j),sampleHash(q+k+i+j),r.x),r.y),r.z);
 }
 float bubbles(vec3 p,vec3 d){
 float b=0.;
 for(int j=0;j<9;j++){
 vec3 x=p+d*(float(j)+.5)*.096;
 vec3 cell=floor(x*9.);
 vec3 c=(cell+.2+.6*vec3(sampleHash(vec3(cell.xz,0)),sampleHash(cell),sampleHash(vec3(cell.zx,2))))/9.;
 vec3 v=c-p;float l=dot(v,d);float r=.002+.010*pow(sampleHash(cell+3.),4.);
 float z=length(v-d*l)/r;
 if(l>0.)b+=exp(-5.*abs(z-.8))+.23*exp(-z*z);
 }
 return b;
 }
 `+shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 fs=frozen,rd=normalize((vec4(normalize(-vViewPosition),0.)*viewMatrix).xyz);
 float rim=1.-abs(dot(normal,normalize(vViewPosition)));
 float grain=fleck(fs*24.)*.48+fleck(fs*65.)*.27+fleck(fs*130.)*.16+fleck(fs*330.)*.09;
 vec3 bent=fs+vec3(.026*grain,.043*fleck(fs*21.),.014*grain);
 float crack=0.;
 for(int i=0;i<6;i++){
 float n=float(i);
 float line=abs(sin(dot(bent,vec3(2.*cos(n+1.),sin(12.*n)-.5,cos(4.*n))*(1.+n*.6))+n));
 crack+=.45*exp(-line*142.)+.14*exp(-line*26.);
 }
 float bubble=bubbles(fs,refract(rd,normalize(fs),1./1.31));
 float frost=pow(grain,4.)*1.44+pow(rim,3.)*.66;
 outgoingLight=outgoingLight*vec3(.38,.64,.94)+vec3(.018,.078,.117)*(grain+.22);
 outgoingLight+=vec3(.69,.91,1.)*(crack*.65+frost+bubble*.89);
 diffuseColor.a=clamp(.25+frost+crack*.96+bubble,.13,.96);
 float h=abs(fs.y+3.223-scanHeight);
 float mask=1.-smoothstep(.055,.58,h);
 float hot=exp(-h*126.)+.33*exp(-h*15.);
 float comb=pow(.5+.5*cos(h*164.),8.);
 outgoingLight+=vec3(1.,.248,.032)*(hot*3.+mask*(.14+comb*.14+crack*.63+grain*.6));
 diffuseColor.a=mix(diffuseColor.a,.89,clamp(hot*3.+mask*.41,0.,1.));
 #include <opaque_fragment>`)
 }
 return m
}
