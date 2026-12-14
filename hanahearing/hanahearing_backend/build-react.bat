set PATH=%PATH%;%SystemRoot%\System32;%SystemRoot%;%SystemRoot%\System32\Wbem
cd ..\hanahearing_frontend
call npm run build:prod

cd build

robocopy . ..\..\hanahearing_backend\src\main\resources\static /E /IS /IT /NFL /NDL /NJH /NJS
copy /Y index.html ..\..\hanahearing_backend\src\main\resources\templates\

cd ..\..\hanahearing_backend\src\main\resources\static
del index.html
