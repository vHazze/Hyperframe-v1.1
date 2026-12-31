mundo.fog=new T.FogExp2(0x7875ba,.026);
const hemis=new T.HemisphereLight(0xc7daff,0xad7f98,1.48);
const lua=new T.DirectionalLight(0xc9dcff,2.25);lua.position.set(-4,6,2);lua.castShadow=true;
lua.shadow.mapSize.set(3072,3072);Object.assign(lua.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:20});lua.shadow.bias=-.00016;lua.shadow.normalBias=.012;
tela.shadowMap.type=T.PCFShadowMap;
const borda=new T.DirectionalLight(0xff9368,3.5);borda.position.set(2,3,-5);
mundo.add(lua,hemis,borda);
const ceu=new T.Mesh(new T.SphereGeometry(106,48,32),new T.ShaderMaterial({side:T.BackSide,
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;void main(){
 vec3 n=normalize(dir);float h=n.y;
 vec3 rgb=mix(vec3(.65,.19,.18),vec3(.117,.064,.30),smoothstep(-.16,.125,h));
 rgb=mix(rgb,vec3(.008,.019,.103),smoothstep(.04,.39,h));
 rgb=mix(rgb,vec3(.002,.003,.029),smoothstep(.32,.8,h));
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
 }`}));
mundo.add(ceu);
const estrelas=[];
for(let j=0;j<2700;j++)estrelas.push((sorte()-.5)*130,sorte()*62-3,-48);
const po=new T.BufferGeometry();po.setAttribute('position',new T.Float32BufferAttribute(estrelas,3));
mundo.add(new T.Points(po,new T.PointsMaterial({size:.094,color:0xe3efff,fog:false,transparent:true,opacity:.9})));
const cubo=new T.BoxGeometry(),terra=grupo(mundo),bosque=grupo(mundo),predios=grupo(mundo);
function caixa(p,c,x,y,z,w,h,d){return forma3(p,cubo,c,x,y,z,w,h,d,0)}
function lote(p,geo,material,tuplas){
 const inst=new T.InstancedMesh(geo,material,tuplas.length),o=new T.Object3D();
 tuplas.forEach(([x,y,z,w,h,d,c],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();inst.setMatrixAt(i,o.matrix);if(c!==undefined)inst.setColorAt(i,new T.Color(c))});
 p.add(inst);return inst
}
const torres=[],janelas=[],pisos=[],tijolos=[];
for(let fila=0;fila<5;fila++)for(let i=-12;i<=12;i++){
 const x=i*2.28+sorte()*.4,z=-6-fila*4.3-sorte()*1.1;
 const h=-1.2+fila*.65+sorte()*(fila===0?2.1:3.7)+1.05*sin(i*2+fila),w=1.4+sorte()*.69;
 const cor=[0x131934,0x202751,0x2c2344,0x243656][(sorte()*4)|0];
 torres.push([x,h-6,z,w,12,1.65,cor],[x,h+.12,z,.68,.24,.7,cor],[x,h+.35,z,.034,.67,.04,cor]);
 for(let a=0;a<24;a++)for(let b=0;b<5;b++){
 if(sorte()<.23)continue;
 janelas.push([x+w*(b-2)*.175,h-.3-.38*a,z+.832,.16,.215,.024,[0xffb63a,0xffdb80,0xff9956,0x7fe2ff,0xffebbe][Math.floor(sorte()*5)]])
 }
}
lote(predios,cubo,new T.MeshStandardMaterial(),torres);
const onda={value:-1};
const vidro=new T.MeshBasicMaterial();
vidro.onBeforeCompile=s=>{s.uniforms.onda=onda;s.vertexShader='uniform float onda;\n'+s.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
vec3 p=instanceMatrix[3].xyz;
float rnd=fract(sin(dot(p.xy,vec2(6.19,15.37)))*4854.);
float atraso=length(p.xy)*.048+abs(p.z)*.014+rnd*.16;
float on=smoothstep(atraso,atraso+.09,onda);
vColor.xyz*=mix(rnd>.955?.64:.013,1.85,on);`)};
lote(predios,cubo,vidro,janelas);
for(let a=-7;a<=7;a++)for(let b=-4;b<12;b++)pisos.push([a*.84,-.061,b*.64,.832,.119,.633,[0x4e4862,0x514861,0x46445b][(sorte()*3)|0]]);
const piso=lote(terra,cubo,new T.MeshStandardMaterial({roughness:.74}),pisos);piso.receiveShadow=true;
for(let j=0;j<4;j++)for(let i=-14;i<15;i++)tijolos.push([(i+.5*(j%2))*.55,.09+.184*j,-1.76,.543,.176,.35,[0x763d51,0x683c54,0x8e5055][(sorte()*3)|0]]);
lote(terra,cubo,new T.MeshStandardMaterial(),tijolos);
caixa(terra,0x766b80,0,.78,-1.76,15,.095,.47);
for(const l of [-1,1]){
 const p=grupo(terra,l*1.58,0,-.74);
 forma3(p,new T.CylinderGeometry(.265,.184,.46,24),0xad5142,0,.23,0,1,1,1,.008);
 forma3(p,new T.CylinderGeometry(.29,.29,.085,24),0xe3865b,0,.44,0,1,1,1,.008);
 for(let j=0;j<20;j++){
 const folha=oval(p,j%2?0x338c85:0x25675b,.18*cos(j*2.4),.52+sorte()*.25,.18*sin(j*2.4),.066,.22+sorte()*.18,.052,.004);
 folha.rotation.z=-cos(j*2.4)*.86;folha.rotation.x=sin(j*2.4)*.84
 }
}
caixa(bosque,0x28604b,0,-.13,0,35,.26,23);
for(let i=-6;i<=6;i++){
 const a=grupo(bosque,i*1.52,0,-3.1-sorte()*3);
 haste(a,0x573938,[0,0,0],[.05,2.1,0],.16);
 for(let j=0;j<6;j++)oval(a,j%2?0x237069:0x1d5143,.56*cos(j*2.4),1.89+sorte(),.43*sin(j*2.4),.75,.85,.79,.008)
}
function ambienteLocal(local){bosque.visible=local==='parque';terra.visible=!bosque.visible;predios.visible=true}

