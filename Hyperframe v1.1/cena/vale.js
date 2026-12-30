// Céu em coordenadas do mundo e nuvens com volume.
const domo=new T.Mesh(new T.SphereGeometry(115,48,32),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;void main(){
 vec3 v=normalize(dir);
 vec3 luz=mix(vec3(.91,.79,.63),vec3(.165,.438,.98),smoothstep(-.04,.19,v.y));
 gl_FragColor=vec4(mix(luz,vec3(.022,.112,.48),smoothstep(.12,.46,v.y)),1.);
 }`
}));
domo.renderOrder=-9;mundo.add(domo);
// Ruído 3D periódico pré-calculado. Cada volume integra densidade e luz ao longo da visão.
const nuvens=new T.Group();mundo.add(nuvens);
function formarCeu(){
 let seedCeu=12341;
 const rnd=()=>((seedCeu=Math.imul(seedCeu,1664525)+1013904223>>>0)/4294967296);
 const dados=Uint8Array.from({length:64**3},()=>Math.floor(256*rnd()));
 const ruido=new T.Data3DTexture(dados,64,64,64);
 ruido.format=T.RedFormat;ruido.minFilter=ruido.magFilter=T.LinearFilter;
 ruido.wrapR=ruido.wrapS=ruido.wrapT=T.RepeatWrapping;ruido.needsUpdate=true;
 const nevoa=new T.ShaderMaterial({
 transparent:true,depthWrite:false,side:T.BackSide,
 uniforms:{campo:{value:ruido},hora:{value:0}},
 vertexShader:`varying vec3 origem,alvoN;varying float chave;void main(){
 chave=modelMatrix[3].z*.719;origem=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
 alvoN=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`precision highp sampler3D;
 uniform sampler3D campo;uniform float hora; varying vec3 origem,alvoN;varying float chave;
 float ruido3(vec3 x){return textureLod(campo,x/64.,0.).r-.5;}
 float volume(vec3 u){
  vec3 p=u*vec3(1.,1.24,1.52);
  float borda=1.-smoothstep(.34,.495,max(max(abs(u.x),abs(u.z)),abs(u.y)));
  float corpo=length(p*vec3(1.03,2.43,1.48));for(int j=0;j<4;j++){float k=chave+float(j)*41.32;vec3 centro=vec3(-.283+.176*float(j),.062+.05*sin(k)+.145*exp(-abs(float(j)-1.46)),.07*cos(k*6.));corpo=min(corpo,length((p-centro)*vec3(1.61,1.22,1.56))+.112+.052*sin(k*5.));}
  vec3 q=u*vec3(6.9,3.7,4.35)+vec3(6.+chave,2.-chave,.014*hora);
  float f=ruido3(q)*.274+ruido3(q*2.12)*.167+ruido3(q*4.2)*.083+ruido3(q*9.)*.041;
  return smoothstep(.0,.14,.408-corpo+f)*borda;
 }
 void main(){
  vec3 d=normalize(alvoN-origem),a=(-.5-origem)/d,b=(.5-origem)/d;
  vec3 t=min(a,b);float ini=max(max(t.x,t.y),t.z);
  float ds=(length(alvoN-origem)-ini)/32.;
  vec3 p=origem+d*(ini+.5*ds);
  vec4 soma=vec4(0.);
  for(int i=0;i<32;i++){
   float rho=volume(p);
   if(rho>.005){
    float luz=clamp(.69-.53*volume(p+vec3(.038,.073,.068))+.17*ruido3(p*16.)+p.y*2.36,.06,1.);
    vec3 c=mix(vec3(.24,.38,.641),vec3(1.12,1.12,1.09),luz);
    float alpha=(1.-exp(-rho*ds*10.))*(1.-soma.a);
    soma+=vec4(c,1.)*alpha;
    if(soma.a>.99)break;
   }
   p+=d*ds;
  }
  if(soma.a<.007)discard;
  gl_FragColor=vec4(soma.rgb/soma.a,soma.a);
 }`
 });
 const cubo=new T.BoxGeometry();
 for(let j=0;j<21;j++){
  const a=-1.33+j*.131,d=40+rnd()*30,w=7+rnd()*10;
  const m=new T.Mesh(cubo,nevoa);
  m.scale.set(w,5.2+rnd()*7.4,w*.68);m.position.set(Math.sin(a)*d,d*(.121+rnd()*.29),-Math.cos(a)*d);
  m.rotation.y=-a+rnd()*.82-.41;m.rotation.x=.17*rnd();nuvens.add(m)
 }
 nuvens.userData.tempo=nevoa.uniforms.hora
}
formarCeu();
function lote(geo,lista){
 const malha=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.94}),lista.length);
 const o=new T.Object3D();
 lista.forEach(([p,s,rot,cor],i)=>{
 o.position.copy(p);o.scale.copy(s);o.quaternion.copy(rot);o.updateMatrix();
 malha.setMatrixAt(i,o.matrix);malha.setColorAt(i,new T.Color(cor))
 });
 malha.castShadow=malha.receiveShadow=true;mundo.add(malha);return malha
}
const vec=(...a)=>new T.Vector3(...a),quat=()=>new T.Quaternion();
// Arenito com faixas sedimentares, saliências, fendas e taludes.
const estratos=pintura(1024,512);
for(let y=0;y<512;y++){
 const v=160+10*Math.sin(y*.061)+12*Math.sin(y*.21)+6*Math.sin(y*1.62)+R()*9;
 estratos.fillStyle='rgb('+(v+48)+','+(v*.58)+','+(v*.393)+')';estratos.fillRect(0,y,1024,1)
}
for(let i=0;i<1800;i++){
 const u=R()*1024,y=R()*512;
 risco(estratos,u,y,u+R()*5-2,y+R()**4*213,.7+R()*4,R()<.4?'#60272332':'#ffc57c25')
}
const arenito=textura(estratos);arenito.wrapS=arenito.wrapT=T.RepeatWrapping;
arenito.anisotropy=4;
function alturaCampo(x,z){
 const perto=Math.hypot((x+11.5)*.77,z+18.3);
 const trilha=Math.abs(x-.63*z);
 return .06+.94*T.MathUtils.smoothstep(perto,3.3,6.1)*T.MathUtils.smoothstep(trilha,.68,1.85)
}

// Espigas com variação de inclinação e cor, folhas finas e touceiras na base da cerca.
const espiga=new T.LatheGeometry([[.008,0],[.006,.75],[.023,.807],[.016,.838],[.025,.875],[.019,.91],[.022,.93],[.002,1]].map(p=>new T.Vector2(...p)),4);
const trigo=instancias(espiga,23800,[0xf5c554,0xbb7224,0xd48d1c,0xffdf85,0xeba83d],o=>{
 let x=R()*36-18,z=-5.79-R()*13.8;
 o.position.set(x,-.025,z);o.rotation.set(R()*.28-.14,R()*6,R()*.51-.255+.07*Math.sin(x*4));
 o.scale.set(1,(.59+R()*.315+.054*Math.sin(x*1.6+z))*alturaCampo(x,z),1)
});
const hastes=instancias(new T.ConeGeometry(.014,1,3),21300,[0xb6661d,0xdd9a36,0xa4501c,0xffc861],(o,k)=>{
 const x=R()*24-12,z=-5.64-R()*5,h=(.28+R()*.48)*alturaCampo(x,z);
 o.position.set(x,h*.426,z);o.rotation.set(.3-R()*.6,R()*6,.56-R()*1.12);o.scale.set(1,h,1)
});
const tufos=instancias(new T.ConeGeometry(.012,1,3),2700,[0x996320,0x7d622a,0xd98d34,0xfaaf47],(o,k)=>{
 const g=Math.floor(k/36),h=.063+R()*.31;
 o.position.set(9*Math.sin(g*32.11)+R()*.19,h*.33,-5.21+.26*Math.sin(34*g)+R()*.17);
 o.rotation.set(R()*1.26-.63,R()*6,R()*1.6-.8);o.scale.set(.83,h,1)
});
for(const g of [hastes,tufos])g.castShadow=false;
trigo.castShadow=true;
trigo.material.onBeforeCompile=shader=>{
 shader.uniforms.tempo=vento;
 shader.vertexShader='uniform float tempo;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.x+=.052*position.y*position.y*sin(tempo*2.+instanceMatrix[3].x*2.+instanceMatrix[3].z);')
};
const vento={value:0}; criarHorizonte();
// Relevo geométrico com uma faixa nivelada na área dos atores.
solo.geometry=new T.PlaneGeometry(145,145,280,280);
const terreno=solo.geometry.attributes.position;
for(let i=0;i<terreno.count;i++){
 let x=terreno.getX(i),z=-terreno.getY(i);
 let f=T.MathUtils.smoothstep(Math.hypot(x,z),5,21);
 terreno.setZ(i,f*(T.MathUtils.smoothstep(4,7,Math.hypot(x+11.5,z+18.3)))*(.46*Math.sin(x*.44)*Math.cos(z*.34)+.183*Math.sin(z*1.2+x)))
}
solo.geometry.computeVertexNormals();
ambiente.intensity=.63;
sol.intensity=3.25;
mundo.fog.density=.0117;
// Pré-calcular o rebote difuso a partir da luz que chega ao centro do palco.
const alvoCubo=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType});
const sonda=new T.CubeCamera(.1,140,alvoCubo);
sonda.position.set(0,1.22,-1.2);
sonda.update(tela,mundo);
const pmrem=new T.PMREMGenerator(tela);
const irradiancia=pmrem.fromCubemap(alvoCubo.texture);
mundo.environment=irradiancia.texture;
alvoCubo.dispose();pmrem.dispose();
mundo.traverse(m=>{if(m.material?.isMeshStandardMaterial)m.material.envMapIntensity=.405});
const passagem=new T.Mesh(new T.CylinderGeometry(.29,.315,2.1,32),new T.MeshStandardMaterial({map:textura(madeira)}));
mundo.add(camera);camera.add(passagem);passagem.rotation.z=.074;










