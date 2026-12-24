/* Shared language switcher for AI Era Site static pages */
(function () {
  var I18N = window.AIERASITE_I18N;
  if (!I18N) return;

  var KEY = I18N.storageKey || 'aierasite-lang';
  var root = document.documentElement;
  var current = I18N.defaultLang;
  var listeners = [];
  var wrap = null;

  function hasLanguage(code) {
    return I18N.languages.some(function (l) { return l.code === code; });
  }

  try {
    var saved = localStorage.getItem(KEY);
    if (saved && hasLanguage(saved)) current = saved;
  } catch (e) {}

  function labelOf(code) {
    var hit = I18N.languages.filter(function (l) { return l.code === code; })[0];
    return hit || I18N.languages[0];
  }

  function render() {
    if (!wrap) return;
    var menu = wrap.querySelector('[data-lang-menu]');
    var btn = wrap.querySelector('[data-lang-btn]');
    var curEl = wrap.querySelector('[data-lang-current]');
    if (!menu) return;

    menu.innerHTML = '';
    I18N.languages.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lang-opt';
      b.setAttribute('role', 'option');
      b.setAttribute('aria-selected', l.code === current ? 'true' : 'false');
      b.dataset.langCode = l.code;
      var span = document.createElement('span');
      span.textContent = l.label;
      var mark = document.createElement('i');
      mark.setAttribute('aria-hidden', 'true');
      b.appendChild(span);
      b.appendChild(mark);
      b.addEventListener('click', function () {
        select(l.code);
        close();
        if (btn) btn.focus();
      });
      menu.appendChild(b);
    });

    var cur = labelOf(current);
    if (curEl) curEl.textContent = cur.label;
    if (btn) {
      var aria = (I18N.landing[current] && I18N.landing[current].s.langAria) || 'Language';
      btn.setAttribute('aria-label', cur.label + ' — ' + aria);
      btn.setAttribute('title', aria);
    }
  }

  function open() {
    if (!wrap) return;
    wrap.classList.add('open');
    var btn = wrap.querySelector('[data-lang-btn]');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function close() {
    if (!wrap) return;
    wrap.classList.remove('open');
    var btn = wrap.querySelector('[data-lang-btn]');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function apply() {
    root.lang = current;
    try { localStorage.setItem(KEY, current); } catch (e) {}
    listeners.forEach(function (fn) {
      try { fn(current); } catch (e) { if (window.console) console.error(e); }
    });
  }

  function select(code) {
    if (!hasLanguage(code) || code === current) return;
    current = code;
    render();
    apply();
  }

  function wire() {
    wrap = document.querySelector('[data-lang]');
    if (!wrap) return;
    var btn = wrap.querySelector('[data-lang-btn]');
    var menu = wrap.querySelector('[data-lang-menu]');
    if (!btn || !menu) return;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (wrap.classList.contains('open')) close();
      else open();
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) close();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && wrap.classList.contains('open')) {
        close();
        btn.focus();
      }
    });

    menu.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Home' && e.key !== 'End') return;
      var opts = Array.prototype.slice.call(menu.querySelectorAll('.lang-opt'));
      if (!opts.length) return;
      e.preventDefault();
      var idx = opts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') idx = (idx + 1) % opts.length;
      else if (e.key === 'ArrowUp') idx = (idx - 1 + opts.length) % opts.length;
      else if (e.key === 'Home') idx = 0;
      else idx = opts.length - 1;
      opts[idx].focus();
    });
  }

  window.AieraLang = {
    get current() { return current; },
    select: select,
    init: function (onChange) {
      if (typeof onChange === 'function') listeners.push(onChange);
      wire();
      render();
      apply();
    }
  };

  // Render immediately so the menu is ready even before page modules finish.
  wire();
  render();
})();