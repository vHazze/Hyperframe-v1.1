// Faixas de influência sobrepostas para flexão dos cotovelos e joelhos.
function osso(p,x,y,z){
 const b=new T.Bone();b.position.set(x,y,z);p.add(b);return b
}
function peleArticulada(a,b,comp,raio,cor){
 const suporte=a.parent,esqueleto=new T.Skeleton([a,b]);
 suporte.updateWorldMatrix(true,true);esqueleto.calculateInverses();
 for(const borda of [false,true]){
 const r=raio+(borda?.013:0);
 const g=new T.CylinderGeometry(r,r*.94,comp,14,32);
 g.translate(a.position.x,a.position.y-comp/2,a.position.z);
 const pos=g.attributes.position,indices=[],pesos=[];
 for(let i=0;i<pos.count;i++){
 const t=T.MathUtils.smoothstep(a.position.y-pos.getY(i),-b.position.y-.077,-b.position.y+.077);
 indices.push(0,1,0,0);pesos.push(1-t,t,0,0)
 }
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));
 g.setAttribute('skinWeight',new T.Float32BufferAttribute(pesos,4));
 const material=borda?new T.MeshBasicMaterial({color:0x251b2c,side:T.BackSide}):new T.MeshStandardMaterial({color:cor,roughness:.82,envMapIntensity:.63});
 const m=new T.SkinnedMesh(g,material);suporte.add(m);
 m.frustumCulled=false;m.castShadow=m.receiveShadow=!borda;
 m.updateWorldMatrix(true,false);m.bind(esqueleto,m.matrixWorld)
 }
}

const trilhoA=new T.CatmullRomCurve3([[-4.82,1.15,6.19],[-3.53,1.06,5.62],[-1.46,1.49,5.07],[.73,1.85,5.66],[3.23,1.65,6.08],[5.59,2.24,6.27],[8.14,3.24,7.21]].map(p=>new T.Vector3(...p)));
const trilhoB=new T.CatmullRomCurve3([[-4.14,2.27,9.16],[-2.65,1.78,8.21],[-.84,1.32,7.15],[.86,1.32,6.15],[1.01,1.49,4.05],[.38,1.03,2.89],[.04,1.04,2.55]].map(p=>new T.Vector3(...p)));

