@echo off
chcp 65001 >nul 2>&1
setlocal EnableExtensions

set "KIT=%~dp0"
set "ROOT=%KIT%.."
set "DOC_GEN=node "%KIT%package\bin\doc-gen.js""

for /f "delims=" %%i in ('node "%KIT%doc-config-resolve.mjs" outDir') do set "OUT_DIR=%%i"
if not defined OUT_DIR set "OUT_DIR=산출물"
set "OUT=%ROOT%\%OUT_DIR%"

for /f "delims=" %%i in ('node "%KIT%doc-config-resolve.mjs" specUrl') do set "SPEC_URL=%%i"

if not exist "%KIT%package\bin\doc-gen.js" (
    echo [ERROR] doc-gen 엔진이 없습니다. bat-kit\package 에서 npm install 후 npm run build 하세요.
    pause
    exit /b 1
)

if not exist "%KIT%package\node_modules" (
    echo [INFO] 엔진 의존성 설치 중...
    pushd "%KIT%package" || (
        echo [ERROR] package 폴더 진입 실패.
        pause
        exit /b 1
    )
    call npm install
    if errorlevel 1 (
        popd
        echo [ERROR] npm install 실패.
        pause
        exit /b 1
    )
    call npm run build
    if errorlevel 1 (
        popd
        echo [ERROR] npm run build 실패.
        pause
        exit /b 1
    )
    popd
)

set "CHOICE=%~1"

if not defined CHOICE (
    cls
    echo ========================================
    echo 프로젝트 문서 자동 생성
    echo ========================================
    echo.
    echo  생성 위치: %OUT%
    echo  설정 파일: bat-kit\project.config.json
    echo  API URL: project.config.json specUrl
    if defined SPEC_URL echo           %SPEC_URL%
    if not defined SPEC_URL echo           (미설정 — 로컬 스냅샷/캐시 사용)
    echo  사용 매뉴얼: bat-kit\generate-docs-manual.md
    echo.
    echo  [A] 고객용 산출물
    echo      API 명세서, ERD, 테이블 정의서, 기술 스택, 에러 코드, 문서 포털
    echo.
    echo  [B] 내부용 산출물
    echo      고객용 + 기술 명세서 ^(CODEBASE-GUIDE, 규칙 문서 등^)
    echo.
    echo  ※ 선택 후 기존 산출물을 삭제하고 새로 생성합니다.
    echo.
    set /p "CHOICE=선택 (A/B): "
)

if /I "%CHOICE%"=="A" (
    set "PROVIDERS=api,erd,table,stack,error,portal"
    set "MODE_LABEL=고객용"
    goto RUN
)
if /I "%CHOICE%"=="B" (
    set "PROVIDERS=api,erd,table,stack,error,portal,tech"
    set "MODE_LABEL=내부용"
    goto RUN
)

echo [ERROR] A 또는 B 를 선택하세요.
pause
exit /b 1

:RUN
echo.
echo ========================================
echo 문서 생성 — %MODE_LABEL%
echo ========================================
echo.

call :CLEAN_OUT
if errorlevel 1 (
    echo [ERROR] 산출물 폴더 정리 실패.
    pause
    exit /b 1
)

echo providers=%PROVIDERS%
echo.

%DOC_GEN% --project-root "%ROOT%" --providers %PROVIDERS% --out "%OUT%"
if errorlevel 1 (
    echo [ERROR] 문서 생성 실패.
    pause
    exit /b 1
)

echo.
echo ========================================
echo 생성 완료: %OUT%
echo ========================================
exit /b 0

:CLEAN_OUT
if not exist "%OUT%" (
    mkdir "%OUT%"
    exit /b 0
)
echo 기존 산출물 삭제: %OUT%
pushd "%OUT%" || exit /b 1
del /f /q *.* 2>nul
for /d %%D in (*) do rmdir /s /q "%%D" 2>nul
popd
exit /b 0
