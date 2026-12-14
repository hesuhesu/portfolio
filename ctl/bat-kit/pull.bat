@echo off
chcp 65001 >nul 2>&1
setlocal EnableExtensions EnableDelayedExpansion

set "KIT=%~dp0"
set "EXIT_CODE=0"
set "SKIP_CONFIRM=0"

if /I "%~1"=="help" goto HELP
if /I "%~1"=="-h" goto HELP
if /I "%~1"=="--help" goto HELP

for %%A in (%*) do (
    if /I "%%A"=="-y" set "SKIP_CONFIRM=1"
    if /I "%%A"=="--yes" set "SKIP_CONFIRM=1"
    if /I "%%A"=="--skip-pull" set "SKIP_CONFIRM=1"
    if /I "%%A"=="--dry-run" set "SKIP_CONFIRM=1"
)

if "%SKIP_CONFIRM%"=="0" (
    echo.
    echo ========================================
    echo Git pull + 의존성 동기화
    echo ========================================
    echo  - package.json / package-lock.json 변경 시 npm ci
    echo  - pom.xml 변경 시 Maven dependency:resolve
    echo  - 설정: bat-kit\project.config.json
    echo.
    set /p "CONFIRM=계속하려면 Y 입력: "
    if /I not "!CONFIRM!"=="Y" (
        echo 취소되었습니다.
        exit /b 0
    )
)

node "%KIT%pull\sync.mjs" %*
set "EXIT_CODE=%ERRORLEVEL%"
goto FINISH

:HELP
echo.
echo 사용법: pull.bat [옵션]
echo.
echo   (옵션 없음)     확인 후 git pull + 의존성 동기화
echo   -y, --yes       확인 없이 바로 실행
echo   --skip-pull     pull 생략, 의존성만 검사·동기화
echo   --force         변경 없어도 npm/Maven 재실행
echo   --dry-run       실행할 명령만 표시
echo.
echo 설정: bat-kit\project.config.json
echo.
set "EXIT_CODE=0"
goto FINISH

:FINISH
if %EXIT_CODE% neq 0 (
    echo.
    echo [실패] exit code %EXIT_CODE%
    pause
    exit /b %EXIT_CODE%
)

exit /b 0
