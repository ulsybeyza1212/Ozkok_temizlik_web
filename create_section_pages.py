# -*- coding: utf-8 -*-
"""Anasayfa bölümlerini ayrı HTML sayfalarına böler."""
import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Ortak head (kısa)
HEAD = '''<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <link href="web.css" rel="stylesheet" type="text/css"/>
'''

# Navbar (index'teki ile aynı)
NAVBAR = '''        <div class="navbar w-nav" role="banner">
            <div class="container-nav w-container">
                <a href="index.html" class="logo-brand w-nav-brand">
                    <img loading="lazy" src="https://cdn.prod.website-files.com/681b04c67ed0d3f6f2904e8d/682040848b86b23311bd6099_Bloom%20Logo.png" alt="logo" sizes="(max-width: 991px) 96px, 7vw" srcset="https://cdn.prod.website-files.com/681b04c67ed0d3f6f2904e8d/682040848b86b23311bd6099_Bloom%20Logo-p-500.png 500w, https://cdn.prod.website-files.com/681b04c67ed0d3f6f2904e8d/682040848b86b23311bd6099_Bloom%20Logo.png 1009w" class="logo"/>
                </a>
                <nav class="section-nav" role="navigation">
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
                </nav>
            </div>
        </div>
'''

SCRIPTS = '''
        <script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js" type="text/javascript" crossorigin="anonymous"></script>
        <script src="content-loader.js" type="text/javascript"></script>
        <script src="main.js" type="text/javascript"></script>
    </body>
</html>
'''

def extract_between(text, start_marker, end_marker):
    a = text.find(start_marker)
    if a == -1:
        return None
    b = text.find(end_marker, a)
    if b == -1:
        return None
    return text[a:b + len(end_marker)]

def extract_after_until(text, after_marker, until_marker):
    a = text.find(after_marker)
    if a == -1:
        return None
    start = a
    b = text.find(until_marker, start)
    if b == -1:
        return None
    return text[start:b + len(until_marker)]

# İçerik alanı: mouse-wrapper sonrasından script'lerden önce
main_start = content.find('<div data-w-id="355065fb-6520-0a1f-949e-98567b8e7525" class="mouse-wrapper">')
main_end = content.find('<script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery')
if main_start == -1 or main_end == -1:
    print("Main content bounds not found")
    exit(1)
main_content = content[main_start:main_end]

def write_page(filename, title, section_html):
    body_start = '    <body class="body">\n'
    full = (HEAD + '    <title>' + title + '</title>\n</head>\n' + body_start +
            NAVBAR + '\n        ' + section_html.strip() + '\n' + SCRIPTS)
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(full)
    print('Created', filename)

# Hero: hero-section
s = extract_between(main_content, '<section class="hero-section background-white">', '</section>')
if s:
    write_page('hero.html', 'Hero - Özkoç Temizlik', '<div class="mouse-wrapper"><div class="mouse"></div></div>\n        ' + s)

# Marka: Sketch to Screen section (flex-content-wrapper)
s = extract_between(main_content, '<section class="section">', '</section>')
# İkinci section (Marka) flex-content-wrapper içeriyor
idx = main_content.find('flex-content-wrapper')
if idx != -1:
    section_start = main_content.rfind('<section class="section">', 0, idx)
    section_end = main_content.find('</section>', idx) + len('</section>')
    s = main_content[section_start:section_end]
    write_page('marka.html', 'Marka - Özkoç Temizlik', '<div class="mouse-wrapper"></div>\n        ' + s)

# Çalışmalar: WORKS başlık + works-wrapper
s1 = extract_between(main_content, '<section id="works" class="section slide-up-animation">', '</section>')
s2 = extract_between(main_content, '<div class="works-wrapper">', '</div>\n            </div>\n        </section>')
if s2:
    s2 = '<section class="section">\n            <div class="w-layout-blockcontainer container-full overflow w-container">\n                ' + s2 + '\n            </div>\n        </section>'
write_page('calismalar.html', 'Çalışmalar - Özkoç Temizlik', (s1 or '') + '\n        ' + (s2 or ''))

# Hizmetler: Services başlık + features-grid section
s1 = extract_between(main_content, '<h1 class="centered flip-animation">Services</h1>', '</div>\n            </div>\n        </section>')
if s1:
    s1 = '<section class="section slide-up-animation">\n            <div class="w-layout-blockcontainer container-full padding-72px overflow w-container">\n                <div class="space-large"></div>\n                ' + s1
idx = main_content.find('w-layout-grid features-grid')
if idx != -1:
    sec_start = main_content.rfind('<section class="section">', 0, idx)
    sec_end = main_content.find('</section>', idx) + len('</section>')
    s2 = main_content[sec_start:sec_end]
    write_page('hizmetler-anasayfa.html', 'Hizmetler - Özkoç Temizlik', (s1 or '') + '\n        ' + s2)

# Vizyonumuz: Our Vision + flex-images-wrapper
idx = main_content.find('Our Vision')
if idx != -1:
    sec_start = main_content.rfind('<section class="section">', 0, idx)
    sec_end = main_content.find('</section>', main_content.find('flex-images-wrapper', idx)) + len('</section>')
    s = main_content[sec_start:sec_end]
    write_page('vizyonumuz.html', 'Vizyonumuz - Özkoç Temizlik', '<div class="mouse-wrapper"></div>\n        ' + s)

# Özellikler: features-card block
idx = main_content.find('class="features-card"')
if idx != -1:
    sec_start = main_content.rfind('<section class="section slide-up-animation">', 0, idx)
    sec_end = main_content.find('</section>', main_content.find('COLLAB', idx)) + len('</section>')
    s = main_content[sec_start:sec_end]
    write_page('ozellikler.html', 'Özellikler - Özkoç Temizlik', s)

# Galeri: hide-section (image-full + image-half)
idx = main_content.find('class="hide-section"')
if idx != -1:
    sec_end = main_content.find('</div>', main_content.find('image-half', idx))
    div_end = main_content.find('</section>', sec_end) + len('</section>')
    div_end = main_content.find('</div>', div_end) + len('</div>')
    s = main_content[idx:div_end]
    write_page('galeri.html', 'Galeri - Özkoç Temizlik', '<div class="mouse-wrapper"></div>\n        ' + s)

# Innovation: about-card-images section
idx = main_content.find('about-card-images')
if idx != -1:
    sec_start = main_content.rfind('<section class="section">', 0, idx)
    sec_end = main_content.find('</section>', main_content.find('Learn More', idx)) + len('</section>')
    s = main_content[sec_start:sec_end]
    write_page('innovation.html', 'Innovation - Özkoç Temizlik', s)

# Blog: blog-title-block section
idx = main_content.find('blog-title-block')
if idx != -1:
    sec_start = main_content.rfind('<section class="section">', 0, idx)
    sec_end = main_content.find('</section>', main_content.find('blog-flex', idx)) + len('</section>')
    # Tüm blog section'ı al (iç içe section yok)
    sec_end = main_content.find('</section>', sec_end) + len('</section>')
    s = main_content[sec_start:sec_end]
    write_page('blog.html', 'Blog - Özkoç Temizlik', s)

# İletişim: id="iletisim" section
idx = content.find('id="iletisim"')
if idx != -1:
    sec_start = content.rfind('<section', 0, idx)
    sec_end = content.find('</section>', idx)
    # Footer tek section içinde, script'ten önceki son section
    sec_end = content.find('<script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery', sec_end) - 1
    sec_end = content.rfind('</section>', 0, sec_end) + len('</section>')
    s = content[sec_start:sec_end]
    write_page('iletisim.html', 'İletişim - Özkoç Temizlik', '<div class="mouse-wrapper"></div>\n        ' + s)

print('Done.')
