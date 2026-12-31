param(
 [Parameter(Mandatory,Position=0)][ValidatePattern('^[a-zA-Z0-9_-]+$')][string]$Nome,
 [Parameter(Mandatory,Position=1)][ValidateSet('previa','filme')][string]$Modo
)
$ErrorActionPreference='Stop'
Push-Location "$PSScriptRoot\..\..\..\..\HyperFrames"
try{
 $cronometro=[Diagnostics.Stopwatch]::StartNew()
 $log="saidas/$Nome-$Modo.log"
 $projeto="motor/producao/$Nome"
 $node='.\node_modules\node-win-x64\bin\node.exe'
 $ff='.\bin\ffmpeg.exe'
 if(!(Test-Path "motor/historias/$Nome.txt")){throw "Roteiro ausente: $Nome"}
 & $node motor/criar.cjs $Nome *> $log
 if($LASTEXITCODE){Get-Content $log -Tail 12;throw "Erro de roteiro. Veja $log"}
 $story=Get-Content "$projeto/storyboard.json" -Raw -Encoding UTF8 | ConvertFrom-Json
 if($story.avisos){$story.avisos|Select-Object -First 4}
 $n=[int]$story.frames
 if($n -lt 1){throw "Sem quadros. Veja $log"}
 if($Modo -eq 'previa'){
  $tempos=@($story.cenas|ForEach-Object {
   $q=[Math]::Floor($_.inicio+($_.fim-$_.inicio)*0.58)
   ($q/30.0).ToString('0.###',[System.Globalization.CultureInfo]::InvariantCulture)
  }|Select-Object -Unique)
  if($tempos.Count -gt 12){$tempos=@(0..11|ForEach-Object {$tempos[[int]($_*($tempos.Count-1)/11)]})}
  $dir="saidas/$Nome-previa"
  & '..\Abrir HyperFrames.cmd' snapshot $projeto --at ($tempos -join ',') --no-end --output $dir --keep *>> $log
  if($LASTEXITCODE){throw "Falha na previa. Veja $log"}
  $cols=[Math]::Min(4,$tempos.Count)
  $rows=[Math]::Ceiling($tempos.Count/$cols)
  $k=0
  foreach($t in $tempos){
   $imagem=Get-ChildItem $dir -Filter 'at-*s.png' | Where-Object {[double]($_.BaseName -replace '^at-|s$','') -eq [double]$t} | Select-Object -First 1
   if(!$imagem){throw "Quadro ausente em $t s. Veja $log"}
   Copy-Item -LiteralPath $imagem.FullName -Destination "$dir/f$k.png" -Force
   $k++
  }
  & $ff -y -v error -i "$dir/f%d.png" -vf "trim=end_frame=$k,scale=270:480,tile=$($cols)x$($rows)" -frames:v 1 -q:v 2 "$dir.jpg"
  if($LASTEXITCODE){throw "Falha no mosaico"}
  Write-Output "HyperFrames/$dir.jpg | $n frames | $([math]::Round($n/30,2)) s"
 }else{
  $mp4="saidas/$Nome.mp4"
  & '..\Abrir HyperFrames.cmd' render $projeto --browser-gpu --fps 30 --quality looks --workers 2 --output $mp4 *>> $log
  $tempo=$cronometro.Elapsed.TotalSeconds
  if($LASTEXITCODE){throw "Falha no render. Veja $log"}
  $dados=(& '.\node_modules\@ffprobe-installer\win32-x64\ffprobe.exe' -v error -show_entries stream=codec_type,width,height,r_frame_rate,nb_frames,duration -of json $mp4 | ConvertFrom-Json).streams
  $v=$dados|Where-Object codec_type -eq 'video'
  if($v.width -ne 1080 -or $v.height -ne 1920 -or $v.r_frame_rate -ne '30/1' -or [int]$v.nb_frames -ne $n -or !($dados|Where-Object codec_type -eq 'audio')){throw "Confira formato, quadros e audio em $mp4"}
  & $ff -v error -xerror -i $mp4 -f null NUL
  if($LASTEXITCODE){throw "Falha de decodificacao em $mp4"}
  Write-Output "HyperFrames/$mp4 | $n frames | $($v.duration) s | total $([math]::Round($tempo,2)) s"
 }
}finally{Pop-Location}
