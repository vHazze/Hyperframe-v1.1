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
