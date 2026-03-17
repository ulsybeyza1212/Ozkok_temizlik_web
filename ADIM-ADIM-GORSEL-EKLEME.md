# Görselleri GitHub'a Ekleme – Adım Adım

Bu rehberi takip ederek `images/`, `uploads/` ve `data/` klasörlerini GitHub’a gönderip sitenizdeki görsellerin **https://ulsybeyza1212.github.io/ozkok_temizlik_site/** adresinde görünmesini sağlayacaksınız.

---

## Hangi ortamdasınız?

- **Bilgisayarınızda (Windows)** → Bölüm A  
- **GitHub Codespaces** → Bölüm B  

---

# Bölüm A: Windows bilgisayarınızda

## Adım 1: Git kurulu mu kontrol edin

1. **Cursor** veya **VS Code** açın.
2. Üst menüden **Terminal → Yeni Terminal** (veya `Ctrl + `` `) açın.
3. Terminale **sadece** şunu yazıp Enter’a basın (başına `bash` veya başka bir şey yazmayın):
   ```
   git --version
   ```
4. **“git is not recognized”** yazıyorsa Git kurulu değildir veya PATH’te değildir.  
   - https://git-scm.com/download/win adresinden indirip kurun.  
   - Kurulumdan sonra Cursor’u kapatıp tekrar açın ve tekrar `git --version` deneyin.

---

## Adım 2: Proje klasörüne gidin

Terminalde şunu yazıp Enter’a basın (kendi proje yolunuzu kullanın):

```bash
cd d:\ozkok_temizlik
```

*(Projeniz başka bir sürücüdeyse, örneğin `cd C:\Users\BEYZA\ozkok_temizlik` yazabilirsiniz.)*

---

## Adım 3: Görsel klasörlerini Git’e ekleyin

Sırayla şu komutları yazıp her birinden sonra Enter’a basın:

```bash
git add images/
```

```bash
git add uploads/
```

```bash
git add data/
```

Hata alırsanız (örneğin “pathspec did not match”) o klasör o dizinde yok demektir; diğer komutlara geçin.

---

## Adım 4: Ek dosyaları da ekleyin

```bash
git add .gitignore GITHUB-PAGES.md data/content-fallback.js
```

---

## Adım 5: Ne eklendiğine bakın

```bash
git status
```

Listede **images**, **uploads**, **data** veya bir sürü dosya adı görünmeli. “nothing to commit” yazıyorsa zaten hepsi eklenmiş demektir; Adım 7’ye geçip sadece push yapabilirsiniz.

---

## Adım 6: Commit (yerel kayıt) yapın

```bash
git commit -m "Gorsel ve veri dosyalarini ekle"
```

“X files changed” veya “1 file changed” gibi bir çıktı görürseniz commit başarılıdır.

---

## Adım 7: GitHub’a gönderin (push)

```bash
git push
```

İlk seferde kullanıcı adı ve şifre (veya token) isteyebilir. GitHub’a giriş yaptıktan sonra push tamamlanır.

---

## Adım 8: Kontrol edin

1. Tarayıcıda şu adrese gidin:  
   **https://github.com/ulsybeyza1212/ozkok_temizlik_site**
2. Repoda **uploads**, **images**, **data** klasörlerini görüyor musunuz?
3. Birkaç dakika sonra siteyi açın:  
   **https://ulsybeyza1212.github.io/ozkok_temizlik_site/**  
   Görsellerin artık görünmesi gerekir.

---

# Bölüm B: GitHub Codespaces’ta

## Adım 1: Terminal açın

Codespaces’ta projeyi açtıktan sonra **Terminal → New Terminal** ile terminali açın. Zaten proje kökündesiniz (`/workspaces/ozkok_temizlik_site`).

---

## Adım 2: Görsel klasörlerini ekleyin

Tek satırda:

```bash
git add images/ uploads/ data/ .gitignore GITHUB-PAGES.md data/content-fallback.js
```

---

## Adım 3: Duruma bakın

```bash
git status
```

Eklenen dosyalar yeşil veya “new file” olarak listelenir.

---

## Adım 4: Commit yapın

```bash
git commit -m "Gorsel ve veri dosyalarini ekle"
```

---

## Adım 5: Push yapın

```bash
git push
```

Codespaces’ta GitHub hesabınızla giriş zaten olduğu için ekstra şifre istemeyebilir.

---

## Adım 6: Kontrol

- GitHub’da repoda **uploads**, **images**, **data** klasörlerini kontrol edin.
- **https://ulsybeyza1212.github.io/ozkok_temizlik_site/** adresinde sayfayı yenileyip görsellerin gelip gelmediğine bakın.

---

# Özet tablo

| Adım | Ne yapıyorsunuz        | Komut / işlem                          |
|------|------------------------|----------------------------------------|
| 1    | Git / ortam kontrolü   | `git --version` veya terminal açmak    |
| 2    | Proje klasörüne git    | `cd d:\ozkok_temizlik` (veya Codespaces’ta otomatik) |
| 3    | Klasörleri ekle        | `git add images/ uploads/ data/`       |
| 4    | Ek dosyaları ekle      | `git add .gitignore ...`               |
| 5    | Duruma bak             | `git status`                           |
| 6    | Yerel kayıt            | `git commit -m "Gorsel ve veri dosyalarini ekle"` |
| 7    | GitHub’a gönder        | `git push`                             |
| 8    | Kontrol                | GitHub repo + GitHub Pages sitesi     |

---

# Sık karşılaşılan sorunlar

**“git is not recognized”**  
→ Git kurulu değil. Bölüm A, Adım 1’e bakın.

**“pathspec 'images/' did not match any files”**  
→ O klasör o dizinde yok veya boş. `images` klasörünün `d:\ozkok_temizlik\images` (veya Codespaces’ta `images`) olduğundan emin olun.

**“nothing to commit, working tree clean”**  
→ Zaten her şey commit edilmiş. Sadece `git push` yapın.

**“Permission denied” / “Authentication failed”**  
→ GitHub’a giriş gerekir. Windows’ta Credential Manager’dan GitHub hesabınızı ekleyin veya GitHub’da Personal Access Token oluşturup şifre yerine onu kullanın.

**Push sonrası görseller hâlâ yok**  
→ 2–3 dakika bekleyin; GitHub Pages bazen gecikmeli güncellenir. Sayfada Ctrl+F5 ile zorla yenileyin.

---

Bu adımları uyguladıktan sonra görseller repoda ve canlı sitede görünecektir.
