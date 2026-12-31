const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const ler=require('./motor/roteiro');
process.chdir(__dirname);
const nome=process.argv[2]||'vento';
if(!/^[a-zA-Z0-9_-]+$/.test(nome))throw Error('Nome inválido');
const texto=fs.readFileSync('historias/'+nome+'.txt','utf8');
if(!texto.split(/\r?\n/).some(l=>!l.trim().startsWith('#')&&l.includes('|'))){
 require('./livre.cjs');
 return;
}
const r=ler(texto);
const destino='producao/'+nome;
fs.mkdirSync(destino,{recursive:true});
for(const f of fs.readdirSync('bibliotecas'))fs.copyFileSync('bibliotecas/'+f,destino+'/'+f);
const arquivos=['iluminacao/campo','cenarios/detalhes','efeitos/paisagem','efeitos/oclusao','cenarios/minerais','movimentos/maos','cenarios/horizonte','cenarios/vale','movimentos/rig','objetos/fazenda','expressoes/atuacao','personagens/acabamento','movimentos/interpretacao','movimentos/curvatura','movimentos/bracos','movimentos/postura','movimentos/pescoco','motor/geometria','personagens/humanos','personagens/emu','motor/catalogo','cameras/planos','objetos/chapeu','motor/direcao'];
const js=arquivos.map(f=>fs.readFileSync(f+'.js','utf8')).join('\n;\n');
fs.writeFileSync(destino+'/filme.js','const roteiro='+JSON.stringify(r)+';\n'+js);
const duracao=r.frames/30;
const html=fs.readFileSync('renderizacao/modelo.html','utf8').replaceAll('@DURACAO',String(duracao)).replace('@SCRIPTS','<script src="filme.js"></script>').replace('@TITULO',()=>r.titulo.replaceAll('&','&amp;').replaceAll('<','&lt;'));
fs.writeFileSync(destino+'/index.html',html);
const ff=fs.existsSync('../bin/ffmpeg.exe')?'../bin/ffmpeg.exe':'ffmpeg';
const audio='historias/'+nome+'.wav';
const args=['-v','error','-y'];
if(fs.existsSync(audio))args.push('-i',audio,'-af','apad');
else if(fs.existsSync('historias/'+nome+'.filtro')){args.push('-i','efeitos/campo.wav','-filter_complex',fs.readFileSync('historias/'+nome+'.filtro','utf8').trim())}
else{
 args.push('-stream_loop','-1','-i','efeitos/campo.wav');
 const sons=['[0:a]volume=0.63[a0]'];
 let entradas='[a0]',n=0;
 for(const c of r.cenas.filter(c=>c.chapeu==='voar')){
  const ms=Math.round(c.inicio*1000/30);
  n++;sons.push('anoisesrc=color=pink:d=1.15:seed=31,highpass=f=260,lowpass=f=1700,afade=t=in:d=0.29,afade=t=out:st=0.3:d=0.84,adelay='+ms+':all=1[a'+n+']');
  entradas+='[a'+n+']'
 }
 sons.push(entradas+'amix=inputs='+(n+1)+':normalize=0,alimiter=limit=0.92,afade=t=out:st='+Math.max(0,duracao-.3)+':d=0.3');
 args.push('-filter_complex',sons.join(';'))
}
execFileSync(ff,[...args,'-t',String(duracao),'-ar','48000','-ac','2',destino+'/som.wav'],{stdio:'inherit'});
console.log(r.titulo,r.cenas.length+' cenas',r.frames+' quadros',duracao+' segundos');


