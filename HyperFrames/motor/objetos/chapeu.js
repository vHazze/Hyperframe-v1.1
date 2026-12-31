// Cópias com a mesma geometria. A aba acompanha a cabeça ou um arco de voo.
const viajante=faz.chap.clone(),cartola=faz.chap.clone();
mundo.add(viajante);cabeca.add(cartola);
cartola.position.set(.015,.208,0);cartola.scale.setScalar(.61);
cartola.traverse(m=>{
 if(m.material===cores.get(0x755130)){
  m.material=m.material.clone();m.userData.copa=true
 }
});
function vestirChapeu(c,u){
 const tipo=c.chapeu;
 faz.chap.visible=tipo==='normal';
 viajante.visible=tipo==='voar';
 cartola.visible=tipo==='emu'||tipo==='preto';
 if(viajante.visible){
  const t=suave(.03,.82,u);
  faz.chap.getWorldPosition(viajante.position);faz.chap.getWorldQuaternion(viajante.quaternion);
  viajante.position.add(V(2.9*t,1.35*sin(t*2.65)+.48*t,-1.4*t));
  viajante.rotateZ(-t*3.74);viajante.rotateY(4*t);
 }
 if(cartola.visible){
  const preto=tipo==='preto',p=preto?sin(PI*suave(0,.44,u)):0;
  cartola.rotation.x=-.18;cartola.position.y=.208+.088*p;cartola.rotation.z=-.095+.09*p;
  cartola.traverse(m=>{if(m.userData.copa){
   const cor=preto?0x242239:0x755130;
   m.material.color.setHex(cor);m.material.emissive.setHex(cor)
  }})
 }
}

