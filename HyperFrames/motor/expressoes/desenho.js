// A tela acompanha a curvatura da cabeça e é recortada pela profundidade da cena.
function rostoAnimado(cab,oculos){
 const cv=document.createElement('canvas');cv.width=960;cv.height=720;
 const ctx=cv.getContext('2d'),map=new T.CanvasTexture(cv);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const malha=new T.PlaneGeometry(1,1,50,42),pos=malha.attributes.position;
 for(let i=0;i<pos.count;i++){
  const u=pos.getX(i)*1.92,v=pos.getY(i)*1.44-.125;
  pos.setXYZ(i,.43*sin(u)*cos(v),.419*sin(v),.397*cos(u)*cos(v))
 }
 const decal=new T.Mesh(malha,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
 cab.add(decal);decal.renderOrder=2;
 const tinta='#231723';
 function linha(x,y,a,b,u,v,w=11,cor=tinta){
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(a,b,u,v);ctx.lineWidth=w;ctx.strokeStyle=cor;ctx.stroke()
 }
 function disco(x,y,a,b,cor){
  ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,2*PI);ctx.fillStyle=cor;ctx.fill()
 }
 const orig=fichaSVG.face[4].split(/(?=M)/).map(d=>amostras(d,48));
 const formas=orig.map(pt=>{
  const xs=pt.map(p=>p.x),meio=(Math.max(...xs)+Math.min(...xs))/2;
  return pt.map(p=>[(p.x-meio)*5.95,(p.y-131)*5.16])
 });
 return function desenhar(s,nome='neutra',anterior='neutra',t=1,fecha=0,alto=0,sopra=0){
  const lista=historia.faces,ini=lista[anterior]||lista.neutra;
  const [h,pal,arco,ang,dx,dy,curva,abertura,assim]=(lista[nome]||lista.neutra).map((v,j)=>ini[j]+(v-ini[j])*t);
  ctx.clearRect(0,0,960,720);ctx.lineJoin=ctx.lineCap='round';
  for(const l of [-1,1]){
   ctx.save();ctx.translate(480+l*164,356);
   const altura=h*(1-.97*fecha);
   if(altura<.14){
    linha(-111,0,0,curva>.6?-85:26,111,0,17)
   }else if(h<1.06){
    const x=dx*54+4*sin(s*3.4),y=dy*39+10-alto*27;
    const aberturaOlho=Math.min(1,altura*1.28)*(1-.46*pal);
    disco(x,y,24,39*aberturaOlho,tinta);
    if(altura>.53)disco(x+6,y-10,5.8,6.3,'#fff');
   }else{
    ctx.save();ctx.beginPath();
    const pontos=formas[l<0?0:1];
    if(h>1.06)ctx.ellipse(0,0,93,72*altura,0,0,2*PI);else for(const [x,y] of pontos)ctx.lineTo(x,y*altura);
    ctx.closePath();ctx.fillStyle='#fffefa';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle=tinta;ctx.stroke();ctx.clip();
    const ix=dx*88+7*sin(s*3.5),iy=(dy*61+14-32*alto)*altura;
    const raio=abertura>.7&&curva<.1?29:37;
    disco(ix,iy,raio,raio*1.08,tinta);disco(ix+12,iy-18,9,10,'#fff');
    if(pal>.22){
     const y=(-78+94*pal-14*alto)*altura;
     ctx.fillStyle='#fffbf5';ctx.fillRect(-175,-180,350,180+y);
     linha(-166,y,0,y-2,166,y,11)
    }
    ctx.restore()
   }
   const y=-82-86*arco+assim*l*45+4*sin(3.3*s+l);
   linha(-l*68,y-ang*31,l*8,y-30,l*70,y+ang*31+8,12);
   if(oculos){
    ctx.strokeStyle='#332336';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(0,1,132,108,0,0,2*PI);ctx.stroke();
    linha(l*132,0,l*200,-12,l*248,-19,11)
   }
   if(nome==='vergonha'){
    ctx.globalAlpha=t;
    const x=l*110;
    const blush=ctx.createRadialGradient(x,122,0,x,122,98);
    blush.addColorStop(0,'#ff78767f');blush.addColorStop(1,'#ff787600');
    disco(x,122,103,64,blush);
    for(let j=-1;j<=1;j++){const a=x+j*37;linha(a-10,145,a,123,a+14,102,11,'#db565e')}
   }
   ctx.restore()
  }
  if(oculos)linha(448,351,480,341,512,351,9);
  ctx.save();ctx.translate(480,506+4*sin(4*s));ctx.rotate(-assim*.17);
  const w=(68+curva*47)*(1-.52*sopra),abr=Math.max(sopra,abertura)*(1+.04*sin(7*s));
  if(abr<.12)linha(-w,0,0,curva*87+12,w,-9,12);
  else if(sopra>.4||Math.abs(curva)<.1)disco(0,0,26+abr*22,17+abr*48,tinta);
  else{
   ctx.beginPath();ctx.moveTo(-w,-curva*22);ctx.quadraticCurveTo(0,-abr*43+curva*32,w,-curva*22);
   ctx.quadraticCurveTo(0,abr*153+curva*50,-w,-curva*22);
   ctx.fillStyle=tinta;ctx.fill();ctx.lineWidth=11;ctx.strokeStyle=tinta;ctx.stroke();ctx.clip();
   disco(3,abr*77,w*.67,31,'#e96c74');
   if(curva>.38)ctx.fillStyle='#fff',ctx.fillRect(-w,-46,2*w,54)
  }
  ctx.restore();map.needsUpdate=true
 }
}

