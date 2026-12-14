# Map project root to a short drive letter (Windows MAX_PATH workaround for CMake/Ninja)
$ErrorActionPreference = 'Stop'

$drive = 'H:'
$target = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path

$existing = subst | Select-String "^$drive"
if ($existing) {
    Write-Host "Removing existing mapping: $existing"
    subst $drive /d | Out-Null
}

subst $drive $target
Write-Host ""
Write-Host "Mapped ${drive} -> $target"
Write-Host ""
Write-Host "Build from the short path:"
Write-Host "  ${drive}\"
Write-Host "  npm run android:prod:release:win"
Write-Host ""
Write-Host "To remove mapping later: subst $drive /d"
