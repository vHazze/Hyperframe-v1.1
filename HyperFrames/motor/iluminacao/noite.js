const T=THREE;
// Filtragem PCF com penumbra proporcional à separação entre o bloqueador e o receptor.
const ch=T.ShaderChunk.shadowmap_pars_fragment;
const ini=ch.indexOf('vec2 texelSize',ch.indexOf('float getShadow(')),fim=ch.indexOf('#elif',ini);
if(ini>0&&fim>ini)T.ShaderChunk.shadowmap_pars_fragment=ch.slice(0,ini)+`
vec2 pixel=1.0/shadowMapSize;
vec2 rDir=vec2(1.,0.);
float gap=0.;float bloqueios=0.;
for(int k=0;k<10;k++){
float o=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+pixel*rDir*(1.+float(k))));
if(o<shadowCoord.z){gap+=shadowCoord.z-o;bloqueios+=1.;}
rDir=mat2(-.73737,.67549,-.67549,-.73737)*rDir;
}
float raio=1.6+12.*smoothstep(.001,.067,gap/max(1.,bloqueios));
shadow=0.;
for(int j=0;j<40;j++){
rDir=mat2(-.73737,.67549,-.67549,-.73737)*rDir;
shadow+=texture2DCompare(shadowMap,shadowCoord.xy+pixel*rDir*raio*sqrt((float(j)+.5)/40.),shadowCoord.z);
}
shadow/=40.;
`+ch.slice(fim);
const mundo=new T.Scene();
const camera=new T.PerspectiveCamera(43,9/16,.05,160);
const tela=new T.WebGLRenderer({canvas:document.querySelector('#campo'),antialias:true,preserveDrawingBuffer:true});
tela.setSize(1080,1920,false);
tela.shadowMap.enabled=true;
tela.shadowMap.type=T.PCFSoftShadowMap;
let seed=734;
function sorte(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}

