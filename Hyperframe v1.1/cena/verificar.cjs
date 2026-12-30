const fs=require('fs'),T=require('./three.min.js'),V=(...args)=>new T.Vector3(...args),{sin,cos,PI}=Math;
function suave(a,b,q){let u=T.MathUtils.clamp((q-a)/(b-a),0,1);return u*u*(3-2*u)}
eval(['curvatura.js','maos.js','interpretacao.js','bracos.js','movimento.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n')+`
for(let i of [0,1,2])for(let l of [-1,1]){
 const [a,b,m]=[0,0,0].map(()=>new T.Bone());a.add(b);b.add(m);let anterior=null,result=[],minimo=100;
 a.atualizarPele=(u,v,h)=>{
 const curva=curvaDoBraco(a.position,u,v,h);
 for(let k=1;k<100;k++){
 const t=k/100;
 const raio=curva.getPoint(t-.005).distanceTo(curva.getPoint(t+.005))/curva.getTangent(t-.005).angleTo(curva.getTangent(t+.005));
 minimo=Math.min(minimo,raio)
 }
 };
 const dedos=Array.from({length:5},()=>[new T.Bone(),new T.Bone(),new T.Bone()]);
 for(let q=i?136:0;q<(i?270:136);q++){
 const pe=caminhada(q,i,l),outro=caminhada(q,i,-l);
 resolverBraco(q,i,l,a,b,m,dedos,(pe.avanco-outro.avanco)/2);
 const g=m.getWorldQuaternion(new T.Quaternion());
 if(anterior)result.push([Math.round(g.angleTo(anterior)*180/PI),q]);
 anterior=g
 }
 console.log(i,l,minimo,result.sort((a,b)=>b[0]-a[0]).slice(0,5))
}
`)

