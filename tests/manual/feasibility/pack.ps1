# Builds the test bundle from a local OpenScreen build (see IMPLEMENTATION_PLAN.md).
# Output is git-ignored; third-party binaries are never committed.
$ErrorActionPreference = "Stop"
$repo = (Resolve-Path "$PSScriptRoot\..\..\..").Path
$source = "$repo\.tmp\feasibility\openscreen"
$build = "$source\electron\native\wgc-capture\build"
$bundle = "$repo\.tmp\feasibility\bundle"
if (Test-Path "$bundle\results") { throw "$bundle holds results. Move them before repacking." }
if (Test-Path $bundle) { Remove-Item $bundle -Recurse -Force }
New-Item -ItemType Directory -Force "$bundle\bin", "$bundle\harness" | Out-Null

# cursor-sampler.exe is not used by any gate.
Get-ChildItem $build -Filter *.exe | Where-Object Name -ne "cursor-sampler.exe" | Copy-Item -Destination "$bundle\bin"
Copy-Item "$source\LICENSE", "$source\THIRD-PARTY-NOTICES.md" $bundle
Copy-Item "$PSScriptRoot\*" "$bundle\harness" -Exclude pack.ps1
Get-ChildItem "$bundle\bin" | ForEach-Object { "{0}  {1}" -f (Get-FileHash $_.FullName).Hash.ToLower(), $_.Name } |
    Set-Content "$bundle\SHA256SUMS" -Encoding ascii
Compress-Archive "$bundle\*" "$repo\.tmp\feasibility\layahflow-feasibility.zip" -Force
Get-FileHash "$repo\.tmp\feasibility\layahflow-feasibility.zip" | Format-List Hash, Path
