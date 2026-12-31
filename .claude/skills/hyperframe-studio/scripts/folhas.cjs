const run=require('child_process').execFileSync;
const labels=['Frente','Três quartos','Perfil direito','Costas 3/4','Costas','Perfil esquerdo','Neutra','Alegria','Curiosidade','Surpresa','Vergonha','Raiva','Dúvida','Tristeza','Riso','Susto','Orgulho','Sono'];
for(const [n,nome] of ['caio','lia'].entries()){
 const filtros=labels.map((l,i)=>'['+i+':v]'+(i<6?'scale=300:534':'crop=1080:1080:0:420,scale=300:300')+',setsar=1,pad=306:ih+50:3:0:color=0xfaf6ee,drawtext=fontfile=motor/bibliotecas/ArchivoBlack-Regular.ttf:text='+ "'"+l+"'"+':x=(w-text_w)/2:y=h-36:fontsize=22:fontcolor=0x531b24[x'+i+']').join(';')+';'+labels.map((l,i)=>'[x'+i+']').join('')+'xstack=inputs=18:layout='+labels.map((l,i)=>i%6*306+'_'+[0,584,934][Math.floor(i/6)]).join('|')+',pad=iw:ih+80:0:80:color=0x4a121c,drawtext=fontfile=motor/bibliotecas/ArchivoBlack-Regular.ttf:text='+ "'"+nome.toUpperCase()+'     /     ESTUDO DE PERSONAGEM'+ "'"+':x=24:y=23:fontsize=32:fontcolor=white[out]';
 const ff=(...a)=>run('bin/ffmpeg.exe',['-v','error','-y',...a,'-frames:v','1','-q:v','2',saida],{stdio:'inherit'});
 let saida='saidas/estudo-'+nome+'.jpg';
 ff(...labels.flatMap((_,i)=>['-i','saidas/atlas/at-'+(n*18+i+.2)+'s.png']),'-filter_complex',filtros,'-map','[out]');
 const entrada=saida;saida='saidas/revisao-'+nome+'.jpg';ff('-i',entrada,'-vf','scale=918:-2')
}
