@echo off
setlocal EnableExtensions

REM straumann root (this script's directory)
set "ROOT=%~dp0"
set "FRONTEND=%ROOT%straumann_frontend"
set "BACKEND=%ROOT%straumann_backend"
set "DIST=%FRONTEND%\dist"
set "STATIC=%BACKEND%\src\main\resources\static"

echo ========================================
echo [1/3] Frontend build (npm run build:prod)
echo ========================================

if not exist "%FRONTEND%" (
    echo [ERROR] Frontend folder not found: %FRONTEND%
    exit /b 1
)

cd /d "%FRONTEND%"
call npm run build:prod
if errorlevel 1 (
    echo [ERROR] Frontend build failed.
    exit /b 1
)

if not exist "%DIST%" (
    echo [ERROR] dist folder not found: %DIST%
    exit /b 1
)

echo.
echo ========================================
echo [2/3] Copy dist to backend static (overwrite)
echo ========================================

if not exist "%STATIC%" (
    mkdir "%STATIC%"
)

robocopy "%DIST%" "%STATIC%" /MIR /NFL /NDL /NJH /NJS /NC /NS
if errorlevel 8 (
    echo [ERROR] Failed to copy dist to static.
    exit /b 1
)

echo.
echo ========================================
echo [3/3] Maven clean install
echo ========================================

if not exist "%BACKEND%" (
    echo [ERROR] Backend folder not found: %BACKEND%
    exit /b 1
)

REM Use the same JDK as IntelliJ project SDK (.idea\misc.xml + jdk.table.xml)
REM NOTE: %~dp0 has trailing backslash; "%ROOT%" would escape the closing quote.
set "PROJECT_ROOT=%ROOT:~0,-1%"
set "JDK_TEMP=%TEMP%\build-deploy-jdk-home.txt"

if not exist "%ROOT%resolve-intellij-jdk.ps1" (
    echo [ERROR] resolve-intellij-jdk.ps1 not found in %ROOT%
    exit /b 1
)

if exist "%JDK_TEMP%" del /f /q "%JDK_TEMP%"

powershell -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%ROOT%resolve-intellij-jdk.ps1" "%PROJECT_ROOT%" 1> "%JDK_TEMP%" 2>nul
if errorlevel 1 (
    echo [ERROR] Could not resolve IntelliJ project JDK.
    echo         Check .idea\misc.xml and IntelliJ SDK settings.
    if exist "%JDK_TEMP%" type "%JDK_TEMP%"
    exit /b 1
)

set "JAVA_HOME="
set /p JAVA_HOME=<"%JDK_TEMP%"
del /f /q "%JDK_TEMP%" 2>nul

if not exist "%JAVA_HOME%\bin\java.exe" (
    echo [ERROR] Invalid JAVA_HOME: %JAVA_HOME%
    exit /b 1
)

set "PATH=%JAVA_HOME%\bin;%PATH%"

echo Using IntelliJ project JDK: %JAVA_HOME%
"%JAVA_HOME%\bin\java" -version
if errorlevel 1 (
    echo [ERROR] Failed to run Java from %JAVA_HOME%
    exit /b 1
)

cd /d "%BACKEND%"

if exist "%BACKEND%\mvnw.cmd" (
    call mvnw.cmd clean install -DskipTests
) else (
    call mvn clean install -DskipTests
)

if not "%ERRORLEVEL%"=="0" (
    echo [ERROR] Maven build failed. ERRORLEVEL=%ERRORLEVEL%
    exit /b 1
)

set "WAR_FILE="
for %%F in ("%BACKEND%\target\*.war") do set "WAR_FILE=%%~fF"

if not defined WAR_FILE (
    echo [ERROR] WAR file not found in %BACKEND%\target
    exit /b 1
)

set "DEPLOY_DIR=%ROOT%deploy"
if not exist "%DEPLOY_DIR%" mkdir "%DEPLOY_DIR%"

for %%F in ("%BACKEND%\target\*.war") do (
    copy /Y "%%~fF" "%DEPLOY_DIR%\" >nul
    if errorlevel 1 (
        echo [ERROR] Failed to copy WAR to %DEPLOY_DIR%
        exit /b 1
    )
)

echo.
echo ========================================
echo All steps completed successfully.
for %%F in ("%DEPLOY_DIR%\*.war") do echo WAR: %%~fF
echo ========================================

endlocal
exit /b 0
