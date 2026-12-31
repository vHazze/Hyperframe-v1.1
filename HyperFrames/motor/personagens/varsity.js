const pal=historia.paleta,creme=pal['Creme Quente'],preto=pal['Preto Fosco'],cafe=pal['Marrom Café'];
const tecidos={bordo:pal['Bordô Escuro'],verde:0x127b6a,azul:0x295fb0,amarela:0xe39423,amarelo:0xe39423,roxa:0x753ca2,vermelha:0xc12b34,vermelho:0xc12b34};
function delinear(obj){obj.traverse(m=>{if(m.isMesh&&m.material.isMeshStandardMaterial)m.layers.enable(1)})}
function vestirJovem(ficha){
 const c=tecidos[ficha.cor]||tecidos.bordo,r=grupo(mundo,-.34,0,0),torso=grupo(r,0,.74,0),cab=grupo(torso,0,.973,0);
 const lia=ficha.roupa==='vestido';
 const cintura=.75;
 torso.scale.set(1,1,1);
 cab.position.y=1.01;
 cab.scale.set(1.016,1.008,1);
 vestirRoupa(r,torso,c,lia,cintura); oval(cab,branco,0,0,0,.426,.415,.393,.013);
 const face=rostoAnimado(cab,ficha.oculos);
 for(const l of [-1,1])oval(cab,branco,l*.407,-.058,0,.069,.088,.067,.01);
 const cabelo=({loiro:0xe0a144,ruivo:0xb33a17})[ficha.cabelo]||preto;
 penteado(cab,cabelo,ficha.bone!==false,ficha.longo); if(ficha.bone!==false){
 const bone=grupo(cab,0,.212,0);bone.scale.set(1,.9,1);bone.rotation.z=-.078;bone.rotation.x=.06;
 forma3(bone,new T.SphereGeometry(1,44,18,0,PI*2,0,PI/2),c,0,0,0,.489,.39,.463,.012);
 oval(bone,c,0,.389,0,.064,.036,.063,.007);
 oval(bone,c,0,.002,.342,.467,.02,.319,.012);
 oval(bone,creme,0,.025,.36,.467,.026,.321,.006).rotation.x=-.073;
 for(const l of [-1,1])arco(bone,0xa05759,[[l*.278,.026,.38],[l*.235,.221,.321],[l*.122,.336,.211],[0,.389,.037]],.005);
 aplicarEmblema(bone)
 }
 const braços=[manga(torso,-1,c,lia),manga(torso,1,c,lia)];
 delinear(r);
 return {r,cab,torso,face,agir(s,acao,u,altura,tem,c={},antes={}){
 const sopra=acao==='soprar'?suave(.12,.49,u)*(1-suave(.86,1,u)):0;
 const sobe=acao==='subir'?suave(0,.82,u):altura;
 const virar=acao==='iluminar'?suave(0,.56,u):0;
 r.rotation.y=.21+virar*2.56;
 r.position.y=acao==='pular'?.43*sin(PI*u):0;
 torso.position.y=cintura+.012*sin(4*s);
 torso.rotation.z=-.029*sin(3*s)-.056*sopra;
 torso.rotation.x=.044*sopra+.036*sin(s*2.3);
 cab.rotation.set(.064-.54*sobe+.031*sin(s*3),.19+.069*sin(s*2),.08*sin(2.6*s));
 const fecha=Math.pow(Math.max(0,cos(2.4*s+1)),110);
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
 const aceno=acao==='acenar'?sin(PI*u)**2:0;
 const oferta=tem?(1-suave(.15,1,virar))*(1-.32*sobe):0;
 braços[0](s,0,0,0,0,0,constrangido);
 const palma=braços[1](s,oferta,aceno,sobe,sopra,morder,constrangido);
 if(c.local==="biblioteca")return palma;
 return palma.add(V(.022,.339,0))
 }}
}
const atores3D=Object.fromEntries(Object.entries(historia.elenco).map(([k,f])=>[k,vestirJovem(f)]));







