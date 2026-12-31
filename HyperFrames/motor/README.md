# Motor de histórias — fazenda V11

Use dentro da instalação local de HyperFrames no Windows. O motor compartilha o Node, FFmpeg, navegador, HyperFrames e o lançador Abrir HyperFrames.cmd do projeto. A pasta v11-9s permanece independente.

## Texto livre com narração em português
Veja [Roteiros e storyboard](ROTEIROS.md) para o modo de texto livre com novos personagens e cenários. Teste com .\Historia.cmd estrela.

## Crie sua história na fazenda

1. Duplique historias/exemplo.txt na mesma pasta. Use um nome simples, como visita.txt, com letras sem acentos, números, hífen ou sublinhado.
2. Escreva o título na primeira linha e uma ação por linha. Salve em UTF-8. Linhas iniciadas com # são comentários.
3. Arraste visita.txt sobre Historia.cmd. Também é possível executar os comandos abaixo no PowerShell a partir da pasta motor.

    .\Historia.cmd visita prever
    .\Historia.cmd visita

O primeiro abre a prévia na porta 3211. O segundo gera ../saidas/visita.mp4. Use um nome novo para preservar um vídeo anterior. Sem argumento, o lançador usa vento. A pasta producao é gerada novamente a cada compilação.

## Formato das cenas

    segundos | elenco | gesto | expressão | câmera | chapéu | reação | legenda
    1,5 | ze | jurar | fala | meio | normal | ! | Eu prometo!
    2 | emu | inclinar | auto | revelar | normal | ? | Será mesmo?

Separe os oito campos com |. Use - para omitir reação ou legenda. A duração é arredondada para o quadro mais próximo a 30 fps. Para duas linhas de legenda, use espaço, barra e espaço. Limite de 32 caracteres por linha e 10 por reação.

| Elenco | Gestos |
| --- | --- |
| ze | repouso, surpresa, apresentar, jurar, mostrar, protestar, baixar |
| azul, verde ou vizinhos | rir, parar |
| emu | espiar, inclinar, posar |

- Expressões humanas incluem auto, fala, feliz, riso, susto, bravo e duvida. No emu, use auto ou fala para mover o bico.
- Câmeras para o fazendeiro em sequência contínua incluem chegada, meio, sorriso, rajada e procura. Use dupla para vizinhos, revelar, retrato e detalhe para o emu, ou geral para enquadrar o conjunto. A ordem dos planos define os cortes.
- Chapéu normal preserva o figurino original. Use voar e depois sem para Zé, emu e preto para o emu. Cada ação informa seu próprio estado.
- Para incluir uma gravação, salve um WAV com o mesmo nome do roteiro na pasta historias. O áudio é cortado ou completado com silêncio até o fim. Sem WAV, o motor usa o arquivo de mixagem .filtro local quando existir, ou os efeitos da V11. Não há síntese automática de fala.

## Ampliar a biblioteca

O catálogo de gestos em motor/catalogo.js remapeia os quadros de animação da V11 para o tempo de cada ação. motor/roteiro.js valida o texto e motor/direcao.js monta a cena a partir do tempo absoluto. Os modelos, articulações, expressões, câmeras, cenário, iluminação e objetos têm pastas próprias. Registre arquivos novos na lista de criar.cjs. Para testar a leitura dos roteiros, execute node teste.cjs.

Os recursos gráficos usam Three.js, GSAP e Archivo Black. Veja bibliotecas e https://gsap.com/standard-license/.

