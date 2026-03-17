# Görsellerin GitHub'da Görünmesi – Adım Adım Rehber

Bu rehberi **baştan sona** takip edin. Her adımı sırayla yapın.

---

## ADIM 1: Git kurulu mu?

1. **Cursor** veya **VS Code** açın.
2. Üst menüden **Terminal** → **Yeni Terminal** tıklayın (veya `Ctrl + `` ` tuşlarına basın).
3. Açılan terminale **tam olarak** şunu yazıp **Enter**a basın:
   ```
   git --version
   ```
4. **Sonuç ne olmalı?**
   - `git version 2.x.x` gibi bir satır görürseniz → Git kurulu, **Adım 2**ye geçin.
   - `'git' tanınmıyor` veya `is not recognized` yazıyorsa → Git kurulu değil. https://git-scm.com/download/win adresinden indirip kurun. Kurulumdan sonra Cursor’u **kapatıp tekrar açın**, tekrar `git --version` yazın.

---

## ADIM 2: Proje klasörüne girin

Terminalde şunu yazıp **Enter**a basın (kendi proje yolunuzu kullanın):

```
cd d:\ozkok_temizlik
```

Projeniz başka bir yerdeyse örnek:
- `cd C:\Users\BEYZA\Desktop\ozkok_temizlik`
- `cd D:\projeler\ozkok_temizlik`

Yol doğruysa bir sonraki satırda aynı yol görünür; hata vermez.

---

## ADIM 3: Bu bir Git projesi mi?

Terminalde yazıp Enter’a basın:

```
git status
```

**Ne olabilir?**

- **A)** “fatal: not a git repository” veya “git repository değil” yazıyorsa → Henüz Git başlatılmamış. Şunu yazın:
  ```
  git init
  ```
  Enter’a basın. Sonra tekrar `git status` yazın.

- **B)** “On branch main” veya “nothing to commit” veya bir sürü dosya adı görüyorsanız → Zaten Git projesi. **Adım 4**e geçin.

---

## ADIM 4: Görsel klasörlerini ekleyin

Terminalde **sırayla** şu komutları yazın. Her satırdan sonra **Enter**a basın.

```
git add images/
```

```
git add uploads/
```

```
git add data/
```

**Not:** “pathspec 'images/' did not match” gibi bir uyarı görürseniz, o klasör o dizinde yok demektir. Diğer komutlara devam edin. Önemli olan `uploads/` ve `images/` varsa eklenmesi.

---

## ADIM 5: Tüm projeyi ekleyin

```
git add .
```

Bu komut, görsel klasörleri dışında kalan tüm dosyaları da (HTML, CSS, JS vb.) ekler.

---

## ADIM 6: Ne eklendiğine bakın

```
git status
```

Şunları görmelisiniz (veya benzeri):

- `images/` veya `new file: images/...` satırları
- `uploads/` veya `new file: uploads/...` satırları
- `data/` veya `new file: data/...` satırları
- Başka dosyalar (index.html, web.css vb.)

Eğer **sadece** “nothing to commit, working tree clean” yazıyorsa, her şey zaten daha önce eklenmiş demektir. **Adım 8**e gidip sadece `git push` yapabilirsiniz.

---

## ADIM 7: Commit (yerel kayıt) yapın

```
git commit -m "Gorseller ve site dosyalari eklendi"
```

Enter’a basın.

- “X files changed” veya “Y insertions” gibi bir çıktı görürseniz → Commit başarılı, **Adım 8**e geçin.
- “nothing to commit” yazıyorsa → Zaten commit edilmiş; doğrudan **Adım 8**e geçin.

---

## ADIM 8: GitHub’da repo oluşturun (henüz yoksa)

1. Tarayıcıda **https://github.com** adresine gidin ve giriş yapın.
2. Sağ üstte **+** → **New repository** tıklayın.
3. **Repository name** kutusuna bir isim yazın (örn. `ozkok_temizlik` veya `Ozkok_temizlik_web`). Küçük harf ve tire kullanın.
4. **Public** seçili kalsın.
5. **“Add a README file”** veya **“Initialize with .gitignore”** işaretlemeyin; repo **boş** kalsın.
6. **Create repository** butonuna tıklayın.
7. Açılan sayfada **“push an existing repository from the command line”** bölümünü bulun. Orada iki veya üç satır komut görünecek. Bir sonraki adımda bunları kullanacağız.

---

## ADIM 9: GitHub’a bağlayın ve gönderin

GitHub’da repo oluşturduktan sonra sayfada şöyle bir kutu görürsünüz:

```
git remote add origin https://github.com/KULLANICI_ADINIZ/REPO_ADINIZ.git
git branch -M main
git push -u origin main
```

**KULLANICI_ADINIZ** ve **REPO_ADINIZ** yerine kendi kullanıcı adınızı ve az önce yazdığınız repo adını kullanın.

Terminale dönün ve **sırayla** şunları yazın (kendi URL’inizle):

```
git remote add origin https://github.com/ulsybeyza1212/ozkok_temizlik.git
```

(Örnek; siz kendi kullanıcı adı ve repo adınızı yazın.)

```
git branch -M main
```

```
git push -u origin main
```

**Not:** İlk kez push’ta kullanıcı adı ve şifre (veya Personal Access Token) isteyebilir. GitHub artık şifre yerine **token** istiyor olabilir. Token oluşturmak için: GitHub → Settings → Developer settings → Personal access tokens.

Push başarılı olunca “Enumerating objects...”, “Writing objects: 100%” gibi satırlar görürsünüz.

---

## ADIM 10: GitHub Pages’i açın

1. GitHub’da **kendi reponuzun** sayfasına gidin (örn. github.com/ulsybeyza1212/ozkok_temizlik).
2. Üstte **Settings** sekmesine tıklayın.
3. Sol menüden **Pages** (veya “Pages” araması yapın) tıklayın.
4. **Build and deployment** bölümünde:
   - **Source:** “Deploy from a branch” seçin.
   - **Branch:** “main” seçin, yanındaki klasör **/ (root)** olsun.
5. **Save** butonuna basın.
6. Birkaç dakika bekleyin. Sayfa üzerinde “Your site is live at https://KULLANICI.github.io/REPO/” gibi bir adres çıkacak.

---

## ADIM 11: Siteyi kontrol edin

1. Tarayıcıda şu adresi açın (kendi kullanıcı adı ve repo adınızla):
   ```
   https://ulsybeyza1212.github.io/ozkok_temizlik/
   ```
2. **Ctrl + Shift + R** ile sayfayı zorla yenileyin (önbelleği temizleyerek).
3. Ana sayfada **hero kartları** ve **diğer görseller** (hakkımızda, kurumsal vb.) artık kendi yüklediğiniz görseller olarak görünüyor olmalı.

---

## ADIM 12: Görseller hâlâ boşsa

1. GitHub repo sayfasında **uploads** ve **images** klasörlerine tıklayın. İçlerinde dosya görüyor musunuz?
   - **Görmüyorsanız** → Bu klasörler push edilmemiş. **Adım 4–7**yi tekrar yapıp **Adım 9**daki `git push`ı tekrar çalıştırın.
2. Repoda klasörler varsa, 2–3 dakika bekleyip siteyi tekrar **Ctrl+Shift+R** ile yenileyin.
3. Hâlâ boşsa, tarayıcıda **F12** → **Network** sekmesi → sayfayı yenileyin. Kırmızı (failed) olan isteklerden birinin adresi `uploads/` veya `images/` ile bitiyorsa, o dosya sunucuda yok demektir; klasörleri tekrar ekleyip push ettiğinizden emin olun.

---

## Özet tablo

| Adım | Ne yapıyorsunuz        | Komut / işlem |
|------|------------------------|----------------|
| 1    | Git var mı?            | `git --version` |
| 2    | Proje klasörüne git    | `cd d:\ozkok_temizlik` |
| 3    | Git repo mu?           | `git status` veya `git init` |
| 4    | Görsel klasörlerini ekle | `git add images/` `git add uploads/` `git add data/` |
| 5    | Tüm dosyaları ekle     | `git add .` |
| 6    | Kontrol                | `git status` |
| 7    | Yerel kayıt            | `git commit -m "Gorseller ve site dosyalari eklendi"` |
| 8    | GitHub’da repo oluştur | github.com → New repository |
| 9    | Bağla ve gönder        | `git remote add origin ...` `git push -u origin main` |
| 10   | GitHub Pages aç        | Repo → Settings → Pages → main branch |
| 11   | Siteyi aç              | https://KULLANICI.github.io/REPO/ |
| 12   | Boşsa kontrol          | uploads/images repoda mı? F12 → Network |

---

Bu adımları sırayla uyguladığınızda projeyi GitHub’a eklemiş ve görsellerin sitede görünmesini sağlamış olursunuz.
