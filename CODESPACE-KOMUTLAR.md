# GitHub Codespaces'ta çalıştırılacak komutlar

Codespaces **Linux** ortamındadır; Windows yolu (`d:\ozkok_temizlik`) kullanmayın. Terminalde zaten proje kökündesiniz: `/workspaces/ozkok_temizlik_site`

## 1. .gitignore yoksa oluştur

```bash
cat > .gitignore << 'EOF'
# Bağımlılıklar
node_modules/

# Ortam / gizli dosyalar
.env
.env.local
.env.*.local

# IDE / işletim sistemi
.DS_Store
Thumbs.db
*.log
EOF
```

## 2. node_modules'ü takipten çıkar (zaten commit edilmişse)

```bash
git rm -r --cached node_modules 2>/dev/null || true
```

## 3. Görsel ve veri klasörlerini ekle

```bash
git add .gitignore images/ uploads/ data/
git add GITHUB-PAGES.md 2>/dev/null || true
git status
```

## 4. Commit ve push

```bash
git commit -m "Görsel ve veri dosyalarını ekle, node_modules ignore"
git push
```

---

**Tek seferde (kopyala-yapıştır):**

```bash
cat > .gitignore << 'EOF'
node_modules/
.env
.env.local
.env.*.local
.DS_Store
Thumbs.db
*.log
EOF
git rm -r --cached node_modules 2>/dev/null || true
git add .gitignore images/ uploads/ data/
git add GITHUB-PAGES.md 2>/dev/null || true
git status
git commit -m "Görsel ve veri dosyalarını ekle, node_modules ignore"
git push
```
