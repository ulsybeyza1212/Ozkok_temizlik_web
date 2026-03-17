# GitHub Pages’te Görsellerin Görünmesi

Görseller GitHub’da veya yayında görünmüyorsa aşağıdakileri kontrol edin.

## 1. Görsel klasörleri repoda mı?

`images/`, `uploads/` ve `data/` klasörleri mutlaka Git’e eklenip push edilmiş olmalı.

```bash
git add images/ uploads/ data/
git status   # listede olduklarını kontrol edin
git commit -m "Görsel ve veri dosyalarını ekle"
git push
```

GitHub repo sayfasında bu klasörlerin ve içlerindeki dosyaların göründüğünden emin olun.

## 2. Göreli yollar

Sitede görsel yolları **göreli** (başında `/` olmadan) kullanılıyor, örneğin:

- `images/logo1.png`
- `uploads/dosya.png`

Bu sayede hem localhost hem GitHub Pages (`https://kullanici.github.io/repo-adi/`) doğru çalışır.

## 3. GitHub Pages proje adresi

Site adresiniz şöyleyse:

`https://kullanici.github.io/ozkok_temizlik/`

- `index.html` → `https://kullanici.github.io/ozkok_temizlik/index.html`
- `images/logo1.png` → `https://kullanici.github.io/ozkok_temizlik/images/logo1.png`

Yani görsellerin yüklenmesi için `images/` ve `uploads/` gerçekten repoda olmalı.

## 4. Büyük dosyalar

GitHub tek dosya için 100 MB sınırı koyar. Daha büyük görseller varsa:

- Boyutları küçültün veya
- [Git LFS](https://git-lfs.github.com/) kullanın.

## 5. Önbellek

Bazen tarayıcı veya GitHub CDN eski hali tutar. Bir kez:

- Tarayıcıda Ctrl+Shift+R (zorunlu yenileme) yapın veya
- Birkaç dakika bekleyip tekrar deneyin.

---

**Özet:** Görsellerin görünmesi için `images/`, `uploads/` ve `data/` klasörlerini ekleyip commit ve push etmeniz yeterli; yollar zaten göreli ve GitHub Pages ile uyumlu.
