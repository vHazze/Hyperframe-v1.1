# Roteiros

Escreva em UTF-8, sem título. Uma ação por frase. As frases viram legendas. Prefira identificadores simples como caio01.

```text
[ator=Caio;local=biblioteca;acao=ler;expressao=neutra;plano=medio] Silêncio absoluto.
[ator=Lia;acao=corar;expressao=vergonha;plano=rosto] Ops!
```

Para fixar o tempo, use no JSON homônimo `{"quadros":[72,54],"narracao":false}`. Uma duração inteira em quadros por frase. Até 450 quadros para um pedido de 15 s.

- Locais disponíveis em texto livre incluem biblioteca, terraco e parque. Apenas um humano aparece por plano. A estrela acompanha as ações específicas. Para os nomes aceitos veja o início de motor/leitura.cjs e expressoes/faces.json.
- Na biblioteca, oferecer e morder usam o biscoito. Ações novas precisam de implementação visual. Veja arte.md se necessário.
- O formato com | seleciona o motor antigo da fazenda. Preserve esse formato ao reproduzir os vídeos antigos. Para ele use diretamente HyperFrames/motor/Historia.cmd com o nome do roteiro.
