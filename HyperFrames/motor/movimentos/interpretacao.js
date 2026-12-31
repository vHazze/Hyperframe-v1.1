function pulso(q,a,b,c){return suave(a,b,q)*(1-suave(b,c,q))}
function interpretar(q,i,tronco,cab,chap,riso){
 const choque=pulso(q,12,22,35),juramento=pulso(q,31,47,64),segredo=pulso(q,57,73,85);
 const briga=pulso(q,85,94,110),desanimo=suave(104,121,q);
 if(!i){
  tronco.rotation.z+=.078*choque-.046*juramento+.071*segredo-.024*briga;
  tronco.rotation.x+=-.145*choque+.104*segredo+.175*briga+.113*desanimo;
  cab.rotation.z+=-.225*choque+.102*juramento-.148*segredo+.09*desanimo;
  cab.rotation.x+=-.101*choque+.079*juramento-.09*briga+.095*desanimo;
  cab.rotation.y+=.16*segredo-.145*desanimo;
  tronco.rotation.y+=.115*pulso(q,24,37,56)-.093*pulso(q,65,79,91);
  cab.rotation.x+=.116*pulso(q,38,45,52)-.06*pulso(q,45,53,64)+.071*pulso(q,96,101,111);
  chap.rotation.z-=.05*pulso(q,15,25,37)+.046*pulso(q,91,98,107);
  chap.position.y+=.074*pulso(q,16,23,31)+.047*pulso(q,89,95,103);
 }else{
  const lado=i===1?1:-1,onda=sin((q-146)*(i===1?.405:.31)+i);
  tronco.rotation.z+=riso*lado*(.078+.063*onda);
  cab.rotation.z-=riso*lado*(.122+.092*onda);
  cab.rotation.x+=riso*(.116*sin((q-148)*(i===1?.405:.31)+i)-.046);
  cab.rotation.y+=lado*(.055*pulso(q,145,163,179)-.114*pulso(q,171,183,202));
  chap.position.y+=.026*riso*Math.max(0,onda);
 }
}


