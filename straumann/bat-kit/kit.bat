@echo off
chcp 65001 >nul 2>&1
setlocal EnableExtensions

set "KIT=%~dp0"
set "ROOT=%KIT%.."
set "CHOICE=%~1"

for /f "delims=" %%i in ('node "%KIT%project-config-resolve.mjs" projectName') do set "PROJECT_NAME=%%i"
if not defined PROJECT_NAME set "PROJECT_NAME=Project"

if not defined CHOICE (
    cls
    echo ========================================
    echo %PROJECT_NAME% — bat-kit
    echo ========================================
    echo.
    echo  설정: bat-kit\project.config.json
    echo  프로젝트 루트: %ROOT%
    echo.
    echo  [1] 문서 생성 ^(docs.bat^)
    echo  [2] WAR 빌드·배포 복사 ^(war.bat^)
    echo  [3] Git push + MR ^(git.bat^)
    echo  [4] 브랜치 삭제 ^(git.bat delete^)
    echo  [5] Git pull + 의존성 동기화 ^(pull.bat^)
    echo.
    echo  ※ 인자로 바로 실행: kit.bat 1  /  kit.bat pull  /  kit.bat war
    echo.
    set /p "CHOICE=선택 (1-5): "
)

if /I "%CHOICE%"=="1" goto DOCS
if /I "%CHOICE%"=="docs" goto DOCS
if /I "%CHOICE%"=="2" goto WAR
if /I "%CHOICE%"=="war" goto WAR
if /I "%CHOICE%"=="3" goto GIT
if /I "%CHOICE%"=="git" goto GIT
if /I "%CHOICE%"=="4" goto GIT_DELETE
if /I "%CHOICE%"=="git-delete" goto GIT_DELETE
if /I "%CHOICE%"=="5" goto PULL
if /I "%CHOICE%"=="pull" goto PULL

echo [ERROR] 1~5 또는 docs/war/git/pull 를 선택하세요.
pause
exit /b 1

:DOCS
call "%KIT%docs.bat" %2 %3 %4 %5 %6 %7 %8 %9
exit /b %ERRORLEVEL%

:WAR
call "%KIT%war.bat"
exit /b %ERRORLEVEL%

:GIT
call "%KIT%git.bat" %2 %3 %4 %5 %6 %7 %8 %9
exit /b %ERRORLEVEL%

:GIT_DELETE
call "%KIT%git.bat" delete
exit /b %ERRORLEVEL%

:PULL
call "%KIT%pull.bat" %2 %3 %4 %5 %6 %7 %8 %9
exit /b %ERRORLEVEL%
