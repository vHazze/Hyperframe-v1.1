# Hyperframe v1.1 — O fazendeiro e o emu

Versão final da cena V11. Abra **Fazendeiro.mp4** para assistir ao vídeo de 9 segundos em 1080 × 1920, 30 fps, com áudio.

## Executar no Windows x64

Instale Node.js 22 com npm e FFmpeg no PATH. Abra o PowerShell nesta pasta. O primeiro uso instala as dependências com npm ci e pode precisar baixar o navegador.

- Prévia na porta 3210 — .\Hyperframe.cmd
- Renderização para novo.mp4 — .\Hyperframe.cmd render
- Teste das articulações — node cena/verificar.cjs

Para usar executáveis locais, coloque o FFmpeg em bin/ffmpeg.exe e o Chrome Headless Shell completo em bin/chrome-headless-shell-win64/. Esses binários ficam fora do Git.

A composição está em cena/index.html. Os gestos ficam em bracos.js, curvatura.js, interpretacao.js e movimento.js. O áudio está em mix.wav.

A versão 1.1 identifica esta entrega. O motor usado é HyperFrames 0.10.82, com Three.js 0.160.0, GSAP 3.15.0 e a fonte Archivo Black. Consulte as licenças incluídas na pasta cena e os [termos do GSAP](https://gsap.com/standard-license/).
