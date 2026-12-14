@echo off
chcp 65001 >nul 2>&1
setlocal EnableExtensions

set "ROOT=%~dp0"
set "PROJECT_NAME=%~1"

if not defined PROJECT_NAME (
    echo.
    echo ========================================
    echo  Frontend 밀키트 ^(ctl_frontend 기반^)
    echo ========================================
    echo.
    set /p "PROJECT_NAME=생성할 프로젝트 명을 입력해주세요 ex)ctl_frontend: "
)

if not defined PROJECT_NAME (
    echo [오류] 프로젝트 명이 비어 있습니다.
    exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%ROOT%bat-kit\frontend-kit.ps1" -ProjectName "%PROJECT_NAME%"
set "EXIT_CODE=%ERRORLEVEL%"

if not "%EXIT_CODE%"=="0" (
    echo.
    echo [실패] frontend-kit 종료 코드: %EXIT_CODE%
    exit /b %EXIT_CODE%
)

echo.
echo [완료] "%PROJECT_NAME%" 생성됨
exit /b 0
