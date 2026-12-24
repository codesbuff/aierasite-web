/* AI Era Site — root landing page */
(function () {
  var I18N = window.AIERASITE_I18N;
  var root = document.documentElement;

  function setMeta(name, content, attr) {
    var key = attr || 'name';
    var el = document.head.querySelector('meta[' + key + '="' + name + '"]');
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(key, name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  }

  function applyLanguage(lang) {
    var pack = (I18N && I18N.landing && (I18N.landing[lang] || I18N.landing[I18N.defaultLang])) || null;
    if (!pack) {
      root.classList.remove('lang-booting');
      return;
    }
    document.title = pack.meta.title;
    setMeta('description', pack.meta.desc);
    setMeta('keywords', pack.meta.kw);
    setMeta('og:title', pack.meta.title, 'property');
    setMeta('og:description', pack.meta.desc, 'property');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (pack.s[k] != null) el.textContent = pack.s[k];
    });

    root.classList.remove('lang-booting');
  }

  // Sticky top bar border on scroll
  var topbar = document.getElementById('topbar');
  function onScroll() {
    if (topbar) topbar.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Language switcher
  if (window.AieraLang) {
    window.AieraLang.init(applyLanguage);
  } else {
    applyLanguage(root.lang || 'zh-CN');
  }

  // Hero entrance + motion kit
  function initMotion() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var animeLib = window.anime;

    if (animeLib && !reduce) {
      var intro = ['.hero-eyebrow', '.hero-lead', '.hero-actions', '.hero-meta']
        .map(function (sel) { return document.querySelector(sel); })
        .filter(Boolean);
      if (intro.length) {
        animeLib.animate(intro, {
          opacity: [0, 1],
          y: [14, 0],
          duration: 720,
          delay: animeLib.stagger(70, { start: 240 }),
          ease: 'outExpo'
        });
      }
      var board = document.querySelector('.board-wrap');
      if (board) {
        animeLib.animate(board, {
          opacity: [0, 1],
          y: [26, 0],
          scale: [0.97, 1],
          duration: 980,
          delay: 200,
          ease: 'outExpo'
        });
      }
    }

    if (window.YosemiteMotion) {
      window.YosemiteMotion.init({ preset: 'linear' });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMotion);
  } else {
    initMotion();
  }
})();