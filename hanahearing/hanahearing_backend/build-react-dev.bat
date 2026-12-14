cd ..\hanahearing_frontend
call npm run build:dev

cd build

xcopy * ..\..\hanahearing_backend\src\main\resources\static\ /E /I /Y
xcopy index.html ..\..\hanahearing_backend\src\main\resources\templates\ /I /Y

cd ..\..\hanahearing_backend\src\main\resources\static
del index.html
