// Cotovelo por cinemática inversa, manga contínua e palma no espaço do tronco.
function manga(torso,l,cor,lia){
 const raiz=grupo(torso,l*.167,.535,0),punho=grupo(torso),mao=grupo(torso);
 const dedos=construirMao(mao,l);mao.scale.setScalar(1.02);
 const tom=lia?creme:cor;
 oval(raiz,tom,0,0,0,.05,.05,.05,.005);
 criarBracoCurvo(torso,raiz,tom,lia?.041:.047);
 const punhoCor=lia?cor:creme;
 for(const y of [.018,.042])forma3(punho,new T.CylinderGeometry(.044,.044,.012,24),punhoCor,0,y,0,1,1,1,0);
 oval(punho,tom,0,.004,0,.041,.012,.041,.002); return function mover(s,oferta,aceno,alto,sopra,morder=0,corar=0){
  const k=l>0?oferta:0,onda=l>0?aceno:0;
  const repouso=V(l*(.094+.015*sin(2.22*s)), -.578+.013*cos(2*s+l),.129+.043*sin(2*s+l));
  const apoio=V(.294+.016*sin(2.8*s)+.006*sopra,-.108+.022*cos(3*s)+.064*sopra+.142*alto,.421-.065*alto);
  const alvo=repouso.lerp(apoio,k).lerp(V(.345+.073*sin(10*s),.3,.183),onda);
  alvo.lerp(V(-.115,.076,.458),morder).lerp(V(-l*.096,-.272,.292),corar);
  const d=alvo.length(),a=.334,b=.29,h=(a*a-b*b+d*d)/(2*d);
  const dir=alvo.clone().normalize();
  const polo=V(l*.44,-1,-.61).addScaledVector(dir,-V(l*.44,-1,-.61).dot(dir)).normalize();
  const cot=dir.clone().multiplyScalar(h).addScaledVector(polo,Math.sqrt(Math.max(0,a*a-h*h)));
  const ante=alvo.clone().sub(cot).normalize();
  raiz.atualizarPele(cot.normalize(),ante,0);
  punho.position.copy(raiz.position).add(alvo);
  punho.quaternion.setFromUnitVectors(V(0,-1,0),ante);
  mao.position.copy(punho.position).addScaledVector(ante,.006);
  // O eixo -Y acompanha os dedos. +Z é a normal da palma.
  const frente=ante.clone().lerp(V(.62-.94*morder,.058+.12*morder,.78),k*.75).normalize();
  const normal=V(-l,.12,.48).lerp(V(-.25,1,.57),k).lerp(V(0,0,1),onda);
  const lateral=V().crossVectors(frente,normal).normalize().negate();
  normal.crossVectors(lateral,frente.clone().negate()).normalize();
  mao.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(lateral,frente.negate(),normal));
  fecharDedos(s*30,2,l,dedos,.23+.32*k+.27*onda);
  return mao.localToWorld(V(0,-.087,.016))
 }
}



