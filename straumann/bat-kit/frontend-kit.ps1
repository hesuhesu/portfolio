# frontend-kit.ps1 — ctl_frontend 기반 프론트엔드 밀키트 생성
param(
    [Parameter(Mandatory = $true)]
    [string]$ProjectName
)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

function Write-Step([string]$Message) {
    Write-Host ""
    Write-Host ">> $Message" -ForegroundColor Cyan
}

function Get-ProjectPrefix([string]$Name) {
    if ($Name -match '^(.*)_frontend$') {
        return $Matches[1].ToLower()
    }
    return ($Name -replace '[^a-zA-Z0-9]', '').ToLower()
}

function Test-ValidProjectName([string]$Name) {
    return $Name -match '^[A-Za-z][A-Za-z0-9_-]*$'
}

function Copy-FrontendTemplate {
    param(
        [string]$SourceRoot,
        [string]$TargetRoot
    )

    $excludeDirNames = @(
        'node_modules', 'dist', 'dist-ssr', '.vite', 'bundle-stats', 'coverage'
    )

    $excludeSourceSubPaths = @(
        'src\apis', 'src\interfaces', 'src\hooks', 'src\mocks',
        'src\backup', 'src\test', 'src\__generated__'
    )

    $excludeFiles = @('package-lock.json')

    $robocopyArgs = @(
        $SourceRoot,
        $TargetRoot,
        '/E',
        '/NFL', '/NDL', '/NJH', '/NJS', '/NC', '/NS', '/NP'
    )

    foreach ($name in $excludeDirNames) {
        $robocopyArgs += '/XD'
        $robocopyArgs += $name
    }

    foreach ($sub in $excludeSourceSubPaths) {
        $robocopyArgs += '/XD'
        $robocopyArgs += (Join-Path $SourceRoot $sub)
    }

    foreach ($file in $excludeFiles) {
        $robocopyArgs += '/XF'
        $robocopyArgs += $file
    }

    $null = & robocopy @robocopyArgs
    $code = $LASTEXITCODE
    if ($code -ge 8) {
        throw "robocopy failed with exit code $code"
    }
}

function Remove-ExcludedFrontendDirs {
    param([string]$TargetRoot)

    $relativeDirs = @(
        'node_modules', 'dist', 'dist-ssr', '.vite', 'bundle-stats', 'coverage',
        'src\apis', 'src\interfaces', 'src\hooks', 'src\mocks',
        'src\backup', 'src\test', 'src\__generated__'
    )

    foreach ($rel in $relativeDirs) {
        $full = Join-Path $TargetRoot $rel
        if (Test-Path $full) {
            Remove-Item -LiteralPath $full -Recurse -Force
            Write-Host "   removed: $rel"
        }
    }
}

function Remove-PagesExceptLogin {
    param([string]$PagesRoot)

    if (-not (Test-Path $PagesRoot)) { return }

    Get-ChildItem -Path $PagesRoot -Force | ForEach-Object {
        if ($_.PSIsContainer) {
            if ($_.Name -ne 'login') {
                Remove-Item -LiteralPath $_.FullName -Recurse -Force
            }
        }
        elseif ($_.Name -ne 'NotFound.tsx') {
            Remove-Item -LiteralPath $_.FullName -Force
        }
    }

    $findPassword = Join-Path $PagesRoot 'login\find-password'
    if (Test-Path $findPassword) {
        Remove-Item -LiteralPath $findPassword -Recurse -Force
    }
}

function Apply-TemplateOverlay {
    param(
        [string]$TemplateRoot,
        [string]$TargetRoot
    )

    if (-not (Test-Path $TemplateRoot)) {
        throw "Template folder not found: $TemplateRoot"
    }

    Copy-Item -Path (Join-Path $TemplateRoot '*') -Destination $TargetRoot -Recurse -Force
}

function Remove-PrunedFiles {
    param(
        [string]$TargetRoot,
        [string]$PruneListPath
    )

    if (-not (Test-Path $PruneListPath)) { return }

    Get-Content -LiteralPath $PruneListPath -Encoding UTF8 | ForEach-Object {
        $relative = $_.Trim()
        if (-not $relative -or $relative.StartsWith('#')) { return }

        $full = Join-Path $TargetRoot ($relative -replace '/', '\')
        if (Test-Path $full) {
            Remove-Item -LiteralPath $full -Recurse -Force
            Write-Host "   prune: $relative"
        }
    }
}

function Update-TextFileReplacements {
    param(
        [string]$FilePath,
        [hashtable]$Replacements
    )

    $ext = [System.IO.Path]::GetExtension($FilePath).ToLowerInvariant()
    $textExtensions = @(
        '.ts', '.tsx', '.js', '.jsx', '.json', '.md', '.html', '.scss', '.css',
        '.env', '.mjs', '.mts', '.bat', '.ps1', '.mdc', '.yml', '.yaml',
        '.cursorignore', '.gitignore', '.prettierrc'
    )

    $isEnv = [System.IO.Path]::GetFileName($FilePath) -like '.env*'
    if ($ext -notin $textExtensions -and -not $isEnv) { return }

    try {
        $content = [System.IO.File]::ReadAllText($FilePath)
    }
    catch {
        return
    }

    $original = $content
    foreach ($key in $Replacements.Keys) {
        $content = $content.Replace($key, $Replacements[$key])
    }

    if ($content -ne $original) {
        [System.IO.File]::WriteAllText($FilePath, $content, [System.Text.UTF8Encoding]::new($false))
    }
}

function Invoke-ProjectRenaming {
    param(
        [string]$TargetRoot,
        [string]$ProjectName,
        [string]$ProjectPrefix
    )

    $accessTokenKey = "${ProjectPrefix}_accessToken"
    $rulePrefix = $ProjectPrefix

    $replacements = @{
        'ctl_frontend'         = $ProjectName
        'ctl-hooks-placement'  = "${rulePrefix}-hooks-placement"
        'ctl-api-integration'  = "${rulePrefix}-api-integration"
        'ctl-frontend-priority'= "${rulePrefix}-frontend-priority"
        'ctl-manual-index'     = "${rulePrefix}-manual-index"
        'ctl-styles-colocation'= "${rulePrefix}-styles-colocation"
        'ctl-search-list-pages'= "${rulePrefix}-search-list-pages"
        'ctl_accessToken'      = $accessTokenKey
        '__ACCESS_TOKEN_KEY__' = $accessTokenKey
        '__PROJECT_NAME__'     = $ProjectName
        'GET /api/ctl/manual'  = 'GET /api/example/manual'
        'POST /api/ctl/export' = 'POST /api/example/export'
    }

    $skipDirs = @('node_modules', 'dist', '.git', 'bundle-stats')
    $files = Get-ChildItem -Path $TargetRoot -Recurse -File -Force |
        Where-Object {
            $skip = $false
            foreach ($part in $skipDirs) {
                if ($_.FullName -match "[\\/]$([regex]::Escape($part))[\\/]") {
                    $skip = $true
                    break
                }
            }
            -not $skip
        }

    foreach ($file in $files) {
        Update-TextFileReplacements -FilePath $file.FullName -Replacements $replacements
    }

    $pkgPath = Join-Path $TargetRoot 'package.json'
    if (Test-Path $pkgPath) {
        $pkg = Get-Content -LiteralPath $pkgPath -Raw -Encoding UTF8 | ConvertFrom-Json
        $pkg.name = $ProjectName
        $json = $pkg | ConvertTo-Json -Depth 20
        [System.IO.File]::WriteAllText($pkgPath, $json, [System.Text.UTF8Encoding]::new($false))
    }
}

# --- main ---

$KitRoot = $PSScriptRoot
$RepoRoot = Split-Path -Parent $KitRoot
$SourceFrontend = Join-Path $RepoRoot 'ctl_frontend'
$TemplateRoot = Join-Path $KitRoot 'templates\frontend'
$PruneListPath = Join-Path $KitRoot 'frontend-kit.prune.txt'

$ProjectName = $ProjectName.Trim()
if (-not (Test-ValidProjectName $ProjectName)) {
    throw "Invalid project name. Use letters, digits, underscore, hyphen. Got: $ProjectName"
}

$ProjectPrefix = Get-ProjectPrefix $ProjectName
$TargetRoot = Join-Path $RepoRoot $ProjectName

if (-not (Test-Path $SourceFrontend)) {
    throw "Source template not found: $SourceFrontend"
}

if (Test-Path $TargetRoot) {
    $answer = Read-Host ("Target folder already exists: " + $TargetRoot + "`nOverwrite? (y/N)")
    if ($answer.Trim().ToLower() -ne 'y') {
        Write-Host 'Cancelled.'
        exit 0
    }
    Remove-Item -LiteralPath $TargetRoot -Recurse -Force
}

Write-Step "ctl_frontend copy -> $ProjectName"
Copy-FrontendTemplate -SourceRoot $SourceFrontend -TargetRoot $TargetRoot

Write-Step "remove excluded dirs (apis/hooks/interfaces/...)"
Remove-ExcludedFrontendDirs -TargetRoot $TargetRoot

Write-Step "pages cleanup (login + NotFound only)"
Remove-PagesExceptLogin -PagesRoot (Join-Path $TargetRoot 'src\pages')

Write-Step "apply scaffold templates"
Apply-TemplateOverlay -TemplateRoot $TemplateRoot -TargetRoot $TargetRoot

Write-Step "remove domain-dependent common files"
Remove-PrunedFiles -TargetRoot $TargetRoot -PruneListPath $PruneListPath

Write-Step "rename project + token key"
Invoke-ProjectRenaming -TargetRoot $TargetRoot -ProjectName $ProjectName -ProjectPrefix $ProjectPrefix

Write-Step "remove scripts-manual.html (run npm run scripts:manual)"
$manualHtml = Join-Path $TargetRoot "src\scripts\scripts-manual.html"
if (Test-Path $manualHtml) {
    Remove-Item -LiteralPath $manualHtml -Force
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host " Frontend kit complete" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host " path   : $TargetRoot"
Write-Host " prefix : $ProjectPrefix"
Write-Host ""
Write-Host " next:" -ForegroundColor Yellow
Write-Host "   cd $ProjectName"
Write-Host "   npm install"
Write-Host "   # set .env.dev"
Write-Host "   npm run dev"
Write-Host ""

exit 0
