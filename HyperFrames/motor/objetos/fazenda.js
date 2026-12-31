// Adereços em escala de cena. O avanço da câmera cria a paralaxe.
const engradado=new T.Group();mundo.add(engradado);
engradado.position.set(-2.76,0,2.44);engradado.rotation.y=.09;
const tabua=textura(madeira);tabua.anisotropy=8;
function obj(p,g,c,x,y,z,rough=.6,metal=0,map=null){
 let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,map}));
 m.position.set(x,y,z);p.add(m);m.castShadow=m.receiveShadow=true;return m
}
function tábua(x,y,z,w,h,d,c=0xb18755){
 return obj(engradado,new T.BoxGeometry(w,h,d),c,x,y,z,.83,0,tabua)
}
for(let j=-4;j<=4;j++){
 for(let l of [-1,1])tábua(j*.133,.36,l*.463,.129,.655,.051,0xffe9ac);
 tábua(j*.134,.724,0,.131,.045,.95,0xffde9e)
}
for(let i of [-1,1]){
 for(let j=-3;j<=3;j++)tábua(.59*i,.36,j*.132,.046,.64,.129,0xfbc779);
 for(let y of [.071,.67]){
 tábua(0,y,i*.49,1.25,.116,.064);
 tábua(i*.61,y,0,.058,.116,.96);
 }
 for(let j of [-1,1]){
 tábua(i*.558,.37,j*.48,.114,.62,.075);
 for(let y of [.068,.669])obj(engradado,new T.SphereGeometry(.022,9,7),0x635348,i*.55,y,j*.525,.38,.71)
 }
}
const lamp=new T.Group();engradado.add(lamp);lamp.position.set(.114,.75,.025);
function metal(a,b,h,y,c=0x194333){
 return obj(lamp,new T.CylinderGeometry(a,b,h,36),c,0,y,0,.27,.49)
}
metal(.139,.188,.136,.075);metal(.168,.159,.037,.147,0xc28c38);metal(.15,.178,.084,.52);
metal(.092,.141,.073,.597);metal(.052,.052,.038,.65,0xdaa84d);
const vidro=obj(lamp,new T.SphereGeometry(.158,32,18),0xffdd89,0,.336,0);
vidro.scale.y=1.21;vidro.material.emissive.set(0xffcc64);vidro.material.emissiveIntensity=3.2;vidro.castShadow=false;
for(let y of [.208,.36,.46]){
 const aro=obj(lamp,new T.TorusGeometry(y===.36?.166:.149,.008,8,32),0x5b431d,0,y,0,.36,.6);aro.rotation.x=1.571
}
const curva=new T.CatmullRomCurve3([[-.145,.13],[-.215,.44],[-.19,.697],[0,.847],[.19,.697],[.215,.44],[.145,.13]].map(p=>vec(...p,0)));
obj(lamp,new T.TubeGeometry(curva,40,.013,9),0x4e4329,0,0,0,.3,.7);
const chama=new T.PointLight(0xffb760,1.4,2.8);lamp.add(chama);chama.position.set(.03,.363,.1);
const halo=pintura(128,128),aura=halo.createRadialGradient(64,64,0,64,64,64);
['#fff4b9ec','#ffc25562','#ff932a18','#ff971000'].forEach((c,i)=>aura.addColorStop(i/3,c));
halo.fillStyle=aura;halo.fillRect(0,0,128,128);
const brilho=new T.Sprite(new T.SpriteMaterial({map:textura(halo),blending:T.AdditiveBlending,depthWrite:false,opacity:.76}));
lamp.add(brilho);brilho.position.set(-.06,.355,.159);brilho.scale.set(.92,.92,1);
const inicioCasa=mundo.children.length;
forma(caixa,0xba5936,-5.1,.85,-10,3.4,1.7,2.4);
forma(caixa,0x442c2b,-5.1,.66,-8.78,1,1.32,.1);
for(const lado of [-1,1])forma(caixa,0x15362a,-5.1+lado*.91,2,-10,2.22,.18,2.9).rotation.z=-lado*.42;
const frente=new T.Shape();
frente.moveTo(-1.72,0);frente.lineTo(0,.82);frente.lineTo(1.72,0);
const oit=new T.Mesh(new T.ExtrudeGeometry(frente,{depth:2.39,bevelEnabled:false}),new T.MeshBasicMaterial({color:0x993c21,side:T.DoubleSide}));
oit.position.set(-5.1,1.67,-11.18);mundo.add(oit);


// Casa de tábuas, janelas, varandas e chaminé.
for(let j=-10;j<=10;j++){
 if(Math.abs(j)<4)continue;
 obj(mundo,new T.BoxGeometry(.151,1.68,.037),0xb76949,-5.1+j*.16,.84,-8.766,.87,0,tabua)
}
for(let l of [-1,1]){
 const x=-5.1+l*1.085;
 forma(caixa,0x2a3041,x,1,-8.72,.575,.61,.057);
 for(let k=-1;k<=1;k++){
 forma(caixa,0xffdea2,x+k*.282,1,-8.68,.043,.69,.061);
 forma(caixa,0xffdea2,x,1+k*.31,-8.68,.61,.048,.06)
 }
 forma(caixa,0x633020,x,.72,-8.1,.082,1.44,.082);
}
forma(caixa,0x123529,-5.1,1.52,-8.34,2.93,.11,1.19).rotation.x=.22;
forma(caixa,0x884236,-5.88,2.16,-10.2,.28,.96,.32);

const casa=new T.Group();
for(let parte of mundo.children.slice(inicioCasa)){parte.position.add(vec(5.1,0,10));casa.add(parte)}
casa.position.set(-11.5,.12,-18.3);casa.rotation.y=.69;casa.scale.set(1.22,1.53,1.22);mundo.add(casa);
const baseCasa=forma(caixa,0x8a5639,-11.5,-.1,-18.3,5.62,.51,4.35);
baseCasa.rotation.y=.69;
sol.position.set(6.7,6.8,5.55);sol.shadow.mapSize.set(3072,3072);
Object.assign(sol.shadow.camera,{left:-8,right:8,bottom:-8,top:8});sol.shadow.camera.updateProjectionMatrix();
sol.shadow.normalBias=.005;sol.shadow.bias=-.00015;
const recorte=new T.DirectionalLight(0xffdcaa,.43);recorte.position.set(-4,5,-6);mundo.add(recorte);
const contato=pintura(128,128),sombraRadial=contato.createRadialGradient(64,64,0,64,64,64);
sombraRadial.addColorStop(0,'#311124db');sombraRadial.addColorStop(.41,'#35162982');sombraRadial.addColorStop(1,'#33132100');
contato.fillStyle=sombraRadial;contato.fillRect(0,0,128,128);
const sombraTex=textura(contato);
function sombraPe(p,x,z,w,h){
 let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:sombraTex,transparent:true,depthWrite:false}));
 m.rotation.x=-Math.PI/2;m.position.set(x,.007,z);p.add(m)
}
sombraPe(engradado,0,0,1.98,1.69);
const pano=pintura(256,256);
pano.fillStyle='#eeeae3';pano.fillRect(0,0,256,256);
for(let i=0;i<256;i+=3){risco(pano,i,0,i,256,1,'#432d2a28');risco(pano,0,i,256,i,1,'#fffffe5c')}
const tecidoTex=textura(pano);
tecidoTex.wrapS=tecidoTex.wrapT=T.RepeatWrapping;tecidoTex.repeat.set(4,2);tecidoTex.anisotropy=4;
function vestir(){
 for(let [cor,m] of cores){
 if([0x456a9d,0x125787,0x298351,0x755130,0x302536,0xdfaa41].includes(cor)){
 m.map=tecidoTex;m.roughness=.76;m.bumpMap=tecidoTex;m.bumpScale=.0013
 }
 if(cor===0xffc953||cor===0xe6bf71){m.roughness=.28;m.metalness=.45}
 if(cor===branco)m.roughness=.57;
 }
 for(let p of [faz.raiz,azul.raiz,verde.raiz,ave]){
 p.traverse(o=>{if(o.isMesh&&!o.material.isShaderMaterial&&o.material.side!==T.BackSide)o.layers.enable(1)});
 sombraPe(p,0,0,.87,.48);
 for(let l of [-1,1])sombraPe(p,l*.096,.043,.36,.46)
 }
}




