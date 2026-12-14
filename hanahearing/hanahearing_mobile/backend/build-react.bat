set PATH=%PATH%;%SystemRoot%\System32;%SystemRoot%;%SystemRoot%\System32\Wbem
cd ..\frontend
call npm run build:prod

cd dist

robocopy . ..\..\backend\src\main\resources\static /E /IS /IT /NFL /NDL /NJH /NJS
copy /Y index.html ..\..\backend\src\main\resources\templates\

cd ..\..\backend\src\main\resources\static
del index.html
