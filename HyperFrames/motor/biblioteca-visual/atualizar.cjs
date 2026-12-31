const fs=require('fs'),le=f=>fs.readFileSync(f,'utf8').replaceAll('\r',''),grava=(f,s)=>fs.writeFileSync(f,s);
let f='personagens/varsity.js',a=le(f);
a=a.slice(0,a.indexOf(' const {anim,boca}'))+` const face=rostoAnimado(cab,ficha.oculos);
 for(const l of [-1,1])oval(cab,branco,l*.407,-.058,0,.069,.088,.067,.01);
`+a.slice(a.indexOf(' const cabelo='));
a=a.replace('return {r,cab,torso,agir(s,acao,u,altura,tem)','return {r,cab,torso,face,agir(s,acao,u,altura,tem,c={},antes={})');
a=a.slice(0,a.indexOf(' boca.visible'))+` const fecha=Math.pow(Math.max(0,cos(2.4*s+1)),110);
 const constrangido=c.expressao==='vergonha'?suave(0,.31,u):0;
 const morder=acao==='morder'?suave(.12,.47,u)*(1-suave(.56,.85,u)):0;
 const susto=acao==='morder'?suave(.53,.61,u):0;
 const atual=susto>0?'susto':c.expressao||'neutra';
 const transicao=susto||suave(0,.19,u);
 face(s,atual,susto?'alegria':antes.expressao||atual,transicao,fecha,sobe,Math.max(sopra,morder*.75));
 if(c.local==='biblioteca'){
 const espanto=acao==='roncar'?sin(PI*suave(.11,.45,u)):0;
 const dir=c.ator==='Lia'?-1:1;
 r.rotation.y=dir*(.16+.055*sin(2*s));
 cab.rotation.y=dir*(.08+.085*sin(4*s)-.28*constrangido);
 cab.rotation.x+=.145*constrangido-.21*espanto+.062*morder-.11*susto;
 cab.rotation.z+=.135*constrangido-.12*susto;
 torso.rotation.x+=.12*constrangido-.09*espanto;
 torso.position.y+=.057*espanto+.034*susto;
 if(acao==='roncar')torso.rotation.z+=.038*sin(50*s)*sin(PI*u);
 if(acao==='encarar')cab.rotation.x+=.09*suave(0,.3,u);
 }
`+a.slice(a.indexOf(' const aceno='));
a=a.replace('braços[0](s,0,0,0,0);','braços[0](s,0,0,0,0,0,constrangido);').replace('braços[1](s,oferta,aceno,sobe,sopra)','braços[1](s,oferta,aceno,sobe,sopra,morder,constrangido)').replace('return palma.add','if(c.local==="biblioteca")return palma;\n return palma.add');
grava(f,a);
f='movimentos/gesto.js';a=le(f).replace('alto,sopra){','alto,sopra,morder=0,corar=0){').replace('  const d=alvo.length()',`  alvo.lerp(V(-.162,.06,.473),morder).lerp(V(-l*.142,-.272,.292),corar);
  const d=alvo.length()`).replace('V(.62,.058,.78)','V(.62-.94*morder,.058+.12*morder,.78)');
grava(f,a);
f='motor/leitura.cjs';a=le(f).replace('const regras=[',`const faces=require('../expressoes/faces.json');
const regras=[
 ['ler',/biblioteca|leu um livro/,'medio'],['roncar',/roncou/,'rosto'],
 ['corar',/corou|vergonha/,'rosto'],['oferecer',/ofereceu/,'medio'],
 ['morder',/mordeu/,'rosto'],['encarar',/encarou/,'rosto'],`).replace("['terraco','parque']","['terraco','parque','biblioteca']").replace("guia.local||(","guia.local||(/biblioteca/.test(f)?'biblioteca':").replace('cenas.push({fala,',`const expressao=guia.expressao||(/vergonha|corou|envergonhad/.test(f)?'vergonha':/assust/.test(f)?'susto':/sorri|feliz/.test(f)?'alegria':/riu/.test(f)?'riso':/bravo|furios/.test(f)?'bravo':'neutra');
 if(!Object.hasOwn(faces,expressao))throw Error('Expressão desconhecida: '+expressao);
 cenas.push({expressao,fala,`);
grava(f,a);
f='livre.cjs';a=le(f).replace("Object.assign(r,","r.faces=require('./expressoes/faces.json');\nObject.assign(r,").replace("'cenarios/cidade',","'cenarios/cidade','cenarios/biblioteca','expressoes/desenho',");grava(f,a);
f='motor/cinema.js';a=le(f).replace('ambienteLocal(c.local);','ambienteLocal(c.local);salaLeitura(c.local,s);').replace('historia.estrela);',`historia.estrela||['oferecer','morder'].includes(c.acao),c,historia.cenas[historia.cenas.indexOf(c)-1]||c);`).replace(' camera.position.copy(p);',` if(c.local==='biblioteca')encenar(c,s,u,mao,p,foco);
 camera.position.copy(p);`);grava(f,a);
f='efeitos/cenas.cpp';a=le(f).replace('   if(tipo=="pular")',`   if(tipo=="ler"){x(passa(.48,.17,630,2400,.8,4),a,-23);x(madeira(420,.12),q(.42),-26);}
   if(tipo=="roncar"){
    x(rolar(1.25,17,65,240),q(.18),-13);
    x(grasnido(.49,83,8),q(.19),-16,-.13);
    x(grasnido(.58,69,11),q(.41),-16,.14);
   }
   if(tipo=="corar")x(pop(440,1170),q(.17),-21);
   if(tipo=="oferecer"){x(passa(.58,.26),a,-22);x(pop(520,1210),q(.32),-16,.3);}
   if(tipo=="morder"){
    x(passa(.38,.16),q(.21),-24);
    for(int i=0;i<11;i++){x(pf(branco(.051,i+7),820,8200).cada([](double t){return std::exp(-t/.017);}),q(.51)+i*.94,-6-i*.61,i%2?.12:-.12);}
    x(madeira(275,.2,4),q(.52),-11);x(baque(.32,88,2),q(.52),-16);
   }
   if(tipo=="encarar")x(baque(.33,70,5),q(.065),-19);
   if(tipo=="pular")`);grava(f,a);
