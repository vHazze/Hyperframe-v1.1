const fs=require('fs');process.chdir(__dirname+'/..');
const ler=f=>fs.readFileSync(f,'utf8'),dir='producao/angulos/';
fs.mkdirSync(dir,{recursive:true});
for(const f of fs.readdirSync('bibliotecas'))fs.copyFileSync('bibliotecas/'+f,dir+f);
const dados=require('./importar.cjs')();
const original=ler('../../biblia-visual.html').split('<defs>')[1].split('</defs>')[0];
const svg='<svg id="fonte" style="position:absolute;top:142px;left:45px;width:990px" viewBox="0 0 320 530"><defs>'+original+'</defs><use href="#body"/><use href="#face"/><g clip-path="url(#fringe)"><use href="#hair"/></g><use href="#cap"/></svg>';
const html=ler('renderizacao/modelo.html').replaceAll('@DURACAO','6').replace('@TITULO','Estudo de personagem').replace(/<audio.+<\/audio>/,svg+'<div id="rotulo" style="position:absolute;top:70px;color:#4a121c;text-align:center;width:100%;font:54px Archivo"></div>').replace('@SCRIPTS','<script src="filme.js"></script>');
fs.writeFileSync(dir+'index.html',html);
const nucleo=ler('producao/croc/filme.js').split('const T=THREE;')[1].split('const subida=')[0];
const codigo='const historia='+JSON.stringify({...dados,cenas:[],faces:require("../expressoes/faces.json"),elenco:{Caio:{},sem:{bone:false}}})+';const T=THREE;'+nucleo+`
ceu.visible=terra.visible=bosque.visible=predios.visible=astro.visible=brilho.visible=false;
mundo.children.forEach(o=>{if(o.isPoints)o.visible=false});
fagulhas.forEach(f=>f.visible=false);
mundo.background=new T.Color(0xebe6de);
hemis.color.setHex(0xfffaf3);hemis.intensity=2.04;lua.intensity=1.65;borda.intensity=.84;
const nomes=['BÍBLIA • SVG','FRENTE','TRÊS QUARTOS','PERFIL','COSTAS','SEM BONÉ'];
function posar(s){
 const k=Math.min(5,Math.floor(s));
 document.getElementById('fonte').style.display=k===0?'block':'none';
 document.getElementById('rotulo').textContent=nomes[k];
 for(const [nome,a] of Object.entries(atores3D)){
 a.r.visible=k!==0&&(k===5?nome==='sem':nome==='Caio');
 if(!a.r.visible)continue;
 a.agir(.71,'olhar',0,0,false);a.r.position.x=0;a.r.rotation.y=[0,0,.74,Math.PI/2,Math.PI,0][k];a.cab.rotation.set(0,0,0);a.torso.rotation.set(0,0,0)
 }
 camera.position.set(0,1.21,3.83);camera.lookAt(0,1.23,0);camera.updateMatrixWorld();expor(3.66,0)
}
window.__timelines=window.__timelines||{};const rel={set tempo(s){posar(s)},get tempo(){return 0}};
window.__timelines.fazenda=gsap.timeline({paused:true}).to(rel,{tempo:6,duration:6,ease:'none'},0);posar(0);`;
fs.writeFileSync(dir+'filme.js',codigo);

