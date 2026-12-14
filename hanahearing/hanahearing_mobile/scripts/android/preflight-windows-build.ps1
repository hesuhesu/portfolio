# Preflight checks before Windows Android release build
$ErrorActionPreference = 'Continue'

$longPaths = (Get-ItemProperty -Path 'HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem' -Name LongPathsEnabled -ErrorAction SilentlyContinue).LongPathsEnabled

if ($longPaths -ne 1) {
    Write-Warning @"

*** LongPathsEnabled is OFF (current: $longPaths) ***
RN New Architecture CMake builds fail on Windows when project path is deep
(e.g. C:\Users\...\hanahearing_mobile) without long path support.

Fix (pick one):
  1. Run as Administrator: npm run android:enable-long-paths
     Then reboot and rebuild.
  2. Move project to C:\hh\hanahearing_mobile (short absolute path)

Build aborted.

"@
    exit 1
}

Write-Host "LongPathsEnabled: ON"
exit 0
