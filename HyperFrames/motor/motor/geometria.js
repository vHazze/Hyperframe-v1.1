const tinta=0x271d2b,branco=0xfffaf3,pele=0xb29175;
const bola=new T.SphereGeometry(1,28,18),canudo=new T.CylinderGeometry(1,1,1,16);
const V=(x,y,z)=>new T.Vector3(x,y,z),cima=V(0,1,0);
const {sin,cos,PI}=Math;
function suave(a,b,q){let u=T.MathUtils.clamp((q-a)/(b-a),0,1);return u*u*(3-2*u)}
function grupo(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
const contornos=new Map(),cores=new Map();
function forma3(p,geo,cor,x,y,z,w,h,d,b=.014){
 if(!cores.has(cor))cores.set(cor,new T.MeshStandardMaterial({color:cor,roughness:.78,emissive:cor,envMapIntensity:.62,emissiveIntensity:cor===branco?.32:.075}));
 let m=new T.Mesh(geo,cores.get(cor));p.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);
 m.castShadow=cor!==tinta;m.receiveShadow=true;
 if(b){
 if(!contornos.has(b))contornos.set(b,new T.ShaderMaterial({side:T.BackSide,
 vertexShader:'void main(){vec4 v=modelViewMatrix*vec4(position,1.);v.xyz+=normalize(normalMatrix*normal)*'+(b*1.34)+';gl_Position=projectionMatrix*v;}',
 fragmentShader:'void main(){gl_FragColor=vec4(.023,.013,.025,1.);}'}));
 m.add(new T.Mesh(geo,contornos.get(b)));
 }
 return m
}
const oval=(p,c,x,y,z,w,h=w,d=w,b)=>forma3(p,bola,c,x,y,z,w,h,d,b);
function eixo(m,a,b){
 m.position.lerpVectors(a,b,.5);m.scale.y=a.distanceTo(b);
 m.quaternion.setFromUnitVectors(cima,b.clone().sub(a).normalize());return m
}
function haste(p,c,a,b,r=.026,t=.009){
 return eixo(forma3(p,canudo,c,0,0,0,r,1,r,t),V(...a),V(...b))
}
function arco(p,c,pts,r,b=0){
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(u=>V(...u))),16,r,10,false);
 return forma3(p,g,c,0,0,0,1,1,1,b)
}
function olho(p,x,y,z,r){
 let base=grupo(p,x,y,z);
 oval(base,branco,0,0,0,r,r,r*.67,0);
 oval(base,tinta,0,0,r*.63,r*.46,r*.5,r*.15,0);
 oval(base,branco,.011,.014,r*.78,.007,.007,.004,0);
 forma3(base,new T.TorusGeometry(r*.946,.0095,9,44),tinta,0,0,r*.203,1,1,1,0);return base
}
