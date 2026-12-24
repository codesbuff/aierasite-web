/* AI Era Site — placeholder pages */
(function () {
  var I18N = window.AIERASITE_I18N;
  var root = document.documentElement;
  var pageKey = root.getAttribute('data-page') || '';

  function setMeta(name, content) {
    var el = document.head.querySelector('meta[name="' + name + '"]');
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  }

  function applyLanguage(lang) {
    if (!I18N || !I18N.placeholder) return;
    var pack = I18N.placeholder[lang] || I18N.placeholder[I18N.defaultLang];
    if (!pack) return;

    var pageName = (pack.pages && pack.pages[pageKey]) || pageKey;
    var pageTitle = pageName + ' · ' + pack.s.phLabel;
    document.title = pageTitle + ' — AI Era Site';
    setMeta('description', pack.s.phDesc);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (pack.s[k] != null) el.textContent = pack.s[k];
    });
    document.querySelectorAll('[data-i18n-page]').forEach(function (el) {
      el.textContent = pageName;
    });

    root.classList.remove('lang-booting');
  }

  if (window.AieraLang) {
    window.AieraLang.init(applyLanguage);
  } else {
    applyLanguage(root.lang || 'zh-CN');
  }

  var topbar = document.getElementById('topbar');
  function onScroll() {
    if (topbar) topbar.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();