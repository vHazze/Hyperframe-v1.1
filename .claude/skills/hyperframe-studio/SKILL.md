---
name: hyperframe-studio
description: Cria e revisa animações 3D verticais de roteiros ou storyboards no motor HyperFrames deste projeto, com Caio, Lia e efeitos sonoros locais.
---

Trabalhe na raiz deste repositório (onde está CLAUDE.md). Use o pedido recebido e preserve histórias anteriores. No Windows x64, se faltarem dependências, consulte README.md e execute .\Preparar.cmd antes da prévia. Em ambientes incompatíveis, entregue o roteiro e indique o requisito pendente. Não troque de motor.

1. Para nova história, consulte [roteiro](references/roteiro.md). Para mudanças de desenho, cenário ou gesto, consulte [arte](references/arte.md). Leia apenas o módulo necessário. Evite despejar HTML com imagens, código gerado ou logs no chat.
2. Salve em `HyperFrames/motor/historias/NOME.txt` e, se necessário, `NOME.json`. Escolha nome novo para variações. Por padrão, use efeitos sem música e sem voz.
3. Em PowerShell execute `& .\.claude\skills\hyperframe-studio\scripts\studio.ps1 NOME previa`. Veja o JPG indicado. Revise avisos, enquadramento, mãos, direção do olhar e objetos. Corrija antes de renderizar.
4. Execute o mesmo comando com `filme` no lugar de `previa`. Revise o MP4 e entregue link, duração, tempo medido e limitações. Meta local de até 2 min para 15 s, em 1080 × 1920 a 30 fps.

Para reproduzir um roteiro existente, use o nome sem extensão. Para diagnóstico, consulte o final do log indicado pelo script.

