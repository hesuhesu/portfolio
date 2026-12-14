# CMake/Ninja cache (.cxx) and android build output cleanup
# Windows MAX_PATH: Remove-Item fails on deep .cxx trees — use robocopy /MIR
$ErrorActionPreference = 'Continue'

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$androidDir = Join-Path $repoRoot 'android'
$nodeModules = Join-Path $repoRoot 'node_modules'

# Windows CMake 빌드 산출물 (android/windows-cmake.gradle)
New-Item -ItemType Directory -Force -Path 'C:\o' | Out-Null

function Remove-RecurseForce([string]$Path) {
    if (-not (Test-Path -LiteralPath $Path)) {
        return $true
    }

    Write-Host "Removing: $Path"

    # robocopy mirror trick — works with paths longer than 260 chars
    $empty = Join-Path $env:TEMP ("empty_" + [Guid]::NewGuid().ToString())
    New-Item -ItemType Directory -Path $empty -Force | Out-Null
    try {
        $null = robocopy $empty $Path /mir /njh /njs /ndl /nc /ns /np /r:1 /w:1 2>&1
        Remove-Item -LiteralPath $Path -Force -Recurse -ErrorAction SilentlyContinue
    } finally {
        Remove-Item -LiteralPath $empty -Force -Recurse -ErrorAction SilentlyContinue
    }

    if (Test-Path -LiteralPath $Path) {
        $full = (Get-Item -LiteralPath $Path).FullName
        cmd /c "rd /s /q `"\\?\$full`"" 2>$null
    }

    if (Test-Path -LiteralPath $Path) {
        Write-Warning "Could not fully remove: $Path (enable LongPathsEnabled or shorten project path)"
        return $false
    }

    return $true
}

$targets = @(
    (Join-Path $androidDir 'build'),
    (Join-Path $androidDir '.gradle'),
    (Join-Path $androidDir 'app\build'),
    (Join-Path $androidDir 'app\.cxx'),
    (Join-Path $repoRoot '.cxx-staging'),
    'C:\o',
    'C:\cxx\hhmobile'
)

foreach ($target in $targets) {
    Remove-RecurseForce $target | Out-Null
}

if (Test-Path $nodeModules) {
    Get-ChildItem -Path $nodeModules -Directory | ForEach-Object {
        Remove-RecurseForce (Join-Path $_.FullName 'android\.cxx') | Out-Null
        Remove-RecurseForce (Join-Path $_.FullName 'android\build') | Out-Null
    }
}

Write-Host "Native cache cleanup done. Run release build next."
