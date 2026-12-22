(function () {
  var kok = document.documentElement;
  var sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- dil: sayfanın kendi metni Türkçe, İngilizcesi data-en içinde ---- */
  var yazilar = document.querySelectorAll('[data-en]');
  yazilar.forEach(function (n) { n._tr = n.innerHTML; });
  var baslikTr = document.title;
  var dugme = document.querySelector('.dil');

  function dilSec(d, kaydet) {
    yazilar.forEach(function (n) { n.innerHTML = d === 'en' ? n.getAttribute('data-en') : n._tr; });
    kok.lang = d;
    document.title = d === 'en' ? (kok.getAttribute('data-baslik-en') || baslikTr) : baslikTr;
    document.querySelectorAll('[data-href-en]').forEach(function (a) {
      if (!a._tr) a._tr = a.getAttribute('href');
      a.setAttribute('href', d === 'en' ? a.getAttribute('data-href-en') : a._tr);
    });
    if (dugme) {
      dugme.innerHTML = d === 'en' ? '<span>TR</span> <b>EN</b>' : '<b>TR</b> <span>EN</span>';
      dugme.setAttribute('aria-label', d === 'en' ? 'Türkçeye geç' : 'Switch to English');
    }
    if (kaydet) try { localStorage.setItem('dil', d); } catch (e) {}
  }
  var kayit = null;
  try { kayit = localStorage.getItem('dil'); } catch (e) {}
  var adres = (location.search.match(/[?&]lang=(tr|en)/) || [])[1];
  dilSec(adres || kayit || (/^tr/i.test(navigator.language || 'tr') ? 'tr' : 'en'));
  if (dugme) dugme.addEventListener('click', function () { dilSec(kok.lang === 'en' ? 'tr' : 'en', true); });

  /* ---- HORAVON: sayfa aşağı inince saat ilerler, yukarı çıkınca geri sarar ---- */
  if (document.querySelector('.logo') && !sakin) {
    var bekle = false;
    var kur = function () { bekle = false; kok.style.setProperty('--zaman', (scrollY * 0.6).toFixed(1)); };
    addEventListener('scroll', function () { if (!bekle) { bekle = true; requestAnimationFrame(kur); } }, { passive: true });
    kur();
  }

  /* ---- kedi imleci izler; dokunmatikte ara sıra sağa sola bakar ---- */
  var kedi = document.querySelector('.kedi');
  if (kedi && !sakin) {
    var bak = function (x, y) { // x: -1..1, y: 0..1 (göz kapağı yukarı bakmasına izin vermez)
      var g = kedi.offsetWidth;
      kedi.style.setProperty('--gx', (x * g * 0.052).toFixed(1) + 'px');
      kedi.style.setProperty('--gy', (Math.max(0, y) * g * 0.05).toFixed(1) + 'px');
    };
    if (matchMedia('(hover: hover)').matches) {
      addEventListener('pointermove', function (e) {
        var r = kedi.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.31);
        var u = Math.hypot(dx, dy) || 1, k = Math.min(1, u / 160);
        bak(dx / u * k, dy / u * k);
      }, { passive: true });
    } else {
      var sira = [[-1, 0.2], [0, 0], [0.9, 0.5], [0, 0.9], [0, 0]], i = 0;
      setInterval(function () { var s = sira[i++ % sira.length]; bak(s[0], s[1]); }, 1700);
    }
  }

  /* ---- videolar yalnızca ekrandayken yüklenir ve oynar ---- */
  var videolar = document.querySelectorAll('video[data-src]');
  if (sakin || !('IntersectionObserver' in window)) {
    videolar.forEach(function (v) { v.src = v.dataset.src; v.controls = true; });
  } else {
    var goz = new IntersectionObserver(function (l) {
      l.forEach(function (o) {
        var v = o.target;
        if (o.isIntersecting) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p) p.catch(function () {}); }
        else v.pause();
      });
    }, { rootMargin: '120px' });
    videolar.forEach(function (v) { goz.observe(v); });
  }
})();
