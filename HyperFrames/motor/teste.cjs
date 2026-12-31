const assert=require('node:assert/strict'),ler=require('./motor/roteiro'),fs=require('fs');
process.chdir(__dirname);
for(const [nome,n] of [['vento',405],['exemplo',180]]){
 const r=ler(fs.readFileSync('historias/'+nome+'.txt','utf8'));
 assert.equal(r.frames,n);
 for(let f=0;f<n;f++)assert.equal(r.cenas.filter(c=>c.inicio<=f&&f<c.fim).length,1);
}
const valido='Teste\n1,5 | ze | jurar | fala | meio | normal | - | Olá';
assert.equal(ler(valido).frames,45);
for(const t of ['ze','jurar','fala','meio','normal','1,5','|'])assert.throws(()=>ler(valido.replace(t,'inválido')));
assert.throws(()=>ler(valido.replace('normal','emu')));
console.log('OK: 585 quadros, duração decimal e 8 casos inválidos');
