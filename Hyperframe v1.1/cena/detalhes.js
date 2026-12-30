const R=sorte;
function degrad(c,x,y,u,v,...cores){
 const g=c.createLinearGradient(x,y,u,v);cores.forEach((s,i)=>g.addColorStop(i/(cores.length-1),s));return g
}
function ponto(c,x,y,w,h,s,a=0){c.fillStyle=s;c.beginPath();c.ellipse(x,y,w,h,a,0,7);c.fill()}
function risco(c,x,y,u,v,w,s){c.strokeStyle=s;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
for(let n=4;n<=512;n*=2){
 let a=pintura(n,n);
 for(let i=0;i<n*n;i++){a.fillStyle=R()<.5?'#481521':'#ffedc3';a.fillRect(i%n,i/n|0,1,1)}
 chao.globalAlpha=.093;chao.drawImage(a.canvas,0,0,1024,1024);
}
chao.globalAlpha=1;
function fissura(x,y,d,k){
 for(let i=0;i<k;i++){
 let a=x+Math.cos(d)*7,b=y+Math.sin(d)*7;
 risco(chao,x,y+1,a,b+1,2,'#ffe09f70');risco(chao,x,y,a,b,1.6,'#471d18a8');
 if(k>16&&R()<.065)fissura(a,b,d+1.2,12);
 x=a;y=b;d+=R()-.5;
 }
}
for(let i=0;i<59;i++)fissura(R()*1024,R()*1024,R()*6,29);
areia.needsUpdate=true;solo.material.color.set(0xe6d7ca);
mundo.fog=new T.FogExp2(0xffd8bc,.017);
const madeira=pintura(128,512);
madeira.fillStyle=degrad(madeira,0,0,128,0,'#492223','#b96e40','#763823');madeira.fillRect(0,0,128,512);
for(let i=0;i<200;i++){let x=R()*128;risco(madeira,x,R()*512,x+R()*10,512*R(),1,'#38131c4a')}
for(let i=-6;i<=6;i++){
 let poste=forma(caixa,0xffffff,i*1.65+.74,.53,-5.6,.103,1.06,.105);
 poste.material.map=textura(madeira);poste.rotation.z=(R()-.5)*.074
}
for(let y of [.27,.59,.88])forma(caixa,0x4a2923,0,y,-5.62,22,.013,.014);
for(let i=0;i<100;i++)forma(caixa,0x573326,i*.18-9,.58,-5.63,.005,.62,.006);
// A borda entre duas células de terra seca segue a diferença das distâncias.
const relevo=pintura(1024,1024);
const pixels=chao.getImageData(0,0,1024,1024), alturaSolo=relevo.createImageData(1024,1024);
const centros=Array.from({length:144},()=>[.1+.8*R(),.1+.8*R()]);
const sat=x=>Math.max(0,Math.min(1,x));
for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){
 const u=(x+3*Math.sin(y*.1)+1.3*Math.sin(y*.29))*12/1024;
 const v=(y+3*Math.sin(x*.063)+Math.cos(x*.25))*12/1024;
 let a=10,b=10;
 for(let j=Math.floor(v)-1;j<=Math.floor(v)+1;j++)for(let i=Math.floor(u)-1;i<=Math.floor(u)+1;i++){
  const p=centros[(j+12)%12*12+(i+12)%12],d=(i+p[0]-u)**2+(j+p[1]-v)**2;
  if(d<a){b=a;a=d}else if(d<b)b=d;
 }
 const f=Math.sqrt(b)-Math.sqrt(a), k=(y*1024+x)*4;
 const rachadura=(1-sat(f*20))*(.73+.23*Math.sin(x*.027+y*.017));
 const l=.99-.74*rachadura+.19*Math.cos(3*x*.01)*Math.sin(y*.033)+.11*R();
 for(let j=0;j<3;j++)pixels.data[k+j]*=l;
 alturaSolo.data[k]=alturaSolo.data[k+1]=alturaSolo.data[k+2]=62+95*sat(f*9)+R()*27-58*rachadura;
 alturaSolo.data[k+3]=255
}
chao.putImageData(pixels,0,0);relevo.putImageData(alturaSolo,0,0);
areia.needsUpdate=true;
const bump=new T.CanvasTexture(relevo.canvas);
bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.copy(areia.repeat);bump.anisotropy=4;
solo.material.bumpMap=bump;solo.material.bumpScale=.028;solo.material.roughness=.94;
const ambiente=mundo.children.find(o=>o.isHemisphereLight);
ambiente.color.set(0xc9deff);ambiente.groundColor.set(0xffac75);ambiente.intensity=1.48;
sol.position.set(6,8,5);sol.color.set(0xffebce);sol.intensity=2.95;
sol.shadow.camera.far=36;sol.shadow.camera.updateProjectionMatrix();
sol.shadow.bias=-.00021;
mundo.fog.density=.013;



