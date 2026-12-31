// Posição inicial e final, alturas de mira e deslocamento da mira em X.
// Coordenadas relativas ao centro do elenco.
const planos={
 chegada:[[-4.82,1.15,6.19],[-1.46,1.49,5.07],1.08,1.15,-.215,0],
 meio:[[-1.46,1.49,5.07],[.32,1.62,4.85],1.15,1.2,0,0],
 sorriso:[[.32,1.62,4.85],[1.8,1.75,4.44],1.2,1.29,0,0],
 rajada:[[1.8,1.75,4.44],[2.53,1.49,5.56],1.29,1.32,0,0],
 procura:[[2.53,1.49,5.56],[3.04,1.8,5.33],1.32,1.17,0,0],
 dupla:[[-2.25,1.85,8.5],[.56,1.36,7.72],1.05,1.05,0,0],
 revelar:[[-1.25,1.1,4.85],[.12,1.38,3.64],.95,1.05,-.16,-.15],
 retrato:[[.12,1.38,3.64],[.84,1.6,2.19],1.05,1.49,-.15,-.54],
 detalhe:[[.84,1.6,2.19],[.49,1.55,2.17],1.49,1.49,-.54,-.51],
 geral:[[0,1.6,7],[1,1.55,6],1.1,1.1,0,0]
};
if(typeof module!=='undefined')module.exports=planos;
function enquadrar(c,u,s,centro){
 const [a,b,y,h,x,z]=planos[c.plano],t=.65*u+.35*suave(0,1,u);
 camera.position.lerpVectors(V(...a),V(...b),t).add(centro);
 const mira=centro.clone().add(V(x+(z-x)*t,y+(h-y)*t,0));
 camera.lookAt(mira);camera.rotateZ(.017*sin(s*2.65));
 const foco=c.elenco==='emu'?cabeca.getWorldPosition(V()):mira;
 return camera.position.distanceTo(foco)-(c.elenco==='emu'?.055:.23)-(c.plano==='chegada'?2.03*(1-suave(0,.34,u)):0)
}

