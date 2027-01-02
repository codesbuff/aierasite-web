(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var copyYearRange = document.getElementById('copyYearRange');
  if (copyYearRange) {
    var startYear = 2026;
    var nowYear = new Date().getFullYear();
    copyYearRange.textContent = nowYear > startYear ? startYear + ' - ' + nowYear : String(startYear);
  }
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var journeyMQ = window.matchMedia('(min-width: 780px)');
  var motionKit = window.YosemiteMotion;
  var animeLib = window.anime;
  var motionPreset = (motionKit && motionKit.PRESETS && motionKit.PRESETS.linear) || {
    spring: { stiffness: 360, damping: 23, mass: 0.9 },
    microSpring: { stiffness: 440, damping: 20, mass: 0.85 },
    staggerMs: 26,
    travelY: 22
  };

  /* ---------- Language switcher + static i18n ---------- */
  var I18N = window.BUTLER_I18N;
  var LANG_STORE = 'butler-lang';
  var currentLang = 'zh-CN';
  var langHooks = [];
  var richRecords = [], textRecords = [], attrRecords = [];
  var OG_LOCALES = { 'zh-CN': 'zh_CN', 'zh-TW': 'zh_TW', ja: 'ja_JP', ko: 'ko_KR', en: 'en_US', fr: 'fr_FR', de: 'de_DE' };
  var metaEls = {
    desc: document.querySelector('meta[name="description"]'),
    kw: document.querySelector('meta[name="keywords"]'),
    ogt: document.querySelector('meta[property="og:title"]'),
    ogd: document.querySelector('meta[property="og:description"]'),
    ogl: document.querySelector('meta[property="og:locale"]'),
    ogia: document.querySelector('meta[property="og:image:alt"]'),
    twt: document.querySelector('meta[name="twitter:title"]'),
    twd: document.querySelector('meta[name="twitter:description"]'),
    twia: document.querySelector('meta[name="twitter:image:alt"]')
  };
  var canonEl = document.querySelector('link[rel="canonical"]');
  if (canonEl && /^https?:$/.test(location.protocol)) {
    canonEl.setAttribute('href', location.origin + location.pathname.replace(/index\.html$/, ''));
  }
  function langPack(code) {
    return (I18N && code !== 'zh-CN' && I18N.locales && I18N.locales[code]) || null;
  }
  function uiText(key, vars, fallback) {
    var pack = langPack(currentLang);
    var s = pack && pack.ui && pack.ui[key] != null ? pack.ui[key] : (fallback != null ? fallback : '');
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]); });
    return s;
  }
  var langCur = document.getElementById('langCur');
  var langShort = document.getElementById('langShort');
  var langWrap = document.getElementById('langWrap');
  var langBtn = document.getElementById('langBtn');
  var langMenu = document.getElementById('langMenu');
  function collectI18n() {
    if (!I18N) return;
    [].slice.call(document.querySelectorAll('[data-i18n-rich]')).forEach(function (el) {
      richRecords.push({ el: el, key: el.getAttribute('data-i18n-rich'), html: el.innerHTML });
    });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        while (p) {
          if (p.nodeType === 1 && p.hasAttribute('data-i18n-rich')) return NodeFilter.FILTER_REJECT;
          if (p.tagName === 'SCRIPT' || p.tagName === 'STYLE' || p.tagName === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
          p = p.parentElement;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (w.nextNode()) {
      var raw = w.currentNode.nodeValue;
      var zh = raw.trim();
      if (!zh) continue;
      var at = raw.indexOf(zh);
      textRecords.push({ node: w.currentNode, zh: zh, lead: raw.slice(0, at), trail: raw.slice(at + zh.length), last: zh });
    }
    [].slice.call(document.querySelectorAll('[aria-label],[alt],[data-short],[data-name]')).forEach(function (el) {
      if (el.closest && el.closest('#jSteps button')) return;
      ['aria-label', 'alt', 'data-short', 'data-name'].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var zh = el.getAttribute(a);
        if (!zh || !zh.trim()) return;
        attrRecords.push({ el: el, attr: a, zh: zh, last: zh });
      });
    });
  }
  function applyLanguage(code, persist) {
    root.classList.remove('i18n-boot');
    if (!I18N) return;
    var ok = I18N.languages.some(function (l) { return l.code === code; });
    if (!ok) code = 'zh-CN';
    currentLang = code;
    var pack = langPack(code);
    var meta = pack ? pack.meta : I18N.baseMeta;
    if (meta) {
      document.title = meta.title;
      if (metaEls.desc) metaEls.desc.setAttribute('content', meta.desc);
      if (metaEls.kw) metaEls.kw.setAttribute('content', meta.kw);
      if (metaEls.ogt) metaEls.ogt.setAttribute('content', meta.ogt);
      if (metaEls.ogd) metaEls.ogd.setAttribute('content', meta.ogd);
      if (metaEls.ogl) metaEls.ogl.setAttribute('content', OG_LOCALES[code] || 'zh_CN');
      if (metaEls.ogia) metaEls.ogia.setAttribute('content', meta.ogt || meta.title);
      if (metaEls.twt) metaEls.twt.setAttribute('content', meta.ogt || meta.title);
      if (metaEls.twd) metaEls.twd.setAttribute('content', meta.ogd || meta.desc);
      if (metaEls.twia) metaEls.twia.setAttribute('content', meta.ogt || meta.title);
    }
    richRecords.forEach(function (r) {
      var html = pack && pack.rich && pack.rich[r.key] != null ? pack.rich[r.key] : r.html;
      if (r.el.innerHTML !== html) r.el.innerHTML = html;
    });
    textRecords.forEach(function (r) {
      var val = pack && Object.prototype.hasOwnProperty.call(pack.map, r.zh) ? pack.map[r.zh] : r.zh;
      if (r.last !== val) { r.node.nodeValue = r.lead + val + r.trail; r.last = val; }
    });
    attrRecords.forEach(function (r) {
      var val = pack && Object.prototype.hasOwnProperty.call(pack.map, r.zh) ? pack.map[r.zh] : r.zh;
      if (r.last !== val) { r.el.setAttribute(r.attr, val); r.last = val; }
    });
    root.setAttribute('lang', code);
    var labelInfo = I18N.languages.filter(function (l) { return l.code === code; })[0] || I18N.languages[0];
    if (langCur) langCur.textContent = labelInfo.label;
    if (langShort) langShort.textContent = labelInfo.short;
    var ariaLabel = uiText('langAria', null, '切换语言');
    if (langBtn) langBtn.setAttribute('aria-label', labelInfo.label + ' — ' + ariaLabel);
    if (langMenu) {
      langMenu.setAttribute('aria-label', ariaLabel);
      [].slice.call(langMenu.querySelectorAll('.lang-opt')).forEach(function (b) {
        var on = b.getAttribute('data-lang') === code;
        b.classList.toggle('is-on', on);
        if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
    }
    if (persist !== false) { try { localStorage.setItem(LANG_STORE, code); } catch (e) {} }
    langHooks.forEach(function (fn) { fn(); });
  }
  /* ---------- Marquee: repeat group for seamless loop on wide screens ---------- */
  [].slice.call(document.querySelectorAll('.marquee .mq-track')).forEach(function (track) {
    var g = track.querySelector('.mq-group');
    if (!g) return;
    var total = 6;
    var existing = track.querySelectorAll('.mq-group').length;
    for (var i = existing; i < total; i++) {
      var c = g.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.classList.add('mq-clone');
      track.appendChild(c);
    }
    var marquee = track.closest('.marquee');
    var baseDur = marquee && marquee.classList.contains('rev') ? 88 : 72;
    track.style.animationDuration = (baseDur * (total / 2)) + 's';
  });
  collectI18n();
  var initialLang = 'zh-CN';
  try { initialLang = localStorage.getItem(LANG_STORE) || 'zh-CN'; } catch (e) {}
  applyLanguage(initialLang, false);

  var langCloseTimer = 0, langOpenedByHover = false;
  function openLangMenu(byHover) {
    window.clearTimeout(langCloseTimer);
    if (!langWrap) return;
    var wasOpen = langWrap.classList.contains('open');
    langWrap.classList.add('open');
    if (!wasOpen) langOpenedByHover = !!byHover;
    if (langBtn) langBtn.setAttribute('aria-expanded', 'true');
  }
  function closeLangMenu(keepFocus) {
    window.clearTimeout(langCloseTimer);
    if (!langWrap) return;
    langWrap.classList.remove('open');
    langOpenedByHover = false;
    if (langBtn) langBtn.setAttribute('aria-expanded', 'false');
    if (keepFocus && langBtn) langBtn.focus();
  }
  if (langWrap && langBtn && langMenu) {
    var langOpts = [].slice.call(langMenu.querySelectorAll('.lang-opt'));
    langWrap.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') openLangMenu(true); });
    langWrap.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'touch') return;
      window.clearTimeout(langCloseTimer);
      langCloseTimer = window.setTimeout(function () { closeLangMenu(false); }, 260);
    });
    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (langWrap.classList.contains('open')) {
        if (langOpenedByHover) { langOpenedByHover = false; return; }
        closeLangMenu(false);
      } else openLangMenu(false);
    });
    langBtn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      openLangMenu(false);
      var on = langMenu.querySelector('.lang-opt.is-on') || langOpts[0];
      if (on) {
        on.focus();
        if (document.activeElement !== on) window.requestAnimationFrame(function () { on.focus(); });
      }
    });
    langMenu.addEventListener('keydown', function (e) {
      var i = langOpts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!langOpts.length) return;
        var next = i < 0 ? 0 : (i + (e.key === 'ArrowDown' ? 1 : -1) + langOpts.length) % langOpts.length;
        langOpts[next].focus();
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        if (langOpts.length) langOpts[e.key === 'Home' ? 0 : langOpts.length - 1].focus();
      }
    });
    langMenu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lang]');
      if (!b) return;
      applyLanguage(b.getAttribute('data-lang'));
      closeLangMenu(true);
    });
    langWrap.addEventListener('focusout', function () {
      window.setTimeout(function () {
        if (!langWrap.contains(document.activeElement)) closeLangMenu(false);
      }, 0);
    });
    document.addEventListener('click', function (e) {
      if (!langWrap.classList.contains('open')) return;
      if (!e.target.closest('#langWrap')) closeLangMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && langWrap.classList.contains('open')) closeLangMenu(langWrap.contains(document.activeElement));
    });
  }

  /* ---------- Topbar + mobile menu ---------- */
  var topbar = document.getElementById('topbar');
  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  function onScrollTop() { topbar.classList.toggle('scrolled', window.scrollY > 12); }
  window.addEventListener('scroll', onScrollTop, { passive: true });
  onScrollTop();
  function syncMenuLabel() {
    if (!menuBtn) return;
    var open = mobileMenu.classList.contains('open');
    menuBtn.setAttribute('aria-label', uiText(open ? 'menuClose' : 'menuOpen', null, open ? '关闭菜单' : '打开菜单'));
  }
  function setMenu(open) {
    mobileMenu.classList.toggle('open', open);
    mobileMenu.toggleAttribute('inert', !open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    syncMenuLabel();
  }
  setMenu(false);
  langHooks.push(syncMenuLabel);
  menuBtn.addEventListener('click', function () { setMenu(!mobileMenu.classList.contains('open')); });
  mobileMenu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', function (e) {
    if (!mobileMenu.classList.contains('open')) return;
    if (!e.target.closest('#mobileMenu') && !e.target.closest('#menuBtn')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = [].slice.call(document.querySelectorAll('.reveal'));
  function clearMotionStyles(el) {
    ['opacity', 'transform', 'translate', 'scale', 'rotate'].forEach(function (p) { el.style[p] = ''; });
  }
  function revealNow(el, delay) {
    if (!animeLib || reduceMQ.matches) {
      el.classList.add('in');
      return;
    }
    el.classList.add('revealing');
    animeLib.animate(el, {
      opacity: [0, 1],
      y: [motionPreset.travelY, 0],
      delay: delay || 0,
      ease: animeLib.createSpring(motionPreset.spring),
      onComplete: function () {
        el.classList.add('in');
        el.classList.remove('revealing');
        clearMotionStyles(el);
      }
    });
  }
  if ('IntersectionObserver' in window && !reduceMQ.matches) {
    var ro = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        ro.unobserve(en.target);
        revealNow(en.target, n * motionPreset.staggerMs);
        n++;
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  var mqWrap = document.querySelector('.mq-wrap');
  var mqToggle = document.getElementById('mqToggle');
  var mqToggleText = document.getElementById('mqToggleText');
  var mqPaused = false;
  function syncMqToggle() {
    if (!mqToggle || !mqWrap) return;
    mqWrap.classList.toggle('paused', mqPaused);
    mqToggle.classList.toggle('is-paused', mqPaused);
    var label = uiText(mqPaused ? 'mqResume' : 'mqPause', null, mqPaused ? '继续滚动' : '暂停滚动');
    mqToggle.setAttribute('aria-label', label);
    mqToggle.setAttribute('title', label);
    if (mqToggleText) mqToggleText.textContent = label;
  }
  if (mqToggle && mqWrap) {
    mqToggle.addEventListener('click', function () { mqPaused = !mqPaused; syncMqToggle(); });
    syncMqToggle();
    langHooks.push(syncMqToggle);
  }

  /* ---------- Nav active state ---------- */
  var navLinks = [].slice.call(document.querySelectorAll('.nav a[data-nav]'));
  var navMap = {};
  navLinks.forEach(function (a) { navMap[a.getAttribute('data-nav')] = a; });
  if ('IntersectionObserver' in window) {
    var no = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove('on'); a.removeAttribute('aria-current'); });
        var a = navMap[en.target.id];
        if (a) { a.classList.add('on'); a.setAttribute('aria-current', 'location'); }
      });
    }, { rootMargin: '-38% 0px -55% 0px' });
    ['top', 'models', 'help', 'inside', 'subplugins', 'showcase', 'install'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) no.observe(el);
    });
  }
  var topLinks = [].slice.call(document.querySelectorAll('.nav a[href="#top"], .mobile-menu a[href="#top"]'));
  topLinks.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      if (window.location.hash !== '#top' && window.history && window.history.pushState) {
        window.history.pushState(null, '', '#top');
      }
      window.scrollTo({ top: 0, behavior: reduceMQ.matches ? 'auto' : 'smooth' });
      navLinks.forEach(function (link) { link.classList.remove('on'); link.removeAttribute('aria-current'); });
      if (navMap.top) { navMap.top.classList.add('on'); navMap.top.setAttribute('aria-current', 'location'); }
    });
  });

  /* ---------- Journey: vertical scroll drives horizontal travel ---------- */
  var help = document.getElementById('help');
  var sticky = help ? help.querySelector('.j-sticky') : null;
  var track = document.getElementById('jTrack');
  var slides = track ? [].slice.call(track.querySelectorAll('.slide')) : [];
  var stepsWrap = document.getElementById('jSteps');
  var jNow = document.getElementById('jNow');
  var jName = document.getElementById('jName');
  var jPrev = document.getElementById('jPrev');
  var jNext = document.getElementById('jNext');
  var N = slides.length;
  var journeyOn = false, rafId = 0, cur = 0, target = 0, nearest = -1, dirty = true;
  var stepEls = [], fillEls = [], topY = 0, spanY = 0;

  if (slides.length && stepsWrap) {
    slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.className = 'j-step';
      b.type = 'button';
      b.setAttribute('aria-label', (s.dataset.short || '') + ' — ' + uiText('stepAria', { n: i + 1, name: s.dataset.name }, '第 ' + (i + 1) + ' 站：' + s.dataset.name));
      b.innerHTML = '<span class="bar"><i></i></span><span>' + s.dataset.short + '</span>';
      b.addEventListener('click', function () { goTo(i); });
      stepsWrap.appendChild(b);
      stepEls.push(b);
      fillEls.push(b.querySelector('.bar i'));
    });
    langHooks.push(function () {
      stepEls.forEach(function (b, i) {
        var name = slides[i].dataset.name || '';
        if (b.lastElementChild) b.lastElementChild.textContent = slides[i].dataset.short || '';
        b.setAttribute('aria-label', (slides[i].dataset.short || '') + ' — ' + uiText('stepAria', { n: i + 1, name: name }, '第 ' + (i + 1) + ' 站：' + name));
      });
      if (nearest >= 0 && jName) jName.textContent = slides[nearest].dataset.name || '';
    });
  }

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function measure() {
    var r = help.getBoundingClientRect();
    topY = r.top + window.scrollY;
    spanY = Math.max(1, help.offsetHeight - (sticky ? sticky.offsetHeight : window.innerHeight));
  }
  function applySlide(i, d, active) {
    var s = slides[i];
    if (!s._d || Math.abs(s._d - d) > 0.002) {
      s.style.setProperty('--d', d.toFixed(4));
      s.style.setProperty('--z', (1 - Math.min(Math.abs(d), 1) * 0.06).toFixed(3));
      s._d = d;
    }
    if (s._on !== active) { s.classList.toggle('is-on', active); s._on = active; }
  }
  function setNearest(idx) {
    if (idx === nearest) return;
    nearest = idx;
    var s = slides[idx];
    sticky.style.setProperty('--acc', s.style.getPropertyValue('--acc') || '#5b7cff');
    if (jNow) jNow.textContent = ('0' + (idx + 1)).slice(-2);
    if (jName) jName.textContent = s.dataset.name || '';
    stepEls.forEach(function (b, i) {
      b.classList.toggle('on', i === idx);
      if (i === idx) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    if (jPrev) jPrev.disabled = idx === 0;
    if (jNext) jNext.disabled = idx === N - 1;
  }
  function draw() {
    var w = window.innerWidth;
    track.style.transform = 'translate3d(' + (-cur * w).toFixed(2) + 'px,0,0)';
    var nr = clamp(Math.round(cur), 0, N - 1);
    setNearest(nr);
    for (var i = 0; i < N; i++) {
      var d = cur - i;
      applySlide(i, clamp(d, -1.15, 1.15), Math.abs(d) < 0.56);
      var f = clamp(1 - Math.abs(d), 0, 1);
      fillEls[i].style.transform = 'scaleX(' + f.toFixed(3) + ')';
    }
  }
  function readScroll() {
    if (!journeyOn) return;
    target = clamp((window.scrollY - topY) / spanY, 0, 1) * (N - 1);
    if (Math.abs(target - cur) > 0.0008) dirty = true;
  }
  function frame() {
    if (!journeyOn) return;
    readScroll();
    if (dirty) {
      if (reduceMQ.matches) cur = target;
      else cur += (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.0015) { cur = target; dirty = false; }
      draw();
    }
    rafId = window.requestAnimationFrame(frame);
  }
  function goTo(i) {
    i = clamp(i, 0, N - 1);
    measure();
    window.scrollTo({ top: topY + (i / (N - 1)) * spanY + 1, behavior: reduceMQ.matches ? 'auto' : 'smooth' });
  }
  function enableJourney() {
    if (journeyOn || !help) return;
    journeyOn = true;
    root.classList.add('journey-on');
    cur = -1;
    measure();
    target = clamp((window.scrollY - topY) / spanY, 0, 1) * (N - 1);
    cur = target;
    dirty = true;
    rafId = window.requestAnimationFrame(frame);
  }
  function disableJourney() {
    if (!journeyOn) return;
    journeyOn = false;
    root.classList.remove('journey-on');
    window.cancelAnimationFrame(rafId);
    if (track) track.style.transform = '';
    slides.forEach(function (s) { s.style.removeProperty('--d'); s.style.removeProperty('--z'); s._d = null; s.classList.remove('is-on'); s._on = false; });
    nearest = -1;
  }
  function syncJourneyMode() {
    if (journeyMQ.matches) enableJourney(); else disableJourney();
  }
  if (help) {
    window.addEventListener('scroll', function () { if (journeyOn) dirty = true; }, { passive: true });
    window.addEventListener('resize', function () { if (journeyOn) { measure(); dirty = true; } });
    if (jPrev) jPrev.addEventListener('click', function () { goTo(nearest - 1); });
    if (jNext) jNext.addEventListener('click', function () { goTo(nearest + 1); });
    document.addEventListener('keydown', function (e) {
      if (!journeyOn || e.defaultPrevented) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var r = help.getBoundingClientRect();
      if (r.top > 2 || r.bottom < window.innerHeight - 2) return;
      var t = e.target;
      if (t && t.closest && t.closest('#lightbox, #gallery, #mobileMenu, input, textarea, select, [contenteditable]')) return;
      if (langWrap && langWrap.classList.contains('open')) return;
      if (lb && lb.classList.contains('open')) return;
      e.preventDefault();
      goTo(nearest + (e.key === 'ArrowRight' ? 1 : -1));
    });
    if (journeyMQ.addEventListener) journeyMQ.addEventListener('change', syncJourneyMode);
    else if (journeyMQ.addListener) journeyMQ.addListener(syncJourneyMode);
    syncJourneyMode();
  }

  /* ---------- Gallery horizontal arrows ---------- */
  var gal = document.getElementById('gallery');
  var gPrev = document.getElementById('galPrev');
  var gNext = document.getElementById('galNext');
  var galFill = document.getElementById('galFill');
  if (gal && gPrev && gNext) {
    function step() {
      var card = gal.querySelector('.shot');
      return card ? card.getBoundingClientRect().width + 20 : 360;
    }
    function syncGal() {
      var max = gal.scrollWidth - gal.clientWidth - 4;
      gPrev.disabled = gal.scrollLeft <= 4;
      gNext.disabled = Math.max(0, max) <= gal.scrollLeft;
      if (galFill) {
        var maxScroll = Math.max(1, gal.scrollWidth - gal.clientWidth);
        var p = Math.max(0, Math.min(1, gal.scrollLeft / maxScroll));
        galFill.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      }
    }
    gPrev.addEventListener('click', function () { gal.scrollBy({ left: -step(), behavior: reduceMQ.matches ? 'auto' : 'smooth' }); });
    gNext.addEventListener('click', function () { gal.scrollBy({ left: step(), behavior: reduceMQ.matches ? 'auto' : 'smooth' }); });
    gal.addEventListener('scroll', syncGal, { passive: true });
    window.addEventListener('resize', syncGal);
    syncGal();
  }

  /* ---------- Gallery lightbox ---------- */
  var lb = document.getElementById('lightbox');
  var lbScroll = document.getElementById('lbScroll');
  var lbImg = document.getElementById('lbImg');
  var lbZoom = document.getElementById('lbZoom');
  var lbCap = document.getElementById('lbCap');
  var lbTip = document.getElementById('lbTip');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var lbCount = document.getElementById('lbCount');
  var lbFigures = gal ? [].slice.call(gal.querySelectorAll('.shot')) : [];
  if (gal && lb && lbImg && lbFigures.length) {
    var lbOpen = false, lbIdx = 0, lbLastFocus = null, lbAnim = null;
    var lbBg = [document.getElementById('topbar'), document.getElementById('mobileMenu'), document.querySelector('main'), document.querySelector('.foot')];
    function lbCanAnimate() { return !!animeLib && !reduceMQ.matches; }
    function stopLbAnim() {
      if (lbAnim && typeof lbAnim.pause === 'function') { try { lbAnim.pause(); } catch (e) {} }
      lbAnim = null;
    }
    function lbClearInline() {
      [lb, lbImg, lbClose, lbPrev, lbNext].forEach(function (el) { if (el) clearMotionStyles(el); });
      var bar = lb.querySelector('.lb-bar');
      if (bar) clearMotionStyles(bar);
      lb.style.pointerEvents = '';
    }
    function renderLb(idx) {
      lbIdx = (idx + lbFigures.length) % lbFigures.length;
      var fig = lbFigures[lbIdx];
      var img = fig.querySelector('img');
      var cap = fig.querySelector('figcaption');
      if (img) {
        lbImg.src = img.getAttribute('src');
        lbImg.alt = img.alt || '';
      }
      lbCap.replaceChildren();
      if (cap) {
        var b = cap.querySelector('b'), s = cap.querySelector('span');
        if (b) { var bb = document.createElement('b'); bb.textContent = b.textContent; lbCap.appendChild(bb); }
        if (s) lbCap.appendChild(document.createTextNode(s.textContent));
      }
      if (lbCount) lbCount.textContent = ('0' + (lbIdx + 1)).slice(-2) + ' / ' + ('0' + lbFigures.length).slice(-2);
      lb.classList.remove('zoomed');
      if (lbScroll) { lbScroll.scrollTop = 0; lbScroll.scrollLeft = 0; }
      if (lbZoom) {
        lbZoom.setAttribute('aria-pressed', 'false');
        lbZoom.setAttribute('aria-label', uiText('lbZoomIn', null, '放大图片'));
      }
      lbTip.textContent = uiText('lbTip', null, '点击图片放大 · ← → 翻页 · Esc 关闭');
    }
    function openLb(idx) {
      stopLbAnim();
      lbClearInline();
      lbLastFocus = document.activeElement;
      renderLb(idx);
      lbBg.forEach(function (el) { if (el) el.setAttribute('inert', ''); });
      lb.removeAttribute('inert');
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
      lbOpen = true;
      if (lbCanAnimate()) {
        lb.classList.add('revealing');
        var bar = lb.querySelector('.lb-bar');
        var ctrls = [lbClose, lbZoom, lbPrev, lbNext].filter(function (el) { return el && !el.disabled; });
        var tl = animeLib.createTimeline({
          onComplete: function () {
            lb.classList.remove('revealing');
            lbClearInline();
            lbAnim = null;
          }
        });
        tl.add(lb, { opacity: [0, 1], duration: 240, ease: 'outCubic' }, 0);
        tl.add(lbImg, { opacity: [0, 1], y: [18, 0], scale: [0.92, 1], ease: animeLib.createSpring(motionPreset.spring) }, 30);
        if (ctrls.length) tl.add(ctrls, { opacity: [0, 1], delay: animeLib.stagger(26), ease: animeLib.createSpring(motionPreset.microSpring) }, 110);
        if (bar) tl.add(bar, { opacity: [0, 1], y: [10, 0], duration: 260, ease: 'outCubic' }, 140);
        lbAnim = tl;
      }
      window.requestAnimationFrame(function focusClose() {
        if (lbOpen && lbClose && !lb.contains(document.activeElement)) lbClose.focus();
      });
      window.setTimeout(function () {
        if (lbOpen && lbClose && !lb.contains(document.activeElement)) lbClose.focus();
      }, 80);
    }
    function closeLb() {
      if (!lbOpen) return;
      lbOpen = false;
      stopLbAnim();
      lb.setAttribute('inert', '');
      lbBg.forEach(function (el) { if (el) el.removeAttribute('inert'); });
      document.body.style.overflow = '';
      var back = lbLastFocus;
      lbLastFocus = null;
      if (back && document.contains(back) && typeof back.focus === 'function') back.focus();
      if (lbCanAnimate() && lb.classList.contains('open')) {
        lb.style.pointerEvents = 'none';
        lb.classList.add('revealing');
        var bar = lb.querySelector('.lb-bar');
        var tl = animeLib.createTimeline({
          onComplete: function () {
            lb.classList.remove('open', 'zoomed', 'revealing');
            lbClearInline();
            lbAnim = null;
          }
        });
        tl.add(lbImg, { opacity: 0, scale: 0.97, duration: 160, ease: 'outCubic' }, 0);
        tl.add(lb, { opacity: 0, duration: 160, ease: 'outCubic' }, 0);
        if (bar) tl.add(bar, { opacity: 0, y: 6, duration: 120, ease: 'outCubic' }, 0);
        lbAnim = tl;
      } else {
        lb.classList.remove('open', 'zoomed');
        lbClearInline();
      }
    }
    gal.addEventListener('click', function (e) {
      var fig = e.target.closest('.shot');
      if (!fig) return;
      openLb(lbFigures.indexOf(fig));
    });
    function toggleLbZoom(e) {
      if (e) e.stopPropagation();
      if (lbAnim) { stopLbAnim(); lb.classList.remove('revealing'); lbClearInline(); }
      var z = lb.classList.toggle('zoomed');
      if (lbZoom) {
        lbZoom.setAttribute('aria-pressed', z ? 'true' : 'false');
        lbZoom.setAttribute('aria-label', uiText(z ? 'lbZoomOut' : 'lbZoomIn', null, z ? '还原图片' : '放大图片'));
      }
      lbTip.textContent = uiText(z ? 'lbTipZoomed' : 'lbTip', null, z ? '点击图片还原 · ← → 翻页 · Esc 关闭' : '点击图片放大 · ← → 翻页 · Esc 关闭');
      if (z && lbScroll) { lbScroll.scrollTop = 0; lbScroll.scrollLeft = 0; }
    }
    if (lbZoom) lbZoom.addEventListener('click', toggleLbZoom);
    else lbImg.addEventListener('click', toggleLbZoom);
    if (lbPrev) lbPrev.addEventListener('click', function (e) { e.stopPropagation(); renderLb(lbIdx - 1); });
    if (lbNext) lbNext.addEventListener('click', function (e) { e.stopPropagation(); renderLb(lbIdx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lbScroll) closeLb(); });
    lbClose.addEventListener('click', function (e) { e.stopPropagation(); closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lbOpen) return;
      if (e.key === 'Escape') { closeLb(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); renderLb(lbIdx - 1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); renderLb(lbIdx + 1); return; }
      if (e.key === 'Tab') {
        var f = [lbClose, lbPrev, lbZoom, lbNext].filter(function (el) { return el && !el.disabled && el.getClientRects().length > 0; });
        if (!f.length) return;
        var i = f.indexOf(document.activeElement);
        var n = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i === -1 || i === f.length - 1 ? 0 : i + 1);
        e.preventDefault();
        f[n].focus();
      }
    });
    langHooks.push(function () {
      if (lbOpen) renderLb(lbIdx);
      else {
        if (lbTip) lbTip.textContent = uiText('lbTip', null, '点击图片放大 · ← → 翻页 · Esc 关闭');
        if (lbZoom) lbZoom.setAttribute('aria-label', uiText('lbZoomIn', null, '放大图片'));
      }
    });
    if (lbZoom) lbZoom.setAttribute('aria-label', uiText('lbZoomIn', null, '放大图片'));
  }

  /* ---------- Download toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = 0, toastHover = false;
  function hideToast() { if (toast) toast.classList.remove('show'); }
  function armToast() {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    if (toastHover) return;
    toastTimer = window.setTimeout(hideToast, 5200);
  }
  if (toast) {
    toast.addEventListener('pointerenter', function () { toastHover = true; window.clearTimeout(toastTimer); });
    toast.addEventListener('pointerleave', function () { toastHover = false; if (toast.classList.contains('show')) armToast(); });
  }
  langHooks.push(function () {
    if (toast && toast.classList.contains('show')) toast.textContent = uiText('toast', null, 'GitHub 仓库即将上线，下载链接稍后开放');
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-download]');
    if (!a) return;
    e.preventDefault();
    if (!toast) return;
    toast.textContent = uiText('toast', null, 'GitHub 仓库即将上线，下载链接稍后开放');
    toast.classList.add('show');
    toastHover = false;
    armToast();
  });

  /* ---------- Sub-plugins: load ../plugins.json + each plugin.json ---------- */
  var spGrid = document.getElementById('spGrid');
  var spState = 'loading';
  var spItems = [];
  function pluginsBaseUrl() {
    var loc = window.location;
    var path = loc.pathname || '/';
    if (!/\/$/.test(path) && !/\.[^/]*$/.test(path)) path += '/';
    try { return new URL('../', loc.origin + path).href; }
    catch (e) { return new URL('../', loc.href).href; }
  }
  var spBase = pluginsBaseUrl();
  function spUrl(rel) {
    return new URL(String(rel).replace(/^\/+/, ''), spBase).href;
  }
  function pluginAssetUrl(value, folder) {
    if (!value || typeof value !== 'string') return '';
    var v = value.trim();
    if (!v || /^(javascript|data|vbscript):/i.test(v)) return '';
    if (/^https?:\/\//i.test(v) || v.indexOf('//') === 0) return v;
    var marker = '/wordpress/plugins/';
    var at = spBase.indexOf(marker);
    var sitePrefix = at >= 0 ? spBase.slice(0, at) : window.location.origin;
    if (v.indexOf(marker) === 0) return sitePrefix + v;
    if (v.charAt(0) === '/') return sitePrefix + v;
    return spUrl(folder + '/' + v.replace(/^\.\//, '').replace(/^\/+/, ''));
  }
  function isButlerRequirement(x) {
    if (typeof x === 'string') return x === 'ai-era-site-blog-butler' || x === 'aierasite';
    return !!(x && (x.id === 'ai-era-site-blog-butler' || x.id === 'aierasite'));
  }
  function requiresButler(meta) {
    if (!meta || meta.id === 'ai-era-site-blog-butler' || meta.id === 'aierasite') return false;
    var req = meta.requires;
    if (!req) return false;
    if (typeof req === 'string') return isButlerRequirement(req);
    if (Array.isArray(req)) return req.some(isButlerRequirement);
    return isButlerRequirement(req);
  }
  function spStateNode(text, cls) {
    var p = document.createElement('p');
    p.className = 'sp-state' + (cls ? ' ' + cls : '');
    p.textContent = text;
    return p;
  }
  function i18nMapText(text) {
    var pack = langPack(currentLang);
    return pack && pack.map && Object.prototype.hasOwnProperty.call(pack.map, text) ? pack.map[text] : text;
  }
  function pluginField(meta, field, fallback) {
    var pack = langPack(currentLang);
    var locs = meta && (meta.locales || meta.i18n);
    var loc = locs && pack && locs[currentLang];
    if (loc && typeof loc[field] === 'string' && loc[field].trim()) return loc[field];
    var base = fallback != null ? String(fallback) : (meta && meta[field] != null ? String(meta[field]) : '');
    return i18nMapText(base);
  }
  function buildSpCard(meta, folder, index) {
    var baseName = String(meta.name || meta.short_name || folder);
    var name = pluginField(meta, 'name', baseName);
    var baseDesc = String(meta.description || meta.tagline || '');
    var descText = pluginField(meta, 'description', baseDesc);
    var href = pluginAssetUrl(meta.link, folder) || spUrl(folder + '/');
    var coverUrl = pluginAssetUrl(meta.cover, folder);
    var viewLabel = uiText('spView', null, '查看插件');
    var badgeLabel = uiText('spBadge', null, '独立子插件');

    var card = document.createElement('a');
    card.className = 'sp-card';
    card.href = href;
    card.setAttribute('aria-label', viewLabel + ': ' + name);
    card.style.setProperty('--sp-i', String(index));
    if (/^https?:\/\//i.test(href) && href.indexOf(window.location.origin) !== 0) {
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
    }

    var cover = document.createElement('div');
    cover.className = 'sp-cover';
    if (coverUrl) {
      var img = document.createElement('img');
      img.src = coverUrl;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', function () {
        cover.classList.add('is-fallback');
        if (img.parentNode) img.parentNode.removeChild(img);
      });
      cover.appendChild(img);
    } else {
      cover.classList.add('is-fallback');
    }
    var mark = document.createElement('span');
    mark.className = 'sp-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = (String(meta.short_name || name).trim().charAt(0) || 'P').toUpperCase();
    cover.appendChild(mark);
    var badge = document.createElement('span');
    badge.className = 'sp-badge';
    badge.textContent = badgeLabel;

    var body = document.createElement('div');
    body.className = 'sp-body';
    var title = document.createElement('h3');
    title.className = 'sp-name';
    title.textContent = name;
    body.appendChild(title);
    if (descText) {
      var desc = document.createElement('p');
      desc.className = 'sp-desc';
      desc.textContent = descText;
      body.appendChild(desc);
    }
    var foot = document.createElement('div');
    foot.className = 'sp-foot';
    var go = document.createElement('span');
    go.className = 'sp-go';
    var goText = document.createElement('span');
    goText.textContent = viewLabel;
    var arrow = document.createElement('span');
    arrow.className = 'sp-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    go.appendChild(goText);
    go.appendChild(arrow);
    foot.appendChild(badge);
    foot.appendChild(go);
    body.appendChild(foot);

    card.appendChild(cover);
    card.appendChild(body);
    return card;
  }
  function renderSubplugins() {
    if (!spGrid) return;
    spGrid.setAttribute('aria-busy', spState === 'loading' ? 'true' : 'false');
    if (spState === 'loading') {
      spGrid.replaceChildren(spStateNode(uiText('spLoading', null, '正在读取子插件…'), 'is-loading'));
      return;
    }
    if (spState === 'error') {
      spGrid.replaceChildren(spStateNode(uiText('spError', null, '子插件列表暂时没加载出来。'), 'is-error'));
      return;
    }
    if (!spItems.length) {
      spGrid.replaceChildren(spStateNode(uiText('spEmpty', null, '还没有依赖 Castellan 的子插件。')));
      return;
    }
    var frag = document.createDocumentFragment();
    spItems.forEach(function (item, i) { frag.appendChild(buildSpCard(item.meta, item.folder, i)); });
    spGrid.replaceChildren(frag);
  }
  function spFetchJson(url) {
    var bust = (url.indexOf('?') >= 0 ? '&' : '?') + '_=' + Date.now();
    return fetch(url + bust, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function loadSubplugins(attempt) {
    if (!spGrid) return;
    if (typeof window.fetch !== 'function') { spState = 'error'; renderSubplugins(); return; }
    attempt = attempt || 0;
    renderSubplugins();
    spFetchJson(spUrl('plugins.json'))
      .then(function (manifest) {
        var dirs = Array.isArray(manifest) ? manifest : (manifest && Array.isArray(manifest.plugins) ? manifest.plugins : []);
        dirs = dirs.filter(function (d, i, arr) {
          return typeof d === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(d) && arr.indexOf(d) === i;
        });
        return Promise.all(dirs.map(function (folder) {
          return spFetchJson(spUrl(folder + '/plugin.json'))
            .then(function (meta) {
              if (!meta || typeof meta !== 'object' || !requiresButler(meta)) return null;
              return { folder: folder, meta: meta };
            })
            .catch(function () { return null; });
        }));
      })
      .then(function (items) {
        spItems = items.filter(Boolean);
        spState = 'ready';
        renderSubplugins();
      })
      .catch(function (err) {
        if (attempt < 1) {
          window.setTimeout(function () { loadSubplugins(attempt + 1); }, 700);
          return;
        }
        spState = 'error';
        spItems = [];
        renderSubplugins();
        if (window.console && console.warn) console.warn('Sub-plugin list failed to load:', err && err.message ? err.message : err);
      });
  }
  if (spGrid) {
    langHooks.push(renderSubplugins);
    loadSubplugins();
  }

  /* ---------- Capability cards carousel ---------- */
  var spCaps = document.getElementById('spCaps');
  var spCapsPrev = document.getElementById('spCapsPrev');
  var spCapsNext = document.getElementById('spCapsNext');
  var spCapsCount = document.getElementById('spCapsCount');
  var spCapsBar = document.getElementById('spCapsBar');
  var spCapsPage = 0;
  var spCapsPages = 1;
  var spCapsHoldUntil = 0;
  var spCapsSettleTimer = 0;
  var spCapsScrollTick = 0;
  var spCapsLastW = 0;
  function spCapsMetrics() {
    if (!spCaps) return null;
    var cards = spCaps.children;
    if (!cards || !cards.length) return null;
    var cs = window.getComputedStyle(spCaps);
    var gap = parseFloat(cs.columnGap || cs.gap) || 0;
    var cardW = cards[0].getBoundingClientRect().width;
    var step = cardW + gap;
    if (step <= 0) return null;
    var trackW = spCaps.clientWidth;
    var perView = Math.max(1, Math.floor((trackW + gap + 1) / step));
    var max = Math.max(0, spCaps.scrollWidth - trackW);
    var pages = Math.max(1, Math.ceil(cards.length / perView));
    return { gap: gap, cardW: cardW, step: step, perView: perView, max: max, pages: pages };
  }
  function spCapsTarget(page, m) {
    var left = page * m.perView * m.step;
    return Math.max(0, Math.min(left, m.max));
  }
  function spCapsPageFromScroll(m) {
    if (m.max <= 1) return 0;
    if (spCaps.scrollLeft >= m.max - 2) return m.pages - 1;
    var raw = Math.round(spCaps.scrollLeft / (m.perView * m.step));
    return Math.max(0, Math.min(raw, m.pages - 1));
  }
  function setSpCapsUI(page, m) {
    if (!m) m = spCapsMetrics();
    if (!m) return;
    spCapsPages = m.pages;
    spCapsPage = Math.max(0, Math.min(page, m.pages - 1));
    if (spCapsCount) spCapsCount.textContent = (spCapsPage + 1) + ' / ' + m.pages;
    if (spCapsPrev) spCapsPrev.disabled = spCapsPage <= 0;
    if (spCapsNext) spCapsNext.disabled = spCapsPage >= m.pages - 1;
    if (spCapsBar) spCapsBar.style.transform = 'scaleX(' + ((spCapsPage + 1) / m.pages).toFixed(4) + ')';
  }
  function markSpCapsSnaps(m) {
    var cards = spCaps.children;
    for (var i = 0; i < cards.length; i++) {
      if (i % m.perView === 0) cards[i].classList.add('is-page-start');
      else cards[i].classList.remove('is-page-start');
    }
  }
  function syncSpCapsFromScroll() {
    if (!spCaps || Date.now() < spCapsHoldUntil) return;
    var m = spCapsMetrics();
    if (!m) return;
    var page = spCapsPageFromScroll(m);
    if (page !== spCapsPage) setSpCapsUI(page, m);
  }
  function scrollSpCapsToPage(page) {
    var m = spCapsMetrics();
    if (!m) return;
    page = Math.max(0, Math.min(page, m.pages - 1));
    spCapsPage = page;
    setSpCapsUI(page, m);
    var smooth = !reduceMQ.matches;
    spCapsHoldUntil = smooth ? Date.now() + 520 : 0;
    window.clearTimeout(spCapsSettleTimer);
    var left = spCapsTarget(page, m);
    if (typeof spCaps.scrollTo === 'function') {
      spCaps.scrollTo({ left: left, behavior: smooth ? 'smooth' : 'auto' });
    } else {
      spCaps.scrollLeft = left;
    }
    if (smooth) {
      spCapsSettleTimer = window.setTimeout(function () {
        spCapsHoldUntil = 0;
        syncSpCapsFromScroll();
      }, 560);
    }
  }
  function layoutSpCaps(force) {
    if (!spCaps) return;
    var m = spCapsMetrics();
    if (!m) return;
    var w = spCaps.clientWidth;
    if (!force && Math.abs(w - spCapsLastW) < 1) {
      setSpCapsUI(spCapsPage, m);
      return;
    }
    spCapsLastW = w;
    markSpCapsSnaps(m);
    spCapsHoldUntil = 0;
    window.clearTimeout(spCapsSettleTimer);
    spCapsPage = Math.max(0, Math.min(spCapsPage, m.pages - 1));
    setSpCapsUI(spCapsPage, m);
    var left = spCapsTarget(spCapsPage, m);
    if (Math.abs(spCaps.scrollLeft - left) > 1) {
      if (typeof spCaps.scrollTo === 'function') spCaps.scrollTo({ left: left, behavior: 'auto' });
      else spCaps.scrollLeft = left;
    }
  }
  if (spCaps) {
    var spCapsResizeTimer = 0;
    var onSpCapsResize = function () {
      window.clearTimeout(spCapsResizeTimer);
      spCapsResizeTimer = window.setTimeout(function () { layoutSpCaps(false); }, 80);
    };
    spCaps.addEventListener('scroll', function () {
      if (spCapsScrollTick) return;
      spCapsScrollTick = window.requestAnimationFrame(function () {
        spCapsScrollTick = 0;
        syncSpCapsFromScroll();
      });
    }, { passive: true });
    if (typeof window.ResizeObserver === 'function') {
      new ResizeObserver(onSpCapsResize).observe(spCaps);
    }
    window.addEventListener('resize', onSpCapsResize);
    if (spCapsPrev) spCapsPrev.addEventListener('click', function () { scrollSpCapsToPage(spCapsPage - 1); });
    if (spCapsNext) spCapsNext.addEventListener('click', function () { scrollSpCapsToPage(spCapsPage + 1); });
    spCaps.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowRight') { e.preventDefault(); scrollSpCapsToPage(spCapsPage + 1); }
      else if (k === 'ArrowLeft') { e.preventDefault(); scrollSpCapsToPage(spCapsPage - 1); }
      else if (k === 'Home') { e.preventDefault(); scrollSpCapsToPage(0); }
      else if (k === 'End') { e.preventDefault(); scrollSpCapsToPage(spCapsPages - 1); }
    });
    langHooks.push(function () {
      window.requestAnimationFrame(function () { layoutSpCaps(false); });
    });
    layoutSpCaps(true);
  }

  /* ---------- Sub-plugin dev prompt + one-click copy ---------- */
  var spPrompt = document.getElementById('spPrompt');
  var spCopy = document.getElementById('spCopy');
  var spCopyLabel = document.getElementById('spCopyLabel');
  var spCopyLive = document.getElementById('spCopyLive');
  var spCopyTimer = 0;
  function subPromptText() {
    var prompts = I18N && I18N.prompts;
    return prompts ? (prompts[currentLang] || prompts['zh-CN'] || '') : '';
  }
  function resetCopyBtn() {
    window.clearTimeout(spCopyTimer);
    if (spCopy) spCopy.classList.remove('is-copied', 'is-failed');
    if (spCopyLabel) spCopyLabel.textContent = uiText('spCopy', null, '一键复制提示词');
    if (spCopyLive) spCopyLive.textContent = '';
  }
  function updatePromptUI() {
    if (spPrompt) spPrompt.textContent = subPromptText();
    resetCopyBtn();
  }
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }
  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }
  if (spPrompt) {
    updatePromptUI();
    langHooks.push(updatePromptUI);
  }
  if (spCopy && spPrompt) {
    spCopy.addEventListener('click', function () {
      var text = subPromptText();
      if (!text) return;
      window.clearTimeout(spCopyTimer);
      spCopy.classList.remove('is-copied', 'is-failed');
      copyTextToClipboard(text).then(function () {
        spCopy.classList.add('is-copied');
        if (spCopyLabel) spCopyLabel.textContent = uiText('spCopied', null, '已复制');
        if (spCopyLive) spCopyLive.textContent = uiText('spCopied', null, '已复制');
        spCopyTimer = window.setTimeout(resetCopyBtn, 2000);
      }).catch(function () {
        spCopy.classList.add('is-failed');
        if (spCopyLabel) spCopyLabel.textContent = uiText('spCopyFail', null, '复制失败，请手动选择');
        if (spCopyLive) spCopyLive.textContent = uiText('spCopyFail', null, '复制失败，请手动选择');
        spCopyTimer = window.setTimeout(resetCopyBtn, 2800);
      });
    });
  }

  /* ---------- Motion layer (Anime.js v4 + Yosemite motion-kit, linear preset) ---------- */
  function initHeroMotion() {
    if (!animeLib || reduceMQ.matches) { root.classList.remove('motion-pending'); return; }
    var badge = document.querySelector('.hero-badge');
    var h1 = document.querySelector('.hero-copy h1');
    var lead = document.querySelector('.hero-copy .lead');
    var cta = document.querySelector('.hero-cta');
    var stats = [].slice.call(document.querySelectorAll('.hero-stats > div'));
    var visual = document.querySelector('.hero-visual');
    var fcs = [].slice.call(document.querySelectorAll('.hero-visual .fc'));
    var scroll = document.querySelector('.hero-scroll');
    var targetEls = [badge, h1, lead, cta, visual].concat(stats, fcs, [scroll]).filter(Boolean);
    var tl = animeLib.createTimeline({
      onComplete: function () {
        root.classList.remove('motion-pending');
        targetEls.forEach(clearMotionStyles);
      }
    });
    if (badge) tl.add(badge, { opacity: [0, 1], y: [14, 0], scale: [0.9, 1], ease: animeLib.createSpring(motionPreset.microSpring) }, 0);
    if (h1) tl.add(h1, { opacity: [0, 1], y: [30, 0], scale: [0.965, 1], ease: animeLib.createSpring(motionPreset.spring) }, 50);
    if (lead) tl.add(lead, { opacity: [0, 1], y: [18, 0], ease: animeLib.createSpring(motionPreset.microSpring) }, 220);
    if (cta) tl.add(cta, { opacity: [0, 1], y: [16, 0], scale: [0.98, 1], ease: animeLib.createSpring(motionPreset.microSpring) }, 320);
    if (stats.length) tl.add(stats, { opacity: [0, 1], y: [16, 0], delay: animeLib.stagger(motionPreset.staggerMs), ease: animeLib.createSpring(motionPreset.microSpring) }, 390);
    if (visual) tl.add(visual, { opacity: [0, 1], y: [34, 0], scale: [0.95, 1], ease: animeLib.createSpring(motionPreset.spring) }, 160);
    var fcFrom = [{ x: -26, y: -14, r: -5 }, { x: 30, y: 10, r: 4 }, { x: -24, y: 16, r: -3 }];
    fcs.forEach(function (fc, i) {
      var f = fcFrom[i] || fcFrom[0];
      tl.add(fc, { opacity: [0, 1], x: [f.x, 0], y: [f.y, 0], rotate: [f.r, 0], scale: [0.9, 1], ease: animeLib.createSpring(motionPreset.microSpring) }, 430 + i * 70);
    });
    if (scroll) tl.add(scroll, { opacity: [0, 1], ease: animeLib.createSpring(motionPreset.microSpring) }, 760);
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { root.classList.remove('motion-pending'); });
    });
    window.setTimeout(function () { root.classList.remove('motion-pending'); }, 1800);
  }

  function initHeroFx() {
    var hero = document.querySelector('.hero');
    var visual = hero && hero.querySelector('.hero-visual');
    var win = document.getElementById('heroWin');
    if (!hero || !visual || !win) return;
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var raf = 0, last = null;
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function reset() {
      if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
      hero.classList.remove('is-pointing');
      visual.classList.remove('is-interacting', 'is-glaring');
      hero.style.setProperty('--mx', '0');
      hero.style.setProperty('--my', '0');
      visual.style.setProperty('--vx', '0');
      visual.style.setProperty('--vy', '0');
      win.style.setProperty('--rx', '0deg');
      win.style.setProperty('--ry', '0deg');
      win.style.setProperty('--gx', '50%');
      win.style.setProperty('--gy', '35%');
    }
    function apply() {
      raf = 0;
      if (!last || reduceMQ.matches) return;
      var e = last;
      last = null;
      var hr = hero.getBoundingClientRect();
      var vr = visual.getBoundingClientRect();
      var wr = win.getBoundingClientRect();
      if (!hr.width || !hr.height || !vr.width || !vr.height || !wr.width || !wr.height) return;
      var mx = clamp(((e.clientX - hr.left) / hr.width) * 2 - 1, -1, 1);
      var my = clamp(((e.clientY - hr.top) / hr.height) * 2 - 1, -1, 1);
      hero.classList.add('is-pointing');
      hero.style.setProperty('--mx', mx.toFixed(3));
      hero.style.setProperty('--my', my.toFixed(3));
      var vx = clamp(((e.clientX - vr.left) / vr.width) * 2 - 1, -1, 1);
      var vy = clamp(((e.clientY - vr.top) / vr.height) * 2 - 1, -1, 1);
      visual.classList.add('is-interacting');
      visual.style.setProperty('--vx', vx.toFixed(3));
      visual.style.setProperty('--vy', vy.toFixed(3));
      win.style.setProperty('--rx', (-vy * 3.2).toFixed(2) + 'deg');
      win.style.setProperty('--ry', (vx * 4.8).toFixed(2) + 'deg');
      var inside = e.clientX >= vr.left && e.clientX <= vr.right && e.clientY >= vr.top && e.clientY <= vr.bottom;
      visual.classList.toggle('is-glaring', inside);
      if (inside) {
        win.style.setProperty('--gx', clamp(((e.clientX - wr.left) / wr.width) * 100, 0, 100).toFixed(1) + '%');
        win.style.setProperty('--gy', clamp(((e.clientY - wr.top) / wr.height) * 100, 0, 100).toFixed(1) + '%');
      }
    }
    function onMove(e) {
      if (reduceMQ.matches) return;
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      last = { clientX: e.clientX, clientY: e.clientY };
      if (!raf) raf = window.requestAnimationFrame(apply);
    }
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', function () { last = null; reset(); });
    hero.addEventListener('pointercancel', function () { last = null; reset(); });
    window.addEventListener('scroll', function () {
      if (last || hero.classList.contains('is-pointing') || visual.classList.contains('is-interacting')) { last = null; reset(); }
    }, { passive: true });
    window.addEventListener('blur', function () { last = null; reset(); });
    if (reduceMQ.addEventListener) {
      reduceMQ.addEventListener('change', function () { if (reduceMQ.matches) { last = null; reset(); } });
    }
  }

  function initMagnetic() {
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var btns = [].slice.call(document.querySelectorAll('.hero-cta .btn, .cta-btns .btn'));
    btns.forEach(function (btn) {
      var raf = 0, tx = 0, ty = 0, hover = false;
      function apply() {
        raf = 0;
        if (reduceMQ.matches) return;
        animeLib.animate(btn, {
          x: tx,
          y: ty,
          scale: hover ? 1.03 : 1,
          ease: animeLib.createSpring(hover ? motionPreset.microSpring : motionPreset.spring)
        });
      }
      function schedule() { if (!raf) raf = window.requestAnimationFrame(apply); }
      btn.addEventListener('pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
        var r = btn.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        var ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        hover = true;
        tx = Math.max(-1, Math.min(1, nx)) * 7;
        ty = Math.max(-1, Math.min(1, ny)) * 5;
        schedule();
      });
      btn.addEventListener('pointerleave', function () { hover = false; tx = 0; ty = 0; schedule(); });
      btn.addEventListener('blur', function () { hover = false; tx = 0; ty = 0; schedule(); });
    });
  }

  /* ---------- Thinking Orb: AI 状态粒子球（参考 LeiBox thinking-orbs 思路，原生 Canvas 实现） ---------- */
  function initPromptOrb() {
    var canvas = document.getElementById('spOrb');
    var card = document.getElementById('spPromptBox');
    if (!canvas || !card || !canvas.getContext) return;
    var ctx;
    try { ctx = canvas.getContext('2d'); } catch (e) { return; }
    if (!ctx) return;

    var w = 32, h = 32, dpr = 1;
    var particles = [];
    var N = 64;
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2;
      var rr = Math.sqrt(Math.max(0, 1 - y * y));
      var th = i * 2.399963229728653;
      particles.push({
        x: Math.cos(th) * rr,
        y: y,
        z: Math.sin(th) * rr,
        r: 0.72 + ((i * 37) % 10) / 10 * 0.62,
        c: i % 3
      });
    }
    var basePalette = [[125, 156, 255], [185, 140, 255], [91, 214, 255]];
    var donePalette = [[47, 224, 168], [110, 240, 200], [125, 156, 255]];
    var failPalette = [[255, 122, 122], [255, 170, 140], [185, 140, 255]];
    var spin = 0.72, ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    var doneUntil = 0, failUntil = 0;
    var raf = 0, last = 0, visible = false;

    function nowMs() {
      return (window.performance && window.performance.now) ? window.performance.now() : Date.now();
    }
    function resize() {
      var rect = canvas.getBoundingClientRect();
      var cw = Math.round(rect.width) || 32;
      w = cw;
      h = Math.round(rect.height) || cw;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var pw = Math.max(1, Math.round(w * dpr));
      var ph = Math.max(1, Math.round(h * dpr));
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function paint(now) {
      var state = now < doneUntil ? 'done' : (now < failUntil ? 'fail' : 'idle');
      var pal = state === 'done' ? donePalette : (state === 'fail' ? failPalette : basePalette);
      var cx = w / 2, cy = h / 2;
      var glow = state === 'done' ? 'rgba(47,224,168,.26)' : (state === 'fail' ? 'rgba(255,120,120,.22)' : 'rgba(91,140,255,.2)');
      ctx.clearRect(0, 0, w, h);
      var grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.5);
      grad.addColorStop(0, glow);
      grad.addColorStop(0.55, state === 'idle' ? 'rgba(64,102,255,.07)' : 'rgba(64,102,255,.04)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, w * 0.5, 0, Math.PI * 2);
      ctx.fill();

      var doneT = now < doneUntil ? Math.max(0, Math.min(1, (doneUntil - now) / 760)) : 0;
      var expand = 1 + 0.12 * Math.sin(doneT * Math.PI);
      var rotY = spin + ptr.x * 0.55;
      var rotX = -0.28 + Math.sin(spin * 0.55) * 0.16 + ptr.y * 0.38;
      var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      var cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      var R = w * 0.33 * expand;
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        var x1 = p.x * cosY - p.z * sinY;
        var z1 = p.x * sinY + p.z * cosY;
        var y2 = p.y * cosX - z1 * sinX;
        var z2 = p.y * sinX + z1 * cosX;
        var persp = 1 / (1.95 - z2 * 0.58);
        var depth = (z2 + 1) / 2;
        var px = cx + x1 * R * persp;
        var py = cy + y2 * R * persp;
        var rad = p.r * (0.58 + depth * 0.62) * (w / 32);
        var alpha = 0.18 + depth * 0.78;
        var col = pal[p.c % pal.length];
        ctx.fillStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.35, rad), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function renderStatic() {
      resize();
      ptr.x = 0; ptr.y = 0;
      paint(0);
    }
    function frame(now) {
      raf = 0;
      if (reduceMQ.matches || !visible || document.hidden) return;
      if (!last) last = now;
      var dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      var activeDone = now < doneUntil;
      var activeFail = now < failUntil;
      var speed = activeDone ? 1.7 : (activeFail ? 1.05 : 0.52);
      spin += dt * speed;
      ptr.x += (ptr.tx - ptr.x) * 0.08;
      ptr.y += (ptr.ty - ptr.y) * 0.08;
      paint(now);
      raf = window.requestAnimationFrame(frame);
    }
    function start() {
      if (raf || reduceMQ.matches || !visible || document.hidden) return;
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    resize();
    if (reduceMQ.matches) {
      renderStatic();
    } else if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        visible = !!(entries[0] && entries[0].isIntersecting);
        if (visible) start(); else stop();
      }, { threshold: 0.05 });
      io.observe(card);
    } else {
      visible = true;
      start();
    }

    card.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      var r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      ptr.tx = Math.max(-1, Math.min(1, nx)) * 0.6;
      ptr.ty = Math.max(-1, Math.min(1, ny)) * 0.45;
    });
    card.addEventListener('pointerleave', function () { ptr.tx = 0; ptr.ty = 0; });
    card.addEventListener('pointercancel', function () { ptr.tx = 0; ptr.ty = 0; });

    var spCopyBtn = document.getElementById('spCopy');
    if (spCopyBtn && 'MutationObserver' in window) {
      new MutationObserver(function () {
        var t = nowMs();
        if (spCopyBtn.classList.contains('is-copied')) { doneUntil = t + 760; failUntil = 0; start(); }
        else if (spCopyBtn.classList.contains('is-failed')) { failUntil = t + 820; doneUntil = 0; start(); }
      }).observe(spCopyBtn, { attributes: true, attributeFilter: ['class'] });
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else if (reduceMQ.matches) renderStatic();
      else start();
    });
    if (reduceMQ.addEventListener) {
      reduceMQ.addEventListener('change', function () {
        if (reduceMQ.matches) { stop(); renderStatic(); }
        else start();
      });
    }
    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        if (reduceMQ.matches) renderStatic();
        else if (!raf) { resize(); paint(nowMs()); }
      }).observe(canvas);
    }
  }

  function initMotion() {
    if (!motionKit || !animeLib || reduceMQ.matches) {
      root.classList.remove('motion-pending');
      revealEls.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    try {
      motionKit.init({ preset: 'linear' });
    } catch (e) {
      root.classList.remove('motion-pending');
      revealEls.forEach(function (el) { el.classList.add('in'); });
    }
    initHeroMotion();
    initMagnetic();
    initHeroFx();
  }
  initPromptOrb();
  initMotion();
})();