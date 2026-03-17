# Projeyi GitHub'a Eklerken – Görseller Dahil

Bu projeyi GitHub'a **ilk kez** eklerken aşağıdaki adımları izleyin. Böylece canlı sitede **eklediğiniz görseller** boş değil, kendi yüklediğiniz görseller olarak görünür.

---

## Önemli: Bu klasörler mutlaka repoda olmalı

| Klasör    | İçeriği |
|----------|---------|
| **images/** | Logo (logo1.png), çalışmalar (a.png, b.png, c.png, d.png), iş birlikleri logoları (55 (1).png vb.) |
| **uploads/** | Hero kartları, hakkımızda, kurumsal, paket görselleri (admin panelinden yüklenenler) |
| **data/**    | content.json, content-fallback.js (görsel yolları burada) |

Bu üç klasör **commit edilmezse** GitHub Pages'te görseller **boş** veya kırık görünür.

---

## Yöntem 1: Script ile (tek tık)

### Windows
Proje klasöründe **`githuba-ekle.bat`** dosyasına çift tıklayın. Script:
- `images/`, `uploads/`, `data/` klasörlerini
- Tüm HTML, CSS, JS ve diğer proje dosyalarını

Git'e ekler. Sonra siz sadece `git push` yaparsınız.

### Mac / Linux / Codespaces
Terminalde:
```bash
chmod +x githuba-ekle.sh
./githuba-ekle.sh
```

---

## Yöntem 2: Komutları elle yazmak

Git’in yüklü olduğu terminalde proje klasörüne gidin, sonra:

```bash
# 0. Henüz git yoksa (sadece ilk seferde)
git init

# 1. Görsel ve veri klasörlerini ekle (zorunlu)
git add images/
git add uploads/
git add data/

# 2. Proje dosyalarını ekle
git add .

# 3. node_modules'ü çıkar (zaten .gitignore'da olmalı)
git reset HEAD node_modules 2>/dev/null || true

# 4. Ne eklendiğine bak
git status

# 5. Commit
git commit -m "Özkök Temizlik sitesi - görseller ve tüm dosyalar"

# 6. GitHub'a gönder (önce GitHub'da boş repo oluşturun)
git remote add origin https://github.com/KULLANICI_ADINIZ/REPO_ADINIZ.git
git branch -M main
git push -u origin main
```

`KULLANICI_ADINIZ` ve `REPO_ADINIZ` yerine kendi GitHub kullanıcı adınızı ve repo adınızı yazın.

---

## GitHub'da repo oluşturma

1. https://github.com/new adresine gidin.
2. **Repository name:** örn. `ozkok_temizlik` veya `Ozkok_temizlik_web`.
3. **Public** seçin, **Create repository** deyin.
4. "Add existing repository" kısmındaki URL’i kopyalayın (örn. `https://github.com/ulsybeyza1212/ozkok_temizlik.git`).
5. Yukarıdaki komutlarda `git remote add origin ...` satırında bu URL’i kullanın.

---

## GitHub Pages açma

1. Repo sayfasında **Settings** → **Pages**.
2. **Source:** Deploy from a branch.
3. **Branch:** `main`, klasör **/ (root)**.
4. **Save**.
5. Birkaç dakika sonra site şu adreste açılır:  
   `https://KULLANICI_ADINIZ.github.io/REPO_ADINIZ/`

---

## Kontrol listesi

- [ ] `images/` klasörü ve içindeki dosyalar commit edildi
- [ ] `uploads/` klasörü ve içindeki dosyalar commit edildi  
- [ ] `data/` klasörü (content.json, content-fallback.js) commit edildi
- [ ] `.gitignore` var ve içinde `node_modules/` yazıyor (images, uploads, data yok)
- [ ] `git push` yapıldı
- [ ] GitHub Pages açıldı (Settings → Pages)
- [ ] Site adresi açıldığında hero ve diğer görseller kendi yüklediğiniz görseller olarak görünüyor

Bu adımları uyguladığınızda projeyi GitHub'a eklediğinizde eklediğiniz görseller boş değil, kendi görselleriniz olarak görünecektir.
