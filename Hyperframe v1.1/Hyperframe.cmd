@echo off
setlocal
cd /d "%~dp0"
if not exist node_modules\hyperframes\bin\hyperframes.mjs (
  call npm.cmd ci || exit /b 1
)
set "PATH=%CD%\node_modules\node-win-x64\bin;%CD%\node_modules\@ffprobe-installer\win32-x64;%PATH%"
set "HYPERFRAMES_NO_TELEMETRY=1"
set "HYPERFRAMES_FFPROBE_PATH=%CD%\node_modules\@ffprobe-installer\win32-x64\ffprobe.exe"
if exist "bin\ffmpeg.exe" set "HYPERFRAMES_FFMPEG_PATH=%CD%\bin\ffmpeg.exe"
if exist "bin\chrome-headless-shell-win64\chrome-headless-shell.exe" set "PRODUCER_HEADLESS_SHELL_PATH=%CD%\bin\chrome-headless-shell-win64\chrome-headless-shell.exe"
if /i "%~1"=="render" goto render
node node_modules\hyperframes\bin\hyperframes.mjs preview cena --port 3210 --foreground
exit /b %errorlevel%
:render
node node_modules\hyperframes\bin\hyperframes.mjs render cena --browser-gpu --fps 30 --quality looks --workers 2 --output novo.mp4
exit /b %errorlevel%
