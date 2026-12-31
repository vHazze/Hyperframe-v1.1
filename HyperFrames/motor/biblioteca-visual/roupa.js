// Peças arredondadas no espaço do tronco. Os raios vêm do molde de cada roupa.
function molde(p,cor,perfil,prof=.81,b=.008){
 const curva=new T.CatmullRomCurve3(perfil.map(([y,x])=>V(x,y,0)));
 const pts=curva.getPoints(46).map(v=>new T.Vector2(Math.max(.001,v.x),v.y));
 return forma3(p,new T.LatheGeometry(pts,48),cor,0,0,0,1,1,prof,b)
}
function fita(p,cor,y,r,h,prof=.81){
 return forma3(p,new T.CylinderGeometry(r,r,h,48,1,true),cor,0,y,0,1,1,prof,0)
}
function pernasLeves(r,lia,cintura){
 for(const l of [-1,1]){
  const x=l*(lia?.094:.127),pe=grupo(r,x,.027,l*(lia?.028:.006));pe.rotation.y=l*.27;
  const pts=[[x,.085,pe.position.z],[l*.112,.338,-.012],[l*.086,.606,0],[l*.087,cintura+.032,0]];
  arco(r,cafe,pts,lia?.034:.049,.006);
  if(!lia)arco(r,creme,pts.map(([x,y,z])=>[x+l*.036,y,z+.034]),.004);
  else{
   haste(r,creme,[x,.066,pe.position.z],[l*.101,.205,pe.position.z*.45],.04,.003);
   oval(r,creme,x,.196,pe.position.z*.46,.046,.016,.046,.003)
  }
  const cor=lia?cafe:0x674336;
  oval(pe,cor,0,.042,.04,.073,.056,.132,.007);
  oval(pe,creme,0,.005,.042,.075,.019,.136,.004);
  if(lia)oval(pe,tecidos.verde,0,.084,.092,.045,.013,.021,.002);
  else for(let j=0;j<2;j++)haste(pe,creme,[-.04,.095-j*.006,.06+j*.021],[.04,.095-j*.006,.06+j*.021],.006,0)
 }
}
function vestirRoupa(r,torso,c,lia,cintura){
 pernasLeves(r,lia,cintura);
 oval(torso,branco,0,.646,0,.073,.127,.075,.006);
 if(lia){
  molde(torso,c,[[-.125,.006],[-.124,.203],[-.107,.274],[-.063,.285],[.075,.245],[.223,.166],[.36,.155],[.502,.18],[.579,.167],[.626,.071],[.63,.003]]);
  fita(torso,creme,.267,.166,.037);
  for(const l of [-1,1]){
   oval(torso,creme,l*.066,.559,.124,.076,.049,.023,.003).rotation.z=l*.54;
   oval(torso,creme,l*.04,.273,.148,.046,.029,.018,.002).rotation.z=l*.24;
   arco(torso,0x174b46,[[l*.053,.211,.129],[l*.095,.041,.181],[l*.132,-.08,.203]],.003);
  }
  oval(torso,0xd89641,0,.27,.165,.017,.018,.012,.002);
  for(const y of [.355,.418,.479])oval(torso,creme,0,y,.134+(y-.35)*.09,.012,.012,.009,.002);
  fita(torso,creme,-.055,.287,.012);
 }else{
  molde(torso,creme,[[-.036,.004],[-.036,.164],[-.012,.21],[.045,.216],[.151,.229],[.375,.197],[.51,.192],[.579,.155],[.628,.075],[.63,.003]]);
  fita(torso,c,.026,.218,.054);fita(torso,creme,.026,.22,.009);
  for(const l of [-1,1]){
   arco(torso,c,[[0,.515,.161],[.081*l,.557,.135],[.125*l,.59,.071]],.021,.003);
   arco(torso,c,[[l*.096,.132,.171],[l*.122,.155,.158],[l*.148,.19,.14]],.008);
  }
  arco(torso,c,[[0,.005,.18],[0,.15,.186],[0,.35,.163],[0,.522,.157]],.006);
  for(let j=0;j<4;j++)oval(torso,0xb38a54,.019,.117+.103*j,.186-.009*j,.011,.012,.008,.002);
  oval(torso,c,.112,.412,.134,.036,.036,.011,.003);
  oval(torso,creme,.112,.412,.146,.015,.017,.005,0)
 }
}
function penteado(cab,cor,bone,longo){
 if(longo){
  oval(cab,cor,0,-.048,-.178,.466,.493,.302,.008);
  for(let l of [-1,1]){
   oval(cab,cor,l*.338,-.17,-.094,.125,.28,.19,.005).rotation.z=l*.24;
   oval(cab,cor,l*.36,-.324,-.062,.113,.09,.153,.005)
  }
  oval(cab,cor,.036,.322,-.219,.226,.195,.218,.007);
 }
 oval(cab,cor,0,.156,-.081,.444,bone?.291:.354,.365,.008);
 for(const l of [-1,1])oval(cab,cor,l*.381,.081,.072,.06,.14,.124,.005).rotation.z=l*.28;
 for(const l of [-1,1]){
  const m=oval(cab,cor,l*(l<0?.124:.243),l<0?.259:.232,l<0?.278:.222,l<0?.259:.171,bone?.075:.127,.092,.004);
  m.rotation.z=l<0?.33:-.54;m.rotation.y=l*.4
 }
 if(!bone&&longo){
  const broche=grupo(cab,-.318,.221,.284);
  broche.rotation.y=-.57;
  for(let i=0;i<5;i++)oval(broche,creme,.036*cos(PI*.4*i),.036*sin(PI*.4*i),0,.026,.026,.014,.002);
  oval(broche,0xf4aa49,0,0,.014,.02,.02,.016,0)
 }
}
