const fs=require('fs'),path=require('path'),{execFileSync:rodar}=require('child_process'),ler=require('./motor/leitura.cjs');
process.chdir(__dirname);
const nome=process.argv[2]||'estrela';
if(!/^[\w-]+$/.test(nome))throw Error('Nome inválido');
const arquivo='historias/'+nome,dir='producao/'+nome;
const config=fs.existsSync(arquivo+'.json')?JSON.parse(fs.readFileSync(arquivo+'.json','utf8').replace(/^\uFEFF/,'')):{};
const r=ler(fs.readFileSync(arquivo+'.txt','utf8'),config);
const identidade=require('./biblioteca-visual/elenco.json');
for(const [nome,ficha] of Object.entries(r.elenco)){
 if(Object.hasOwn(identidade,nome))r.elenco[nome]={...identidade[nome],...config.elenco?.[nome]}
}
r.faces=require('./expressoes/faces.json');
Object.assign(r,require('./biblioteca-visual/importar.cjs')());
fs.mkdirSync(dir,{recursive:true});
const gravar=(arq,s)=>fs.writeFileSync(dir+'/'+arq,s);
if(config.narracao!==true){
 let q=0;
 for(const [i,c] of r.cenas.entries()){
 const comprimento=config.quadros?.[i]??Math.round(30*Math.max(c.duracao,c.fala.length/13,1.85));
 if(!Number.isInteger(comprimento)||comprimento<1)throw Error('Duração inválida');
 c.inicio=q;c.fim=q+=comprimento;c.voz= comprimento/30-.13
 }
 r.frames=q;
 const eventos=r.cenas.map(c=>[c.acao,c.inicio,c.fim,+c.dupla].join(' ')).join('\n');
 if(fs.existsSync(dir+'/som/voz.wav'))throw Error('Há voz anterior na pasta de mixagem. Escolha um novo nome para o roteiro.');
 rodar('efeitos/cenas.exe',[dir,String(q)],{input:eventos,stdio:['pipe','inherit','inherit']});
 fs.copyFileSync(dir+'/som/mix.wav',dir+'/som.wav');
}else{
 gravar('falas.json',JSON.stringify(r.cenas.map(c=>c.fala)));
rodar('powershell.exe',['-NoProfile','-File','renderizacao/voz.ps1',path.resolve(dir),config.voz||'Maria'],{stdio:'inherit'});
const ff='../bin/ffmpeg.exe',probe='../node_modules/@ffprobe-installer/win32-x64/ffprobe.exe';
let q=0, filtros=[],entradas=[],faixas='';
for(const [i,c] of r.cenas.entries()){
 const wav=dir+'/fala'+i+'.wav';
 rodar(ff,['-y','-v','error','-i',dir+'/voz'+i+'.wav','-af','areverse,silenceremove=start_periods=1:start_threshold=-53dB:start_duration=0.02:start_silence=0.06,areverse',wav],{stdio:'inherit'});
 const d=Number(rodar(probe,['-v','error','-show_entries','format=duration','-of','csv=p=0',wav]));
 if(!(d>0))throw Error('Sem áudio na cena '+i);
 const pausa=({encontrar:.28,soprar:.79,subir:.5,piscar:.52,iluminar:1.1})[c.acao]??.45;
 c.inicio=q;c.fim=q+=Math.ceil(Math.max(c.duracao,d+pausa,1.35)*30);c.voz=d;
 entradas.push('-i',wav);
 filtros.push('['+i+':a]aresample=48000,adelay='+(Math.round(c.inicio*1000/30)+90)+':all=1[a'+i+']');
 faixas+='[a'+i+']';
 console.log(c.ator,c.acao,c.plano,c.inicio,c.fim,d)
}
r.frames=q;
filtros.push(faixas+'amix=inputs='+r.cenas.length+':normalize=0,highpass=f=75,acompressor=threshold=0.12:ratio=2:attack=7:release=80,volume=1.65,alimiter=limit=0.9,apad');
rodar(ff,['-y','-v','error',...entradas,'-filter_complex',filtros.join(';'),'-t',String(q/30),'-ar','48000','-ac','2',dir+'/som.wav'],{stdio:'inherit'});
}
const q=r.frames;
gravar('storyboard.json',JSON.stringify(r,null,2));
console.log(q/30,'segundos',r.avisos);
for(const f of fs.readdirSync('bibliotecas'))fs.copyFileSync('bibliotecas/'+f,dir+'/'+f);
const arquivos=['iluminacao/noite','efeitos/paisagem','efeitos/oclusao','motor/geometria','cenarios/cidade','cenarios/biblioteca','expressoes/desenho','movimentos/maos','movimentos/curvatura','movimentos/gesto','biblioteca-visual/perfil','biblioteca-visual/roupa','personagens/varsity','personagens/luz','motor/cinema'];
const js=arquivos.map(f=>fs.readFileSync(f+'.js','utf8')).join('\n;\n');
gravar('filme.js','const historia='+JSON.stringify(r)+';\n'+js);
gravar('index.html',fs.readFileSync('renderizacao/modelo.html','utf8').replaceAll('@DURACAO',String(q/30)).replace('@SCRIPTS','<script src="filme.js"></script>').replace('@TITULO',nome).replace('1385px','1450px').replace('72px','65px').replace('#160e14','#100e29'));




