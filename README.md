# Hyperframe Studio 2.0

Motor de histórias 3D verticais para Windows x64. A pasta [Hyperframe v1.1](Hyperframe%20v1.1) preserva a versão original da fazenda. Abra **a raiz do repositório** no Claude Code para carregar a [skill do projeto](.claude/skills/hyperframe-studio/SKILL.md).

[Filme de exemplo](HyperFrames/saidas/croc-v2.mp4) · [Bíblia interativa para abrir localmente](HyperFrames/saidas/biblia-elenco.html) · [Caio](HyperFrames/saidas/estudo-caio.jpg) · [Lia](HyperFrames/saidas/estudo-lia.jpg)

![Mudanças de figurino e proporções](HyperFrames/saidas/comparacao-traco.jpg)

## Primeiro uso

Use Windows x64, Node.js 22 com npm e FFmpeg completo no PATH. Na raiz, rode no PowerShell

    .\Preparar.cmd

O preparo usa internet para instalar as dependências do package-lock e obter o Chrome Headless Shell, copia o FFmpeg local e testa o motor com o roteiro croc-v2. A primeira instalação pode demorar. Para usar o Claude Code instalado em %USERPROFILE%\.local\bin, abra “Abrir Claude Hyperframe.cmd” ou inicie o Claude Code nesta pasta.

    /hyperframe-studio Crie uma história de 12 segundos com Caio e Lia na biblioteca. Use efeitos sem voz nem música.

Se o comando não aparecer, peça ao Claude para ler CLAUDE.md e .claude/skills/hyperframe-studio/SKILL.md. Uma conversa com acesso apenas ao GitHub pode consultar os arquivos. Para renderizar é preciso executar o projeto no Windows.

## Testar sem Claude

    .\.claude\skills\hyperframe-studio\scripts\studio.ps1 croc-v2 previa
    .\.claude\skills\hyperframe-studio\scripts\studio.ps1 croc-v2 filme

Os resultados vão para HyperFrames/saidas. O segundo comando substitui o MP4 de exemplo. A cena tem 440 quadros a 30 fps, 1080 × 1920. O tempo varia por equipamento. Para gerar novos filmes use um nome diferente em [historias](HyperFrames/motor/historias). Veja o [guia de roteiro](HyperFrames/motor/ROTEIROS.md). O modo livre trabalha com um humano por plano e ações cadastradas. Para renovar a bíblia, execute .\.claude\skills\hyperframe-studio\scripts\atlas.ps1.

## Créditos

O motor usa HyperFrames da HeyGen, Three.js, GSAP e Archivo Black. A geração de efeitos inclui cenas.cpp, o executável Windows e os cabeçalhos necessários de [Histórias em Código, de LABS](https://github.com/paullabs/historias-em-codigo). Respeite a [licença de LABS](HyperFrames/motor/efeitos/LICENSE-paullabs.txt), inclusive a proibição de revenda do material. As bibliotecas e fontes mantêm suas próprias licenças.
