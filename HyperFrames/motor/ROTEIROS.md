# Texto livre e storyboard no HyperFrames

A partir da pasta HyperFrames/motor, crie historias/minha_cena.txt em UTF-8. Use letras sem acento, números, hífen ou sublinhado no nome do arquivo. Escreva diretamente o que o narrador deve dizer, sem título. Exemplo:

    No terraço, Caio encontrou uma estrelinha perdida.
    Ele soprou bem forte.
    A estrelinha subiu, subiu...
    Piscou duas vezes.
    E acendeu a cidade inteira!

Arraste o TXT de historias para Historia.cmd ou use o PowerShell dentro da pasta motor.

    .\Historia.cmd minha_cena prever
    .\Historia.cmd minha_cena

A prévia abre na porta 3211. A renderização grava ../saidas/minha_cena.mp4. Para preservar uma versão anterior, use outro nome. O compilador escreve o plano com os tempos em producao/minha_cena/storyboard.json e a mixagem em som.wav. Arquivos gerados são substituídos. Para verificar apenas a interpretação, as vozes e os arquivos da cena, execute node criar.cjs minha_cena. Os roteiros antigos com separadores | continuam usando o motor da fazenda.

## Como dirigir

O leitor separa as frases por pontuação ou quebra de linha. Uma ação por frase dá mais controle. Para fixar indicações visuais que não devem ser lidas, coloque-as entre colchetes no começo da linha.

    [ator=Lia;local=parque;acao=acenar;plano=medio;segundos=3] Lia se despediu.
    [ator=Bento;acao=pular;plano=geral] Bento pulou de alegria!

- Locais disponíveis incluem terraco, parque e biblioteca.
- Ações disponíveis incluem encontrar, soprar, subir, piscar, iluminar, acenar, pular, olhar e sorrir. Subir e piscar animam a estrela. Iluminar acende as janelas. A estrela aparece quando o roteiro menciona estrela, estrelinha, astro ou luzinha.
- Planos disponíveis incluem entrada, geral, rosto, medio, vertical, detalhe e panorama.
- O tempo informado é um mínimo para preservar a fala. As legendas usam estimativa pela duração de cada frase. Linhas iniciadas por # são comentários.
- Para criar uma variação do protagonista, apresente o personagem com nome e figurino na primeira frase. Exemplo em historias/parque.txt.

## Ficha opcional

Para definir a voz e o figurino sem narrar a descrição, salve historias/minha_cena.json ao lado do TXT. Exemplo:

    {
      "voz": "Daniel",
      "local": "parque",
      "elenco": {
        "Lia": {"cor":"azul","cabelo":"ruivo","longo":true,"bone":false},
        "Bento": {"cor":"verde","oculos":true}
      }
    }

Por padrão, os roteiros livres usam efeitos sem narração nem música. Para recuperar o modo de voz local, defina "narracao": true no JSON. A integração com o Google ainda não está instalada. A paleta, os traços dos olhos, o sorriso, o símbolo do boné e medidas da roupa são lidos da folha SVG em biblia-visual.html. O desenho do boné, da roupa, do rosto e da estrela foi adaptado em geometria 3D. Substituir o HTML por uma imagem arbitrária não cria novos modelos.

## Limites e testes

A interpretação usa regras em motor/leitura.cjs. Ações sem correspondência recebem um gesto padrão e um aviso no storyboard. A câmera acompanha um humano por vez e a estrela. Para novo cenário, espécie ou interação, amplie os módulos correspondentes. Sem voz, a duração depende da extensão do texto ou de uma lista de durações em quadros no JSON (veja historias/luz.json). Nada é cortado automaticamente aos 15 segundos.

Os testes de leitura estão em teste-livre.cjs e teste.cjs. Execute ambos com Node.js na pasta motor.


## Revisão do personagem

Execute .\Historia.cmd luz para renderizar a versão com efeitos. Execute node biblioteca-visual/folha.cjs depois da compilação de croc para preparar a composição de conferência em producao/angulos. A folha original é frontal. Perfil e costas são aproximações da mesma malha. O importador é específico para os grupos e caminhos dessa folha SVG.

Os efeitos usam a biblioteca Histórias em Código de [LABS](https://github.com/paullabs/historias-em-codigo), instalada em ferramentas. Consulte a licença em efeitos/LICENSE-paullabs.txt. Para recompilar no terminal com g++ no PATH, a partir da pasta motor, use

    g++ -std=c++20 -O2 -static -I../../ferramentas/historias-em-codigo/skills/historias-em-codigo/cpp efeitos/cenas.cpp -o efeitos/cenas.exe

O som de efeitos fica separado em producao/luz/som.wav e pode receber a futura faixa de voz na montagem.

## Expressões compartilhadas

Use [ator=Caio;local=biblioteca;acao=corar;expressao=vergonha;plano=rosto] Que vergonha!

A biblioteca de rostos em expressoes/faces.json vale para todos os personagens do modo livre. Os identificadores são neutra, alegria, curiosidade, surpresa, vergonha, bravo, duvida, tristeza, riso, susto, orgulho e sono. Os riscos só aparecem em vergonha. A referência SVG original permanece intacta.

Para ver o exemplo execute .\Historia.cmd croc. As ações adicionais são ler, roncar, corar, oferecer, morder e encarar. O biscoito é específico do cenário biblioteca. O filme não inclui voz ou música.

A bíblia interativa fica em ../saidas/biblia-elenco.html. Para atualizar as imagens, compile croc e execute node biblioteca-visual/atlas.cjs. Capture a composição atlas com o HyperFrames nos tempos de 0.2 a 35.2 segundos em passos de um segundo, na pasta ../saidas/atlas. Execute node biblioteca-visual/guia.cjs para incorporar as imagens à página.
