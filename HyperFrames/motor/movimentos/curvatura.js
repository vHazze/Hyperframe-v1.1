// O esqueleto define a pose. A pele acompanha uma Bézier cúbica no espaço do tronco.
// As tangentes nas pontas coincidem com o ombro e com a direção do pulso.
function curvaDoBraco(ombro,u,v,alto){
 const inicio=ombro.clone(),fim=inicio.clone().addScaledVector(u,.334).addScaledVector(v,.29);
 const curva=new T.CubicBezierCurve3(inicio,V(0,0,0),V(0,0,0),fim);
 const angulo=Math.acos(T.MathUtils.clamp(u.dot(v),-1,1));
 const controle=.218+.033*suave(.3,1.65,angulo);
 const lado=Math.sign(ombro.x);
 const arco=alto*suave(.07,.27,lado*(fim.x-inicio.x));
 const saida=u.clone().lerp(V(lado*.94,-.34,.08).normalize(),arco*.71).normalize();
 const chegada=v.clone().lerp(V(-lado*.25,.965,.1).normalize(),arco*.63).normalize();
 curva.v1.copy(inicio).addScaledVector(saida,controle*1.12);
 curva.v2.copy(fim).addScaledVector(chegada,-controle*.98);
 return curva
}
function criarBracoCurvo(tronco,braco,tom,espessura=.036){
 const aneis=36,lados=16,geo=new T.BufferGeometry(),indices=[];
 const pos=new T.BufferAttribute(new Float32Array((aneis+1)*lados*3),3).setUsage(T.DynamicDrawUsage);
 const norm=new T.BufferAttribute(new Float32Array(pos.array.length),3).setUsage(T.DynamicDrawUsage);
 const uv=[];
 for(let j=0;j<=aneis;j++)for(let k=0;k<lados;k++){
  uv.push(k/lados,j/aneis);
  if(j===aneis)continue;
  const a=j*lados+k,b=j*lados+(k+1)%lados;
  indices.push(a,b,a+lados,b,b+lados,a+lados)
 }
 geo.setIndex(indices);geo.setAttribute('position',pos);geo.setAttribute('normal',norm);
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.boundingSphere=new T.Sphere(V(0,.5,0),1.3);
 const malha=forma3(tronco,geo,tom,0,0,0,1,1,1,.0095);
 const tangente=V(0,0,0),centro=V(0,0,0),normal=V(0,0,0),lateral=V(0,0,0);
 braco.atualizarPele=(u,v,alto)=>{
  const curva=curvaDoBraco(braco.position,u,v,alto);
  const eixo=V(0,0,0).crossVectors(u,v).normalize();
  for(let j=0;j<=aneis;j++){
   const t=j/aneis;
   curva.getPoint(t,centro);curva.getTangent(t,tangente);
   lateral.crossVectors(tangente,eixo).normalize();eixo.crossVectors(lateral,tangente).normalize();
   const raio=espessura+.002*sin(t*PI)-espessura*.14*suave(.72,1,t);
   for(let k=0;k<lados;k++){
    const a=2*PI*k/lados,n=j*lados+k;
    normal.copy(eixo).multiplyScalar(cos(a)).addScaledVector(lateral,sin(a));
    pos.setXYZ(n,centro.x+normal.x*raio,centro.y+normal.y*raio,centro.z+normal.z*raio);
    norm.setXYZ(n,normal.x,normal.y,normal.z)
   }
  }
  pos.needsUpdate=norm.needsUpdate=true
 };
 return malha
}


