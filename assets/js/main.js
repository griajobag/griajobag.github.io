// DasPOSHub — interaksi kecil tanpa library (menu, animasi, galeri, lightbox).
(function () {
  // Nomor WhatsApp untuk semua tombol [data-wa]. Ubah di sini saja.
  var WA_NUMBER = '62881027052310';

  // Alamat demo DASPOS Kasir. Kosongkan ('') untuk menyembunyikan semua tombol "Coba demo".
  // Akun demo tidak ditampilkan di website: dikirim lewat WhatsApp oleh pemilik.
  var DEMO_URL = 'https://demoksr.dasposhub.com/';

  document.querySelectorAll('[data-demo]').forEach(function (a) {
    if (!DEMO_URL) {
      a.remove();
      return;
    }
    a.href = DEMO_URL;
    a.target = '_blank';
    a.rel = 'noopener';
  });

  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var text = a.getAttribute('data-wa') || 'Halo, saya ingin bertanya tentang produk DasPOSHub.';
    a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // Header berlatar saat halaman di-scroll
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu mobile
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.querySelector('.mobile-menu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Animasi muncul saat terlihat
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // Penanda menu aktif sesuai section
  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  if (links.length) {
    var sections = Array.prototype.map.call(links, function (l) { return document.querySelector(l.getAttribute('href')); });
    var mark = function () {
      var current = -1;
      sections.forEach(function (s, i) { if (s && window.scrollY >= s.offsetTop - 160) current = i; });
      links.forEach(function (l, i) { l.classList.toggle('active', i === current); });
    };
    window.addEventListener('scroll', mark, { passive: true });
    mark();
  }

  // Galeri bertab (halaman detail)
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var tabs = g.querySelectorAll('.gallery-tab');
    var panels = g.querySelectorAll('.gallery-panel');
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t, j) { t.setAttribute('aria-selected', i === j ? 'true' : 'false'); });
        panels.forEach(function (p, j) { p.hidden = i !== j; });
      });
    });
  });

  // Lightbox: klik gambar bertanda [data-zoom]
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<img alt=""><button type="button" aria-label="Tutup">&times;</button>';
  document.body.appendChild(box);
  var boxImg = box.querySelector('img');
  var close = function () { box.classList.remove('open'); document.body.style.overflow = ''; };
  document.addEventListener('click', function (e) {
    var img = e.target.closest('[data-zoom]');
    if (!img) return;
    boxImg.src = img.currentSrc || img.src;
    boxImg.alt = img.alt;
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  box.addEventListener('click', function (e) { if (e.target !== boxImg) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  // Tahun di footer
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
