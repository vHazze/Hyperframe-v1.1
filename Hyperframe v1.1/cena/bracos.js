// Alvos locais do punho em metros, seguidos da abertura da mão.
// O lado é aplicado uma vez, depois da interpolação.
// O braço de apoio acompanha a fala, com atraso na subida e na soltura.
const repousoD=[.095,-.56,.16,.19],repousoE=[.06,-.50,.284,.22];
const ladoD=[
 [0,...repousoD],[14,.074,-.577,.128,.12],[19,.186,-.45,.249,.27],
 [27,.385,.115,.25,.87],[32,.347,.179,.201,.92],
 [38,.394,.219,.177,.98],[45,.386,.211,.156,.96],
 [52,.375,.195,.153,.88],[59,.404,.221,.151,.92],
 [68,.487,.127,.18,.81],[76,.459,.163,.167,.88],
 [84,.463,.055,.246,.57],[91,.421,.25,.184,.96],
 [96,.412,.221,.152,.9],[102,.447,.202,.16,.86],
 [108,.447,.127,.19,.72],[115,.299,-.269,.31,.4],
 [123,.081,-.553,.176,.14],[131,.112,-.515,.235,.2],[136,...repousoD]];
const ladoE=[
 [0,...repousoE],[16,.029,-.456,.304,.18],[21,.131,-.384,.33,.35],
 [29,.39,.144,.221,.87],[33,.36,.215,.193,.96],
 [39,.34,-.039,.281,.78],[46,.192,-.264,.331,.55],
 [52,.187,-.212,.315,.58],[58,.239,-.24,.308,.56],
 [66,.325,-.124,.292,.81],[74,.291,-.179,.296,.72],
 [81,.244,-.255,.277,.49],[87,.377,.013,.262,.79],
 [94,.443,.225,.153,.98],[99,.414,.188,.171,.91],
 [105,.425,.196,.18,.82],[111,.389,.026,.249,.73],
 [119,.13,-.447,.299,.28],[126,.041,-.495,.278,.21],
 [133,.056,-.469,.299,.19],[136,...repousoE]];
function alvoPulso(q,i,l){
 if(i){
  const ri=suave(141+i*3,155+i*3,q)*(1-suave(196+i,213+i,q));
  const aponta=i===1&&l>0?pulso(q,149,162,177):0;
  const fase=q*(i===1?.38:.295)+i*1.52+l*.46;
  const externo=i===1?l>0:l<0;
  const solto=l===1?repousoD:repousoE;
  const r=externo?[.31+.037*sin(fase)+.121*aponta,.038+.074*cos(fase)+.038*aponta,.272+.024*sin(fase),.73]:
   [.147+.027*sin(fase),-.054+.061*cos(fase),.334,.38];
  return solto.map((x,k)=>x+(r[k]-x)*ri)
 }
 const lista=l>0?ladoD:ladoE;
 const k=lista.findIndex(p=>p[0]>q);
 if(k<0)return lista.at(-1).slice(1);
 const a=lista[k-1],b=lista[k],t=(q-a[0])/(b[0]-a[0]);
 // Tangentes monótonas evitam que o punho passe além de uma pose extrema.
 function tangente(n,j){
  if(n<=0||n>=lista.length-1)return 0;
  const p=lista[n-1],u=lista[n],v=lista[n+1];
  const A=(u[j]-p[j])/(u[0]-p[0]),B=(v[j]-u[j])/(v[0]-u[0]);
  return A*B<=0?0:2*A*B/(A+B)
 }
 return [1,2,3,4].map(j=>a[j]+(b[j]-a[j])*t*t*(3-2*t)+(b[0]-a[0])*t*(1-t)*((1-t)*tangente(k-1,j)-t*tangente(k,j)))
}
function resolverBraco(q,i,l,braco,ante,mao,dedos,dz){
 let [x,y,z,aberto]=alvoPulso(q,i,l);
 const jurar=i||l<0?0:suave(34,43,q)*(1-suave(59,69,q));
 const protestar=i?0:suave(83,92,q)*(1-suave(104,114,q));
 x+=.008*jurar+.012*protestar;
 y+=.152*jurar+.136*protestar;
 z-=.036*jurar+.035*protestar;
 const alto=suave(-.46,.12,y),calmo=1-suave(-.57,-.26,y);
 const A=.334,B=.29;
 const levantar=i?0:pulso(q,17,26,38)+pulso(q,81,90,105);
 const ombro=i?.023*sin(.34*q+i+l*.33)*suave(144,156,q)*(1-suave(190,210,q)):.033*levantar+.014*jurar;
 braco.position.set(l*(.173+.008*alto),.547+.028*alto+ombro,.009+.033*alto+.017*levantar);
 const alvo=V(l*x,y,z+calmo*(.42*dz+.009*sin(.11*q+l)));
 const distancia=T.MathUtils.clamp(alvo.length(),.278,A+B-.007);
 const rumo=alvo.normalize(),aoLongo=(A*A-B*B+distancia*distancia)/(2*distancia);
 const perpendicular=Math.sqrt(Math.max(0,A*A-aoLongo*aoLongo));
 const polo=V(l*(.48+.21*alto+.72*calmo),-.99,-.97+.69*alto);
 polo.addScaledVector(rumo,-polo.dot(rumo)).normalize();
 const cotovelo=rumo.clone().multiplyScalar(aoLongo).addScaledVector(polo,perpendicular);
 const inferior=rumo.clone().multiplyScalar(distancia).sub(cotovelo).normalize();
 const superior=cotovelo.normalize(),baixo=V(0,-1,0);
 if(braco.atualizarPele)braco.atualizarPele(superior,inferior,alto);
 braco.quaternion.setFromUnitVectors(baixo,superior);
 const globalAnte=new T.Quaternion().setFromUnitVectors(superior,inferior).multiply(braco.quaternion);
 ante.quaternion.copy(braco.quaternion).invert().multiply(globalAnte);
 // A mão segue a direção do antebraço. A palma gira para a coxa ao relaxar.
 // Transportar a orientação a partir da frente evita a singularidade do eixo vertical.
 const pulsoLocal=new T.Quaternion().setFromUnitVectors(V(0,0,1),inferior)
  .multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2));
 const supinacao=.5*suave(-.60,.20,y)+.25*suave(-.60,.20,alvoPulso(Math.max(0,q-3),i,l)[1])+.25*suave(-.60,.20,alvoPulso(q+3,i,l)[1]);
 const qAnterior=alvoPulso(Math.max(0,q-1.8),i,l);
 const inercia=T.MathUtils.clamp((qAnterior[1]-y)*.83,-.26,.26);
 const torcao=-l*( .81+(PI-.81)*supinacao);
 const desvio=l*(inercia+.064*sin(.26*q+l)*aberto+.073*calmo);
 pulsoLocal.multiply(new T.Quaternion().setFromEuler(new T.Euler(-.046+.051*aberto,torcao,desvio,'ZXY')));
 mao.quaternion.copy(globalAnte).invert().multiply(pulsoLocal);
 fecharDedos(q,i,l,dedos,aberto)
}





