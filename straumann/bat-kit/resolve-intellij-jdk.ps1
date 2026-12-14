param(
    [Parameter(Mandatory = $true)]
    [string]$ProjectRoot
)

$ErrorActionPreference = 'Stop'

function Expand-IntellijPath {
    param([string]$Path)
    return $Path.Replace('$USER_HOME$', $env:USERPROFILE).Replace('/', '\')
}

function Get-ProjectJdkName {
    param([string]$Root)

    $miscPath = Join-Path $Root '.idea\misc.xml'
    if (-not (Test-Path $miscPath)) {
        return $null
    }

    [xml]$misc = Get-Content -Path $miscPath
    $projectRootManager = $misc.project.component | Where-Object { $_.name -eq 'ProjectRootManager' } | Select-Object -First 1

    if (-not $projectRootManager) {
        return $null
    }

    return [string]$projectRootManager.'project-jdk-name'
}

function Get-RequiredJavaVersionFromPom {
    param([string]$Root)

    $pomFiles = Get-ChildItem -Path $Root -Directory |
        ForEach-Object { Join-Path $_.FullName 'pom.xml' } |
        Where-Object { Test-Path $_ }

    foreach ($pomFile in $pomFiles) {
        $content = Get-Content -Path $pomFile -Raw
        if ($content -match '<java\.version>\s*(\d+)\s*</java\.version>') {
            return [int]$Matches[1]
        }
    }

    return $null
}

function Test-JavaHome {
    param([string]$HomePath)

    if (-not $HomePath) {
        return $false
    }

    return Test-Path (Join-Path $HomePath 'bin\java.exe')
}

function Get-JdkHomeFromIntellijTable {
    param(
        [string]$JdkName,
        [int]$RequiredJavaVersion = 0
    )

    $jetbrainsRoot = Join-Path $env:APPDATA 'JetBrains'
    if (-not (Test-Path $jetbrainsRoot)) {
        return $null
    }

    $jdkTableFiles = Get-ChildItem -Path $jetbrainsRoot -Directory -Filter 'IntelliJIdea*' |
        Where-Object { $_.Name -notmatch 'backup' } |
        Sort-Object Name -Descending |
        ForEach-Object { Join-Path $_.FullName 'options\jdk.table.xml' } |
        Where-Object { Test-Path $_ }

    foreach ($tableFile in $jdkTableFiles) {
        [xml]$table = Get-Content -Path $tableFile
        $jdks = @($table.application.component.jdk)

        $exact = $jdks | Where-Object { $_.name.value -eq $JdkName } | Select-Object -First 1
        if ($exact) {
            $homePath = Expand-IntellijPath -Path $exact.homePath.value
            if (Test-JavaHome -HomePath $homePath) {
                return $homePath
            }
        }

        if ($RequiredJavaVersion -gt 0) {
            $byVersion = $jdks | Where-Object {
                $_.name.value -match "\b$RequiredJavaVersion\b" -or
                $_.version.value -match "\b$RequiredJavaVersion(\.|$)"
            } | Select-Object -First 1

            if ($byVersion) {
                $homePath = Expand-IntellijPath -Path $byVersion.homePath.value
                if (Test-JavaHome -HomePath $homePath) {
                    return $homePath
                }
            }
        }
    }

    return $null
}

function Get-JdkHomeFromLocalFolders {
    param(
        [string]$JdkName,
        [int]$RequiredJavaVersion = 0
    )

    $searchRoots = @(
        (Join-Path $env:USERPROFILE '.jdks'),
        'C:\Program Files\Java',
        'C:\Program Files\Eclipse Adoptium',
        'C:\Program Files\Microsoft'
    )

    $candidates = New-Object System.Collections.Generic.List[string]

    foreach ($searchRoot in $searchRoots) {
        if (-not (Test-Path $searchRoot)) {
            continue
        }

        Get-ChildItem -Path $searchRoot -Directory -ErrorAction SilentlyContinue | ForEach-Object {
            if (Test-JavaHome -HomePath $_.FullName) {
                [void]$candidates.Add($_.FullName)
            }
        }
    }

    if ($JdkName) {
        $byName = $candidates | Where-Object {
            Split-Path $_ -Leaf -match [regex]::Escape($JdkName) -or
            Split-Path $_ -Leaf -match ($JdkName -replace '[^0-9]+', '.*')
        } | Select-Object -First 1

        if ($byName) {
            return $byName
        }
    }

    if ($RequiredJavaVersion -gt 0) {
        foreach ($candidate in $candidates) {
            $versionLine = $null
            try {
                $previousErrorAction = $ErrorActionPreference
                $ErrorActionPreference = 'Continue'
                $versionLine = & (Join-Path $candidate 'bin\java.exe') -version 2>&1 | Select-Object -First 1
                $ErrorActionPreference = $previousErrorAction
            } catch {
                continue
            }

            if ($versionLine -match 'version "(\d+)') {
                if ([int]$Matches[1] -ge $RequiredJavaVersion) {
                    return $candidate
                }
            }
        }
    }

    return $null
}

$projectRoot = $ProjectRoot.TrimEnd('\')
$jdkName = Get-ProjectJdkName -Root $projectRoot
$requiredJavaVersion = Get-RequiredJavaVersionFromPom -Root $projectRoot

if (-not $jdkName -and -not $requiredJavaVersion) {
    Write-Error 'Could not read project JDK from .idea\misc.xml or pom.xml'
    exit 1
}

$javaHome = $null

if ($jdkName) {
    $javaHome = Get-JdkHomeFromIntellijTable -JdkName $jdkName -RequiredJavaVersion $requiredJavaVersion
}

if (-not $javaHome -and $requiredJavaVersion) {
    $javaHome = Get-JdkHomeFromIntellijTable -JdkName '' -RequiredJavaVersion $requiredJavaVersion
}

if (-not $javaHome) {
    $javaHome = Get-JdkHomeFromLocalFolders -JdkName $jdkName -RequiredJavaVersion $requiredJavaVersion
}

if (-not $javaHome) {
    $target = if ($jdkName) { $jdkName } else { "Java $requiredJavaVersion" }
    Write-Error "Could not resolve IntelliJ JDK '$target'"
    exit 1
}

Write-Output $javaHome
exit 0
