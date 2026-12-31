const astro=grupo(mundo),contorno=new T.Shape();
contorno.moveTo(0,.313);
for(let j=0;j<4;j++){
 const a=j*PI/2,b=a+PI/2;
 contorno.bezierCurveTo(.084*sin(a)+.037*sin(b),.084*cos(a)+.037*cos(b),.037*sin(a)+.084*sin(b),.037*cos(a)+.084*cos(b),.313*sin(b),.313*cos(b))
}
const estrela3D=forma3(astro,new T.ExtrudeGeometry(contorno,{depth:.06,bevelEnabled:true,bevelThickness:.047,bevelSize:.036,bevelSegments:6,curveSegments:18}),0xffbf19,0,0,-.03,1,1,1,.005);
estrela3D.material.emissiveIntensity=1.05;
const pupilas=[];
for(let l of [-1,1]){
 pupilas.push(oval(astro,0x441629,l*.048,.014,.086,.019,.04,.012,0));
 oval(astro,0xff773c,l*.084,-.018,.086,.02,.009,.007,0)
}
arco(astro,0x441629,[[-.019,-.032,.09],[0,-.04,.09],[.019,-.032,.09]],.005);
for(const m of pupilas){m.material=new T.MeshBasicMaterial({color:0x38132d})}
delinear(astro);
const brilho=new T.PointLight(0xffb23c,1.3,3.8);mundo.add(brilho);
const lona=document.createElement('canvas');lona.width=lona.height=256;
const ctx=lona.getContext('2d'),g=ctx.createRadialGradient(128,128,0,128,128,128);
g.addColorStop(0,'#ffce64ee');g.addColorStop(.28,'#ffad3844');g.addColorStop(.6,'#ff872411');g.addColorStop(1,'#ff802000');
ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
const aura=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(lona),blending:T.AdditiveBlending,transparent:true,depthWrite:false}));astro.add(aura);aura.position.z=-.12;
const fagulhas=Array.from({length:56},()=>{const m=new T.Mesh(bola,new T.MeshBasicMaterial({color:0xffdf78}));mundo.add(m);return m});
function brilhar(s,c,u,inicio,fim,mao){
 const subir=suave(inicio,fim,s),piscar=c.acao==='piscar'?Math.pow(Math.max(0,-cos(u*2*PI*(c.dupla?2:1))),5):0;
 const acender=c.acao==='iluminar'?suave(.16,.94,u):0;
 onda.value=acender*1.72;
 astro.visible=historia.estrela;
 if(!astro.visible){brilho.intensity=0;for(const f of fagulhas)f.visible=false;return}
 astro.position.copy(mao).lerp(V(.11,3.46,-.62),subir);
 astro.position.x+=.058*(1-subir)+.213*sin(PI*subir)+.026*sin(3*s);
 astro.position.y+=.035*cos(3.8*s)+.022*(1-subir)+1.02*acender;
 astro.rotation.z=.136*sin(s*3.1)+subir*PI*2;
 astro.scale.setScalar(.634+.205*subir+.07*piscar+.05*sin(s*5));
 aura.scale.setScalar(1.51+.96*piscar+.46*acender);
 for(const p of pupilas)p.scale.y= .04*(1-.96*piscar);
 brilho.position.copy(astro.position).add(V(-.135,.11,.23));brilho.intensity=.75+.17*sin(5*s)+piscar*2;
 fagulhas.forEach((f,j)=>{
 const t=(s*.66+j*.618)%1,a=j*2.399+s*.81;
 const raio=.17+t*(.38+acender*3);
 f.visible=j<15||subir>0;
 f.position.copy(astro.position).add(V(raio*cos(a),raio*sin(a)-t*1.57*sin(PI*subir),.24*sin(a*3)));
 f.scale.setScalar((.004+(j%4)*.003)*sin(t*PI))
 })
}




