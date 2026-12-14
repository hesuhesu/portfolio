# Enable Win32 long paths (required for RN New Arch CMake on Windows with deep project paths)
# Ninja 1.12+ uses this for paths > 260 chars. Requires Administrator + reboot.
$ErrorActionPreference = 'Stop'

$key = 'HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem'
$name = 'LongPathsEnabled'

$current = (Get-ItemProperty -Path $key -Name $name -ErrorAction SilentlyContinue).LongPathsEnabled

if ($current -eq 1) {
    Write-Host "LongPathsEnabled is already ON."
    exit 0
}

Write-Host "LongPathsEnabled is currently: $current"
Write-Host "Enabling Win32 long paths (Administrator required)..."

try {
    Set-ItemProperty -Path $key -Name $name -Value 1 -Type DWord
    Write-Host ""
    Write-Host "Done. Reboot Windows, then run:"
    Write-Host "  npm run android:prod:release:win"
    exit 0
} catch {
    Write-Error @"
Failed to set LongPathsEnabled. Run PowerShell as Administrator:

  Start-Process powershell -Verb RunAs -ArgumentList '-ExecutionPolicy Bypass -File "$PSCommandPath"'

Or move the project to a short path (e.g. C:\hh\hanahearing_mobile).
"@
}
