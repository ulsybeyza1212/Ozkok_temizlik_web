/**
 * Bloom R / Ozkoç Temizlik - Ana JavaScript
 * HTML ve web.css ile uyumlu etkileşimler
 */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;

  function $(sel, parent) {
    return (parent || doc).querySelector(sel);
  }

  function $$(sel, parent) {
    return Array.prototype.slice.call((parent || doc).querySelectorAll(sel), 0);
  }

  // --- 1. Mobil/Tablet menü (hamburger) aç/kapa
  (function initNavMenu() {
    var burger = $('.menu-burger-wrapper');
    var navMenu = $('.nav-menu');
    var navLinks = $$('.nav-menu .nav-link');
    var navOpenClass = 'nav-open';

    if (!burger || !navMenu) return;

    function openMenu() {
      body.classList.add(navOpenClass);
      burger.classList.add('w--open');
      navMenu.setAttribute('aria-hidden', 'false');
    }

    function closeMenu() {
      body.classList.remove(navOpenClass);
      burger.classList.remove('w--open');
      navMenu.setAttribute('aria-hidden', 'true');
    }

    function toggleMenu() {
      if (body.classList.contains(navOpenClass)) closeMenu();
      else openMenu();
    }

    burger.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      toggleMenu();
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains(navOpenClass)) closeMenu();
    });
  })();

  // --- 2. Sepet (cart) modal aç/kapa
  (function initCart() {
    var cartOpen = $('.w-commerce-commercecartopenlink');
    var cartClose = $('.w-commerce-commercecartcloselink');
    var cartWrapper = $('.w-commerce-commercecartcontainerwrapper--cartType-modal');

    if (!cartWrapper) return;

    function openCart() {
      cartWrapper.style.display = 'flex';
      body.style.overflow = 'hidden';
    }

    function closeCart() {
      cartWrapper.style.display = '';
      body.style.overflow = '';
    }

    if (cartOpen) {
      cartOpen.addEventListener('click', function (e) {
        e.preventDefault();
        openCart();
      });
    }

    if (cartClose) {
      cartClose.addEventListener('click', function (e) {
        e.preventDefault();
        closeCart();
      });
    }

    cartWrapper.addEventListener('click', function (e) {
      if (e.target === cartWrapper) closeCart();
    });
  })();

  // --- 3. Özel fare imleci (sadece masaüstü) — siyah nokta imlecin tam üzerinde, akıcı takip
  (function initCustomCursor() {
    var wrapper = $('.mouse-wrapper');
    var cursor = wrapper ? $('.mouse', wrapper) : null;
    var isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!wrapper || !cursor || isTouch) {
      if (wrapper) wrapper.style.display = 'none';
      return;
    }

    var x = 0, y = 0, cx = 0, cy = 0;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    // Noktanın merkezi imleçle aynı yerde olsun: wrapper ortalandığı için hedef = (clientX - vw/2, clientY - vh/2)
    function getTarget(clientX, clientY) {
      return { x: clientX - vw / 2, y: clientY - vh / 2 };
    }

    function tick() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      var s = cursor.classList.contains('is-hover') ? ' scale(1.8)' : '';
      cursor.style.transform = 'translate(' + cx + 'px, ' + cy + 'px)' + s;
      requestAnimationFrame(tick);
    }

    doc.addEventListener('mousemove', function (e) {
      var t = getTarget(e.clientX, e.clientY);
      x = t.x;
      y = t.y;
    });
    tick();

    $$('a, button, [role="button"]').forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        cursor.classList.add('is-hover');
      });
      el.addEventListener('mouseleave', function () {
        cursor.classList.remove('is-hover');
      });
    });
  })();

  // --- 4. Sayfa içi anchor için yumuşak kaydırma
  (function initSmoothScroll() {
    $$('a[href^="#"]').forEach(function (anchor) {
      var id = anchor.getAttribute('href');
      if (id === '#') return;
      var target = $(id);
      if (!target) return;
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  })();

  // --- 5. Scroll animasyonları (Intersection Observer)
  (function initScrollAnimations() {
    var selectors = [
      '.slide-in-from-left-animation',
      '.slide-in-from-right-animation',
      '.slide-up-from-bottom-animation',
      '.slide-up-animation',
      '.slide-down-from-top-animation',
      '.flip-animation'
    ];
    var visibleClass = 'is-visible';
    var list = [];
    selectors.forEach(function (sel) {
      $$(sel).forEach(function (el) {
        list.push(el);
      });
    });
    if (!list.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) entry.target.classList.add(visibleClass);
        });
      },
      { rootMargin: '0px 0px -80px 0px', threshold: 0.1 }
    );
    list.forEach(function (el) {
      observer.observe(el);
    });
  })();

  // --- 6. Works kartları hover
  (function initWorksHover() {
    $$('.works-link-wrapper').forEach(function (wrapper) {
      var iconBox = wrapper.querySelector('.works-icon-wrapper');
      if (!iconBox) return;
      wrapper.addEventListener('mouseenter', function () {
        iconBox.style.opacity = '1';
        iconBox.style.visibility = 'visible';
      });
      wrapper.addEventListener('mouseleave', function () {
        iconBox.style.opacity = '';
        iconBox.style.visibility = '';
      });
    });
  })();

  // --- 7. Navbar scroll durumu
  (function initNavbarScroll() {
    var navbar = $('.navbar');
    if (!navbar) return;
    function onScroll() {
      if (window.scrollY > 50) navbar.classList.add('is-scrolled');
      else navbar.classList.remove('is-scrolled');
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();

  // --- 8. WhatsApp sabit buton (sağ alt köşe)
  (function initWhatsAppFloat() {
    if (!$('body')) return;
    var a = doc.createElement('a');
    a.href = 'https://wa.me/905396569565';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'whatsapp-float';
    a.setAttribute('aria-label', 'WhatsApp ile iletişime geçin');
    a.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
    body.appendChild(a);
  })();

})();
