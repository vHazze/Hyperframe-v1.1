const fs=require('fs');process.chdir(__dirname+'/..');
const dir='producao/atlas/',ler=f=>fs.readFileSync(f,'utf8');
fs.mkdirSync(dir,{recursive:true});
for(const f of fs.readdirSync('bibliotecas'))fs.copyFileSync('bibliotecas/'+f,dir+f);
const html=ler('renderizacao/modelo.html').replaceAll('@DURACAO','36').replace('@TITULO','Estudo de personagem').replace(/<audio.+<\/audio>/,'').replace('@SCRIPTS','<script src="filme.js"></script>');
fs.writeFileSync(dir+'index.html',html);
const dados=JSON.parse(ler('producao/croc-v2/storyboard.json'));dados.cenas=[];
const nucleo=ler('producao/croc-v2/filme.js').split('const T=THREE;')[1].split('const subida=')[0];
fs.writeFileSync(dir+'filme.js','const historia='+JSON.stringify(dados)+';const T=THREE;'+nucleo+`
ceu.visible=terra.visible=bosque.visible=predios.visible=astro.visible=brilho.visible=false;
mundo.children.forEach(o=>{if(o.isPoints)o.visible=false});
fagulhas.forEach(f=>f.visible=false);
mundo.background=new T.Color(0xf1eadc);
hemis.color.setHex(0xfffaf3);hemis.intensity=2.2;lua.intensity=1.6;borda.intensity=.82;
function posar(s){
 const i=Math.min(35,Math.floor(s)),k=i%18,perto=k>=6;
 const face=perto?Object.keys(historia.faces)[k-6]:'neutra';
 const angulo=perto?0:[0,.785,Math.PI/2,Math.PI*.75,Math.PI,-Math.PI/2][k];
 for(const [nome,a] of Object.entries(atores3D)){
 a.r.visible=nome===(i>=18?'Lia':'Caio');
 if(!a.r.visible)continue;
 a.agir(.71,'olhar',1,0,false,{expressao:face});a.r.position.x=0;a.r.rotation.y=angulo;
 a.cab.rotation.set(0,0,0);a.torso.rotation.set(0,0,0);a.face(.42,face,face,1,0,0,0);
 }
 const y=perto?1.77:1.21,d=perto?2.77:3.87;
 camera.position.set(0,y,d);camera.lookAt(0,y,0);camera.updateMatrixWorld();expor(d-.265,0)
}
window.__timelines=window.__timelines||{};const rel={set tempo(s){posar(s)},get tempo(){return 0}};
window.__timelines.fazenda=gsap.timeline({paused:true}).to(rel,{tempo:36,duration:36,ease:'none'},0);posar(0);`);

