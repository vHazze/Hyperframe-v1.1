// Relevo e flora com semente própria para não deslocar o restante da cena.
function criarHorizonte(){
 let s=38113;
 const alea=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
 const {sin,cos,PI}=Math,TAU=2*PI;
 const interpolar=(a,b,t)=>a+(b-a)*t*t*(3-2*t);
 function ruidoCircular(n){
  const pontos=Array.from({length:n},()=>alea()-.5);
  return t=>{const u=n*(t-Math.floor(t)),i=Math.floor(u);return interpolar(pontos[i],pontos[(i+1)%n],u-i)}
 }
 // Mesas com patamares descontínuos e fendas em escalas diferentes.
 function escarpa(x,z,w,h,cor){
  const N=132,H=41,vertices=[],coresR=[],uv=[],faces=[];
  const base=ruidoCircular(7),degrau=ruidoCircular(11),sulco=ruidoCircular(32),grao=ruidoCircular(66);
  const inclinacao=alea()*.14-.07;
  const camadas=Array.from({length:4},()=>[.18+alea()*.74,.018+alea()*.072,alea()]);
  for(let j=0;j<=H;j++)for(let i=0;i<=N;i++){
   const t=j/H,u=i/N,ang=u*TAU;
   const a=base(u),b=degrau(u),c=sulco(u+t*.007),d=grao(u);
   const nivel=t+.06*b+.027*c;
   let r=.47+.29*a+.18*b+.096*c+.034*d+.17*(1-t)+.42*Math.max(1-t/.48,0)**2;
   for(const [alt,recuo,fase] of camadas)r+=recuo*(.76+base(u+fase))*(1-T.MathUtils.smoothstep(nivel,alt-.035,alt+.02));
   const fenda=Math.max(0,.84-10*Math.abs(c))**2;
   r-=.076*fenda+.034*T.MathUtils.smoothstep(t,.915,1);
   const y=h*t*(.955+inclinacao*cos(ang)+.16*a+.083*b+.053*c-.075*fenda)-.39;
   vertices.push(x+w*r*cos(ang),y,z+w*r*sin(ang)*.8);
   uv.push(u*2,t+.046*b+.012*c+.005*d);
   let tom=1+.266*c+.19*a-.49*fenda-.13*(1-t)**2;
   coresR.push(tom,tom*(.98+.12*b),tom*(.95+.12*d));
   let k=j*(N+1)+i;
   if(i<N&&j<H)faces.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2)
  }
  const g=new T.BufferGeometry();
  for(let [n,arr,dim] of [['position',vertices,3],['color',coresR,3],['uv',uv,2]])g.setAttribute(n,new T.Float32BufferAttribute(arr,dim));
  g.setIndex(faces);g.computeVertexNormals();
  mundo.add(new T.Mesh(g,new T.MeshStandardMaterial({map:geologia.mapa,color:cor,vertexColors:true,roughness:.96,bumpMap:geologia.relevo,bumpScale:.082,side:T.DoubleSide})))
 }
 for(const [x,z,w,h] of [[-46,-22,13,4.7],[-33,-31,10,3.6],[-28,-34,11,5.9],[-21,-36,6,3.8],[-11,-37,10,4.45],[-6,-38,6,2.3],[10,-39,13,4.7],[17,-38,7,3.6],[30,-26,12,5.2],[43,-23,15,3.8]]){
  escarpa(x,z,w,h,0xf2e2cd);
  escarpa(x-w*.41,z+w*.26,w*.49,h*(.33+.32*alea()),0xeecdb1)
 }
 for(let i=-5;i<=5;i++){
  let m=new T.Mesh(new T.SphereGeometry(1,22,12),new T.MeshBasicMaterial({color:0xaa6976}));
  m.position.set(i*15,-1,-57+alea()*6);m.scale.set(15,2.45+alea()*2,9);mundo.add(m)
 }
 const folhas=[],galhos=[];
 function ramo(a,b,raio,n){
  let anterior=a,inc=b.clone().sub(a);
  const lado=vec(-inc.z,.1,inc.x).normalize().multiplyScalar((alea()-.5)*.36);
  for(let j=1;j<=n;j++){
   let t=j/n,novo=a.clone().lerp(b,t).addScaledVector(lado,sin(PI*t));
   if(j<n)novo.add(vec(alea()-.5,alea()-.5,alea()-.5).multiplyScalar(raio*1.28));
   let d=novo.clone().sub(anterior),r=raio*(1-.41*t);
   galhos.push([novo.clone().lerp(anterior,.5),vec(r,d.length()+r*.85,r),quat().setFromUnitVectors(vec(0,1,0),d.normalize()),[0x56301f,0x613720,0x684023][j%3]]);
   anterior=novo
  }
 }
 function copa(p,escala){
  const rad=.67+alea()*.59;
  for(let k=0;k<14;k++){
   let phi=k*2.4,f=Math.sqrt(alea())*rad;
   const q=p.clone().add(vec(f*cos(phi),.19+alea()*.3-.25*f*f,f*sin(phi)).multiplyScalar(escala));
   ramo(p,q,.026,2);
   for(let j=0;j<42;j++){
    let t=TAU*alea(),r=Math.sqrt(alea()),y=.39*alea()-.28*r*r,larg=(.055+alea()*.144)*escala;
    const cor=y>.17?[0xacaf52,0x788535,0x939c45,0x797830][j%4]:[0x26341b,0x3d501c,0x172b19,0x4d5c2e][j%4];
    folhas.push([q.clone().add(vec(.56*r*cos(t),y,.48*r*sin(t)).multiplyScalar(escala)),vec(larg,larg*.54,larg*.84),quat().setFromEuler(new T.Euler(alea()-.5,t,alea()-.5)),cor])
   }
  }
 }
 function arvore(x,z,h,inclinacao){
  const p=vec(x,-.51,z),b=vec(x+inclinacao*.63,h*.27,z+.17),c=vec(x+inclinacao,h*.53,z-.13);
  ramo(p,b,.26,6);ramo(b,c,.19,5);
  for(let j=0;j<5;j++){
   const u=j*2.4+x,r=j===0?.58:1.19+alea()*1.29;
   let a=j===1?b:c,alvo=vec(c.x+cos(u)*r,h-.52*r+.7*alea(),z+sin(u)*r);
   let meio=a.clone().lerp(alvo,.59).add(vec(.34*alea()-.17,-.37,.31*alea()-.15));
   ramo(a,meio,.141,4);ramo(meio,alvo,.094,3);
   copa(alvo,.61+alea()*.55);
   if(j%2){
    let q=meio.clone().add(vec(.79*cos(u+1),.34+.39*alea(),.83*sin(u+1)));
    ramo(meio,q,.051,3);copa(q,.52)
   }
  }
 }
 for(const a of [[-27,-10,4.7,-.57],[-19,-15,5.2,.84],[-14.85,-16.95,6.67,-.46],[-7.6,-21,4.5,.33],[-4.37,-16.6,4.95,.48],[4.22,-17,5.48,-.43],[12,-19,4.33,-.38],[20,-12,5.3,.6]])arvore(...a);
 lote(new T.CylinderGeometry(.91,1,1,8),galhos);
 const copaViva=lote(new T.OctahedronGeometry(1),folhas);
 copaViva.castShadow=false;
 copaViva.material.onBeforeCompile=shader=>{
 shader.uniforms.ventoFolha=vento;
 shader.vertexShader='uniform float ventoFolha;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=.21*sin(ventoFolha*1.7+instanceMatrix[3].x*2.+instanceMatrix[3].z);')
 }
}



