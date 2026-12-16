# Runs the baseline gates (G1, G2, G3, G5) and size measurements on a test PC.
# Run from the unpacked bundle:  .\harness\run.ps1 [-Webcam "<camera name>"]
# Changes no system or security setting. It takes over the screen, plays beeps
# and records the microphone.
param(
    [string]$Webcam = "",
    [int]$LongSeconds = 300,
    [int]$ShortSeconds = 60
)
$ErrorActionPreference = "Stop"
$bundle = Split-Path $PSScriptRoot -Parent
$bin = Join-Path $bundle "bin"
$out = Join-Path $bundle ("results\" + (Get-Date -Format "yyyyMMdd-HHmmss"))
$helper = Join-Path $bin "wgc-capture.exe"

# --- preflight -------------------------------------------------------------
foreach ($tool in "node", "ffmpeg", "ffprobe") {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) { throw "$tool is not on PATH" }
}
if ([int]((node --version) -replace "^v(\d+).*", '$1') -lt 22) { throw "Node 22 or newer is required" }
foreach ($line in Get-Content (Join-Path $bundle "SHA256SUMS")) {
    $hash, $name = $line -split "\s+", 2
    if ((Get-FileHash (Join-Path $bin $name)).Hash -ne $hash) { throw "Hash mismatch: $name" }
}
$sac = (Get-ItemProperty "HKLM:\SYSTEM\CurrentControlSet\Control\CI\Policy" -ErrorAction SilentlyContinue).VerifiedAndReputablePolicyState
if ($sac -eq 1 -and (Get-AuthenticodeSignature $helper).Status -ne "Valid") {
    throw "Smart App Control is on and the helper is unsigned, so it would be blocked. Use another test PC."
}

New-Item -ItemType Directory -Force $out | Out-Null
$env:LF_HELPER = $helper
$env:LF_OUT = $out
[ordered]@{
    date     = (Get-Date -Format o)
    os       = Get-CimInstance Win32_OperatingSystem | Select-Object Caption, BuildNumber, TotalVisibleMemorySize
    cpu      = (Get-CimInstance Win32_Processor).Name
    gpu      = Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion, CurrentHorizontalResolution, CurrentVerticalResolution
    devices  = Get-PnpDevice -Class AudioEndpoint, Camera -Status OK -ErrorAction SilentlyContinue | Select-Object Class, FriendlyName
    smartAppControl = $sac
    power    = (powercfg /getactivescheme)
} | ConvertTo-Json -Depth 4 | Set-Content "$out\environment.json" -Encoding utf8

function Add-Result($gate, $name, $data) {
    "{""gate"":""$gate"",""test"":""$name"",""result"":$data}" | Add-Content "$out\summary.jsonl" -Encoding utf8
    Write-Host "$gate $name $data"
}

# --- G1: upstream unit tests ----------------------------------------------
Push-Location $out
foreach ($test in Get-ChildItem $bin -Filter *_test.exe) {
    try {
        $ErrorActionPreference = "Continue"
        & $test.FullName *> "$out\$($test.BaseName).log"
        Add-Result "G1" $test.BaseName "{""exit"":$LASTEXITCODE}"
    } catch {
        Add-Result "G1" $test.BaseName "{""exit"":null,""error"":""did not start""}"
    } finally { $ErrorActionPreference = "Stop" }
}
Pop-Location

# --- recordings ------------------------------------------------------------
function Invoke-Take($gate, $label, $scene, $seconds, [string[]]$flags, [string]$tone = "") {
    $ErrorActionPreference = "Continue"
    $rec = @(node "$PSScriptRoot\record.mjs" $label $scene $seconds @flags)[0]
    Add-Result $gate "$label-record" $(if ($rec) { $rec } else { "null" })
    $mp4 = "$out\$label.mp4"
    if (-not (Test-Path $mp4)) { Add-Result $gate "$label-file" "null"; return }
    $analysis = if ($tone) { node "$PSScriptRoot\analyze.mjs" $mp4 $tone } else { node "$PSScriptRoot\analyze.mjs" $mp4 }
    Add-Result $gate "$label-analyze" $(if ($analysis) { $analysis } else { "null" })
    $play = node "$PSScriptRoot\playcheck.mjs" $mp4
    Add-Result $gate "$label-play" $(if ($play) { $play } else { "null" })
}

Invoke-Take "G2" "display" "docs" 15 @()
Invoke-Take "G2" "window" "slides" 15 @("--window")
# System tone is 1000 Hz. The mic take hears a 1500 Hz tone through the speakers.
Invoke-Take "G3" "system" "docs" 20 @("--system", "--tone=1000") "1000"
Invoke-Take "G3" "mic" "docs" 20 @("--mic", "--tone=1500") "1500"
Invoke-Take "G3" "mixed" "slides" 20 @("--system", "--mic", "--tone=1000") "1000"
Invoke-Take "G5" "kill" "code" 40 @("--system", "--tone=1000", "--kill-at=20") "1000"
Invoke-Take "G5" "stdin-eof" "code" 40 @("--system", "--tone=1000", "--eof-at=20") "1000"

Invoke-Take "size" "size-docs" "docs" $LongSeconds @("--system")
Invoke-Take "size" "size-motion" "motion" $LongSeconds @("--system")
foreach ($scene in "code", "slides", "scroll") { Invoke-Take "size" "size-$scene" $scene $ShortSeconds @("--system") }
Invoke-Take "size" "size-docs-software" "docs" $ShortSeconds @("--system", "--software")
if ($Webcam) {
    Invoke-Take "size" "size-webcam" "slides" $ShortSeconds @("--system", "--mic", "--webcam-name=$Webcam")
}

Write-Host "`nDone. Results: $out"
Write-Host "Still manual: listen to the G3 files, play and seek in Windows Media Player and VLC, check 10 pt text at 100% zoom."
