@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo ============================================
echo   Projeyi GitHub'a hazirla (gorseller dahil)
echo ============================================
echo.

where git >nul 2>&1
if errorlevel 1 (
    echo [HATA] Git bulunamadi. https://git-scm.com/download/win
    pause
    exit /b 1
)

echo 1. Gorsel ve veri klasorleri ekleniyor...
git add images/ 2>nul
git add uploads/ 2>nul
git add data/ 2>nul
echo    - images/
echo    - uploads/
echo    - data/

echo.
echo 2. Diger proje dosyalari ekleniyor...
git add .

echo.
echo 3. node_modules cikariliyor (gitignore'da olmali)...
git reset HEAD node_modules 2>nul

echo.
echo 4. Durum:
git status --short
echo.

set /p COMMIT="Commit yapilsin mi? (E/H): "
if /i not "%COMMIT%"=="E" (
    echo Iptal. Sadece "git add" yapildi.
    pause
    exit /b 0
)

git commit -m "Ozkok Temizlik sitesi - gorseller ve tum dosyalar"
if errorlevel 1 (
    echo Commit atlandi veya hata.
) else (
    echo.
    echo [TAMAMLANDI] Simdi GitHub'a gonderin:
    echo   git remote add origin https://github.com/KULLANICI/REPO.git
    echo   git push -u origin main
    echo.
    echo GITHUB-ILK-EKLEME.md dosyasina bakin.
)
pause
