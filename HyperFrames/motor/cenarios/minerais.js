// Mapa de cor e relevo do arenito. Ruído periódico para fechar a emenda lateral.
function minerais(){
 let seed=9182;
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const W=1024,H=512,tabela=Float32Array.from({length:65536},()=>r()-.5);
 function ruido(u,v,n,m){
  const x=u*n,y=v*m,i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;
  const s=a*a*(3-2*a),t=b*b*(3-2*b),k=i&(n-1),l=(i+1)&(n-1),y0=(j&255)*256,y1=((j+1)&255)*256;
  return (1-t)*((1-s)*tabela[k+y0]+s*tabela[l+y0])+t*((1-s)*tabela[k+y1]+s*tabela[l+y1])
 }
 const base=pintura(W,H),altura=pintura(W,H),c=base.createImageData(W,H),a=altura.createImageData(W,H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/W,v=y/H,j=(y*W+x)*4;
  const dobra=v+.048*ruido(u,v,4,3)+.014*ruido(u,v,16,5)+.002*ruido(u,v,64,29);
  const veios=ruido(u,dobra,4,18)+.33*ruido(u,dobra,16,91);
  const faixa=ruido(u,dobra,2,7),po=ruido(u,v,128,84)+.76*(r()-.5);
  const vert=ruido(u+.017*dobra,v,32,4);
  const fenda=Math.max(0,1-21*Math.abs(vert))*(.47+ruido(u,v,8,9));
  const crosta=Math.max(0,.5-4*Math.abs(veios))*(.57+ruido(u,v,16,9));
  const erodido=ruido(u,v,8,7)+.55*ruido(u,v,32,16);
  const luz=veios*48+faixa*32+erodido*47+po*21-fenda*78+crosta*56;
  c.data[j]=203+luz;c.data[j+1]=102+luz*.84+faixa*33;c.data[j+2]=67+luz*.65+veios*16;c.data[j+3]=255;
  a.data[j]=a.data[j+1]=a.data[j+2]=135+veios*65+po*38+vert*65+erodido*44-fenda*114+crosta*82;a.data[j+3]=255
 }
 base.putImageData(c,0,0);altura.putImageData(a,0,0);
 const mapa=textura(base),relevo=new T.CanvasTexture(altura.canvas);
 for(const t of [mapa,relevo]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4}
 return {mapa,relevo}
}
const geologia=minerais();
function cascalho(){
 const grupo=mundo.children.find(o=>o.isInstancedMesh&&o.geometry===pedra);
 const geo=new T.DodecahedronGeometry(1,1),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){
 const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
 const fator=1+.14*Math.sin(5*x+3*z)*Math.cos(y*6)+.085*Math.cos(z*7-y);
 p.setXYZ(i,x*fator,Math.min(.83,y*fator),z*fator)
 }
 geo.computeVertexNormals();grupo.geometry=geo;
 grupo.material.map=geologia.relevo;grupo.material.color.setRGB(1.85,1.7,1.55);
 grupo.material.roughness=.94;grupo.material.bumpMap=geologia.relevo;grupo.material.bumpScale=.002
}
cascalho();
