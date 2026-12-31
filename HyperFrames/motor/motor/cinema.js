const subida=historia.cenas.find(c=>c.acao==='subir');
const inicioVoo=(subida?.inicio??1e9)/30,fimVoo=(subida?.fim??1e9+1)/30;
const letras=document.getElementById('legenda');
function legendar(c,s){
 const palavras=c.fala.split(/\s+/),grupos=[];
 for(const p of palavras){
 if(!grupos.length||grupos.at(-1).length+p.length>24)grupos.push(p);else grupos[grupos.length-1]+=' '+p
 }
 if(grupos.length===3&&grupos[2].length<12){const x=grupos[1].split(' ');if(x.length>1){grupos[2]=x.pop()+' '+grupos[2];grupos[1]=x.join(' ')}}
 const tempo=Math.max(0,s-c.inicio/30-.09)/c.voz;
 let n=0;
 const trecho=grupos.find(t=>{n+=t.length+1;return n>tempo*(c.fala.length+1)})||grupos.at(-1);
 letras.style.top=c.local==='biblioteca'?(['corar','encarar'].includes(c.acao)?'1690px':'1530px'):c.plano==='vertical'?'210px':'1460px';letras.textContent=trecho;
 letras.style.fontSize=Math.min(70,Math.round(1480/trecho.length))+'px';
}
function mostrar(s){
 const q=Math.min(historia.frames-.001,s*30+.00001),c=historia.cenas.find(k=>q<k.fim),u=(q-c.inicio)/(c.fim-c.inicio),t=suave(0,1,u);
 ambienteLocal(c.local);salaLeitura(c.local,s);
 for(const [k,a] of Object.entries(atores3D))a.r.visible=k===c.ator;
 const mao=atores3D[c.ator].agir(s,c.acao,u,suave(inicioVoo,fimVoo,s),historia.estrela||['oferecer','morder'].includes(c.acao),c,historia.cenas[historia.cenas.indexOf(c)-1]||c);
 brilhar(s,c,u,inicioVoo,fimVoo,mao);
 const foco=V(0,1.36,.22),p=V(0,1.5,4.65);
 switch(c.plano){
 case 'entrada':p.set(-2.05+2.47*t,1.24+.51*t,6.1-1.58*t);foco.set(-.06,1.23+.086*t,.14);break;
 case 'rosto':p.set(.37-.28*t,1.66-.12*t,3.97-.08*t);foco.set(historia.estrela?.082:-.34,1.67,.34);break;
 case 'vertical':p.set(.09-.7*t,1.54+.06*t,3.89+.93*t);foco.set(.084+.043*sin(t*PI),1.67+1.16*t,.32-.7*t);break;
 case 'detalhe':if(historia.estrela){p.copy(astro.position).add(V(-.32+.62*t,-.19,2.2-.5*t));foco.copy(astro.position)}break;
 case 'panorama':p.set(.39+1.03*t,1.36+1.67*t,5.14+2.2*t);foco.set(0,2.17-.07*t,-.52-3.7*t);break;
 case 'geral':p.set(.4*sin(s),1.5,5.7);foco.y=1.14;break;
 default:p.x=.47*cos(s);foco.x=-.24
 }
 if(c.local==='biblioteca')encenar(c,s,u,mao,p,foco);
 camera.position.copy(p);camera.lookAt(foco);camera.rotateZ(.013*sin(s*2));camera.updateMatrixWorld();
 expor(p.distanceTo(foco),0);legendar(c,s)
}
window.__timelines=window.__timelines||{};
const relogio={set tempo(s){mostrar(s)},get tempo(){return 0}};
const filme=gsap.timeline({paused:true});
filme.to(relogio,{tempo:historia.frames/30,duration:historia.frames/30,ease:'none'},0);
window.__timelines.fazenda=filme;mostrar(0);




