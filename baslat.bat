@echo off
chcp 65001 >nul
cd /d "%~dp0"

title Berke Tosunbayraktar - Portfoy

where node >nul 2>nul
if errorlevel 1 (
    echo [HATA] Node.js bulunamadi. Lutfen https://nodejs.org adresinden Node.js yukleyin.
    pause
    exit /b 1
)

if not exist "package.json" (
    echo [BILGI] Proje dosyalari henuz olusturuluyor. Lutfen kurulum tamamlandiktan sonra tekrar calistirin.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Bagimliliklar yukleniyor...
    call npm install
    if errorlevel 1 (
        echo [HATA] npm install basarisiz oldu.
        pause
        exit /b 1
    )
)

echo Portfoy sayfasi baslatiliyor ve tarayici otomatik acilacak...
call npm run dev -- --open
pause
