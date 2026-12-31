@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "cli=%USERPROFILE%\.local\bin\claude.exe"
if not exist "%cli%" goto falta
if not exist ".claude\skills\hyperframe-studio\SKILL.md" goto falta
if not exist "HyperFrames\motor\criar.cjs" goto falta
echo Projeto: %CD%
echo No Claude Code, use /hyperframe-studio seguido do seu pedido.
if /i "%~1"=="--check" (
  "%cli%" --version
  exit /b
)
"%cli%"
if errorlevel 1 pause
exit /b
:falta
echo Verifique a instalacao do Claude Code, a skill e o motor local.
pause
exit /b 1
