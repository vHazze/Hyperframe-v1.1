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
function humano(i,x,z){
 let raiz=grupo(mundo,x,0,z),tronco=osso(raiz,0,.68),cab=osso(tronco,0,.98);
 let tecido=[0x456a9d,0x125787,0x298351][i],cor=[0x755130,0x302536,0xdfaa41][i];
 const membros=[];
 forma3(tronco,new T.CylinderGeometry(.174,.239,.65,36),i?tecido:0xded1bc,0,.333,0,.969,.96,.766);
 oval(tronco,tecido,0,.049,0,.221,.062,.168,.009);
 if(!i)forma3(tronco,new T.LatheGeometry([[.012,-.025],[.19,-.021],[.232,.004],[.245,.054],[.236,.202],[.205,.378],[.168,.378]].map(p=>new T.Vector2(...p)),44),tecido,0,0,0,1,1,.8);
 else for(let j=0;j<4;j++)oval(tronco,0xffc953,0,.14+j*.098,.18-j*.007,.017,.017,.013,.004);
 oval(cab,branco,0,0,0,.415,.402,.37,.021);
 const atuar=rosto(cab,i);
 for(let l of [-1,1]){
 oval(cab,0x82562e,l*.364,.08,0,.063,.178,.145,.01).rotation.z=-l*.25;
 haste(tronco,i?branco:tecido,[l*.132,.64,.09],[l*(i?.013:.109),.356,.162],.034,.006);
 if(!i)oval(tronco,0xe6bf71,l*.108,.371,.19,.018,.018,.014,.004);
 let braco=osso(tronco,l*.168,.545,0),ante=osso(braco,0,-.334,0),mao=osso(ante,0,-.29,0);
 let tom=i?tecido:pele;
 criarBracoCurvo(tronco,braco,tom);oval(braco,tom,0,0,0,.036,.036,.036,.009);
 const dedos=construirMao(mao,l);
 let perna=osso(raiz,l*.088,.69,0),joelho=osso(perna,0,-.313,0);
 peleArticulada(perna,joelho,.628,.035,tecido);
 const sapato=grupo(joelho,0,-.315,0);oval(sapato,0x643f32,0,0,.042,.063,.044,.114,.01);
 membros.push({sapato,dedos,l,braco,ante,mao,perna,joelho})
 }
 let chap=grupo(cab,0,.253,0);chap.rotation.z=i===1?.06:-.075;
 oval(chap,cor,0,0,0,.532,.042,.49,.016);
 if(i===1)forma3(chap,new T.CylinderGeometry(.325,.29,.369,40),cor,0,.18,0,1,1,.94);
 else oval(chap,cor,0,.037,0,.348,.245,.343,.014);
 forma3(chap,new T.CylinderGeometry(.341,.352,.066,40),i===1?0xf1ba4d:0x452632,0,.079,0,1,1,.99,.006);
 if(i)raiz.scale.setScalar(.91);
 if(i===1){
 for(let l of [-1,1])haste(tronco,0x122c55,[l*.18,.55,.056],[l*.069,.33,.153],.027,.006)
 }else if(!i){
 forma3(tronco,new T.BoxGeometry(.19,.192,.027),tecido,0,.396,.162,1,1,1,.008);
 }
 
 acabamento(i,tronco,chap,cor);return {raiz,animar(q){
 atuar(q);postura(q,i,raiz,tronco,cab,chap,membros);
 }}
}
const faz=humano(0,0,0),azul=humano(1,-.78,0),verde=humano(2,.8,-.16);
const ave=grupo(mundo,.1,0,-3.8),corpo=grupo(ave,0,.9,0);
oval(corpo,0x4e394b,.1,0,0,.569,.329,.32,.019);
for(let lado of [-1,1]){
 const x=.026+lado*.097,z=lado*.143;
 haste(ave,0xcfaa83,[x-.104,.782,z],[x+.076,.399,z],.032,.012);
 haste(ave,0xcfaa83,[x+.076,.399,z],[x-.028,.043,z],.031,.012);
 for(let j=-1;j<=1;j++)haste(ave,0xac8872,[x-.028,.043,z],[x-.23+.053*Math.abs(j),.023,z+j*.086],.022,.008);
 for(let k=0;k<44;k++){
 let a=k*2.4,r=Math.sqrt((k+.4)/44);
 let pena=oval(corpo,k%4?0x50384f:0x715163,.143+.51*r*cos(a),.29*r*sin(a),lado*.298*Math.sqrt(1-r*r),.181,.048,.045,.005);
 pena.rotation.z=-.37+.23*sin(k)
 }
}
ave.scale.setScalar(.905);const pesc=osso(corpo,-.299,.035,.01);
const curvaPesc=new T.CatmullRomCurve3([V(0,0,0),V(-.173,.34,0),V(-.119,.68,0),V(-.19,.93,0)]);
const tuboPesc=forma3(pesc,new T.TubeGeometry(curvaPesc,24,.059,12),0x3b80af,0,0,0,1,1,1,.014);
oval(pesc,0x503b4b,-.056,.107,0,.125,.284,.169,.014).rotation.z=.58;
const cabeca=osso(pesc,-.19,.93,0);
oval(cabeca,0x357bb0,0,0,0,.136,.125,.139,.015);
let bico=forma3(cabeca,new T.ConeGeometry(.085,.295,24),0x826d78,-.214,-.019,0,1,1,1.18,.012);bico.rotation.z=1.68;
for(let lado of [-1,1]){
 oval(cabeca,tinta,-.17,.007,lado*.064,.012,.01,.012,0);
 olho(cabeca,-.119,.064,lado*.077,.071).rotation.y=lado>0?-1.01:-1.32;
}
for(let i=-3;i<=3;i++)haste(cabeca,tinta,[i*.022,.097,0],[i*.044,.255-.011*i*i,.028*sin(i)],.009,0);
vestir();finalizarLuz();
const frases=[[0,'Este fazendeiro'],[26,'jurou'],[48,'que viu'],[72,'um emu'],[96,'sorrindo.'],[128,'Os vizinhos'],[150,'riram'],[176,'dele.'],[196,'Só que'],[218,'ninguém'],[240,'olhou'],[256,'pra trás.']];
function desenhar(s){
 const q=s*30,primeira=q<136;
 faz.raiz.visible=primeira;azul.raiz.visible=verde.raiz.visible=ave.visible=!primeira;
 if(primeira){
 faz.animar(q);
 const u=q/136;
 engradado.position.set(-2.76,0,2.44);engradado.rotation.y=.09;lamp.visible=true;
 camera.position.copy(trilhoA.getPoint(.71*u+.29*suave(0,136,q)));
 camera.lookAt(-.215*(1-suave(9,46,q))+.09*sin(2*PI*u),1.08+.078*sin(PI*u)+.14*suave(74,98,q),faz.raiz.position.z);
 }else{
 azul.animar(q);verde.animar(q);
 engradado.position.set(-2.87,0,3.04);engradado.rotation.y=.41;lamp.visible=false;
 let t=suave(183,263,q),revela=suave(196,237,q);
 azul.raiz.position.x=-.962-.296*revela;verde.raiz.position.x=.974+.312*revela;
 ave.rotation.y= .18+.19*suave(181,245,q);
 olharEmu(q);
 camera.position.copy(trilhoB.getPoint(.34*suave(128,194,q)+.66*suave(174,267,q)));
 camera.lookAt(-.34*(1-suave(140,167,q))+.065*t,1.023+.063*t,-3.8*suave(188,229,q));
 }
 nuvens.userData.tempo.value=s;nuvens.position.x=s*.24;vento.value=s;
 chama.intensity=1.42+.135*sin(17*s)+.096*cos(11*s);
 camera.rotateZ(primeira?.025*sin(s*2.65):.018*sin(s*2.36));
 passagem.visible=q>=124&&q<148;
 passagem.position.set((suave(124,148,q)-.5)*1.46,0,-1.04);
 camera.updateMatrixWorld();
 expor(primeira?camera.position.distanceTo(V(0,1.3,faz.raiz.position.z))-.27-2.03*(1-suave(0,15,q)):camera.position.z+3.83*suave(189,213,q),q);
 const reacao=document.getElementById('reacao');
 reacao.textContent=q>=216?'?':q>=149&&q<184?'HA HA!':q>=12&&q<32?'!':'';
 reacao.style.fontFamily=q>136&&q<200?'Georgia':'Archivo';reacao.style.fontWeight='900';reacao.style.color=q>=216?'#ffcf30':q<32?'#ff524a':'white';
 reacao.style.transform='translate('+ (q<32?185:0)+'px,'+Math.round(11*sin(q*.22)+(q<32?140:0))+'px)';
 document.getElementById('legenda').textContent=frases.filter(f=>q+.001>=f[0]).at(-1)[1];

}









