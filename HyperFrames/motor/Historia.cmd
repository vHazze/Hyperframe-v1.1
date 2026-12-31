@echo off
setlocal
cd /d "%~dp0"
set "nome=%~n1"
if not defined nome set "nome=vento"
"..\node_modules\node-win-x64\bin\node.exe" criar.cjs "%nome%" || goto falha
if /i "%~2"=="prever" goto previa
call "..\..\Abrir HyperFrames.cmd" render "motor/producao/%nome%" --browser-gpu --fps 30 --quality looks --workers 2 --output "saidas/%nome%.mp4"
if errorlevel 1 goto falha
exit /b 0
:previa
call "..\..\Abrir HyperFrames.cmd" preview "motor/producao/%nome%" --port 3211 --foreground
exit /b %errorlevel%
:falha
pause
exit /b 1
