# Görsellerin GitHub Pages'te Çıkması İçin Kontrol

Sitede "bizim görsellerimiz yok" diyorsanız aşağıdakileri kontrol edin.

## 1. Bu klasörler repoda olmalı

GitHub repo sayfanızda (**github.com/ulsybeyza1212/...**) şu klasörler **görünüyor** olmalı:

- **uploads/** – hero kartları, hakkımızda, kurumsal, paket görselleri (örn. `1772563518290-w4fjgwon6t.png`)
- **images/** – çalışmalar (a.png, b.png, c.png, d.png), iş birlikleri logoları (55 (1).png vb.), logo (logo1.png)
- **data/** – content.json ve content-fallback.js

Repo kökünde bu isimlerle klasörleri açıp içinde dosya görüyorsanız doğru.

## 2. Eksikse ekleyip push edin

Terminalde (Cursor, VS Code veya Git Bash):

```bash
cd proje-klasörünüz
git add uploads/ images/ data/
git status
git commit -m "Görsel ve veri klasörlerini ekle"
git push
```

## 3. Hangi adresten açıyorsunuz?

- Repo adı **ozkok_temizlik_site** ise: `https://ulsybeyza1212.github.io/ozkok_temizlik_site/`
- Repo adı **Ozkok_temizlik_web** ise: `https://ulsybeyza1212.github.io/Ozkok_temizlik_web/`

Doğru repo ve doğru adresle açın. Push’tan sonra 1–2 dakika bekleyip **Ctrl+Shift+R** ile sayfayı zorla yenileyin.

## 4. Yapılan son kod değişikliği

`index.html` içine **gömülü yedek** eklendi: `data/content-fallback.js` yüklenmese bile hero ve ana sayfa görsel yolları (uploads/, images/) uygulanır. Yine de görsellerin görünmesi için **uploads/** ve **images/** klasörlerinin repoda olması şart.
