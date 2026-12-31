// Usa a biblioteca local de github.com/paullabs/historias-em-codigo.
// Mesma mesa da cena original, somente ambiente e efeitos.
#include <iostream>
#include <som.hpp>
int main(int argc,char **argv){
 using namespace audio;
 if(argc!=3)return 1;
 int total=std::stoi(argv[2]);
 mistura(fs::path(argv[1]), total, {}, [&](Mesa& D){
  auto& x=D.X;
  x.amb(norm(vento(total/30.+.1,4,170,540)),0,total,-28);
  string tipo;int a,b,dupla;
  while(std::cin>>tipo>>a>>b>>dupla){
   auto q=[&](double t){return a+(b-a)*t;};
   if(tipo=="encontrar"){x(passa(1.8,.59,140,600),a,-25,-.3);x(pop(500,1300),q(.34),-14,.24);}
   if(tipo=="soprar") x(passa(1.42,.42,410,2010,1.1,14,1.25),q(.24),-16,.15);
   if(tipo=="subir"){x(zunido(1.72,320,1600,4),a,-20,.2);x(passa(1.68,.68,280,950),q(.29),-18,-.18);}
   if(tipo=="piscar"){x(pop(440,1120),q(dupla?.25:.5),-13,-.14);if(dupla)x(pop(500,1300),q(.75),-13,.14);}
   if(tipo=="iluminar"){
    x(passa(1.78,.74,125,880),a,-19,-.15);
    x(baque(.62,63,1),q(.38),-12);
    for(int j=0;j<12;j++)x(estalo(255+37*(j%4),780+(j*131)%550),q(.36+.037*j),-26,j%2?.51:-.51,-12);
   }
   if(tipo=="ler"){x(papel(.44,12,80),a,-22);x(madeira(420,.12),q(.42),-26);}
   if(tipo=="roncar"){
    x(norm(pf(branco(1.32,17),58,163)).cada([](double t){return sobe(t,.18)*sobe(1.32-t,.31)*(.64+.28*sen(t*6.1));}),q(.18),-18);
    x(boing(.64,92,7),q(.24),-15);x(boing(.59,75,5),q(.48),-16);
    x(grasnido(.49,83,8),q(.19),-16,-.13);
    x(grasnido(.58,69,11),q(.41),-16,.14);
   }
   if(tipo=="corar")x(pop(440,1170),q(.17),-21);
   if(tipo=="oferecer"){x(passa(.58,.26),a,-22);x(pop(520,1210),q(.32),-16,.3);}
   if(tipo=="morder"){
    x(passa(.38,.16),q(.21),-24);
    for(int i=0;i<11;i++){x(norm(pf(branco(.047,i+7),860,6200)).cada([](double t){return std::exp(-t/.009);}),q(.51)+i*(.58+.07*(i%4)),-14-i*.79,i%2?.12:-.12);}
    x(madeira(520,.2,4),q(.52),-13);x(madeira(310,.19,6),q(.63),-16);x(baque(.32,88,2),q(.52),-16);
   }
   if(tipo=="encarar")x(baque(.33,70,5),q(.065),-19);
   if(tipo=="pular"){x(passa(.46,.22),a,-17);x(baque(),b-3,-16);}
   if(tipo=="acenar")x(passa(.59,.28,260,1260),q(.25),-17);
  }
 });
}

