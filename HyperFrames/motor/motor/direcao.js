vestir();finalizarLuz();
const atores={ze:faz,verde,azul};
const legenda=document.querySelector('#legenda'),reacao=document.querySelector('#reacao');
const medida=document.createElement('canvas').getContext('2d');
function desenhar(s){
 const frame=Math.min(roteiro.frames-.0001,Math.max(0,s*30+.00001));
 const c=roteiro.cenas.find(c=>frame<c.fim);
 const u=(frame-c.inicio)/(c.fim-c.inicio);
 const [a,b]=catalogo[c.elenco][c.gesto],q=a+(b-a)*u;
 const centro=V(0,0,0),dupla=c.elenco==='vizinhos';
 for(const [nome,p] of Object.entries(atores)){
  const r=p.raiz;r.visible=nome===c.elenco||(dupla&&nome!=='ze');
  if(!r.visible)continue;
  r.position.set(dupla?(nome==='azul'?-.91:.91):0,0,0);
  p.animar(q,c.expressao);
  if(!dupla)centro.z=r.position.z;
 }
 ave.visible=c.elenco==='emu';
 if(ave.visible){
  centro.copy(ave.position);ave.rotation.y=.18+.19*suave(181,245,q);olharEmu(q);
  bico.rotation.z=1.68+(c.expressao==='fala'?.19*Math.abs(sin(15*s)):0)
 }
 vestirChapeu(c,u);
 engradado.visible=c.elenco==='ze';lamp.visible=engradado.visible;passagem.visible=false;
 nuvens.userData.tempo.value=s;nuvens.position.x=s*.24;vento.value=s;
 chama.intensity=1.42+.135*sin(17*s)+.096*cos(11*s);
 const foco=enquadrar(c,u,s,centro);
 camera.updateMatrixWorld();expor(foco,0);
 reacao.textContent=c.reacao;reacao.style.top=ave.visible?'104px':'222px';
 reacao.style.transform='translateY('+Math.round(10*sin(s*6))+ 'px) scale('+(.72+.28*suave(0,.15,u)+.11*pulso(u,0,.15,.31))+')';
 reacao.style.color=c.reacao==='!'?'#ff674f':'#ffce44';
 legenda.textContent=c.texto;
 medida.font='72px Archivo';
 const largura=Math.max(1,...c.texto.split('\n').map(t=>medida.measureText(t).width));
 legenda.style.fontSize=Math.min(72,Math.floor(72*965/largura))+'px';
}
window.__timelines=window.__timelines||{};
const relogio={set tempo(s){desenhar(s)},get tempo(){return 0}};
const filme=gsap.timeline({paused:true});
filme.to(relogio,{tempo:roteiro.frames/30,duration:roteiro.frames/30,ease:'none'},0);
window.__timelines.fazenda=filme;desenhar(0);

