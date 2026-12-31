// O traço SVG é amostrado uma vez e aplicado na superfície curva do modelo.
const fichaSVG=historia.ref;
function amostras(d,n){
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');
 p.setAttribute('d',d);
 const tam=p.getTotalLength();
 return Array.from({length:n+1},(_,i)=>p.getPointAtLength(tam*i/n))
}
function aplicarEmblema(bone){
 const pontos=amostras(fichaSVG.spark,160);
 const forma=new T.Shape(pontos.map(p=>new T.Vector2(p.x*.0043,-p.y*.0043)));
 const em=forma3(bone,new T.ExtrudeGeometry(forma,{depth:.006,bevelEnabled:false}),creme,0,.204,.414,1,1,1,0);
 em.rotation.x=-.54;
}
function expressaoSVG(cab,oculos){
 const f=fichaSVG.face,anim=[];
 const linha=(g,p,r)=>arco(g,tinta,p,r,0);
 const curva=(x,y,d)=>.393*Math.sqrt(Math.max(.01,1-(x/.426)**2-(y/.415)**2))+d;
 for(const [i,d] of f[4].split(/(?=M)/).entries()){
  const pts=amostras(d,36),l=i?1:-1,centro=l*.132;
  const xmin=Math.min(...pts.map(p=>p.x)),xmax=Math.max(...pts.map(p=>p.x));
  const olho3=grupo(cab,centro,-.049,.374);olho3.rotation.y=l*.30;
  const perfil=pts.slice(0,-1).map(p=>new T.Vector2(.222*((p.x-xmin)/(xmax-xmin)-.5),(.0046*(130-p.y))));
  const brancoOlho=forma3(olho3,new T.ShapeGeometry(new T.Shape(perfil)),0xfffefd,0,0,.014,1,1,1,0);
  brancoOlho.material.side=T.DoubleSide;
  linha(olho3,perfil.concat(perfil[0]).map(p=>[p.x,p.y,.016]),.008);
  const iris=oval(olho3,tinta,0,-.019,.023,.039,.043,.009,0);
  const ponto=oval(olho3,branco,.007,-.005,.033,.009,.009,.005,0);
  const palpebra=linha(olho3,[[-.105,0,.036],[0,.002,.037],[.105,0,.036]],.008);
  const sobrancelha=linha(cab,amostras(i?'M142 106q22 -4 34 10':'M87 110q11 -10 26 -4',10).map((p,j)=>{
   const x=centro+(j/10-.5)*.16,y=.055+(111-p.y)*.0046;return [x,y,curva(x,y,.018)]
  }),.011);
  if(oculos)forma3(olho3,new T.TorusGeometry(.121,.012,8,36),preto,0,0,.048,1,.88,1,0);
  anim.push((s,alto,sopra,fecha)=>{
   olho3.scale.y=1-.93*fecha;
   const dx=.018+.009*sin(2*s);
   iris.position.set(dx,-.022+.027*alto,.023);ponto.position.set(dx+.009,iris.position.y+.012,.033);
   palpebra.position.y=.033*alto+.009*sopra;
   sobrancelha.position.y=.017*alto-.01*sopra+.005*sin(3*s+l);
  })
 }
 const boca=linha(cab,amostras(f[7].slice(f[7].lastIndexOf('M')),14).map(p=>{
 const x=(p.x-129)*.0058,y=-.208+(162-p.y)*.005;
 return [x,y,curva(x,y,.009)]}),.011);
 return {anim,boca}
}


