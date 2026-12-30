// Cada falange herda a pose da junta anterior. O polegar tem eixo próprio.
function construirMao(mao,l){
 const palma=oval(mao,branco,0,-.038,0,.058,.066,.031,.007);
 palma.rotation.z=l*.073;
 const dedos=[];
 for(let j=0;j<5;j++){
  const polegar=j===4;
  const a=grupo(mao,l*(polegar?.04:(1.5-j)*.026),polegar?-.032:-.078+.004*Math.abs(1.5-j),polegar?.012:0);
  const h=[.081,.093,.085,.065,.071][j],r=polegar?.015:.0124;
  let pai=a;const juntas=[];
  for(const seg of (polegar?[.52,.48]:[.43,.34,.23])){
   juntas.push(pai);
   const d=h*seg;
   haste(pai,branco,[0,.003,0],[0,-d,0],r,0);
   oval(pai,branco,0,-d,0,r,r,r,0);
   pai=grupo(pai,0,-d,0)
  }
  dedos.push(juntas)
 }
 return dedos
}
function fecharDedos(q,i,l,dedos,abrir){const t=q,descanso=1-abrir;
 for(let j=0;j<4;j++){
  const [a,b,c]=dedos[j];
  let enrolar=(.215+.078*j)*descanso+.035+.035*sin(t*.223-.42*j)*abrir;
  if(i===1&&l===1&&j>0)enrolar+=.92*pulso(t,148,161,179);
  if(!i&&l<0)enrolar+=.63*pulso(t,110,122,132);
  a.rotation.set(-.69*enrolar,0,l*(1.5-j)*(.046+.139*abrir));
  b.rotation.x=-.91*enrolar;c.rotation.x=-.47*enrolar
 }
 const [raiz,ponta]=dedos[4];
 raiz.rotation.set(-.28-.15*descanso,l*.25,l*(.255+.56*abrir));
 ponta.rotation.set(-.24-.36*descanso,0,-l*.19)
}

