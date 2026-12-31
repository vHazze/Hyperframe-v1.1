@echo off
setlocal
cd /d "%~dp0HyperFrames" || exit /b 1
if not exist node_modules\node-win-x64\bin\node.exe (
  call npm.cmd ci || exit /b 1
)
if not exist bin mkdir bin
if not exist bin\ffmpeg.exe (
  powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; Copy-Item -LiteralPath (Get-Command ffmpeg.exe -CommandType Application -ErrorAction Stop).Source -Destination bin\ffmpeg.exe" || exit /b 1
)
set "node=node_modules\node-win-x64\bin\node.exe"
"%node%" preparar.mjs || exit /b 1
bin\ffmpeg.exe -version >nul || exit /b 1
"%node%" motor\teste.cjs || exit /b 1
"%node%" motor\teste-livre.cjs || exit /b 1
"%node%" motor\criar.cjs croc-v2 || exit /b 1
echo Hyperframe Studio pronto.
