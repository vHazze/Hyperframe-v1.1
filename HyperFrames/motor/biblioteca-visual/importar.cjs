// Lê somente dados de desenho da folha SVG. Não executa o HTML.
const fs=require('fs');
module.exports=function importar(){
 const html=fs.readFileSync('../../biblia-visual.html','utf8');
 const paleta=Object.fromEntries([...html.matchAll(/'([^']{1,24})':'(#[0-9A-F]{6})'/gi)].map(m=>[m[1],parseInt(m[2].slice(1),16)]));
 const blocos={};
 for(const nome of ['shoe','body','face','hair','cap']){
  const i=html.indexOf('<g id="'+nome+'"');
  if(i<0)throw Error('Falta o grupo '+nome+' na bíblia');
  const bloco=html.slice(i,html.indexOf('</g>',i));
  blocos[nome]=[...bloco.matchAll(/<path\b([^>]+)>/g)].map(m=>({
   d:m[1].match(/\bd="([^"]+)"/)?.[1],cor:m[1].match(/fill="(#[a-f0-9]+)"/i)?.[1]
  }));
 }
 const spark=html.match(/id="spark" d="([^"]+)"/)?.[1];
 const face=blocos.face.map(p=>p.d);
 if(!spark||face.length<9||!paleta['Bordô Escuro'])throw Error('Formato da bíblia não reconhecido');
 const pontos=blocos.body.map(p=>p.d.match(/^M(\d+) (\d+)/)?.slice(1).map(Number));
 const sola=Number(html.match(/href="#shoe" transform="translate\(\d+ (\d+)/)[1]);
 const alturaJaqueta=pontos[4][1],cintura=pontos[1][1]-10;
 const ref={spark,face,franja:blocos.hair[0].d,casaco:blocos.body,calcado:blocos.shoe,bone:blocos.cap,
 proporcao:{pernas:(sola-cintura)/sola,tronco:(cintura-alturaJaqueta)/sola},fontes:['frontal com boné','frontal sem boné']};
 return {paleta,ref}
}

