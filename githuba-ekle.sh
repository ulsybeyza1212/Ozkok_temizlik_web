#!/bin/bash
# Projeyi GitHub'a hazırla – görseller dahil
cd "$(dirname "$0")"

echo ""
echo "============================================"
echo "  Projeyi GitHub'a hazırla (görseller dahil)"
echo "============================================"
echo ""

if ! command -v git &>/dev/null; then
    echo "[HATA] Git bulunamadı."
    exit 1
fi

echo "1. Görsel ve veri klasörleri ekleniyor..."
git add images/ uploads/ data/ 2>/dev/null || true
echo "   - images/"
echo "   - uploads/"
echo "   - data/"

echo ""
echo "2. Diğer proje dosyaları ekleniyor..."
git add .

echo ""
echo "3. node_modules çıkarılıyor..."
git reset HEAD node_modules 2>/dev/null || true

echo ""
echo "4. Durum:"
git status --short
echo ""

read -p "Commit yapılsın mı? (e/h): " confirm
if [[ ! "$confirm" =~ ^[eE]$ ]]; then
    echo "İptal. Sadece git add yapıldı."
    exit 0
fi

git commit -m "Özkök Temizlik sitesi - görseller ve tüm dosyalar" && echo "" && echo "[TAMAMLANDI] Şimdi: git remote add origin ... && git push -u origin main" && echo "GITHUB-ILK-EKLEME.md dosyasına bakın."
