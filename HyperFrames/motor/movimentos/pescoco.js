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




