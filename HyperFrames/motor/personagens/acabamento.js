// Detalhes de costura e ferragens em relevo.
function acabamento(i,tronco,chap,cor){
 if(i===0){
  arco(tronco,0x243856,[[-.177,.108,.125],[0,.076,.201],[.177,.108,.125]],.005);
  for(let j=-5;j<=5;j++){
   const x=j*.024;
   haste(tronco,0x98a5be,[x,.099+.75*x*x,.203-1.83*x*x],[x+.012,.099+.75*x*x,.203-1.83*(x+.012)**2],.0025,0)
  }
  arco(tronco,0x252139,[[-.075,.42,.182],[0,.412,.189],[.075,.42,.182]],.005);
 }else{
  for(let l of [-1,1])arco(tronco,0x1a2834,[[l*.168,.543,.083],[l*.153,.428,.121],[l*.052,.316,.175]],.007);
  for(let l of [-1,1])oval(tronco,i===1?0x883b2e:0x4b2015,l*.039,.47,.18,.042,.024,.014,.006).rotation.z=l*.24
 }
 if(i===0){
  const aro=new T.TorusGeometry(.35,.004,8,64);
  for(let y of [.052,.097])forma3(chap,aro,0xcca16a,0,y,0,1,1,1,0).rotation.x=Math.PI/2
 }
}
function finalizarLuz(){
 tela.shadowMap.type=T.PCFShadowMap;
 // A sonda de luz ambiente foi construída antes da cena final.
 if(sol.shadow.map){sol.shadow.map.dispose();sol.shadow.map=null}
 sol.shadow.mapSize.set(3072,3072);sol.shadow.radius=3.8;
 sol.shadow.bias=-.00012;sol.shadow.normalBias=.006;
 sol.position.set(6.15,6.8,5.5);sol.intensity=3.08;
 ambiente.intensity=.81;recorte.intensity=.59;
 for(const [cor,m] of cores){
 if(cor===branco){m.roughness=.72;m.emissiveIntensity=.275}
 if(cor===0x755130||cor===0x302536||cor===0xdfaa41){m.roughness=.66;m.bumpScale=.00038}
 if(cor===0x456a9d){m.roughness=.86;m.bumpScale=.00056}
 }
}
