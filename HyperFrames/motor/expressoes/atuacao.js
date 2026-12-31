function rosto(cab,i){
 const olhos=[],sobrancelhas=[],rindo=[];
 for(const l of [-1,1]){
 const o=olho(cab,l*.102,.013,.369,.089);olhos.push(o);
 const b=grupo(cab,l*.112,.126,.355);sobrancelhas.push(b);
 arco(b,tinta,[[-.06,0,0],[0,.012,.006],[.06,0,0]],.012);
 const r=grupo(cab,l*.106,.003,.366);rindo.push(r);
 arco(r,tinta,[[-.061,0,0],[0,.038,.004],[.061,0,0]],.013);
 oval(cab,0xf2ba99,l*.176,-.066,.33,.043,.013,.009,0)
 }
 const fala=grupo(cab,0,-.148,.357);
 oval(fala,tinta,0,0,0,.081,.066,.021,0);
 oval(fala,0xbc4a57,0,-.032,.018,.047,.019,.006,0);
 const sorriso=grupo(cab,0,-.122,.367);
 const curva=new T.Shape();curva.moveTo(-.159,0);curva.quadraticCurveTo(0,-.024,.159,0);curva.quadraticCurveTo(0,-.211,-.159,0);
 forma3(sorriso,new T.ExtrudeGeometry(curva,{depth:.007,bevelEnabled:false}),branco,0,0,0,1,1,1,0);
 arco(sorriso,tinta,[[-.159,0,.008],[0,-.012,.008],[.159,0,.008]],.012);
 arco(sorriso,tinta,[[-.159,0,.008],[-.086,-.077,.008],[0,-.105,.008],[.086,-.077,.008],[.159,0,.008]],.012);
 for(let k=-2;k<=2;k++)haste(sorriso,tinta,[k*.052,-.013,.01],[k*.052,-.102+.015*k*k,.01],.005,0);
 const duvida=grupo(cab,0,-.135,.358);
 arco(duvida,tinta,[[-.056,-.005,0],[0,.004,.004],[.057,-.013,0]],.011);
 return (q,emocao)=>{
 let r=i?q>=142+i*5&&q<193+i*5:(q>29&&q<37)||(q>81&&q<88);
 let feliz=i?r:q>=61&&q<82,espanto=!i&&((q>18&&q<31)||(q>=88&&q<108));
 let zangado=!i&&q>88&&q<118;
 const piscar=(i?[138,209+i*4]:[11,38,57,85,115,128]).reduce((s,m)=>Math.max(s,Math.exp(-((q-m)**2)/1.8)),0);
 let falaAberta=!i&&((q>8&&q<32)||(q>47&&q<55)||zangado);
 if(emocao!=='auto'){
  r=emocao==='riso';feliz=r||emocao==='feliz';espanto=emocao==='susto';zangado=emocao==='bravo';falaAberta=espanto||zangado||emocao==='fala';
 }
 fala.visible=falaAberta;sorriso.visible=!!feliz;duvida.visible=!(falaAberta||feliz);
 fala.scale.set(zangado?1.05:1,.57+.55*Math.abs(sin(.37*q)),1);
 sorriso.scale.set(i?.96:1.09,i?.62+.67*Math.abs(sin((i===1?.405:.31)*q+i)):.99,1);
 duvida.rotation.z=i?.02:.13*sin(q*.18);
 for(let j=0;j<2;j++){
 const l=2*j-1,o=olhos[j],b=sobrancelhas[j],grande=espanto||feliz;
 o.visible=!r&&piscar<.79;rindo[j].visible=!!r||piscar>=.79;rindo[j].scale.y=r?1:.28;
 o.children[3].visible=o.children[0].visible=!!grande;
 o.position.y=.003+(i?-.008:0);
 o.scale.set(grande?1:.49,(grande?1:.8)*(1-.94*piscar),grande?1:.38);
 o.children[1].position.x=.013*sin(.125*q)+.016*pulso(q,61,72,83)+(!i&&q<10?-.021:0);
 o.children[2].position.x=o.children[1].position.x+.01;
 b.visible=!feliz;b.position.y=espanto&&!zangado?.162:grande?.12:.105+l*.018*sin(.22*q);
 b.rotation.z=l*(zangado?.58:r?-.12:-.16)+.08*sin(q*.27+j)
 }
 }
}


