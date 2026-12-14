# Android SDK bundled ninja (3.22.1) -> 1.12.1+
# Fixes: ninja: error: manifest 'build.ninja' still dirty after 100 tries
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$ninjaVersion = '1.12.1'
$zipName = "ninja-win.zip"
$downloadUrl = "https://github.com/ninja-build/ninja/releases/download/v$ninjaVersion/$zipName"

$sdkRoot = $env:ANDROID_HOME
if (-not $sdkRoot) { $sdkRoot = $env:ANDROID_SDK_ROOT }
if (-not $sdkRoot) { $sdkRoot = Join-Path $env:LOCALAPPDATA 'Android\Sdk' }

if (-not (Test-Path $sdkRoot)) {
    Write-Error "Android SDK not found. Set ANDROID_HOME or install via Android Studio."
}

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$toolsDir = Join-Path $repoRoot 'android\tools'
New-Item -ItemType Directory -Force -Path $toolsDir | Out-Null

$tempDir = Join-Path $env:TEMP "ninja-upgrade-$ninjaVersion"
if (Test-Path $tempDir) { Remove-Item -Recurse -Force $tempDir }
New-Item -ItemType Directory -Force -Path $tempDir | Out-Null

$zipPath = Join-Path $tempDir $zipName
Write-Host "Downloading Ninja ${ninjaVersion}: $downloadUrl"
Invoke-WebRequest -Uri $downloadUrl -OutFile $zipPath
Expand-Archive -Path $zipPath -DestinationPath $tempDir -Force

$ninjaExe = Join-Path $tempDir 'ninja.exe'
if (-not (Test-Path $ninjaExe)) {
    Write-Error "ninja.exe not found in downloaded archive."
}

# Project-local copy — used by android/windows-cmake.gradle
$projectNinja = Join-Path $toolsDir 'ninja.exe'
Copy-Item -Force $ninjaExe $projectNinja
Write-Host "Installed project ninja: $projectNinja"

# SDK cmake/*/bin 에도 교체
$cmakeRoot = Join-Path $sdkRoot 'cmake'
if (Test-Path $cmakeRoot) {
    Get-ChildItem -Path $cmakeRoot -Directory | ForEach-Object {
        $binDir = Join-Path $_.FullName 'bin'
        if (Test-Path $binDir) {
            $target = Join-Path $binDir 'ninja.exe'
            Copy-Item -Force $ninjaExe $target
            Write-Host "Replaced SDK ninja: $target"
        }
    }
} else {
    Write-Warning "SDK cmake folder missing. Install CMake via Android Studio > SDK Tools."
}

& $projectNinja --version
Write-Host "Done. Run: npm run android:clean-native && npm run android:prod:release"
