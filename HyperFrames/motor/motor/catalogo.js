// Primeiro e último quadro do gesto na biblioteca V11. A duração vem do roteiro.
const catalogo={
 ze:{apresentar:[0,28],jurar:[28,55],mostrar:[55,81],protestar:[81,99],baixar:[99,132],repouso:[0,13],surpresa:[10,35]},
 vizinhos:{rir:[140,201],parar:[194,224]},emu:{espiar:[181,220],inclinar:[220,246],posar:[246,269]},
};
catalogo.azul=catalogo.verde=catalogo.vizinhos;
const expressoes=['auto','feliz','riso','susto','bravo','fala','duvida'];
const chapeus=['normal','sem','voar','emu','preto'];
if(typeof module!=='undefined')module.exports={catalogo,expressoes,chapeus};
