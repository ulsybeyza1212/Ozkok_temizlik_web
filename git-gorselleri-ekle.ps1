# Görsel ve veri klasörlerini Git'e ekleyip commit eder.
# GitHub'da görsellerin görünmesi için bu script'i çalıştırın.
# Kullanım: PowerShell'de .\git-gorselleri-ekle.ps1

Set-Location $PSScriptRoot

Write-Host "images/, uploads/, data/ ve ilgili dosyalar ekleniyor..." -ForegroundColor Cyan
git add images/ uploads/ data/ .gitignore GITHUB-PAGES.md 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Hata: Git bulunamadi veya bu bir Git reposu degil. Git kurulu mu?" -ForegroundColor Red
    exit 1
}

git status --short
Write-Host ""
$count = (git status --short | Measure-Object -Line).Lines
if ($count -eq 0) {
    Write-Host "Eklenebilecek yeni degisiklik yok. (Zaten eklenmis olabilir.)" -ForegroundColor Yellow
    exit 0
}

Write-Host "Commit ve push yapmak icin su komutlari calistirin:" -ForegroundColor Green
Write-Host "  git commit -m `"Gorsel ve veri dosyalarini ekle`"" -ForegroundColor White
Write-Host "  git push" -ForegroundColor White
