(function () {
  'use strict';
  var doc = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var reduce = reduceMQ.matches;
  var fine = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  var rafPending = false;
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pad2(n) { return String(n + 1).padStart(2, '0'); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- 页脚版权年份：动态取当前年 ---------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- GitHub 下载：插件尚未发布，点击给轻提示 ---------- */
  var toastEl = $('#toast');
  var toastMsg = $('#toastMsg');
  var toastTimer = 0;
  function showToast(msg) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = msg;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }
  $$('.js-gh').forEach(function (b) {
    b.addEventListener('click', function () {
      showToast('GitHub 仓库正在准备中，插件还没正式发布，开放后会第一时间挂在这里。');
    });
  });

  /* ---------- 首屏入场 ---------- */
  var hero = $('.hero');
  function bootHero() { if (hero) hero.classList.add('ready'); }
  if (document.readyState === 'complete') bootHero();
  else window.addEventListener('load', bootHero);
  setTimeout(bootHero, 700);

  /* ---------- 鼠标视差：首屏 ---------- */
  if (hero && fine && !reduce) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      if (r.height < 10) return;
      hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
    hero.addEventListener('pointerleave', function () {
      hero.style.setProperty('--px', '0');
      hero.style.setProperty('--py', '0');
    });
  }

  /* ---------- 磁吸按钮 ---------- */
  if (fine && !reduce) {
    $$('.magnet').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = clamp((e.clientX - r.left - r.width / 2) * 0.22, -9, 9);
        var y = clamp((e.clientY - r.top - r.height / 2) * 0.34, -6, 6);
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + (y - 2).toFixed(1) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- 示意图倾斜（跟随鼠标） ---------- */
  if (fine && !reduce) {
    $$('.viz').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        if (e.target && e.target.closest && e.target.closest('.cmp')) { el.style.transform = ''; return; }
        var r = el.getBoundingClientRect();
        if (r.width < 40) return;
        var nx = (e.clientX - r.left) / r.width - .5;
        var ny = (e.clientY - r.top) / r.height - .5;
        el.classList.add('tilting');
        el.style.transform = 'perspective(900px) rotateX(' + (-ny * 4).toFixed(2) + 'deg) rotateY(' + (nx * 5).toFixed(2) + 'deg)';
      });
      el.addEventListener('pointerleave', function () {
        el.classList.remove('tilting');
        el.style.transform = '';
      });
    });
  }

  /* ---------- 顶栏 / 进度条 / 导航高亮 / 回到顶部 / 滚动视差 ---------- */
  var topbar = $('#topbar');
  var readBar = $('#readBar');
  var toTop = $('#toTop');
  var heroVisual = $('#heroVisual');
  var heroTitle = $('#heroTitle');
  var navLinks = $$('.nav a[data-nav]');
  var NAV_MAP = [['top', 'top'], ['demo', 'demo'], ['flow', 'flow'], ['why', 'why'], ['shots', 'shots'], ['install', 'install']];
  var pars = $$('[data-parallax]');

  /* ---------- 滚动扫色标题（LeiBox type-color-sweep）：滚到哪，墨色铺到哪 ---------- */
  var sweepEls = reduce ? [] : $$('.sec-head h2');
  sweepEls.forEach(function (h) { h.classList.add('sweep'); h.style.setProperty('--sw', '0'); });

  function onScroll() {
    rafPending = false;
    var y = window.scrollY || doc.scrollTop || 0;
    var vh = window.innerHeight;
    var max = doc.scrollHeight - vh;
    var p = max > 0 ? Math.min(1, y / max) : 0;
    if (readBar) readBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (topbar) topbar.classList.toggle('is-scrolled', y > 10);
    if (toTop) toTop.classList.toggle('show', y > 700);

    var curKey = 'top';
    NAV_MAP.forEach(function (m) {
      var el = document.getElementById(m[0]);
      if (el && el.getBoundingClientRect().top <= 150) curKey = m[1];
    });
    navLinks.forEach(function (a) {
      var on = a.getAttribute('data-nav') === curKey;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });

    if (!reduce) {
      if (window.innerWidth > 1020) {
        if (heroTitle && hero) {
          var hp = clamp(y / Math.max(1, hero.offsetHeight * 0.85), 0, 1);
          heroTitle.style.transform = 'translate3d(0,' + (hp * 26).toFixed(1) + 'px,0) scale(' + (1 - hp * 0.035).toFixed(4) + ')';
          heroTitle.style.opacity = String(Math.max(0, 1 - hp * 0.55));
        }
        if (heroVisual) {
          var hp2 = clamp(y / Math.max(1, vh), 0, 1);
          heroVisual.style.transform = 'translate3d(0,' + (-hp2 * 22).toFixed(1) + 'px,0)';
        }
      } else {
        if (heroTitle) { heroTitle.style.transform = ''; heroTitle.style.opacity = ''; }
        if (heroVisual) heroVisual.style.transform = '';
      }
      for (var i = 0; i < pars.length; i++) {
        var el = pars[i];
        var r = el.getBoundingClientRect();
        if (r.bottom < -240 || r.top > vh + 240) continue;
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
        var off = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.transform = 'translate3d(0,' + (-off).toFixed(1) + 'px,0)';
      }
    }

    for (var si = 0; si < sweepEls.length; si++) {
      var sh = sweepEls[si], sr = sh.getBoundingClientRect();
      if (sr.top > vh || sr.bottom < 0) continue;
      var sw = clamp((vh * 0.9 - sr.top) / Math.max(140, vh * 0.42), 0, 1);
      sh.style.setProperty('--sw', sw.toFixed(3));
    }
  }
  function requestScroll() {
    if (!rafPending) { rafPending = true; window.requestAnimationFrame(onScroll); }
  }
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);

  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- 移动端菜单 ---------- */
  var menuBtn = $('#menuBtn');
  var mobileMenu = $('#mobileMenu');
  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    doc.classList.remove('menu-open');
    if (menuBtn) { menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', '打开菜单'); }
  }
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var open = !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', open);
      doc.classList.toggle('menu-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    });
    $$('a', mobileMenu).forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1020) closeMenu(); });
  }

  /* ---------- 数字滚动 ---------- */
  var counters = $$('[data-count]');
  function paintCount(el, v) {
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var fmt = el.getAttribute('data-fmt');
    var s = dec > 0 ? v.toFixed(dec) : String(Math.round(v));
    if (fmt === 'int') s = Math.round(v).toLocaleString('en-US');
    el.textContent = s;
  }
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    if (reduce || target === 0) { paintCount(el, target); return; }
    var t0 = null, dur = 1100;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur);
      var eased = 1 - Math.pow(1 - k, 3);
      paintCount(el, target * eased);
      if (k < 1) window.requestAnimationFrame(step);
      else paintCount(el, target);
    }
    window.requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && counters.length) {
    var cIO = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cIO.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cIO.observe(el); });
  }

  /* ---------- 流程走马灯（双轨）：随滚动加速 / 倒带，可暂停 ---------- */
  var tickerBand = $('#tickerBand');
  var tickerTrack = $('#tickerTrack');
  var tickerTrack2 = $('#tickerTrack2');
  var tickerToggle = $('#tickerToggle');
  var tickerLabel = $('#tickerLabel');
  var tick = { x: 0, half: 0, x2: 0, half2: 0, paused: false, vel: 0, lastY: window.scrollY || 0, lastT: 0 };
  function measureTicker() {
    if (tickerTrack) tick.half = tickerTrack.scrollWidth / 2;
    if (tickerTrack2) tick.half2 = tickerTrack2.scrollWidth / 2;
  }
  if (tickerBand && tickerToggle) {
    tickerToggle.addEventListener('click', function () {
      tick.paused = tickerBand.classList.toggle('paused');
      tickerToggle.setAttribute('aria-pressed', String(tick.paused));
      if (tickerLabel) tickerLabel.textContent = tick.paused ? '继续' : '暂停';
      tickerToggle.setAttribute('aria-label', tick.paused ? '继续滚动' : '暂停滚动');
    });
  }
  if ((tickerTrack || tickerTrack2) && !reduce) {
    var lastTick = 0;
    var tickLoop = function (now) {
      if (!lastTick) lastTick = now;
      var dt = Math.min(0.05, (now - lastTick) / 1000) || 0.016;
      lastTick = now;
      var y = window.scrollY || doc.scrollTop || 0;
      var vy = y - tick.lastY;
      tick.lastY = y;
      tick.vel += (vy - tick.vel) * 0.14;
      if (tick.half <= 0 || tick.half2 <= 0) measureTicker();
      var speed = tick.paused ? 0 : 46 + tick.vel * 9;
      speed = clamp(speed, -620, 900);
      if (tickerTrack && tick.half > 0) {
        tick.x -= speed * dt;
        if (tick.x <= -tick.half) tick.x += tick.half;
        if (tick.x > 0) tick.x -= tick.half;
        var skew = tick.paused ? 0 : clamp(-tick.vel * 0.4, -6, 6);
        tickerTrack.style.transform = 'translate3d(' + tick.x.toFixed(2) + 'px,0,0) skewX(' + skew.toFixed(2) + 'deg)';
      }
      if (tickerTrack2 && tick.half2 > 0) {
        tick.x2 += (26 + tick.vel * 5) * dt;
        if (tick.x2 >= 0) tick.x2 -= tick.half2;
        tickerTrack2.style.transform = 'translate3d(' + tick.x2.toFixed(2) + 'px,0,0)';
      }
      window.requestAnimationFrame(tickLoop);
    };
    window.requestAnimationFrame(tickLoop);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureTicker);
    window.addEventListener('load', measureTicker);
    window.addEventListener('resize', measureTicker);
  }

  /* ---------- 滚动显现 ---------- */
  if ('IntersectionObserver' in window) {
    var rIO = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); rIO.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(function (el) { rIO.observe(el); });

    var sIO = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { revealStation(); sIO.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -10% 0px' });
    var stMainEl = $('#stMain');
    if (stMainEl) sIO.observe(stMainEl);
  } else {
    $$('.rv').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 六站：竖 tab 切换（点击 / 键盘，一次只显示一站） ---------- */
  var sts = $$('.st');
  var stItems = $$('#stList .st-item');
  var stTabs = stItems.map(function (li) { return li.querySelector('button'); });
  var stList = $('#stList');
  var ringProg = $('#ringProg');
  var ringNum = $('#ringNum');
  var RING_C = 2 * Math.PI * 39;
  if (ringProg) ringProg.style.strokeDasharray = RING_C.toFixed(2);
  var activeStation = 0;

  function centerStationTab(idx) {
    if (!stList || window.innerWidth > 1020) return;
    var li = stItems[idx];
    if (li && stList.scrollWidth > stList.clientWidth + 4) {
      var left = li.offsetLeft - (stList.clientWidth - li.offsetWidth) / 2;
      stList.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  function showStation(idx, opts) {
    if (!sts.length) return;
    opts = opts || {};
    idx = ((idx % sts.length) + sts.length) % sts.length;
    var switching = idx !== activeStation || !sts[idx].classList.contains('active');
    activeStation = idx;
    sts.forEach(function (el, i) {
      if (i !== idx) { el.classList.remove('active', 'in'); return; }
      el.classList.add('active');
      if (switching || opts.force) {
        el.classList.remove('in');
        void el.offsetWidth;
        el.classList.add('in');
      }
    });
    stItems.forEach(function (li, i) {
      var on = i === idx;
      li.classList.toggle('on', on);
      var b = stTabs[i];
      if (b) { b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; }
    });
    if (ringNum) ringNum.textContent = String(idx + 1).padStart(2, '0');
    if (ringProg) {
      if (!ringProg.style.strokeDasharray) ringProg.style.strokeDasharray = RING_C.toFixed(2);
      ringProg.style.strokeDashoffset = (RING_C * (1 - (idx + 1) / sts.length)).toFixed(2);
      var sc = sts[idx].style.getPropertyValue('--sc');
      if (sc) ringProg.style.stroke = sc.trim();
    }
    centerStationTab(idx);
    if (switching && idx === 3) window.requestAnimationFrame(function () { sizeCmp(); });
    if (opts.focus && stTabs[idx]) stTabs[idx].focus();
  }
  function revealStation() { showStation(activeStation, { force: true }); }

  stTabs.forEach(function (btn, i) {
    if (!btn) return;
    btn.addEventListener('click', function () { showStation(i); });
  });
  if (stList) stList.addEventListener('keydown', function (e) {
    var k = e.key, cur = activeStation, next = -1;
    if (k === 'ArrowDown' || k === 'ArrowRight') next = cur + 1;
    else if (k === 'ArrowUp' || k === 'ArrowLeft') next = cur - 1;
    else if (k === 'Home') next = 0;
    else if (k === 'End') next = sts.length - 1;
    if (next < 0) return;
    e.preventDefault();
    showStation(next, { focus: true });
  });
  showStation(0);
  if (!('IntersectionObserver' in window)) revealStation();

  /* ---------- 04 伪原创：档位切换 + 可拖拽的原文/改写对比 ---------- */
  var RW = {
    before: '很多站长都遇到过这个问题：网站更新一段时间后，就不知道该写什么了。其实只要找到稳定的内容来源，再配合合理的更新节奏，就能让站点保持活跃。',
    light: {
      tag: '档位 · 轻', desc: '保留原来的段落顺序，换句式和用词。',
      after: '不少站长都碰到过这种情况：站点更新一阵子之后，就不知道该写点什么了。说到底，只要找到靠谱的内容来源，再把更新节奏安排好，站点就能一直保持活跃。',
      overlap: '38%', fact: '100%', ai: '通过', ow: 38, fw: 100, aw: 100
    },
    medium: {
      tag: '档位 · 中', desc: '重写句子结构，可以调换 1–2 处非关键段落。',
      after: '站点更新一阵子之后，就不知道该写点什么——不少站长都碰到过这种情况。解决办法其实不复杂：内容来源要稳定，更新节奏要合理，做到这两点，站点就能一直保持活跃。',
      overlap: '26%', fact: '100%', ai: '通过', ow: 26, fw: 100, aw: 100
    },
    deep: {
      tag: '档位 · 深', desc: '重排结构，换叙述顺序和视角。',
      after: '内容来源稳定、更新节奏合理，做到这两点，一个更新了一阵子的站点就不愁没东西可写。这大概也是不少站长共同的感受：与其发愁写什么，不如先把来源和节奏定下来。',
      overlap: '18%', fact: '100%', ai: '通过', ow: 18, fw: 100, aw: 100
    }
  };
  var rwTag = $('#rwTag');
  var rwDesc = $('#rwDesc');
  var segBtns = $$('.seg button');
  var cmp = $('#cmp');
  var cmpBefore = $('#cmpBefore');
  var cmpAfter = $('#cmpAfter');
  var cmpKnob = $('#cmpKnob');
  var qmOverlap = $('#qmOverlap'), qmFact = $('#qmFact'), qmAi = $('#qmAi');
  var qbOverlap = $('#qbOverlap'), qbFact = $('#qbFact'), qbAi = $('#qbAi');

  function sizeCmp() {
    if (!cmp || !cmpBefore || !cmpAfter) return;
    cmp.style.height = Math.max(cmpBefore.scrollHeight, cmpAfter.scrollHeight, 132) + 'px';
  }
  function setCmpPct(p) {
    if (!cmp) return;
    var v = clamp(p, 6, 94);
    cmp.style.setProperty('--p', v.toFixed(1) + '%');
    if (cmpKnob) cmpKnob.setAttribute('aria-valuenow', String(Math.round(v)));
  }
  function setRwLevel(lv) {
    var d = RW[lv];
    if (!d || !cmp) return;
    segBtns.forEach(function (b) {
      var on = b.getAttribute('data-lv') === lv;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (rwTag) rwTag.textContent = d.tag;
    if (rwDesc) rwDesc.textContent = d.desc;
    cmpBefore.textContent = RW.before;
    cmpAfter.textContent = d.after;
    qmOverlap.textContent = d.overlap; qbOverlap.style.setProperty('--w', d.ow + '%');
    qmFact.textContent = d.fact; qbFact.style.setProperty('--w', d.fw + '%');
    qmAi.textContent = d.ai; qbAi.style.setProperty('--w', d.aw + '%');
    sizeCmp();
    [cmpBefore.parentElement, cmpAfter.parentElement].forEach(function (pane) {
      pane.classList.remove('swap'); void pane.offsetWidth; pane.classList.add('swap');
    });
  }
  if (cmp) {
    segBtns.forEach(function (b) {
      b.addEventListener('click', function () { setRwLevel(b.getAttribute('data-lv')); });
    });
    var dragging = false;
    var pctFrom = function (e) {
      var r = cmp.getBoundingClientRect();
      return r.width > 0 ? (e.clientX - r.left) / r.width * 100 : 52;
    };
    cmp.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true;
      try { cmp.setPointerCapture(e.pointerId); } catch (err) {}
      cmp.classList.add('drag');
      setCmpPct(pctFrom(e));
      e.preventDefault();
    });
    cmp.addEventListener('pointermove', function (e) { if (dragging) setCmpPct(pctFrom(e)); });
    var endDrag = function () { dragging = false; cmp.classList.remove('drag'); };
    cmp.addEventListener('pointerup', endDrag);
    cmp.addEventListener('pointercancel', endDrag);
    if (cmpKnob) cmpKnob.addEventListener('keydown', function (e) {
      var cur = parseFloat(cmp.style.getPropertyValue('--p')) || 52;
      if (e.key === 'ArrowLeft') { setCmpPct(cur - 4); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { setCmpPct(cur + 4); e.preventDefault(); }
      else if (e.key === 'Home') { setCmpPct(8); e.preventDefault(); }
      else if (e.key === 'End') { setCmpPct(92); e.preventDefault(); }
    });
    window.addEventListener('resize', sizeCmp);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeCmp);
    setRwLevel('medium');
    requestAnimationFrame(sizeCmp);
  }

  /* ---------- 亲手试一下：可交互的采集演示 ---------- */
  var DEMOS = {
    'blog.example.com': { site: '示例技术博客', max: '20 篇文章 + 下一页', words: '1,842', blocks: 4, facts: 12, overlap: '14%', title: 'Nginx 高并发场景下的缓存调优笔记', tags: ['Nginx', '缓存', '运维'], src: '12-26 18:40', plan: '12-25 09:30', lead: '提前 33h10m', media: 'cover-01.webp 等 3 张' },
    'note.example.org': { site: '站长笔记', max: '18 篇文章 + 下一页', words: '2,106', blocks: 3, facts: 15, overlap: '12%', title: 'WordPress 换服务器后，301 跳转我是这样配的', tags: ['WordPress', '301', '迁移'], src: '12-27 09:00', plan: '12-25 20:10', lead: '提前 36h50m', media: 'cover-02.webp 等 3 张' },
    'news.example.net': { site: '游戏资讯', max: '24 篇文章 + 下一页', words: '1,568', blocks: 5, facts: 9, overlap: '16%', title: '《星海远征》开局半小时，先把这几件事做了', tags: ['星海远征', '新手', '攻略'], src: '12-26 08:15', plan: '12-24 21:05', lead: '提前 35h10m', media: 'cover-03.webp 等 3 张' }
  };
  var BASE_DEMO = DEMOS['blog.example.com'];
  function hostOf(raw) {
    try { return new URL(raw).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }
  function demoLookup(raw) {
    var host = hostOf(raw);
    if (host && DEMOS[host]) return DEMOS[host];
    return { site: host || 'blog.example.com', max: BASE_DEMO.max, words: BASE_DEMO.words, blocks: BASE_DEMO.blocks, facts: BASE_DEMO.facts, overlap: BASE_DEMO.overlap, title: BASE_DEMO.title, tags: BASE_DEMO.tags, src: BASE_DEMO.src, plan: BASE_DEMO.plan, lead: BASE_DEMO.lead, media: BASE_DEMO.media };
  }
  var DEMO_OUT = [
    function (d) { return '200 OK · 认出 ' + d.max; },
    function (d) { return '200 OK · 正文 ' + d.words + ' 字 · 剔掉评论、广告等 ' + d.blocks + ' 块'; },
    function (d) { return '中档改写 · 事实清单 ' + d.facts + ' 条全保留 · 句级重合 ' + d.overlap; },
    function (d) { return d.media + ' → 已存入媒体库'; },
    function (d) { return '原文 ' + d.src + ' → 计划 ' + d.plan + '（' + d.lead + '）'; },
    function () { return '已存草稿 · 第 2 篇过检，再连过 1 篇自动转定时发布'; }
  ];
  var demoForm = $('#demoForm'), demoUrl = $('#demoUrl'), demoRunBtn = $('#demoRun');
  var demoState = $('#demoState'), demoProg = $('#demoProg'), demoStepEls = $$('#demoSteps li');
  var demoIdle = $('#demoIdle'), demoDone = $('#demoDone'), demoStatus = $('#demoStatus'), demoSite = $('#demoSite');
  var demoTitle = $('#demoTitle'), demoTags = $('#demoTags');
  var demoParts = { title: $('#demoTitleWrap'), media: $('#demoMediaWrap'), time: $('#demoTimeWrap') };
  var demoMediaName = $('#demoMediaName'), demoSrcTime = $('#demoSrcTime'), demoPlanTime = $('#demoPlanTime'), demoLead = $('#demoLead');
  var demoNote = $('#demoNote');
  var demoToken = 0, demoAutoStarted = false;

  function popIn(el) { el.hidden = false; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  function setDemoState(k, text) { if (demoState) { demoState.setAttribute('data-k', k); demoState.textContent = text; } }
  function markChip(raw) {
    var host = hostOf(raw);
    $$('.dp-samples button').forEach(function (b) { b.classList.toggle('on', hostOf(b.getAttribute('data-u')) === host); });
  }
  function demoReset(d) {
    if (!demoDone) return;
    demoDone.hidden = true; demoIdle.hidden = false;
    demoParts.title.hidden = true; demoParts.media.hidden = true; demoParts.time.hidden = true;
    demoNote.hidden = true;
    demoStepEls.forEach(function (li) { li.className = ''; li.querySelector('em').textContent = ''; });
    demoProg.style.width = '0%';
    setDemoState('idle', '还没开始');
    demoStatus.setAttribute('data-k', 'idle'); demoStatus.textContent = '等待开始';
    demoRunBtn.textContent = '开始采集';
    demoSite.textContent = d.site;
  }
  function revealDemo(i, d) {
    if (i === 2) {
      demoIdle.hidden = true; demoDone.hidden = false;
      demoTitle.textContent = d.title;
      demoTags.innerHTML = d.tags.map(function (t) { return '<span class="pill"># ' + t + '</span>'; }).join('');
      popIn(demoParts.title);
    } else if (i === 3) {
      demoMediaName.textContent = d.media;
      popIn(demoParts.media);
    } else if (i === 4) {
      demoSrcTime.textContent = d.src; demoPlanTime.textContent = d.plan; demoLead.textContent = d.lead;
      popIn(demoParts.time);
    } else if (i === 5) {
      demoNote.textContent = '已存为草稿；连过 3 篇自动转定时发布。';
      popIn(demoNote);
    }
  }
  async function runDemo(raw) {
    if (!demoForm) return;
    var token = ++demoToken;
    var d = demoLookup(raw);
    markChip(raw);
    demoReset(d);
    demoRunBtn.disabled = true;
    var sp = reduce ? 0 : 1;
    var durs = [560, 640, 880, 640, 640, 560];
    for (var i = 0; i < demoStepEls.length; i++) {
      if (token !== demoToken) return;
      var li = demoStepEls[i];
      li.className = 'run';
      li.querySelector('em').textContent = DEMO_OUT[i](d);
      setDemoState('run', '第 ' + (i + 1) + ' / ' + demoStepEls.length + ' 步');
      demoStatus.setAttribute('data-k', 'run'); demoStatus.textContent = '采集进行中';
      await wait(durs[i] * sp);
      if (token !== demoToken) return;
      li.className = 'done';
      demoProg.style.width = ((i + 1) / demoStepEls.length * 100) + '%';
      revealDemo(i, d);
    }
    if (token !== demoToken) return;
    demoRunBtn.disabled = false;
    demoRunBtn.textContent = '再跑一遍';
    setDemoState('ok', '跑完了');
    demoStatus.setAttribute('data-k', 'ok'); demoStatus.textContent = '已存为草稿';
  }
  if (demoForm) {
    demoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = (demoUrl.value || '').trim();
      if (!v) { v = 'https://blog.example.com/posts'; demoUrl.value = v; }
      runDemo(v);
    });
    $$('.dp-samples button').forEach(function (b) {
      b.addEventListener('click', function () {
        var u = b.getAttribute('data-u');
        demoUrl.value = u;
        runDemo(u);
      });
    });
    if ('IntersectionObserver' in window) {
      var dIO = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (en.isIntersecting && !demoAutoStarted) {
            demoAutoStarted = true;
            dIO.disconnect();
            setTimeout(function () { runDemo(demoUrl.value || 'https://blog.example.com/posts'); }, reduce ? 0 : 320);
          }
        });
      }, { threshold: 0.32 });
      dIO.observe($('#demoPanel'));
    } else {
      demoAutoStarted = true;
      runDemo(demoUrl.value);
    }
  }

  /* ---------- 后台截图画廊 + 灯箱 ---------- */
  var SHOTS = $$('#galThumbs button').map(function (b) {
    var im = b.querySelector('img');
    return {
      img: im ? im.getAttribute('src') : '',
      name: b.getAttribute('data-name') || '',
      bar: b.getAttribute('data-bar') || '',
      desc: b.getAttribute('data-desc') || '',
      alt: b.getAttribute('data-alt') || ''
    };
  });
  var galImg = $('#galImg');
  var galBar = $('#galBar');
  var galCap = $('#galCap');
  var galCount = $('#galCount');
  var galThumbs = $$('#galThumbs button');
  var currentShot = 0;

  function renderShot(i, animate) {
    currentShot = (i + SHOTS.length) % SHOTS.length;
    var s = SHOTS[currentShot];
    function apply() {
      if (galImg) { galImg.src = s.img; galImg.alt = s.alt; }
      if (galBar) galBar.textContent = s.bar;
      if (galCap) galCap.innerHTML = '<b>' + s.name + '</b>' + s.desc;
      if (galCount) galCount.innerHTML = '<b>' + pad2(currentShot) + '</b> / ' + pad2(SHOTS.length - 1);
      galThumbs.forEach(function (b) {
        var on = Number(b.getAttribute('data-i')) === currentShot;
        b.classList.toggle('on', on);
        if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
    }
    if (animate && !reduce && galImg) {
      galImg.classList.add('swap');
      setTimeout(function () { apply(); galImg.classList.remove('swap'); }, 160);
    } else { apply(); }
  }
  galThumbs.forEach(function (b) {
    b.addEventListener('click', function () { renderShot(Number(b.getAttribute('data-i')), true); });
  });

  /* 画廊大图跟随鼠标轻微移动 */
  var galOpenBtn = $('#galOpen');
  if (galOpenBtn && galImg && fine && !reduce) {
    galOpenBtn.addEventListener('pointermove', function (e) {
      var r = galOpenBtn.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width - .5;
      var ny = (e.clientY - r.top) / r.height - .5;
      galImg.style.transform = 'translate3d(' + (-nx * 10).toFixed(1) + 'px,' + (-ny * 7).toFixed(1) + 'px,0) scale(1.035)';
    });
    galOpenBtn.addEventListener('pointerleave', function () { galImg.style.transform = ''; });
  }

  var lb = $('#lightbox');
  var lbImg = $('#lbImg');
  var lbTitle = $('#lbTitle');
  var lbCount = $('#lbCount');
  var lbCap = $('#lbCap');
  function renderLb() {
    var s = SHOTS[currentShot];
    if (!lb) return;
    if (lbImg) { lbImg.src = s.img; lbImg.alt = s.alt; }
    if (lbTitle) lbTitle.textContent = s.bar;
    if (lbCount) lbCount.textContent = pad2(currentShot) + ' / ' + pad2(SHOTS.length - 1);
    if (lbCap) lbCap.innerHTML = '<b>' + s.name + '</b>' + s.desc;
  }
  function openLb() {
    if (!lb) return;
    renderLb();
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    doc.classList.add('lb-open');
  }
  function closeLb() {
    if (!lb) return;
    if (typeof lb.close === 'function') lb.close(); else lb.removeAttribute('open');
    doc.classList.remove('lb-open');
  }
  if (galOpenBtn) galOpenBtn.addEventListener('click', openLb);
  if (lb) {
    lb.addEventListener('close', function () { doc.classList.remove('lb-open'); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    var lbClose = $('#lbClose'), lbPrev = $('#lbPrev'), lbNext = $('#lbNext');
    if (lbClose) lbClose.addEventListener('click', closeLb);
    if (lbPrev) lbPrev.addEventListener('click', function () { renderShot(currentShot - 1, false); renderLb(); });
    if (lbNext) lbNext.addEventListener('click', function () { renderShot(currentShot + 1, false); renderLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.open) return;
      if (e.key === 'ArrowLeft') { renderShot(currentShot - 1, false); renderLb(); }
      else if (e.key === 'ArrowRight') { renderShot(currentShot + 1, false); renderLb(); }
    });
  }

  /* ---------- 安装步骤手风琴 ---------- */
  $$('.step-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var step = btn.closest('.step');
      var willOpen = !step.classList.contains('open');
      $$('.step').forEach(function (s) {
        var b = s.querySelector('.step-btn');
        if (s === step) {
          s.classList.toggle('open', willOpen);
          if (b) b.setAttribute('aria-expanded', String(willOpen));
        } else {
          s.classList.remove('open');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });

  /* ---------- 液体注入（LeiBox shader-flood）：指针从哪进，颜色就从哪扩散 ---------- */
  if (fine && !reduce) {
    $$('.step-btn, .dp-samples button, .gal-thumbs button').forEach(function (el) {
      el.classList.add('flood');
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--fx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        el.style.setProperty('--fy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    });
  }

  /* ---------- 页脚字符雨（LeiBox glyph-rain）：采集流程关键词在深色底缓慢下落，指针扫过的地方变亮、加速 ---------- */
  (function () {
    var footEl = $('#foot'), cv = $('#footRain');
    if (!footEl || !cv || !cv.getContext || reduce) return;
    var ctx = cv.getContext('2d');
    var WORDS = ['批量采集', '伪原创', '自动SEO', '自动提取文章链接', '自动提取文章正文', '自动切换代理IP', '自动切换User-Agent请求头', '防封禁', '图片本地化存储', '抢先发布', '内容结构改写'];
    var W = 0, H = 0, cols = [], last = 0, raf = 0, live = false, started = false, mx = -1e4, my = -1e4;
    var STEP = 21;
    function build() {
      var dpr = Math.min(1.5, window.devicePixelRatio || 1);
      W = footEl.clientWidth; H = footEl.clientHeight;
      if (W < 10 || H < 10) return;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.ceil(W / STEP);
      cols = [];
      for (var i = 0; i < n; i++) {
        cols.push({
          x: i * STEP + 8,
          y: Math.random() * H,
          sp: 22 + Math.random() * 46,
          size: Math.random() < .28 ? 14 : 11.5,
          acc: i % 5 === 2,
          word: WORDS[Math.floor(Math.random() * WORDS.length)]
        });
      }
    }
    function draw(now) {
      raf = 0;
      if (!live) return;
      if (!last) last = now;
      if (now - last < 46) { raf = window.requestAnimationFrame(draw); return; }
      var dt = Math.min(.12, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, W, H);
      ctx.textBaseline = 'middle';
      for (var i = 0; i < cols.length; i++) {
        var c = cols[i];
        var boost = Math.max(0, 1 - Math.abs(c.x - mx) / 150) * Math.max(0, 1 - Math.abs(c.y - my) / 160);
        c.y += c.sp * dt * (1 + boost * 1.8);
        if (c.y > H + 24) { c.y = -24; c.sp = 22 + Math.random() * 46; c.word = WORDS[Math.floor(Math.random() * WORDS.length)]; }
        var a = 0.07 + boost * 0.34;
        var wl = c.word.length;
        var fs = c.size * (wl > 11 ? 0.66 : wl > 8 ? 0.8 : 1);
        ctx.font = '600 ' + fs.toFixed(1) + 'px "JetBrains Mono","Noto Sans SC","PingFang SC",monospace';
        ctx.fillStyle = c.acc ? 'rgba(143,156,255,' + a.toFixed(3) + ')' : 'rgba(255,255,255,' + a.toFixed(3) + ')';
        ctx.fillText(c.word, c.x, c.y);
      }
      raf = window.requestAnimationFrame(draw);
    }
    function kick() {
      if (!live || raf) return;
      last = 0;
      raf = window.requestAnimationFrame(draw);
    }
    function start() {
      if (started) return;
      started = true;
      build();
      live = true;
      kick();
    }
    if ('IntersectionObserver' in window) {
      var fio = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          live = en.isIntersecting && !doc.hidden;
          if (live) { if (!started) start(); else kick(); }
        });
      }, { rootMargin: '120px 0px', threshold: 0 });
      fio.observe(footEl);
    } else { start(); }
    footEl.addEventListener('pointermove', function (e) {
      var r = footEl.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
    });
    footEl.addEventListener('pointerleave', function () { mx = -1e4; my = -1e4; });
    window.addEventListener('resize', function () { if (started) build(); });
  })();

  /* ---------- 站点地址自动补全：不写死域名，按当前访问的协议和域名把根相对地址补成绝对地址 ---------- */
  (function () {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    var origin = location.origin;
    var abs = function (u) { return (u && u.charAt(0) === '/' && u.charAt(1) !== '/') ? origin + u : u; };
    var setContent = function (sel) {
      var el = document.querySelector(sel);
      if (el) el.setAttribute('content', abs(el.getAttribute('content')));
    };
    var can = document.querySelector('link[rel="canonical"]');
    if (can) can.setAttribute('href', abs(can.getAttribute('href')));
    setContent('meta[property="og:url"]');
    setContent('meta[property="og:image"]');
    setContent('meta[name="twitter:image"]');
    var ld = document.querySelector('script[type="application/ld+json"]');
    if (ld && ld.textContent) {
      try {
        var data = JSON.parse(ld.textContent);
        var walk = function (n) {
          if (Array.isArray(n)) { for (var i = 0; i < n.length; i++) walk(n[i]); return; }
          if (n && typeof n === 'object') {
            for (var k in n) {
              if (typeof n[k] === 'string') n[k] = abs(n[k]);
              else walk(n[k]);
            }
          }
        };
        walk(data);
        ld.textContent = JSON.stringify(data);
      } catch (e) {}
    }
  })();

  onScroll();
})();
