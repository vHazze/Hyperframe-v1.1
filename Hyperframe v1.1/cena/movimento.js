// Quatro apoios. Cada sapato mantém sua posição no solo entre os passos.
function caminhada(q,i,l){
 if(i)return {avanco:0,subida:0};
 const a=suave(l<0?51:65,l<0?65:79,q),b=suave(l<0?79:93,l<0?93:107,q);
 return {avanco:(l<0?.14:.31)*a+(l<0?.36:.19)*b,subida:.071*(sin(PI*a)+sin(PI*b))}
}
function postura(q,i,raiz,tronco,cab,chap,membros){
 const e=caminhada(q,i,-1),d=caminhada(q,i,1);
 const frente=(e.avanco+d.avanco)/2,ritmo=e.subida-d.subida;
 const riso=i?suave(146,156,q)*(1-suave(191,206,q)):0;
 const osc=sin(q*.355+i*2.1);
 const susto=i?0:suave(14,23,q)*(1-suave(28,41,q));
 const protesto=i?0:suave(83,94,q)*(1-suave(101,117,q));
 const inclinar=i?(i===1?1:-1):0;
 const giro=i?inclinar*(.20-.17*suave(177,212,q)):-.53+1.16*suave(5,129,q);
 raiz.rotation.y=giro;
 if(!i){raiz.position.z=frente;raiz.position.y=.051*sin(PI*suave(86,99,q))}
 const y=.652+.016*sin(.134*q+i)-.48*(e.subida+d.subida)-riso*(.02+.026*osc)-.012*protesto-(i?0:.038*pulso(q,77,84,90)+.034*pulso(q,95,100,109)+.025*pulso(q,108,119,131));
 tronco.position.set(.41*ritmo,y,0);
 tronco.rotation.set(.028+.056*susto+.055*protesto+riso*(.107+.075*osc),.31*(e.avanco-d.avanco),-.34*ritmo+.038*sin(.115*q+i)+riso*.047*osc);
 cab.rotation.set(i?-.026+riso*(.101*sin(q*.355+i*2.1-.73)-.1):.18*(1-suave(6,18,q))-.094*susto-.099*protesto+.033*sin(.24*q),i?inclinar*(.04-.11*suave(177,208,q)):.105*sin(q*.097)-.063*susto, .069*sin(.117*q+i)+.045*protesto);
 chap.rotation.z=(i===1?.056:-.065)+.013*cos(q*.215+i);
 chap.position.y=.253;interpretar(q,i,tronco,cab,chap,riso); for(let {l,braco,ante,mao,perna,joelho,sapato,dedos} of membros){
 const passo=l<0?e:d;
 // Resolver quadril e joelho a partir da altura e do deslocamento do tornozelo.
 let dz=passo.avanco-frente,dy=y-.048-passo.subida;
 const raio=Math.min(.627,Math.hypot(dy,dz));
 const beta=Math.acos(T.MathUtils.clamp((raio*raio+.313**2-.315**2)/(.626*raio),-1,1));
 perna.position.y=y;perna.rotation.x=-Math.atan2(dz,dy)-beta;
 joelho.rotation.x=beta+Math.acos(T.MathUtils.clamp((raio*raio+.315**2-.313**2)/(.63*raio),-1,1));
 sapato.rotation.x=-perna.rotation.x-joelho.rotation.x+passo.subida*.85;
 resolverBraco(q,i,l,braco,ante,mao,dedos,dz);
 }
}
// Pescoço contínuo, com a posição da cabeça vinculada à extremidade da curva.
function olharEmu(q){
 const alerta=suave(181,220,q),curioso=suave(218,246,q),respiro=.012*sin(q*.14);
 corpo.position.y=.909+respiro;
 const pontos=curvaPesc.points;
 pontos[1].set(-.173-.045*alerta,.304,.022);
 pontos[2].set(-.133-.12*(1-alerta),.611+.037*alerta,.04*curioso);
 pontos[3].set(-.214-.255*(1-alerta)+.064*curioso,.72+.209*alerta+respiro,.106*curioso);
 // O olhar precede a inclinação do pescoço.
 const espiar=pulso(q,224,243,261),volta=pulso(q,246,258,270);
 pontos[2].x-=.042*espiar;
 pontos[3].x+=-.094*espiar+.024*volta;
 pontos[3].y+=.038*pulso(q,200,219,229)-.069*espiar+.018*volta;
 cabeca.position.copy(pontos[3]);cabeca.rotation.set(.03*sin(q*.11),.194+.485*suave(185,225,q)+.195*pulso(q,218,235,257),.087-.234*curioso-.127*pulso(q,231,242,257)+.16*pulso(q,220,234,247)+.022*sin(q*.12));
 curvaPesc.updateArcLengths();
 const antigo=tuboPesc.geometry;
 tuboPesc.geometry=new T.TubeGeometry(curvaPesc,24,.059,12,false);
 tuboPesc.children[0].geometry=tuboPesc.geometry;antigo.dispose()
}




