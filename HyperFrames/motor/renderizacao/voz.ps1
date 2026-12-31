param([string]$Pasta,[string]$Voz='Maria')
$ErrorActionPreference='Stop'
if ($Voz -notin @('Maria','Daniel')) {throw 'Voz pt-BR desconhecida'}
$v=New-Object -ComObject SAPI.SpVoice
$t=New-Object -ComObject SAPI.SpObjectToken
$t.SetId("HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Speech_OneCore\Voices\Tokens\MSTTS_V110_ptBR_${Voz}M")
$v.Voice=$t
$v.Rate=1
Write-Output $v.Voice.GetDescription()
$i=0
foreach ($texto in (Get-Content -LiteralPath "$Pasta\falas.json" -Encoding UTF8 -Raw | ConvertFrom-Json)){
 $f=New-Object -ComObject SAPI.SpFileStream
 $f.Format.Type=22
 $f.Open("$Pasta\voz$i.wav",3,$false)
 try {$v.AudioOutputStream=$f; $null=$v.Speak([string]$texto,16)} finally {$f.Close()}
 $i++
}


