const mascara=new T.WebGLRenderTarget(1080,1920,{samples:4});
mascara.depthTexture=new T.DepthTexture(1080,1920);
const mate=new T.MeshBasicMaterial({color:0xffffff});
const alvo=new T.WebGLRenderTarget(1080,1920,{samples:4});
alvo.depthTexture=new T.DepthTexture(1080,1920);
const pos=new T.Scene(), ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
const lente=new T.ShaderMaterial({
 uniforms:{zAtor:{value:mascara.depthTexture},tintaAtiva:{value:1},mascara:{value:mascara.texture},foto:{value:alvo.texture},prof:{value:alvo.depthTexture},foco:{value:5}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 v;
 uniform sampler2D zAtor,mascara,foto,prof;uniform float foco,tintaAtiva;
 float dist(vec2 uv){return 8./(160.-texture2D(prof,uv).r*159.95);}
 void main(){
 float d=dist(v);
 float r=clamp(17.*abs(1.-foco/d)-1.1,0.,16.);
 vec3 cor=texture2D(foto,v).rgb;float peso=1.;
 if(d>98.)r=5.;else r*=1.-.49*smoothstep(21.,32.,d); if(r>.45){
 vec2 a=vec2(1.,0.);
 for(int i=0;i<48;i++){
 a=mat2(-.73737,.67549,-.67549,-.73737)*a;
 vec2 uv=v+r*a*sqrt((float(i)+.5)/48.)/vec2(1080.,1920.);
 float w=smoothstep(-1.,0.,dist(uv)-d);
 cor+=w*texture2D(foto,uv).rgb;peso+=w;
 }}
 cor/=peso;
 float centro=texture2D(mascara,v).r;
 float fora=0.;float zPerto=texture2D(zAtor,v).r;
 for(int k=0;k<8;k++){
 float a=float(k)*.785398;
 zPerto=min(zPerto,texture2D(zAtor,v+vec2(cos(a),sin(a))*2.35/vec2(1080.,1920.)).r);fora=max(fora,abs(centro-texture2D(mascara,v+vec2(cos(a),sin(a))*2.35/vec2(1080.,1920.)).r));
 }
 if(8./(160.-zPerto*159.95)>d+.065)fora=0.;cor=mix(cor,vec3(.028,.017,.031),tintaAtiva*fora*(1.-smoothstep(1.,10.,r))*.97);
 cor=clamp((cor-.18)*1.06+.18,0.,1.);
 gl_FragColor=vec4(cor,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.026;
 }`
});
pos.add(new T.Mesh(new T.PlaneGeometry(2,2),lente));
function expor(f,qCorte){
 lente.uniforms.foco.value=f;lente.uniforms.tintaAtiva.value=1-suave(129,133,qCorte)*(1-suave(139,143,qCorte));
 {
 tela.shadowMap.autoUpdate=false;
 camera.layers.set(1);mundo.overrideMaterial=mate;tela.setRenderTarget(mascara);tela.render(mundo,camera);
 mundo.overrideMaterial=null;camera.layers.set(0);tela.shadowMap.autoUpdate=true
 }
 tela.setRenderTarget(alvo);tela.render(mundo,camera);aplicarAO();tela.setRenderTarget(null);tela.render(pos,ortho)
}





