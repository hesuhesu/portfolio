@echo off
chcp 65001 >nul 2>&1
setlocal EnableExtensions

set "WAR_EXIT=0"

set "KIT=%~dp0"
pushd "%KIT%.."
set "PROJECT_ROOT=%CD%"
popd

for /f "delims=" %%i in ('node "%KIT%war-config-resolve.mjs" frontendDir') do set "FRONTEND_DIR=%%i"
if not defined FRONTEND_DIR set "FRONTEND_DIR=kmac_frontend"

for /f "delims=" %%i in ('node "%KIT%war-config-resolve.mjs" backendDir') do set "BACKEND_DIR=%%i"
if not defined BACKEND_DIR set "BACKEND_DIR=kmac_backend"

for /f "delims=" %%i in ('node "%KIT%war-config-resolve.mjs" deployDir') do set "DEPLOY_DIR_NAME=%%i"
if not defined DEPLOY_DIR_NAME set "DEPLOY_DIR_NAME=deploy"

for /f "delims=" %%i in ('node "%KIT%war-config-resolve.mjs" frontendBuildScript') do set "BUILD_SCRIPT=%%i"
if not defined BUILD_SCRIPT set "BUILD_SCRIPT=build:prod"

set "FRONTEND=%PROJECT_ROOT%\%FRONTEND_DIR%"
set "BACKEND=%PROJECT_ROOT%\%BACKEND_DIR%"
set "DIST=%FRONTEND%\dist"
set "STATIC=%BACKEND%\src\main\resources\static"
set "DEPLOY_DIR=%PROJECT_ROOT%\%DEPLOY_DIR_NAME%"

echo ========================================
echo [1/3] Frontend build (npm run %BUILD_SCRIPT%)
echo ========================================
echo  설정: bat-kit\project.config.json
echo.

if not exist "%FRONTEND%" (
    echo [ERROR] Frontend folder not found: %FRONTEND%
    set "WAR_EXIT=1"
    goto :WAR_FINISH
)

cd /d "%FRONTEND%"
call npm run %BUILD_SCRIPT%
if errorlevel 1 (
    echo [ERROR] Frontend build failed.
    set "WAR_EXIT=1"
    goto :WAR_FINISH
)

if not exist "%DIST%" (
    echo [ERROR] dist folder not found: %DIST%
    set "WAR_EXIT=1"
    goto :WAR_FINISH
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
    set "WAR_EXIT=1"
    goto :WAR_FINISH
)

echo.
echo ========================================
echo [3/3] Maven clean install
echo ========================================

if not exist "%BACKEND%" (
    echo [ERROR] Backend folder not found: %BACKEND%
    set "WAR_EXIT=1"
    goto :WAR_FINISH
)

set "JDK_TEMP=%TEMP%\build-deploy-jdk-home.txt"

if not exist "%KIT%resolve-intellij-jdk.ps1" (
    echo [ERROR] resolve-intellij-jdk.ps1 not found in %KIT%
    set "WAR_EXIT=1"
    goto :WAR_FINISH
)

if exist "%JDK_TEMP%" del /f /q "%JDK_TEMP%"

powershell -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%KIT%resolve-intellij-jdk.ps1" "%PROJECT_ROOT%" 1> "%JDK_TEMP%" 2>nul
if errorlevel 1 (
    echo [ERROR] Could not resolve IntelliJ project JDK.
    echo         Check .idea\misc.xml and IntelliJ SDK settings.
    if exist "%JDK_TEMP%" type "%JDK_TEMP%"
    set "WAR_EXIT=1"
    goto :WAR_FINISH
)

set "JAVA_HOME="
set /p JAVA_HOME=<"%JDK_TEMP%"
del /f /q "%JDK_TEMP%" 2>nul

if not exist "%JAVA_HOME%\bin\java.exe" (
    echo [ERROR] Invalid JAVA_HOME: %JAVA_HOME%
    set "WAR_EXIT=1"
    goto :WAR_FINISH
)

set "PATH=%JAVA_HOME%\bin;%PATH%"

echo Using IntelliJ project JDK: %JAVA_HOME%
"%JAVA_HOME%\bin\java" -version
if errorlevel 1 (
    echo [ERROR] Failed to run Java from %JAVA_HOME%
    set "WAR_EXIT=1"
    goto :WAR_FINISH
)

cd /d "%BACKEND%"

if exist "%BACKEND%\mvnw.cmd" (
    call mvnw.cmd clean install -DskipTests
) else (
    echo [WARN] mvnw.cmd not found — falling back to system mvn.
    call mvn clean install -DskipTests
)

if errorlevel 1 (
    echo [ERROR] Maven build failed. ERRORLEVEL=%ERRORLEVEL%
    set "WAR_EXIT=1"
    goto :WAR_FINISH
)

set "WAR_FILE="
for %%F in ("%BACKEND%\target\*.war") do set "WAR_FILE=%%~fF"

if not defined WAR_FILE (
    echo [ERROR] WAR file not found in %BACKEND%\target
    set "WAR_EXIT=1"
    goto :WAR_FINISH
)

if not exist "%DEPLOY_DIR%" mkdir "%DEPLOY_DIR%"

for %%F in ("%BACKEND%\target\*.war") do (
    copy /Y "%%~fF" "%DEPLOY_DIR%\" >nul
    if errorlevel 1 (
        echo [ERROR] Failed to copy WAR to %DEPLOY_DIR%
        set "WAR_EXIT=1"
        goto :WAR_FINISH
    )
)

echo.
echo ========================================
echo All steps completed successfully.
for %%F in ("%DEPLOY_DIR%\*.war") do echo WAR: %%~fF
echo ========================================

:WAR_FINISH
echo.
pause
endlocal & exit /b %WAR_EXIT%
