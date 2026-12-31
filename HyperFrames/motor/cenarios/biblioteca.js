const leitura=grupo(mundo),biscoito=grupo(leitura),farelos=[];
leitura.visible=false;
if(historia.cenas?.some(c=>c.local==='biblioteca')){
 const madeira=0x804329,ouro=0xeab35b,vinho=0x652137;
 const lombadas=[],frisos=[],tampo=0xb17245;
 caixa(leitura,0x523329,0,2,-3.41,15,6,.14);
 caixa(leitura,0x653f30,0,-.17,0,15,.32,13);
 for(let i=-14;i<15;i++)caixa(leitura,i%2?0x995333:0x874831,i*.46,-.015,0,.455,.034,10);
 for(let i=-3;i<=3;i++){
 const x=i*1.87;
 caixa(leitura,madeira,x-.93,2,-3,.11,5,.54);
 for(let j=0;j<7;j++){
 const y=j*.687+.16;
 caixa(leitura,madeira,x,y,-3,1.86,.085,.66);
 caixa(leitura,0xc27a45,x,y,-2.67,1.85,.033,.04);
 for(let a=x-.863;a<x+.73;){
 const h=.39+.205*sorte(),w=.074+.081*sorte(),z=-2.92+sorte()*.067;
 const cor=[0x207177,0x803a31,0x385479,0xb98738,0x435c42,0x872448,0x304454][Math.floor(sorte()*7)];
 lombadas.push([a+w/2,y+.049+h/2,z,w-.005,h,.342,cor]);
 for(const dy of [.078,h-.07,h-.115])frisos.push([a+w/2,y+.05+dy,z+.174,w*.83,.009,.008,ouro]);
 a+=w
 }
 }
 }
 lote(leitura,cubo,new T.MeshStandardMaterial(),lombadas);
 lote(leitura,cubo,new T.MeshStandardMaterial(),frisos);
 const placa=document.createElement('canvas');placa.width=1024;placa.height=224;
 const g=placa.getContext('2d');
 g.fillStyle='#173535';g.fillRect(0,0,1024,224);g.strokeStyle='#edbf74';g.lineWidth=8;g.strokeRect(12,12,1000,200);
 g.textAlign='center';g.fillStyle='#ffecbb';g.font='bold 125px Georgia';g.fillText('SILÊNCIO',512,156);
 const textura=new T.CanvasTexture(placa);textura.colorSpace=T.SRGBColorSpace;
 const aviso=new T.Mesh(new T.PlaneGeometry(2.05,.45),new T.MeshBasicMaterial({map:textura}));
 leitura.add(aviso);aviso.name='placa';aviso.position.set(-.24,2.78,-2.52);
 for(const l of [-1,1]){
 const mesa=grupo(leitura,1.49*l,0,-.74);
 caixa(mesa,madeira,0,.435,0,1.09,.87,1.13);
 caixa(mesa,tampo,0,.916,0,1.24,.102,1.26);
 const lamp=grupo(mesa,-.24*l,.97,-.05);
 oval(lamp,ouro,0,.034,0,.171,.037,.15,.006);
 haste(lamp,ouro,[0,.04,0],[0,.55,0],.018,.002);
 forma3(lamp,new T.CylinderGeometry(.136,.267,.17,32),0x118668,0,.538,0,1,1,1,.008);
 const bulbo=oval(lamp,0xffed91,0,.452,0,.256,.034,.256,0);bulbo.material.emissiveIntensity=1.7;
 const luz=new T.PointLight(0xffb35b,1.18,2.64);lamp.add(luz);luz.position.set(0,.399,.07);
 for(let j=0;j<4;j++){
 const livro=grupo(mesa,.11*l,1.025+j*.102,.358);
 livro.rotation.y=.21*sin(j*8);
 caixa(livro,j%2?vinho:0x17676b,0,0,0,.5,.097,.32);
 caixa(livro,0xffdc98,0,0,.013,.478,.066,.317)
 }
 }
 const luz=new T.PointLight(0xffbc72,9,8);leitura.add(luz);luz.position.set(.3,3.6,-1.6);
 const tapete=oval(leitura,0x82293d,-.1,.007,0,1.24,.012,1.44,0);
 oval(leitura,0xe3a45e,-.1,.009,0,1.18,.012,1.37,0);
 oval(leitura,0x893149,-.1,.011,0,1.14,.012,1.33,0);
 const bolacha=forma3(biscoito,new T.CylinderGeometry(.164,.17,.047,36),0xec9e44,0,0,0,1,1,1,.005);
 bolacha.rotation.x=PI/2;
 for(let i=0;i<16;i++){
 const a=i*2.4,r=.137*Math.sqrt(i/16);
 oval(biscoito,i%3?0x5c2e24:0xb86525,r*cos(a),r*sin(a),.023,.021,.018,.011,.002);
 farelos.push(oval(leitura,i%2?0xf4a148:0x733623,0,0,0,.014,.011,.01,0))
 }
 delinear(biscoito);
}
function salaLeitura(local,s){
 leitura.visible=local==='biblioteca';
 if(!leitura.visible)return;
 terra.visible=predios.visible=bosque.visible=ceu.visible=false;
 hemis.color.setHex(0xffebd7);hemis.intensity=1.42;lua.color.setHex(0xfff3e5);borda.color.setHex(0xffc07c);
 mundo.fog.color.setHex(0xb4663c);
}
function encenar(c,s,u,mao,p,alvo){
 leitura.getObjectByName('placa').visible=c.plano==='entrada';
 const t=suave(0,1,u),acao=c.acao,lia=c.ator==='Lia',ator=atores3D[c.ator];
 const morde=acao==='morder',bate=morde?suave(.5,.54,u)*(1-suave(.54,.72,u)):0;
 const a=acao==='roncar'?.019*sin(60*s)*sin(PI*u):0;
 if(c.plano==='entrada'){
 p.set(-1.58+1.39*t,1.7-.19*t,6.35-1.04*t);alvo.set(-.24,1.34,.08)
 }else if(c.plano==='medio'){
 p.set(.1+.52*t,1.53,4.74-.54*t);alvo.set(-.186,1.42,.11)
 }else{
 p.set((lia?-.91:.68)+.29*t+a,1.74+.08*sin(s*2)+a,3.23-.49*t+.42*bate);
 alvo.set(-.299+(morde?.12:0),1.68-.14*(acao==='roncar'?sin(PI*u):0),.14)
 }
 biscoito.visible=acao==='oferecer'||(morde&&u<.524);
 biscoito.position.copy(mao);biscoito.position.y+=.163;
 biscoito.rotation.set(-.18,.12,.53*sin(4*s));
 if(morde){
 const entrada=suave(.16,.47,u);
 biscoito.position.lerp(ator.cab.localToWorld(V(.026,-.225,.483)),entrada);
 biscoito.scale.setScalar(1-.39*entrada)
 }else biscoito.scale.setScalar(.86+.14*suave(.1,.42,u));
 farelos.forEach((m,i)=>{
 const f=(u-.524)*3;
 m.visible=morde&&f>=0&&f<1;
 if(m.visible){m.position.copy(ator.cab.localToWorld(V(0,-.221,.48)));m.position.x+=sin(i*2.4)*f*.56;m.position.y+=.4*f*cos(i*4)-f*f;m.position.z+=f*.46}
 });
 const pop=document.querySelector('#reacao');
 pop.textContent=acao==='roncar'&&u>.18&&u<.84?'GRRRR!':morde&&u>.52?'CROC!':acao==='encarar'?'!':'';
 pop.style.color='#ffcf5b';pop.style.transform='rotate('+(-7+4*sin(22*s))+'deg) scale('+(1+bate*.26)+')';
 pop.style.fontSize='114px';pop.style.top='118px';
}
