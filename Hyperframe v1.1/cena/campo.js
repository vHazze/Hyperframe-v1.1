const T=THREE;
// Filtragem PCF com penumbra proporcional à separação entre o bloqueador e o receptor.
const ch=T.ShaderChunk.shadowmap_pars_fragment;
const ini=ch.indexOf('vec2 texelSize',ch.indexOf('float getShadow(')),fim=ch.indexOf('#elif',ini);
if(ini>0&&fim>ini)T.ShaderChunk.shadowmap_pars_fragment=ch.slice(0,ini)+`
vec2 pixel=1.0/shadowMapSize;
vec2 rDir=vec2(1.,0.);
float gap=0.;float bloqueios=0.;
for(int k=0;k<10;k++){
float o=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+pixel*rDir*(1.+float(k))));
if(o<shadowCoord.z){gap+=shadowCoord.z-o;bloqueios+=1.;}
rDir=mat2(-.73737,.67549,-.67549,-.73737)*rDir;
}
float raio=1.6+12.*smoothstep(.001,.067,gap/max(1.,bloqueios));
shadow=0.;
for(int j=0;j<40;j++){
rDir=mat2(-.73737,.67549,-.67549,-.73737)*rDir;
shadow+=texture2DCompare(shadowMap,shadowCoord.xy+pixel*rDir*raio*sqrt((float(j)+.5)/40.),shadowCoord.z);
}
shadow/=40.;
`+ch.slice(fim);
const mundo=new T.Scene();
const camera=new T.PerspectiveCamera(43,9/16,.05,160);
const tela=new T.WebGLRenderer({canvas:document.querySelector('#campo'),antialias:true,preserveDrawingBuffer:true});
tela.setSize(1080,1920,false);
tela.shadowMap.enabled=true;
tela.shadowMap.type=T.PCFSoftShadowMap;
mundo.fog=new T.FogExp2(0xffcf99,.024);
mundo.add(new T.HemisphereLight(0xfff3ec,0xe5a3b3,1.85));
const sol=new T.DirectionalLight(0xffdfab,2.2);
sol.position.set(6,7,5);
sol.castShadow=true;
sol.shadow.mapSize.set(2048,2048);
Object.assign(sol.shadow.camera,{left:-10,right:10,top:10,bottom:-10});
sol.shadow.bias=-.00005;
mundo.add(sol);
let seed=734;
function sorte(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function pintura(w,h){
 const c=document.createElement('canvas');
 c.width=w;c.height=h;
 return c.getContext('2d');
}
function textura(ctx){
 const mapa=new T.CanvasTexture(ctx.canvas);
 mapa.colorSpace=T.SRGBColorSpace;
 return mapa;
}
const chao=pintura(1024,1024);
chao.fillStyle='#c88753';chao.fillRect(0,0,1024,1024);
for(let i=0;i<37000;i++){
 chao.fillStyle=i%2?'#71382f19':'#fff8b523';
 chao.beginPath();chao.ellipse(sorte()*1024,sorte()*1024,sorte()*7,sorte()*4,0,0,7);chao.fill();
}
for(let i=0;i<360;i++){
 let x=sorte()*1024,y=sorte()*1024;
 chao.beginPath();chao.moveTo(x,y);
 for(let j=0;j<5;j++)chao.lineTo(x+=sorte()*18-10,y+=sorte()*9);
 chao.strokeStyle='#85483364';chao.lineWidth=1.6;chao.stroke();
}
const areia=textura(chao);
areia.wrapS=areia.wrapT=T.RepeatWrapping;areia.repeat.set(32,32);areia.anisotropy=8;
const solo=new T.Mesh(new T.PlaneGeometry(160,160),new T.MeshStandardMaterial({map:areia}));
solo.rotation.x=-Math.PI/2;solo.receiveShadow=true;mundo.add(solo);
const caixa=new T.BoxGeometry();
const pedra=new T.DodecahedronGeometry(1);
function forma(geo,cor,x,y,z,w,h,d){
 const malha=new T.Mesh(geo,new T.MeshStandardMaterial({color:cor,flatShading:true}));
 malha.position.set(x,y,z);malha.scale.set(w,h,d);
 malha.castShadow=malha.receiveShadow=true;mundo.add(malha);
 return malha;
}
function instancias(geo,total,cores,preparar){
 const grupo=new T.InstancedMesh(geo,new T.MeshStandardMaterial({flatShading:true}),total);
 const obj=new T.Object3D();
 for(let i=0;i<total;i++){
  preparar(obj,i);obj.updateMatrix();
  grupo.setMatrixAt(i,obj.matrix);grupo.setColorAt(i,new T.Color(cores[i%cores.length]));
 }
 grupo.castShadow=true;grupo.receiveShadow=true;mundo.add(grupo);
 return grupo;
}
instancias(pedra,5100,[0xb43d27,0xa85c3a,0xe8a660,0x743a32],o=>{
 const s=.01+sorte()**3*.07;
 o.position.set(sorte()*16-8,0,sorte()*11-7);
 o.rotation.y=sorte()*6;o.scale.set(s,s*.6,s*.86);
});



