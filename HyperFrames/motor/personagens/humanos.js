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
 
 acabamento(i,tronco,chap,cor);return {raiz,chap,cab,animar(q,expressao){
 atuar(q,expressao);postura(q,i,raiz,tronco,cab,chap,membros);
 }}
}
const faz=humano(0,0,0),azul=humano(1,-.78,0),verde=humano(2,.8,-.16);
