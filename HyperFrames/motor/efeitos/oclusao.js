// SSAO em coordenadas da câmera, seguida de filtro bilateral guiado pela profundidade.
const bruto=new T.WebGLRenderTarget(1080,1920,{depthBuffer:false,format:T.RGBAFormat});
const iluminado=new T.WebGLRenderTarget(1080,1920,{depthBuffer:false});
const telaCheia=new T.PlaneGeometry(2,2);
const comum=`varying vec2 v;
uniform sampler2D prof;
const vec2 px=1./vec2(1080.,1920.);
float depthAt(vec2 u){return 8./(160.-texture2D(prof,u).r*159.95);}
vec3 xyz(vec2 u){return vec3((2.*u-1.)*vec2(.221574,.393911),-1.)*depthAt(u);}`;
function passe(fragmentShader,uniforms){
 const s=new T.Scene();
 s.add(new T.Mesh(telaCheia,new T.ShaderMaterial({uniforms:{prof:{value:alvo.depthTexture},...uniforms},
 vertexShader:lente.vertexShader,fragmentShader:comum+fragmentShader,depthTest:false,depthWrite:false})));
 return s
}
const contatoAO=passe(`uniform sampler2D cena;
void main(){
 vec3 p=xyz(v);
 if(p.z < -24.){gl_FragColor=vec4(1.,0.,0.,0.);return;}
 vec3 dx=xyz(v+vec2(px.x,0.))-p,rx=p-xyz(v-vec2(px.x,0.));
 vec3 dy=xyz(v+vec2(0.,px.y))-p,ry=p-xyz(v-vec2(0.,px.y));
 vec3 n=normalize(cross(abs(dx.z)<abs(rx.z)?dx:rx,abs(dy.z)<abs(ry.z)?dy:ry));
 float a=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 vec2 dir=vec2(cos(a),sin(a));
 float rad=min(88.,565./max(.2,-p.z)),ao=0.;
 for(int k=0;k<28;k++){
  float t=(float(k)+.5)/28.;
  vec3 d=xyz(v+px*dir*(2.+rad*t*t))-p;
  float len=max(.0001,length(d));
  ao+=max(0.,(dot(n,d)-.0028)/len-.074)*(1.-smoothstep(.045,.34,len));
  dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 }
 // Luz difusa de superfícies próximas em espaço de tela. Canais GBA armazenam a contribuição.
 vec3 bounce=vec3(0.);
 float alcance=min(228.,1950./max(.25,-p.z));
 for(int k=0;k<24;k++){
  float t=(float(k)+.5)/24.;
  vec2 uv=v+px*dir*(3.+alcance*t*t);
  vec3 delta=xyz(uv)-p;
  float len=max(.0001,length(delta));
  float facing=max(0.,(dot(n,delta)-.008)/len);
  vec2 margem=min(uv,1.-uv);
  float w=facing*(1.-smoothstep(.16,1.27,len))*smoothstep(0.,.06,min(margem.x,margem.y));
  bounce+=texture2D(cena,uv).rgb*w;
  dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 }
 gl_FragColor=vec4(clamp(1.-ao*.104,.39,1.),min(vec3(1.),bounce*.15));
}`,{cena:{value:alvo.texture}});
const intensidadeAO={value:1};
const misturaAO=passe(`uniform sampler2D sombra,foto; uniform float intensidade;
void main(){
 vec3 energia=vec3(0.);float z=depthAt(v),oc=0.,peso=0.;
 for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){
  vec2 u=v+px*vec2(float(x),float(y));
  float w=exp(-abs(depthAt(u)-z)*65.-float(x*x+y*y)*.21);
  vec4 valor=texture2D(sombra,u);oc+=valor.r*w;energia+=valor.gba*w;peso+=w;
 }
 vec3 c=texture2D(foto,v).rgb;
 vec3 refletida=energia/peso;
 c+=min(vec3(.097),sqrt(max(c,vec3(0.)))*refletida*.51)*(1.-.54*c);
 float ganho=mix(1.,.31,smoothstep(.48,.86,min(c.r,min(c.g,c.b)))); gl_FragColor=vec4(c*(1.-ganho*intensidade*(1.-oc/peso)*vec3(.98,1.,.88)),1.);
}`,{sombra:{value:bruto.texture},foto:{value:alvo.texture},intensidade:intensidadeAO});
function aplicarAO(){
 tela.setRenderTarget(bruto);tela.render(contatoAO,ortho);
 tela.setRenderTarget(iluminado);tela.render(misturaAO,ortho);
 lente.uniforms.foto.value=iluminado.texture
}

