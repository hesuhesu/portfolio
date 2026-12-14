@echo off
chcp 65001 >nul 2>&1
setlocal EnableExtensions

set "KIT=%~dp0"

if /I "%~1"=="delete" (
    node "%KIT%git\delete-branch.mjs"
    set "EXIT_CODE=%ERRORLEVEL%"
    goto finish
)

set "ARGS="

:parse_args
if "%~1"=="" goto run
if /I "%~1"=="-DryRun" set "ARGS=%ARGS% --dry-run"
if /I "%~1"=="--dry-run" set "ARGS=%ARGS% --dry-run"
if /I "%~1"=="-y" set "ARGS=%ARGS% --yes"
if /I "%~1"=="--yes" set "ARGS=%ARGS% --yes"
shift
goto parse_args

:run
node "%KIT%git\auto-push.mjs" %ARGS%
set "EXIT_CODE=%ERRORLEVEL%"

:finish
if %EXIT_CODE% neq 0 (
    echo.
    echo [실패] exit code %EXIT_CODE%
    pause
    exit /b %EXIT_CODE%
)

exit /b 0
