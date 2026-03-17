/**
 * Özkök Temizlik - İçerik yükleyici
 * /api/content'dan veriyi alır; data-content ve data-content-src ile doldurur.
 */
(function () {
  'use strict';

  function getByPath(obj, path) {
    if (!obj || !path) return null;
    var parts = path.split('.');
    var o = obj;
    for (var i = 0; i < parts.length; i++) {
      o = o && o[parts[i]];
    }
    return o !== undefined && o !== null ? o : null;
  }

  /** Root-relative (/uploads/...) veya göreli (images/...) yolları file:// ile açıldığında da çalışır hale getirir. */
  function toRelativeUrl(url) {
    if (!url || typeof url !== 'string') return url;
    var u = url.trim();
    if (u.indexOf('http://') === 0 || u.indexOf('https://') === 0 || u.indexOf('//') === 0 || u.indexOf('data:') === 0) return u;
    if (u.indexOf('/') === 0) return u.slice(1);
    return u;
  }

  function isEmbedVideoUrl(url) {
    if (!url || typeof url !== 'string') return false;
    var u = url.trim().toLowerCase();
    return u.indexOf('youtube.com') !== -1 || u.indexOf('youtu.be') !== -1 || u.indexOf('vimeo.com') !== -1;
  }

  function toEmbedUrl(url) {
    if (!url || typeof url !== 'string') return '';
    var u = url.trim();
    var id;
    if (u.indexOf('youtube.com/embed/') !== -1) return u;
    if (u.indexOf('youtube.com/watch?v=') !== -1) {
      id = u.split('v=')[1];
      if (id) id = id.split('&')[0];
      return id ? 'https://www.youtube.com/embed/' + id : u;
    }
    if (u.indexOf('youtu.be/') !== -1) {
      id = u.split('youtu.be/')[1];
      if (id) id = id.split('?')[0];
      return id ? 'https://www.youtube.com/embed/' + id : u;
    }
    if (u.indexOf('vimeo.com/') !== -1) {
      id = u.split('vimeo.com/')[1];
      if (id) id = id.split('?')[0].split('/')[0];
      return id ? 'https://player.vimeo.com/video/' + id : u;
    }
    return u;
  }

  function renderVideoContainer(url) {
    if (!url || !url.trim()) return '';
    url = toRelativeUrl(url.trim());
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    if (isEmbedVideoUrl(url)) {
      var embed = toEmbedUrl(url);
      return '<div class="video-embed-wrap"><iframe src="' + esc(embed) + '" title="Video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
    }
    return '<div class="video-native-wrap"><video controls playsinline preload="metadata" src="' + esc(url) + '"><p>Tarayıcınız video oynatmayı desteklemiyor.</p></video></div>';
  }

  function applyContent(data) {
    if (!data) return;
    window.__CONTENT__ = data;

    document.querySelectorAll('[data-content]').forEach(function (el) {
      var val = getByPath(data, el.getAttribute('data-content'));
      if (val != null && (typeof val === 'string' || typeof val === 'number')) {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-content-src]').forEach(function (el) {
      var val = getByPath(data, el.getAttribute('data-content-src'));
      if (typeof val === 'string' && val) {
        var rel = toRelativeUrl(val);
        var sep = rel.indexOf('?') !== -1 ? '&' : '?';
        var newSrc = rel + sep + 'v=' + Date.now();
        if (!el.dataset.fallbackSrc) el.dataset.fallbackSrc = el.src || '';
        el.onerror = function () { if (this.dataset.fallbackSrc) this.src = this.dataset.fallbackSrc; };
        el.src = newSrc;
        el.removeAttribute('srcset');
        el.classList.add('has-src');
      }
    });

    document.querySelectorAll('[data-content-video]').forEach(function (el) {
      var path = el.getAttribute('data-content-video');
      var url = getByPath(data, path);
      var section = el.closest && el.closest('.video-section');
      if (typeof url === 'string' && url.trim()) {
        el.innerHTML = renderVideoContainer(url);
        el.classList.add('has-video');
        el.style.display = '';
        if (section) section.style.display = '';
      } else {
        el.innerHTML = '';
        el.classList.remove('has-video');
        el.style.display = 'none';
        if (section) section.style.display = 'none';
      }
    });

    document.querySelectorAll('[data-content-instagram]').forEach(function (wrap) {
      var path = wrap.getAttribute('data-content-instagram');
      var url = getByPath(data, path);
      var fallbackImg = wrap.querySelector('.kadin-gucu-fallback-img, img');
      if (typeof url === 'string' && url.trim() && url.indexOf('instagram.com') !== -1) {
        var permalink = url.trim().split('?')[0];
        var container = wrap.querySelector('.instagram-embed-wrap');
        if (!container) {
          container = document.createElement('div');
          container.className = 'instagram-embed-wrap';
          wrap.appendChild(container);
        }
        container.innerHTML = '';
        var blockquote = document.createElement('blockquote');
        blockquote.className = 'instagram-media';
        blockquote.setAttribute('data-instgrm-permalink', permalink);
        blockquote.setAttribute('data-instgrm-version', '14');
        container.appendChild(blockquote);
        if (fallbackImg) fallbackImg.style.display = 'none';
        wrap.classList.add('has-instagram');
        if (!window.__instgrmEmbedLoaded) {
          window.__instgrmEmbedLoaded = true;
          var script = document.createElement('script');
          script.async = true;
          script.src = '//www.instagram.com/embed.js';
          document.body.appendChild(script);
        } else if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === 'function') {
          window.instgrm.Embeds.process();
        }
      } else {
        var container = wrap.querySelector('.instagram-embed-wrap');
        if (container) container.remove();
        wrap.classList.remove('has-instagram');
        if (fallbackImg) fallbackImg.style.display = '';
      }
    });

    document.dispatchEvent(new CustomEvent('contentReady', { detail: data }));
  }

  // Görselleri Webflow animasyonundan ÖNCE uygula; yoksa animasyon opacity:0 veriyor ve sonra güncellenen img kayboluyor
  if (window.__CONTENT_FALLBACK__) {
    applyContent(window.__CONTENT_FALLBACK__);
  }

  fetch('/api/content?t=' + Date.now(), { cache: 'no-store', credentials: 'same-origin', headers: { 'Pragma': 'no-cache', 'Cache-Control': 'no-cache' } })
    .then(function (r) { return r.json(); })
    .then(applyContent)
    .catch(function () {
      if (window.__CONTENT_FALLBACK__) {
        applyContent(window.__CONTENT_FALLBACK__);
        return;
      }
      fetch('data/content.json?v=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(applyContent)
        .catch(function () {
          var el = document.getElementById('content-json');
          if (el && el.textContent) {
            try {
              var data = JSON.parse(el.textContent);
              if (data) applyContent(data);
            } catch (e) {}
          }
        });
    });
})();
