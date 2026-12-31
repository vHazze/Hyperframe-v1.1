const fs=require('fs'),{execFileSync:run}=require('child_process');
process.chdir(__dirname+'/..');
const dados=JSON.parse(fs.readFileSync('producao/croc-v2/storyboard.json','utf8'));
const nomes=['Frente','Três quartos','Perfil direito','Costas em ¾','Costas','Perfil esquerdo','Neutra','Alegria','Curiosidade','Surpresa','Vergonha','Raiva','Dúvida','Tristeza','Riso','Susto','Orgulho','Sono'];
const imagens=[];
for(let i=0;i<36;i++){
 let buffer=run('../bin/ffmpeg.exe',['-v','error','-i','../saidas/atlas/at-'+(i+.2)+'s.png','-vf',i%18<6?'scale=450:800':'crop=1080:1080:0:420,scale=528:528','-frames:v','1','-q:v','2','-c:v','mjpeg','-f','image2pipe','pipe:1']);
 imagens.push('data:image/jpeg;base64,'+buffer.toString('base64'))
}
const fonte=fs.readFileSync('bibliotecas/ArchivoBlack-Regular.ttf').toString('base64');
const pagina=`<!DOCTYPE html><html lang="pt-BR"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bíblia visual · Caio e Lia</title>
<style>@font-face{font-family:Archivo;src:url(data:font/ttf;base64,${fonte})}*{box-sizing:border-box}body{background:#faf6ee;color:#241a1c;font:16px Arial;margin:0}main{width:min(1220px,94%);margin:24px auto 44px}header,nav,.top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.top{letter-spacing:2px;text-transform:uppercase;border-bottom:2px solid;padding-bottom:10px;font:700 13px monospace}h1,h2{font-family:Archivo;margin:0;letter-spacing:-.04em}h1{font-size:clamp(38px,6vw,82px);color:#591a25}header{margin:22px 0}button{border:1px solid #622131;background:none;color:#622131;border-radius:40px;padding:10px 24px;font:bold 16px Arial;cursor:pointer}button[aria-pressed=true]{background:#591a25;color:white}h2{font-size:23px;margin-top:21px;border-top:1px solid #a29080;padding:15px 0 11px}section{display:grid;grid-template-columns:repeat(6,1fr);gap:13px 8px}figure{margin:0;text-align:center;cursor:zoom-in}img{display:block;width:100%;border-radius:5px}figcaption{margin-top:6px;font-weight:bold;font-size:14px}p{line-height:1.4}aside{padding:13px 17px;background:#eee5d5;border-radius:6px;margin-top:22px}dialog{padding:10px;border:0;background:#faf6ee;max-width:95vw;border-radius:10px;cursor:zoom-out}dialog img{max-height:81vh;object-fit:contain}dialog::backdrop{background:#211523c9}#amostras{display:flex;gap:10px;flex-wrap:wrap}i{display:inline-block;width:20px;height:20px;border:1px solid #38232630;border-radius:50%;vertical-align:middle;margin-right:6px}@media(max-width:730px){section{grid-template-columns:repeat(3,1fr)}button{padding:8px 17px}}@media print{nav{display:none}}</style>
<main><div class=top><span>HyperFrames &nbsp; / &nbsp; Bíblia visual</span><span>Silêncio, por favor</span></div>
<header><h1 id=nome></h1><nav><button onclick="trocar(0)">Caio</button><button onclick="trocar(1)">Lia</button></nav></header>
<div id=amostras></div>
<h2>01 &nbsp; Vistas do modelo</h2><section id=vistas></section>
<h2>02 &nbsp; Expressões</h2><section id=rostos></section>
<aside><b>Três riscos em cada bochecha</b> · Exclusivos da vergonha. A expressão vale para todo o elenco. Selecione qualquer desenho para ampliar.</aside>
<p>As vistas laterais e traseiras são interpretações do modelo 3D. A referência original do protagonista é frontal. Lia é uma variação criada para a história.</p></main>
<dialog id=zoom aria-label="Vista ampliada" onclick="this.close()"><img><figcaption></figcaption></dialog>
<script>const rotulos=${JSON.stringify(nomes)},imgs=${JSON.stringify(imagens)};
function trocar(n){
const ator=['Caio','Lia'][n];document.querySelector('#nome').textContent=ator;
document.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',n===i));
document.querySelector('#amostras').innerHTML=(n?['#127B6A','#F2ECE1','#2C1E18','#B33A17']:['#4A121C','#F2ECE1','#2C1E18','#1A1A1A']).map(c=>'<span><i style="background:'+c+'"></i>'+c+'</span>').join('');
document.querySelectorAll('section').forEach(el=>el.replaceChildren());
rotulos.forEach((r,i)=>{const f=document.createElement('figure'),img=new Image(),cap=document.createElement('figcaption');img.src=imgs[n*18+i];img.alt=ator+' · '+r;cap.textContent=r;f.append(img,cap);f.tabIndex=0;f.setAttribute('role','button');f.onclick=()=>{zoom.querySelector('img').src=img.src;zoom.querySelector('figcaption').textContent=img.alt;zoom.showModal()};f.onkeydown=e=>{if(e.key==='Enter')f.click()};document.querySelector(i<6?'#vistas':'#rostos').append(f)})}trocar(0)</script></html>`;
fs.writeFileSync('../saidas/biblia-elenco.html',pagina);

