@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo images/, uploads/, data/ ekleniyor...
git add images/ uploads/ data/ .gitignore GITHUB-PAGES.md
if errorlevel 1 (
    echo Hata: Git bulunamadi veya bu bir Git reposu degil.
    pause
    exit /b 1
)
git status
echo.
echo Commit ve push icin:
echo   git commit -m "Gorsel ve veri dosyalarini ekle"
echo   git push
pause
