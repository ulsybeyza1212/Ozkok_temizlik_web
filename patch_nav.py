# -*- coding: utf-8 -*-
with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

start = content.find('<div class="nav-cart-menu-flex">')
end_tag = '</nav>'
end = content.find(end_tag, start)
if end != -1:
    end += len(end_tag)
else:
    end = start

new_nav = '''                <nav class="section-nav" role="navigation">
                    <a href="index.html">Ana Sayfa</a>
                    <a href="hero.html">Hero</a>
                    <a href="marka.html">Marka</a>
                    <a href="calismalar.html">Çalışmalar</a>
                    <a href="hizmetler-anasayfa.html">Hizmetler</a>
                    <a href="vizyonumuz.html">Vizyonumuz</a>
                    <a href="ozellikler.html">Özellikler</a>
                    <a href="galeri.html">Galeri</a>
                    <a href="innovation.html">Innovation</a>
                    <a href="blog.html">Blog</a>
                    <a href="iletisim.html">İletişim</a>
                </nav>'''

out = content[:start] + new_nav + content[end:]
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(out)
print('Navbar replaced OK')
