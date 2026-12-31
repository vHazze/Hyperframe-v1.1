@echo off
setlocal
cd /d "%~dp0HyperFrames"
set "PATH=%CD%\node_modules\node-win-x64\bin;%CD%\node_modules\@ffprobe-installer\win32-x64;%CD%\bin;%PATH%"
set "HYPERFRAMES_FFMPEG_PATH=%CD%\bin\ffmpeg.exe"
set "HYPERFRAMES_FFPROBE_PATH=%CD%\node_modules\@ffprobe-installer\win32-x64\ffprobe.exe"
set "HYPERFRAMES_NO_TELEMETRY=1"
set "PUPPETEER_CACHE_DIR=%CD%\.browser"
set "PRODUCER_HEADLESS_SHELL_PATH=%CD%\bin\chrome-headless-shell-win64\chrome-headless-shell.exe"
set "cli=node_modules\hyperframes\bin\hyperframes.mjs"
if "%~1"=="" goto studio
node "%cli%" %*
exit /b %errorlevel%
:studio
node "%cli%" preview teste-9s --port 3199 --foreground
if errorlevel 1 pause
