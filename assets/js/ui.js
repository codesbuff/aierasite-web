/* AI Era Site — 全站公共交互：顶栏、进度条、滚动显现、卡片光斑、移动菜单 */
(function (global) {
  'use strict';

  var doc = document;
  var reduced = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- 滚动显现 ---------- */
  var io = null;
  var seen = typeof WeakSet !== 'undefined' ? new WeakSet() : null;

  function ensureIO() {
    if (io || !('IntersectionObserver' in global)) return;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  }

  function reveal(scope) {
    var root = scope || doc;
    var list = root.querySelectorAll ? root.querySelectorAll('.reveal:not(.in)') : [];
    if (!('IntersectionObserver' in global) || reduced) {
      Array.prototype.forEach.call(list, function (el) { el.classList.add('in'); });
      return;
    }
    ensureIO();
    Array.prototype.forEach.call(list, function (el) {
      if (seen) {
        if (seen.has(el)) return;
        seen.add(el);
      }
      io.observe(el);
    });
  }

  /* ---------- 卡片光斑（指针跟随） ---------- */
  var spotRaf = 0;
  var spotTarget = null;
  var spotEvt = null;
  function onPointerMove(e) {
    if (reduced || e.pointerType === 'touch') return;
    var card = e.target && e.target.closest ? e.target.closest('.pcard') : null;
    if (!card) return;
    spotTarget = card;
    spotEvt = e;
    if (spotRaf) return;
    spotRaf = global.requestAnimationFrame(function () {
      spotRaf = 0;
      if (!spotTarget || !spotEvt) return;
      var r = spotTarget.getBoundingClientRect();
      spotTarget.style.setProperty('--mx', Math.round(spotEvt.clientX - r.left) + 'px');
      spotTarget.style.setProperty('--my', Math.round(spotEvt.clientY - r.top) + 'px');
    });
  }
  function bindSpotlight() {
    if (bindSpotlight.done) return;
    bindSpotlight.done = true;
    doc.addEventListener('pointermove', onPointerMove, { passive: true });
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
      if (bar) {
        var max = doc.documentElement.scrollHeight - global.innerHeight;
        var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
        if (wordmark && !reduced) {
          var shift = Math.round((0.5 - p) * 64);
          wordmark.style.setProperty('--wm-x', shift + 'px');
        }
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

  /* ---------- 移动端菜单 ---------- */
  function initMenu() {
    var btn = doc.querySelector('[data-menu-btn]');
    var panel = doc.getElementById('mobile-menu');
    if (!btn || !panel) return;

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
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { setOpen(false); btn.focus(); }
    });
    global.addEventListener('resize', function () {
      if (global.innerWidth > 980 && isOpen()) setOpen(false);
    }, { passive: true });
  }

  function init() {
    initChrome();
    initMenu();
    bindSpotlight();
    reveal(doc);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();

  global.AieraUI = {
    reduced: reduced,
    reveal: reveal,
    bindSpotlight: bindSpotlight
  };
})(window);