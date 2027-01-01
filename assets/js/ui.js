/* AI Era Site — 全站公共交互：顶栏、进度条、滚动显现、卡片指针反馈、移动菜单 */
(function (global) {
  'use strict';

  var doc = document;
  var mq = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false, addEventListener: null };
  var finePointer = global.matchMedia ? global.matchMedia('(hover: hover) and (pointer: fine)') : { matches: false };

  var API = {
    reduced: !!mq.matches,
    isReduced: function () { return !!mq.matches; },
    reveal: reveal,
    bindSpotlight: bindSpotlight
  };

  function isReduced() { return !!mq.matches; }

  /* ---------- 滚动显现（IntersectionObserver + 视口兜底，确保绝不残留不可见元素） ---------- */
  var io = null;
  var seen = typeof WeakSet !== 'undefined' ? new WeakSet() : null;

  function ensureIO() {
    if (io || !('IntersectionObserver' in global)) return;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
  }

  function reveal(scope) {
    var root = scope || doc;
    var list = root.querySelectorAll ? root.querySelectorAll('.reveal:not(.in)') : [];
    Array.prototype.forEach.call(list, function (el) {
      if (isReduced() || !('IntersectionObserver' in global)) {
        el.classList.add('in');
        return;
      }
      var r = el.getBoundingClientRect();
      if (r.top < global.innerHeight * 0.94 && r.bottom > 0) {
        el.classList.add('in');
        return;
      }
      ensureIO();
      if (seen) {
        if (seen.has(el)) return;
        seen.add(el);
      }
      io.observe(el);
    });
  }

  function safetySweep() {
    var list = doc.querySelectorAll('.reveal:not(.in)');
    var vh = global.innerHeight || 800;
    Array.prototype.forEach.call(list, function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.95 && r.bottom > -40) el.classList.add('in');
    });
  }

  if (mq.addEventListener) {
    mq.addEventListener('change', function () {
      API.reduced = mq.matches;
      if (mq.matches) {
        Array.prototype.forEach.call(doc.querySelectorAll('.reveal:not(.in)'), function (el) { el.classList.add('in'); });
        resetTilt();
      }
    });
  }

  /* ---------- 卡片指针反馈（边框高光变量 + 轻量 3D 倾斜，无光斑渐变） ---------- */
  var currentTiltCard = null;
  var tiltRaf = 0;
  var tiltEvent = null;

  function applyTilt() {
    tiltRaf = 0;
    if (!tiltEvent || !currentTiltCard || isReduced()) return;
    var r = currentTiltCard.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var x = (tiltEvent.clientX - r.left) / r.width;
    var y = (tiltEvent.clientY - r.top) / r.height;
    currentTiltCard.style.setProperty('--rx', ((0.5 - y) * 5).toFixed(2) + 'deg');
    currentTiltCard.style.setProperty('--ry', ((x - 0.5) * 5).toFixed(2) + 'deg');
    currentTiltCard.style.setProperty('--mx', Math.round(tiltEvent.clientX - r.left) + 'px');
    currentTiltCard.style.setProperty('--my', Math.round(tiltEvent.clientY - r.top) + 'px');
  }

  function resetTilt() {
    if (!currentTiltCard) return;
    currentTiltCard.style.setProperty('--rx', '0deg');
    currentTiltCard.style.setProperty('--ry', '0deg');
    currentTiltCard = null;
  }

  function onDocPointerMove(e) {
    if (isReduced() || e.pointerType === 'touch' || !finePointer.matches) {
      if (currentTiltCard) resetTilt();
      return;
    }
    var card = e.target && e.target.closest ? e.target.closest('.pcard') : null;
    if (card !== currentTiltCard) {
      resetTilt();
      currentTiltCard = card;
    }
    if (!card || card.closest('.is-filtering')) return;
    tiltEvent = e;
    if (!tiltRaf) tiltRaf = global.requestAnimationFrame(applyTilt);
  }

  function onDocPointerOut(e) {
    if (!currentTiltCard) return;
    var next = e.relatedTarget;
    if (next && currentTiltCard.contains(next)) return;
    resetTilt();
  }

  function bindSpotlight() {
    if (bindSpotlight.done) return;
    bindSpotlight.done = true;
    doc.addEventListener('pointermove', onDocPointerMove, { passive: true });
    doc.addEventListener('pointerout', onDocPointerOut, { passive: true });
  }

  /* ---------- 顶栏 / 进度条 / 页脚字标 ---------- */
  function initChrome() {
    var topbar = doc.getElementById('topbar');
    var bar = doc.querySelector('.scroll-progress i');
    var wordmark = doc.querySelector('.wordmark');
    var ticking = false;

    function update() {
      ticking = false;
      var y = global.scrollY || global.pageYOffset || 0;
      if (topbar) topbar.classList.toggle('scrolled', y > 8);
      var max = doc.documentElement.scrollHeight - global.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (bar) bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (wordmark && !isReduced()) {
        wordmark.style.setProperty('--wm-x', (p * 28).toFixed(1) + 'px');
      }
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      global.requestAnimationFrame(update);
    }
    global.addEventListener('scroll', onScroll, { passive: true });
    global.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ---------- 品牌链接可访问名称（包含可见文字并说明首页语义） ---------- */
  function tSafe(key) {
    return global.AieraI18n && global.AieraI18n.t ? global.AieraI18n.t(key) : '';
  }
  function normalizeBrands() {
    Array.prototype.forEach.call(doc.querySelectorAll('a.brand'), function (a) {
      a.removeAttribute('aria-label');
      a.removeAttribute('data-i18n-aria');
      var small = a.querySelector('small');
      if (small) small.setAttribute('aria-hidden', 'true');
      var b = a.querySelector('b');
      var host = b && b.parentNode ? b.parentNode : a;
      var sr = host.querySelector('.brand-home-sr') || host.querySelector('.sr-only[data-i18n="g.foot.home"]');
      if (!sr) {
        sr = doc.createElement('span');
        sr.setAttribute('data-i18n', 'g.foot.home');
        host.appendChild(sr);
      }
      sr.className = 'sr-only brand-home-sr';
      var txt = tSafe('g.foot.home');
      if (txt && sr.textContent !== txt) sr.textContent = txt;
    });
  }

  /* ---------- 移动端菜单（导航地标、固定按钮名称、Esc/焦点移出/外部点击关闭） ---------- */
  function initMenu() {
    var btn = doc.querySelector('[data-menu-btn]');
    var panel = doc.getElementById('mobile-menu');
    if (!btn || !panel) return;

    if (panel.tagName !== 'NAV') panel.setAttribute('role', 'navigation');
    btn.setAttribute('data-i18n-aria', 'g.menuLabel');
    panel.setAttribute('data-i18n-aria', 'g.mobileNavAria');
    function syncLabels() {
      var mLabel = tSafe('g.menuLabel');
      var navLabel = tSafe('g.mobileNavAria');
      if (mLabel) btn.setAttribute('aria-label', mLabel);
      if (navLabel) panel.setAttribute('aria-label', navLabel);
    }
    syncLabels();

    function setOpen(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    }
    function isOpen() { return btn.getAttribute('aria-expanded') === 'true'; }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!isOpen());
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) setOpen(false);
    });
    doc.addEventListener('click', function (e) {
      if (!isOpen()) return;
      if (panel.contains(e.target) || btn.contains(e.target)) return;
      setOpen(false);
    });
    doc.addEventListener('focusin', function (e) {
      if (!isOpen()) return;
      if (panel.contains(e.target) || btn.contains(e.target)) return;
      setOpen(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen() && !e.defaultPrevented) {
        e.preventDefault();
        setOpen(false);
        btn.focus({ preventScroll: true });
      }
    });
    global.addEventListener('resize', function () {
      if (global.innerWidth > 980 && isOpen()) setOpen(false);
    }, { passive: true });
    if (global.AieraI18n && global.AieraI18n.onChange) global.AieraI18n.onChange(function () { syncLabels(); normalizeBrands(); });
  }

  /* ---------- 页内锚点滚动（原生 scrollIntoView Promise 优先，直接 await；非 Promise 回退 scrollend+超时） ---------- */
  function waitScrollEndFallback() {
    return new Promise(function (resolve) {
      var timer = null, hardTimer = null, done = false;
      function finish() {
        if (done) return;
        done = true;
        clearTimeout(timer);
        clearTimeout(hardTimer);
        global.removeEventListener('scrollend', finish);
        global.removeEventListener('scroll', onScroll);
        resolve();
      }
      function onScroll() {
        clearTimeout(timer);
        timer = setTimeout(finish, 140);
      }
      timer = setTimeout(finish, 320);
      hardTimer = setTimeout(finish, 1500);
      global.addEventListener('scroll', onScroll, { passive: true });
      global.addEventListener('scrollend', finish);
    });
  }

  function initAnchors() {
    var anchorSeq = 0;
    doc.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      var href = link.getAttribute('href') || '';
      if (href.length < 2) return;
      var id = href.slice(1);
      try { id = decodeURIComponent(id); } catch (err) {}
      var target = doc.getElementById(id);
      if (!target) return;
      e.preventDefault();

      var mySeq = ++anchorSeq;
      (async function () {
        if (target.id === 'main' || link.classList.contains('skip')) {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
          target.focus({ preventScroll: true });
          try { global.history.pushState(null, '', href); } catch (err) {}
          return;
        }
        var behavior = isReduced() ? 'auto' : 'smooth';
        var ret = target.scrollIntoView({ behavior: behavior, block: 'start' });
        if (ret instanceof Promise) {
          try { await ret; } catch (err) {}
        } else {
          await waitScrollEndFallback();
        }
        if (mySeq !== anchorSeq) return;

        // 延迟显现动画或异步资源引起位移时做一次无动画校正，确保落点精确落在 scroll-margin-top
        var smt = parseFloat(global.getComputedStyle(target).scrollMarginTop) || 0;
        var spTop = parseFloat(global.getComputedStyle(doc.scrollingElement || doc.documentElement).scrollPaddingTop) || 0;
        if (Math.abs(target.getBoundingClientRect().top - (smt + spTop)) > 10) {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
        try { global.history.pushState(null, '', href); } catch (err) {}
        if (target.id !== 'top') {
          var focusEl = target.querySelector('h2') || target;
          if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1');
          focusEl.focus({ preventScroll: true });
        } else if (link) {
          link.focus({ preventScroll: true });
        }
      })();
    });
  }

  function initHeroOffscreen() {
    var hero = doc.querySelector('.hero');
    if (!hero || !('IntersectionObserver' in global)) return;
    var ioHero = new IntersectionObserver(function (entries) {
      var en = entries[0];
      if (en) hero.classList.toggle('is-offscreen', !en.isIntersecting);
    }, { threshold: 0.01 });
    ioHero.observe(hero);
  }

  function initSeoUrls() {
    if (!global.location || (global.location.protocol !== 'http:' && global.location.protocol !== 'https:')) return;
    var origin = global.location.origin;
    function abs(v) { return typeof v === 'string' && v.charAt(0) === '/' && v.charAt(1) !== '/' ? origin + v : v; }
    function walk(x) {
      if (Array.isArray(x)) return x.map(walk);
      if (x && typeof x === 'object') {
        var r = {};
        for (var k in x) r[k] = walk(x[k]);
        return r;
      }
      return abs(x);
    }
    var nodes = doc.querySelectorAll('link[rel="canonical"],meta[property="og:url"],meta[property="og:image"],meta[name="twitter:image"]');
    Array.prototype.forEach.call(nodes, function (el) {
      if (el.tagName === 'LINK') {
        var href = el.getAttribute('href') || '';
        if (href.charAt(0) === '/') el.setAttribute('href', abs(href));
      } else {
        var content = el.getAttribute('content') || '';
        if (content.charAt(0) === '/') el.setAttribute('content', abs(content));
      }
    });
    Array.prototype.forEach.call(doc.querySelectorAll('script[type="application/ld+json"]'), function (ld) {
      try {
        ld.textContent = JSON.stringify(walk(JSON.parse(ld.textContent)));
      } catch (e) {}
    });
  }

  function init() {
    initSeoUrls();
    normalizeBrands();
    initChrome();
    initMenu();
    initAnchors();
    initHeroOffscreen();
    bindSpotlight();
    reveal(doc);
    if (global.AieraI18n && global.AieraI18n.ready) {
      global.AieraI18n.ready.then(function () { normalizeBrands(); });
    }
    global.addEventListener('scroll', safetySweep, { passive: true });
    global.addEventListener('load', function () { safetySweep(); });
    setTimeout(safetySweep, 1800);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();

  global.AieraUI = API;
})(window);
