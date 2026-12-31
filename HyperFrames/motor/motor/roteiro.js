const {catalogo,expressoes,chapeus}=require('./catalogo'),planos=require('../cameras/planos');
function interpretarTexto(fonte){
 const linhas=fonte.split(/\r?\n/).map(l=>l.trim()).filter(l=>l&&!l.startsWith('#'));
 const titulo=linhas.shift();
 if(!linhas.length)throw Error('Inclua um título e pelo menos uma cena.');
 let frames=0;
 const cenas=linhas.map((linha,i)=>{
  const campos=linha.split('|').map(t=>t.trim());
  const [tempo,elenco,gesto,expressao,plano,chapeu,r,t]=campos;
  const n=Math.round(Number(tempo.replace(',','.'))*30);
  function erro(msg){throw Error('Cena '+(i+1)+': '+msg)}
  if(campos.length!==8||campos.some(x=>!x))erro('use 8 campos, separados por |');
  if(!Number.isSafeInteger(n)||n<1)erro('duração inválida');
  if(!Object.hasOwn(catalogo,elenco)||!Object.hasOwn(catalogo[elenco],gesto))erro('elenco ou gesto inválido');
  if(!Object.hasOwn(planos,plano)||!expressoes.includes(expressao)||!chapeus.includes(chapeu))erro('plano, expressão ou chapéu inválido');
  if((['voar','sem'].includes(chapeu)&&elenco!=='ze')||(['emu','preto'].includes(chapeu)&&elenco!=='emu'))erro('chapéu incompatível');
  const inicio=frames;frames+=n;
  const texto=t==='-'?'':t.replaceAll(' / ','\n');
  if(texto.split('\n').length>2||texto.split('\n').some(l=>l.length>32)||r.length>10)erro('encurte a legenda ou a reação');
  return {inicio,fim:frames,elenco,gesto,expressao,plano,chapeu,reacao:r==='-'?'':r,texto}
 });
 return {titulo,cenas,frames}
}
module.exports=interpretarTexto;
