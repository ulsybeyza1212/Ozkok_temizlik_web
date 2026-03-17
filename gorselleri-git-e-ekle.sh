#!/bin/bash
# Görselleri Git'e ekle ve push et (Linux / macOS / Codespaces)
cd "$(dirname "$0")"

echo ""
echo "============================================"
echo "  Görselleri Git'e ekle ve push et"
echo "============================================"
echo ""

if ! command -v git &>/dev/null; then
    echo "[HATA] Git bulunamadı."
    exit 1
fi

echo "1. images/, uploads/, data/ ekleniyor..."
git add images/ uploads/ data/ 2>/dev/null || true

echo "2. .gitignore ve dokümanlar ekleniyor..."
git add .gitignore GITHUB-PAGES.md data/content-fallback.js CODESPACE-KOMUTLAR.md 2>/dev/null || true

echo "3. Durum:"
git status --short
echo ""

read -p "Commit ve push yapılsın mı? (e/h): " confirm
if [[ ! "$confirm" =~ ^[eE]$ ]]; then
    echo "İptal. Sadece git add yapıldı."
    exit 0
fi

echo "4. Commit..."
git commit -m "Görsel ve veri dosyalarını ekle (images, uploads, data)" || echo "Commit atlandı."
echo "5. Push..."
git push && echo "" && echo "[TAMAMLANDI] Görseller GitHub'a gönderildi." && echo "Site: https://ulsybeyza1212.github.io/ozkok_temizlik_site/"
