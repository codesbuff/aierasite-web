(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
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
  var metaEls = {
    desc: document.querySelector('meta[name="description"]'),
    kw: document.querySelector('meta[name="keywords"]'),
    ogt: document.querySelector('meta[property="og:title"]'),
    ogd: document.querySelector('meta[property="og:description"]')
  };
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

  /* ---------- Marquee: duplicate group for seamless loop ---------- */
  [].slice.call(document.querySelectorAll('.marquee .mq-track')).forEach(function (track) {
    var g = track.querySelector('.mq-group');
    if (!g) return;
    var c = g.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    c.classList.add('mq-clone');
    track.appendChild(c);
  });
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
    ['top', 'models', 'help', 'inside', 'showcase', 'install'].forEach(function (id) {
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
  initMotion();
})();