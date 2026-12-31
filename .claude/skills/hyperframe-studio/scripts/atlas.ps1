param([switch]$Montar)
$ErrorActionPreference='Stop'
Push-Location "$PSScriptRoot\..\..\..\..\HyperFrames"
try {
 $node='.\node_modules\node-win-x64\bin\node.exe'
 if(!$Montar){
  & $node motor/criar.cjs croc-v2
  if($LASTEXITCODE){throw 'Falha na cena de referencia'}
  & $node motor/biblioteca-visual/atlas.cjs
  if($LASTEXITCODE){throw 'Falha no atlas'}
  $times=(0..35 | ForEach-Object {"$_.2"}) -join ','
  & '..\Abrir HyperFrames.cmd' snapshot motor/producao/atlas --at $times --no-end --output saidas/atlas --keep *> saidas/atlas.log
  if($LASTEXITCODE){throw 'Veja saidas/atlas.log'}
 }
 & $node motor/biblioteca-visual/guia.cjs
 if($LASTEXITCODE){throw 'Falha no guia'}
 & $node "$PSScriptRoot\folhas.cjs"
 if($LASTEXITCODE){throw 'Falha nas folhas'}
 Write-Output 'HyperFrames/saidas/biblia-elenco.html'
} finally {Pop-Location}
