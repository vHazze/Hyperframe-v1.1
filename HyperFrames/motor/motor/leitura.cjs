const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const faces=require('../expressoes/faces.json');
const regras=[
 ['ler',/biblioteca|leu um livro/,'medio'],['roncar',/roncou/,'rosto'],
 ['corar',/corou|vergonha/,'rosto'],['oferecer',/ofereceu/,'medio'],
 ['morder',/mordeu/,'rosto'],['encarar',/encarou/,'rosto'],
 ['iluminar',/acend|ilumin|clareou|ligou a luz/,'panorama'],
 ['piscar',/pisc|cintil|brilh/,'detalhe'],
 ['subir',/subiu|voou|decol|flutu|levantou voo/,'vertical'],
 ['soprar',/sopr|assobi/,'rosto'],
 ['encontrar',/achou|descobr|encontr|avist|percebeu|viu/,'entrada'],
 ['acenar',/acen|deu tchau|despedi|cumpriment/,'medio'],
 ['pular',/salt|pulou|pulava/,'geral'],
 ['olhar',/olh|observ|contempl|admir/,'medio'],
 ['sorrir',/sorri|riu|feliz|alegr/,'rosto']
];
const planos=['entrada','geral','rosto','medio','vertical','panorama','detalhe'];
function interpretar(texto,op={}){
 const elenco={...op.elenco},cenas=[],avisos=[];
 let local=op.local||'terraco',ultimo='Protagonista';
 let linhas=texto.trim().split(/\r?\n/).filter(l=>l.trim()&&!l.trim().startsWith('#'));
 if(!linhas.length)throw Error('Escreva o roteiro.');
 for(const linha of linhas){
 const marca=linha.match(/^\s*\[([^\]]+)\]/);
 const guia=Object.fromEntries((marca?.[1]||'').split(';').filter(Boolean).map(s=>s.split('=').map(x=>x.trim())));
 for(const frase of linha.replace(/^\s*\[[^\]]+\]/,'').match(/[^.!?]+[.!?]*/g)||[]){
 const fala=frase.trim();if(!fala)continue;
 const f=normal(fala);
 local=guia.local||(/biblioteca/.test(f)?'biblioteca':/parque|jardim|bosque/.test(f)?'parque':/terraco|telhado|cobertura/.test(f)?'terraco':local);
 const nome=guia.ator||fala.match(/(?:^|,\s*)([A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+),?\s+(?:de|com|sem)\s+(?:cabelo|jaqueta|casaco|moletom|boné|óculos)/u)?.[1]||fala.match(/\b([A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+)\s+(?:encontrou|soprou|avistou|viu|pulou|achou|olhou|sorriu|acenou|descobriu|observou|estava|correu|riu|admirou|chegou|saltou)\b/u)?.[1];
 if(nome&&!['Ele','Ela','Quem','Então','Depois'].includes(nome))ultimo=nome;
 if(!/^[\p{L} -]{1,40}$/u.test(ultimo)||Object.hasOwn(Object.prototype,ultimo))throw Error('Nome de personagem inválido');
 if(!Object.hasOwn(elenco,ultimo)){
 const cor=f.match(/(?:jaqueta|casaco|moletom) (azul|verde|vermelh[ao]|amarel[oa]|roxa)/)?.[1];
 elenco[ultimo]={cor:cor||['bordo','azul','verde','roxa'][Object.keys(elenco).length%4],bone:!f.includes('sem bone'),oculos:f.includes('oculos'),cabelo:f.includes('ruiv')?'ruivo':f.includes('loir')?'loiro':'preto',longo:/comprido|longo/.test(f)}
 }
 const regra=guia.acao?regras.find(r=>r[0]===guia.acao):regras.find(r=>r[1].test(f));
 if(guia.acao&&!regra)throw Error('Ação desconhecida: '+guia.acao);
 if(!regra)avisos.push('Gesto neutro para “'+fala+'”');
 const acao=regra?.[0]||'olhar',plano=guia.plano||regra?.[2]||'medio';
 if(!planos.includes(plano)||!['terraco','parque','biblioteca'].includes(local))throw Error('Plano ou local inválido');
 const duracao=Number(guia.segundos||0);
 if(!Number.isFinite(duracao)||duracao<0)throw Error('Duração inválida');
 const expressao=guia.expressao||(/vergonha|corou|envergonhad/.test(f)?'vergonha':/assust/.test(f)?'susto':/sorri|feliz/.test(f)?'alegria':/riu/.test(f)?'riso':/bravo|furios/.test(f)?'bravo':'neutra');
 if(!Object.hasOwn(faces,expressao))throw Error('Expressão desconhecida: '+expressao);
 cenas.push({expressao,fala,ator:ultimo,acao,plano,local,duracao,dupla:/duas vezes/.test(f)})
 }}
 if(!cenas.length)throw Error('Roteiro vazio');
 return {elenco,cenas,avisos,estrela:/estrel|astro|luzinha/.test(normal(texto))||!!op.estrela};
}
module.exports=interpretar;

