@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo ============================================
echo   Gorselleri Git'e ekle ve push et
echo ============================================
echo.

where git >nul 2>&1
if errorlevel 1 (
    echo [HATA] Git bulunamadi. Lutfen Git kurun: https://git-scm.com/
    echo Cursor/VS Code icinde Terminal acip "git" yazarak da deneyebilirsiniz.
    pause
    exit /b 1
)

echo 1. images/, uploads/, data/ ekleniyor...
git add images/ uploads/ data/
if errorlevel 1 (
    echo [UYARI] images/ uploads/ veya data/ bulunamadi veya zaten ekli.
)

echo 2. .gitignore ve dokumanlar ekleniyor...
git add .gitignore GITHUB-PAGES.md data/content-fallback.js CODESPACE-KOMUTLAR.md 2>nul

echo 3. Durum:
git status --short
echo.

set /p CONFIRM="Commit ve push yapilsin mi? (E/H): "
if /i not "%CONFIRM%"=="E" (
    echo Iptal edildi. Sadece "git add" yapildi; commit/push yapmadan cikiyorsunuz.
    pause
    exit /b 0
)

echo 4. Commit...
git commit -m "Gorsel ve veri dosyalarini ekle (images, uploads, data)"
if errorlevel 1 (
    echo Commit atlandi - degisiklik yok veya hata.
) else (
    echo 5. Push...
    git push
    if errorlevel 1 (
        echo [UYARI] Push basarisiz. "git push" komutunu kendiniz calistirin.
    ) else (
        echo.
        echo [TAMAMLANDI] Gorseller GitHub'a gonderildi.
        echo Site: https://ulsybeyza1212.github.io/ozkok_temizlik_site/
    )
)
echo.
pause
