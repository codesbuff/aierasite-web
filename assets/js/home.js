/* AI Era Site — 首页交互：AI 工作台、动态作品 JSON 加载与 FLIP 筛选、跑马灯、分类统计、AI 时代网站观交互装置 */
(function () {
  'use strict';

  var Catalog = window.AieraCatalog;
  var UI = window.AieraUI;
  var I18n = window.AieraI18n;
  if (!Catalog) return;

  var doc = document;
  var esc = Catalog.esc;
  var base = Catalog.base();
  var clamp = function (v, min, max) { return Math.min(max, Math.max(min, v)); };
  var reducedQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  function isReduced() { return !!(UI && UI.isReduced ? UI.isReduced() : reducedQuery.matches); }
  function tr(key, vars) {
    if (!I18n) return '';
    var v = I18n.t(key, vars);
    return typeof v === 'string' ? v : '';
  }
  function trList(key) {
    return I18n && I18n.list ? I18n.list(key) : [];
  }
  function byId(id) { return doc.getElementById(id); }
  function setTxt(id, text) { var el = byId(id); if (el) el.textContent = text; }

  var srTimers = {};
  function announceIn(id, text, mountEl) {
    if (!text) return;
    var el = byId(id);
    if (!el) {
      if (!mountEl) return;
      el = doc.createElement('p');
      el.className = 'sr-only';
      el.id = id;
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('aria-atomic', 'true');
      mountEl.appendChild(el);
    }
    el.textContent = '';
    clearTimeout(srTimers[id]);
    srTimers[id] = setTimeout(function () { el.textContent = text; }, 40);
  }

  var ARROW_NE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';

  /* ============================================================
   * 0. 首屏 H1 关键短语：打字机逐字循环
   * ============================================================ */
  function initHeroRotator() {
    var el = byId('heroRotator');
    if (!el) return null;
    var srEl = byId('heroTermSr');
    var terms = [], timer = null, idx = 0, chars = 0, deleting = false;

    function readTerms() {
      var list = trList('home.titleTerms');
      var out = [];
      if (list && list.length) {
        for (var i = 0; i < list.length; i++) {
          if (typeof list[i] === 'string' && list[i].trim()) out.push(list[i].trim());
        }
      }
      if (!out.length) {
        var one = tr('home.title2hl');
        if (one) out.push(one);
      }
      return out;
    }
    function fitBox() {
      if (!terms.length) return;
      var prev = el.textContent;
      el.style.removeProperty('--hl-w');
      el.style.width = 'auto';
      var max = 0;
      for (var i = 0; i < terms.length; i++) {
        el.textContent = terms[i];
        var w = el.getBoundingClientRect().width;
        if (w > max) max = w;
      }
      var fs = parseFloat(window.getComputedStyle(el).fontSize) || 16;
      el.style.width = '';
      el.style.setProperty('--hl-w', (max / fs + 0.08).toFixed(3) + 'em');
      el.textContent = prev;
    }
    function setSr(text) { if (srEl) srEl.textContent = text; }
    function paint() {
      if (!terms.length) return;
      el.textContent = terms[idx % terms.length].slice(0, chars);
    }
    function stop() { clearTimeout(timer); timer = null; }
    function tick() {
      if (!terms.length) return;
      if (doc.hidden) { timer = setTimeout(tick, 450); return; }
      var word = terms[idx % terms.length];
      if (!deleting) {
        if (chars < word.length) {
          chars++;
          paint();
          timer = setTimeout(tick, 76 + (chars % 3) * 14);
        } else {
          timer = setTimeout(function () { deleting = true; tick(); }, 2200);
        }
      } else if (chars > 0) {
        chars--;
        paint();
        timer = setTimeout(tick, 34);
      } else {
        deleting = false;
        idx = (idx + 1) % terms.length;
        chars = 0;
        timer = setTimeout(tick, 260);
      }
    }
    function start(delay) {
      stop();
      if (!terms.length) return;
      fitBox();
      if (isReduced() || terms.length < 2) {
        el.textContent = terms[0];
        setSr(terms[0]);
        return;
      }
      idx = 0; chars = 0; deleting = false;
      el.textContent = '';
      timer = setTimeout(tick, delay);
    }
    function relabel() {
      terms = readTerms();
      if (!terms.length) return;
      setSr(terms[0]);
      start(280);
    }
    doc.addEventListener('visibilitychange', function () {
      if (!terms.length || isReduced() || terms.length < 2) return;
      stop();
      if (!doc.hidden) timer = setTimeout(tick, 360);
    });
    terms = readTerms();
    if (terms.length) setSr(terms[0]);
    start(620);
    return { relabel: relabel };
  }

  /* ============================================================
   * 1. AI 工作台
   * ============================================================ */
  var PLUGIN_IDS = ['aierasite', 'aierasite', 'aierasite', 'aierasite', 'aierasite'];
  var FALLBACK = {
    aierasite: { name: 'Castellan', link: base + 'wordpress/plugins/castellan/' },
    'aiera-openrepo': { name: 'OpenRepo', link: base + 'wordpress/plugins/aiera-openrepo/' },
    'aiera-autopost': { name: 'Auto Publisher', link: base + 'wordpress/plugins/aiera-autopost/' },
    rssok: { name: 'RSSOK', link: base + 'wordpress/plugins/rssok/' }
  };
  var pluginMap = {};
  Object.keys(FALLBACK).forEach(function (k) { pluginMap[k] = { name: FALLBACK[k].name, link: FALLBACK[k].link }; });

  var TASK_ICONS = [
    '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    '<path d="M17 2.1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 21.9l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'
  ];

  function initBench() {
    var bench = byId('bench');
    if (!bench) return null;

    var tasksEl = byId('benchTasks');
    var promptEl = byId('benchPrompt');
    var stepsEl = byId('benchSteps');
    var handEl = byId('benchHand');
    var handText = byId('benchHandText') || handEl.querySelector('p');
    var pluginEl = byId('benchPlugin');
    var linkEl = byId('benchLink');
    var modeText = byId('benchModeText');
    var progressEl = byId('benchProgress');
    var stageEl = byId('benchStage');
    var playBtn = byId('benchPlay');
    var playLabel = byId('benchPlayLabel');

    var timers = [];
    var selectCbs = [];
    var current = -1;
    var manual = false;
    var userPaused = false;
    var hovering = false;
    var inView = true;
    var tasks = loadTasks();

    function loadTasks() {
      var list = trList('home.bench.tasks');
      var out = [];
      for (var i = 0; i < PLUGIN_IDS.length; i++) {
        var t = list[i] || {};
        out.push({
          pluginId: PLUGIN_IDS[i],
          chip: t.chip || '',
          tag: t.tag || t.chip || '',
          prompt: t.prompt || '',
          steps: Array.isArray(t.steps) ? t.steps : [],
          handoff: t.handoff || ''
        });
      }
      return out;
    }

    function clearTimers() {
      timers.forEach(function (id) { clearTimeout(id); });
      timers = [];
    }
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

    function isAuto() { return !manual && !userPaused && !isReduced(); }

    function syncPlayBtn() {
      if (!playBtn) return;
      var running = isAuto();
      var rm = isReduced();
      var pausedLook = !running;
      bench.classList.toggle('is-paused', pausedLook && !rm);
      playBtn.removeAttribute('aria-pressed');
      playBtn.removeAttribute('aria-label');
      playBtn.removeAttribute('data-i18n-aria');
      playBtn.classList.toggle('is-paused', pausedLook || rm);
      var textKey = rm ? 'home.bench.stepNext' : (pausedLook ? 'home.bench.play' : 'home.bench.pause');
      var titleKey = rm ? 'home.bench.stepNextAria' : (pausedLook ? 'home.bench.playAria' : 'home.bench.pauseAria');
      playBtn.title = tr(titleKey);
      if (playLabel) playLabel.textContent = tr(textKey);
    }

    function setModeText() {
      var rm = isReduced();
      bench.classList.toggle('is-manual', manual || userPaused || rm);
      if (modeText) {
        modeText.textContent = rm ? tr('home.bench.modeReduced')
          : (userPaused ? tr('home.bench.modePaused') : (manual ? tr('home.bench.modeManual') : tr('home.bench.modeAuto')));
      }
      if (stageEl && stageEl.hasAttribute('aria-live')) stageEl.removeAttribute('aria-live');
      syncPlayBtn();
    }

    function fillInfo(id) {
      var info = pluginMap[id] || FALLBACK[id] || { name: '', link: '#' };
      if (pluginEl) pluginEl.textContent = info.name ? tr('home.bench.by', { name: info.name }) : '';
      if (linkEl) {
        linkEl.href = info.link;
        linkEl.setAttribute('aria-label', tr('home.bench.linkAria', { name: info.name }));
      }
    }

    function setProgress(p) {
      var pct = Math.round(clamp(p, 0, 1) * 100) + '%';
      if (progressEl) progressEl.style.width = pct;
      bench.style.setProperty('--p', p.toFixed(3));
    }

    function scheduleNext() {
      if (!isAuto()) return;
      later(function tick() {
        if (!isAuto()) return;
        if (hovering || doc.hidden || !inView) { later(tick, 1000); return; }
        run((current + 1) % tasks.length);
      }, 4400);
    }

    function run(i, instant) {
      clearTimers();
      if (!tasks.length) return;
      current = i;
      var t = tasks[i];
      if (stageEl) stageEl.setAttribute('aria-labelledby', 'bench-tab-' + i);
      if (tasksEl) {
        Array.prototype.forEach.call(tasksEl.children, function (b, k) {
          b.setAttribute('aria-selected', k === i ? 'true' : 'false');
          b.tabIndex = k === i ? 0 : -1;
        });
      }
      for (var s = 0; s < selectCbs.length; s++) selectCbs[s](i);
      if (promptEl) promptEl.textContent = t.prompt;
      if (handEl) handEl.classList.remove('is-ready');
      if (handText) handText.textContent = t.handoff;
      fillInfo(t.pluginId);

      var html = '';
      for (var k = 0; k < t.steps.length; k++) {
        html += '<li><span class="st" aria-hidden="true"></span><span>' + esc(t.steps[k]) + '</span></li>';
      }
      if (stepsEl) stepsEl.innerHTML = html;
      var lis = stepsEl ? stepsEl.children : [];

      if (instant || isReduced()) {
        Array.prototype.forEach.call(lis, function (li) { li.classList.add('is-done'); });
        setProgress(1);
        if (handEl) handEl.classList.add('is-ready');
        if (!instant) scheduleNext();
        return;
      }

      setProgress(0.06);
      var start = 150;
      var gap = 540;
      Array.prototype.forEach.call(lis, function (li, n) {
        later(function () {
          if (n > 0) {
            lis[n - 1].classList.remove('is-active');
            lis[n - 1].classList.add('is-done');
          }
          li.classList.add('is-active');
          setProgress((n + 0.45) / (lis.length + 0.5));
        }, start + n * gap);
        later(function () {
          li.classList.remove('is-active');
          li.classList.add('is-done');
          setProgress((n + 1) / lis.length);
          if (n === lis.length - 1) {
            if (handEl) handEl.classList.add('is-ready');
            scheduleNext();
          }
        }, start + n * gap + 420);
      });
    }

    function buildTasks() {
      tasks = loadTasks();
      if (!tasksEl) return;
      tasksEl.innerHTML = '';
      tasks.forEach(function (t, i) {
        var b = doc.createElement('button');
        b.type = 'button';
        b.className = 'task';
        b.id = 'bench-tab-' + i;
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-controls', 'benchStage');
        b.setAttribute('aria-selected', 'false');
        b.tabIndex = -1;
        var icon = TASK_ICONS[i % TASK_ICONS.length];
        b.innerHTML = '<span class="t-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + icon + '</svg></span>'
          + '<span class="t-txt"><b title="' + esc(t.chip) + '">' + esc(t.chip) + '</b><small>' + esc(t.tag || t.chip) + '</small></span>';
        b.addEventListener('click', function () {
          manual = true;
          setModeText();
          run(i);
        });
        b.addEventListener('keydown', function (e) {
          var dir = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : ((e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0);
          var next = i;
          if (dir) next = (i + dir + tasks.length) % tasks.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = tasks.length - 1;
          else return;
          e.preventDefault();
          if (tasksEl.children[next]) {
            tasksEl.children[next].focus();
            tasksEl.children[next].click();
          }
        });
        tasksEl.appendChild(b);
      });
    }

    bench.addEventListener('pointerenter', function () { hovering = true; });
    bench.addEventListener('pointerleave', function () { hovering = false; });
    bench.addEventListener('focusin', function () { hovering = true; });
    bench.addEventListener('focusout', function (e) {
      if (!bench.contains(e.relatedTarget)) hovering = false;
    });
    doc.addEventListener('visibilitychange', function () {
      if (!doc.hidden && isAuto()) scheduleNext();
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        inView = !!(entries[0] && entries[0].isIntersecting);
        if (inView && isAuto() && current < 0) run(0);
      }, { threshold: 0.15 });
      io.observe(bench);
    }

    if (playBtn) playBtn.addEventListener('click', function () {
      if (isReduced()) {
        manual = true;
        run((current + 1) % tasks.length, true);
        setModeText();
        return;
      }
      if (isAuto()) {
        userPaused = true;
        clearTimers();
        if (stepsEl) Array.prototype.forEach.call(stepsEl.querySelectorAll('.is-active'), function (li) { li.classList.remove('is-active'); });
        setModeText();
      } else {
        userPaused = false;
        manual = false;
        setModeText();
        run(current < 0 ? 0 : current, false);
      }
    });
    if (reducedQuery && reducedQuery.addEventListener) {
      reducedQuery.addEventListener('change', function () { setModeText(); });
    }

    buildTasks();
    setModeText();
    run(0);

    return {
      refresh: function () {
        if (current > -1 && tasks[current]) fillInfo(tasks[current].pluginId);
        if (tasksEl) {
          Array.prototype.forEach.call(tasksEl.children, function (b, k) {
            var small = b.querySelector('small');
            if (small && tasks[k]) small.textContent = tasks[k].tag || tasks[k].chip;
          });
        }
      },
      relabel: function () {
        var keep = current > -1 ? current : 0;
        buildTasks();
        setModeText();
        run(keep, manual);
      },
      select: function (i) {
        if (!tasks.length) return;
        manual = true;
        setModeText();
        run(((i % tasks.length) + tasks.length) % tasks.length);
      },
      onSelect: function (cb) {
        if (typeof cb !== 'function') return;
        selectCbs.push(cb);
        if (current > -1) cb(current);
      }
    };
  }

  /* ============================================================
   * 2. 能力舱：首屏底部呈现 17 项真实能力（5 个能力域胶囊 + 全部面板）
   * ============================================================ */
  var CAP_GROUPS = [
    [9, 11, 12, 13, 16],
    [0, 1],
    [2, 4, 5, 15],
    [6, 7],
    [3, 8, 10, 14]
  ];

  function initCapDock(bench) {
    var dock = byId('capDock');
    if (!dock) return null;
    var pills = Array.prototype.slice.call(dock.querySelectorAll('.cap-pill'));
    var allBtn = byId('capDockAll');
    var panel = byId('capDockPanel');
    var groupsEl = byId('capDockGroups');
    var srEl = byId('capDockSr');
    if (!pills.length || !allBtn || !panel || !groupsEl) return null;

    var ALL = CAP_GROUPS.length;
    var state = { open: -1, live: -1 };

    function domainLabels() {
      return trList('home.bench.tasks').map(function (t) { return (t && t.chip) || ''; });
    }
    function groupHtml(g, feats, labels) {
      var ids = CAP_GROUPS[g] || [];
      var items = ids.map(function (idx) { return '<li>' + esc(feats[idx] || '') + '</li>'; }).join('');
      return '<div class="cap-group" data-g="' + g + '">'
        + '<div class="cap-group-h"><span>' + esc(labels[g] || '') + '</span><span class="cap-group-n">' + ids.length + '</span></div>'
        + '<ul class="cap-chips">' + items + '</ul></div>';
    }
    function renderPills() {
      var labels = domainLabels();
      pills.forEach(function (p, i) {
        var span = p.querySelector('span');
        var label = labels[i] || '';
        if (span) span.textContent = label;
        p.title = label;
        p.setAttribute('aria-label', label);
        p.classList.toggle('is-live', state.live === i);
      });
    }
    function renderPanel() {
      var feats = trList('home.ticker');
      var labels = domainLabels();
      var html = '';
      if (state.open === ALL) {
        for (var g = 0; g < CAP_GROUPS.length; g++) html += groupHtml(g, feats, labels);
        groupsEl.classList.remove('is-single');
      } else if (state.open >= 0) {
        html = groupHtml(state.open, feats, labels);
        groupsEl.classList.add('is-single');
      }
      groupsEl.innerHTML = html;
    }
    function syncOpen() {
      var isOpen = state.open >= 0;
      panel.hidden = !isOpen;
      pills.forEach(function (p, i) {
        p.setAttribute('aria-expanded', isOpen && state.open === i ? 'true' : 'false');
      });
      allBtn.setAttribute('aria-expanded', isOpen && state.open === ALL ? 'true' : 'false');
    }
    function setOpen(v) {
      state.open = v;
      if (v >= 0) renderPanel();
      syncOpen();
    }
    function relabel() {
      renderPills();
      if (state.open >= 0) renderPanel();
      if (srEl) srEl.textContent = trList('home.ticker').join(' · ');
    }

    pills.forEach(function (p, i) {
      p.addEventListener('click', function () {
        var next = state.open === i ? -1 : i;
        setOpen(next);
        if (next >= 0 && bench && bench.select) bench.select(i);
      });
    });
    allBtn.addEventListener('click', function () {
      setOpen(state.open === ALL ? -1 : ALL);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || state.open < 0 || e.defaultPrevented) return;
      if (!dock.contains(doc.activeElement)) return;
      var trigger = state.open === ALL ? allBtn : pills[state.open];
      setOpen(-1);
      if (trigger) trigger.focus({ preventScroll: true });
    });
    doc.addEventListener('pointerdown', function (e) {
      if (state.open >= 0 && !dock.contains(e.target)) setOpen(-1);
    });

    if (bench && bench.onSelect) {
      bench.onSelect(function (i) {
        state.live = i;
        renderPills();
      });
    }
    relabel();
    syncOpen();

    return { relabel: relabel };
  }

  /* ============================================================
   * 2b. 愿景地平线：正在路上的 AI 时代能力
   * ============================================================ */
  function initHorizon() {
    var list = byId('hzList');
    if (!list) return null;
    function render() {
      list.innerHTML = trList('home.vision.horizon.items').map(function (t) {
        return '<li>' + esc(t) + '</li>';
      }).join('');
    }
    render();
    return { relabel: render };
  }

  /* ============================================================
   * 3. 作品卡片（JSON 自动加载 + 弹性分段筛选 FLIP）
   * ============================================================ */
  var lastAll = null;
  var prodState = { filter: 'all', items: [], nodes: {} };

  function itemKey(it) { return 'plugins:' + (it.folder || it.id); }

  function renderQuickChips(items) {
    var wrap = byId('heroQuick');
    if (!wrap) return;
    wrap.innerHTML = (items || []).slice(0, 6).map(function (it) {
      var loc = Catalog.localizeItem(it);
      var short = loc.shortName || loc.name || '';
      var letter = Array.from(short.trim())[0] || '·';
      if (/[a-z]/.test(letter)) letter = letter.toUpperCase();
      return '<a class="hq-chip" href="' + esc(it.link) + '" title="' + esc(loc.name) + '">'
        + '<span class="hq-ic" aria-hidden="true">' + esc(letter) + '</span>'
        + '<span class="hq-name">' + esc(short) + '</span></a>';
    }).join('');
  }

  function buildCardNode(it) {
    var tmp = doc.createElement('div');
    tmp.innerHTML = Catalog.renderCard(it, { eager: false });
    var card = tmp.firstElementChild;
    var loc = Catalog.localizeItem(it);
    var h3 = card.querySelector('h3');
    if (h3 && loc.shortName) {
      h3.textContent = loc.shortName;
      h3.title = loc.name || loc.shortName;
    }
    card.classList.add('in');
    card.style.removeProperty('--d');
    card._item = it;
    return card;
  }

  function fillCardNode(card, it) {
    var fresh = buildCardNode(it);
    card.innerHTML = fresh.innerHTML;
    card.setAttribute('href', fresh.getAttribute('href'));
    card.setAttribute('data-id', fresh.getAttribute('data-id'));
    card.setAttribute('data-requires', fresh.getAttribute('data-requires'));
    card._item = it;
  }

  function countsByFilter(items) {
    var solo = 0, dep = 0;
    items.forEach(function (it) { if (it.requires) dep++; else solo++; });
    return { all: items.length, solo: solo, dep: dep };
  }

  function moveSegThumb() {
    var bar = byId('homeFilters');
    if (!bar) return;
    var thumb = bar.querySelector('.seg-thumb');
    var active = bar.querySelector('.seg-btn.is-on:not([hidden])') || bar.querySelector('.seg-btn:not([hidden])');
    if (!thumb || !active) return;
    thumb.style.width = active.offsetWidth + 'px';
    thumb.style.transform = 'translate3d(' + active.offsetLeft + 'px,0,0)';
  }

  function matchesFilter(it, f) {
    if (f === 'solo') return !it.requires;
    if (f === 'dep') return !!it.requires;
    return true;
  }

  function animateFlipOnNodes(pairs, container, duration) {
    var filterAnimating = false;
    pairs.forEach(function (p) {
      var el = p.el;
      var dx = p.fx - p.lx;
      var dy = p.fy - p.ly;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      if (isReduced() || typeof el.animate !== 'function') return;
      filterAnimating = true;
      el.animate([
        { transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)' },
        { transform: 'translate(0, 0)' }
      ], { duration: duration || 520, easing: 'cubic-bezier(.22,1,.36,1)' });
    });
    if (filterAnimating && container) {
      container.classList.add('is-filtering');
      setTimeout(function () { container.classList.remove('is-filtering'); }, (duration || 520) + 40);
    }
  }

  function applyProductFilter(animate, isLangRefresh) {
    var grid = byId('homePlugins');
    if (!grid) return;
    grid.setAttribute('aria-busy', 'true');
    var items = prodState.items;
    if (!grid.querySelector('.pcard') && items.length) prodState.nodes = {};

    var oldRects = {};
    Array.prototype.forEach.call(grid.children, function (el) {
      if (el.classList && el.classList.contains('pcard') && el._key) oldRects[el._key] = el.getBoundingClientRect();
    });

    var visible = items.filter(function (it) { return matchesFilter(it, prodState.filter); });
    if (!items.length || !visible.length) {
      grid.innerHTML = '<div class="state">'
        + '<h3>' + esc(tr('home.products.emptyTitle')) + '</h3>'
        + '<p>' + esc(tr('home.products.emptyDesc')) + '</p>'
        + '<a class="btn btn-ghost btn-sm" href="' + esc(base + 'wordpress/plugins/') + '">' + esc(tr('home.products.emptyCta')) + '</a>'
        + '</div>';
      grid.setAttribute('aria-busy', 'false');
      return;
    }

    var pairs = [];
    var entering = [];

    Array.prototype.forEach.call(Array.from(grid.children), function (el) {
      grid.removeChild(el);
    });

    visible.forEach(function (it, i) {
      var key = itemKey(it);
      var card = prodState.nodes[key];
      var isNew = false;
      if (!card) { card = buildCardNode(it); prodState.nodes[key] = card; isNew = true; }
      else fillCardNode(card, it);
      card._key = key;
      card.style.setProperty('--d', '0ms');
      grid.appendChild(card);
      if (oldRects[key]) {
        pairs.push({ el: card, fx: oldRects[key].left, fy: oldRects[key].top, lx: 0, ly: 0 });
      } else {
        entering.push({ el: card, i: isNew ? i : i });
      }
    });

    if (animate && !isReduced()) {
      pairs.forEach(function (p) {
        var r = p.el.getBoundingClientRect();
        p.lx = r.left; p.ly = r.top;
      });
      animateFlipOnNodes(pairs, grid, isLangRefresh ? 480 : 560);
      entering.forEach(function (e) {
        if (typeof e.el.animate !== 'function') return;
        e.el.animate([
          { opacity: 0, transform: 'translateY(18px) scale(.96)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' }
        ], { duration: 440, delay: Math.min(e.i, 5) * 35, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      });
    }
    if (UI) { UI.reveal(grid); UI.bindSpotlight(); }
    grid.setAttribute('aria-busy', 'false');
  }

  function initFilters() {
    var bar = byId('homeFilters');
    if (!bar) return;
    var btns = Array.prototype.slice.call(bar.querySelectorAll('.seg-btn[data-filter]'));

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        if (f === prodState.filter) return;
        prodState.filter = f;
        btns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        moveSegThumb();
        applyProductFilter(true, false);
        var visibleN = prodState.items.filter(function (it) { return matchesFilter(it, prodState.filter); }).length;
        announceIn('visionStatus', tr('home.ui.srFilter', { n: visibleN }));
      });
    });

    window.addEventListener('resize', moveSegThumb, { passive: true });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(moveSegThumb).catch(function () {});
    moveSegThumb();
  }

  function refreshFilterCounts() {
    var counts = countsByFilter(prodState.items);
    var bar = byId('homeFilters');
    if (!bar) return;
    Array.prototype.forEach.call(bar.querySelectorAll('[data-fcount]'), function (el) {
      var k = el.getAttribute('data-fcount');
      el.textContent = counts[k] != null ? counts[k] : '';
      var b = el.closest('.seg-btn');
      if (b && k !== 'all') b.hidden = counts[k] === 0 && prodState.items.length > 0;
    });
    var activeBtn = bar.querySelector('.seg-btn.is-on');
    if (activeBtn && activeBtn.hidden) {
      prodState.filter = 'all';
      Array.prototype.forEach.call(bar.querySelectorAll('.seg-btn'), function (b) {
        var on = b.getAttribute('data-filter') === 'all';
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    moveSegThumb();
  }

  /* ---------- 分类磁贴 ---------- */
  var CAT_ICONS = {
    plugins: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/>',
    themes: '<rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M3 9h18M9 21V9"/>',
    tools: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    software: '<path d="m4 17 6-6-6-6M12 19h8"/>'
  };

  function renderCats(all) {
    var wrap = byId('catGrid');
    if (!wrap || !all) return;
    var unit = esc(tr('cat.unit'));
    wrap.innerHTML = Catalog.CATEGORIES.map(function (def, i) {
      var d = Catalog.defText(def);
      var n = all[def.key] ? all[def.key].items.length : 0;
      var icon = CAT_ICONS[def.key] || CAT_ICONS.tools;
      return '<a class="cat-tile reveal in" style="--d:' + (i * 70) + 'ms" href="' + esc(Catalog.siteUrl(base, def.page)) + '">'
        + '<div><span class="cat-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + icon + '</svg></span>'
        + '<span class="cat-name">' + esc(d.title) + '</span><span class="cat-sub">' + esc(d.sub) + '</span></div>'
        + '<div class="cat-foot"><span><b class="cat-n">' + n + '</b>' + unit + '</span><span class="cat-arrow" aria-hidden="true">' + ARROW_NE + '</span></div>'
        + '</a>';
    }).join('');
    if (UI) UI.reveal(wrap);
  }

  function updateCounts(all) {
    var n = all.plugins ? all.plugins.items.length : 0;
    Array.prototype.forEach.call(doc.querySelectorAll('[data-count="plugins"]'), function (el) {
      el.textContent = n;
    });
  }

  /* ============================================================
   * 4. 装置 1：弹性分隔线 Before/After
   * 物理与曲线裁切直接采用 LeiBox 分发的 MIT 组件 image-compare：
   *  - 手柄位置 position 与两端位置 ends 弹簧解耦（刚度 620、阻尼 44），停顿后自动收敛；
   *  - before 层 clip-path: path(...) 与白色路径 Q 曲线完全一致，边缘严丝合缝；
   *  - 支持快速甩动抛出、键盘 Home/End/方向键、reduced-motion 即时落位。
   * Copyright (c) 2026 Lorenzo Cabra — MIT License
   * 许可全文：assets/licenses/LeiBox-image-compare-MIT.txt
   * ============================================================ */
  function initCompare() {
    var box = byId('cmp');
    var before = byId('cmpBeforePane');
    var path = byId('cmpPath');
    var svg = byId('cmpSvg');
    var knobPos = byId('cmpKnobPos');
    var handle = byId('cmpHandle');
    if (!box || !before || !path || !handle || !knobPos) return null;

    var MIN_P = 0.033, MAX_P = 0.967;
    var position = 0.5, destination = null, ends = 0.5, velocity = 0;
    var previousTime = 0, frame = 0, drag = null, userTouched = false;
    var W = box.clientWidth || 1000, H = box.clientHeight || 470;

    function paint() {
      W = box.clientWidth || W;
      H = box.clientHeight || H;
      MIN_P = Math.min(0.22, 38 / W);
      MAX_P = 1 - MIN_P;
      position = clamp(position, MIN_P, MAX_P);
      if (destination !== null) destination = clamp(destination, MIN_P, MAX_P);
      var x = position * W;
      var bend = clamp((position - ends) * W * 0.5, -W * 0.038, W * 0.038);
      var top = (x - bend).toFixed(2);
      var cx = (x + bend).toFixed(2);
      var midY = (H / 2).toFixed(2);
      var seg = 'Q ' + cx + ' ' + midY + ' ' + top + ' ' + H;
      path.setAttribute('d', 'M ' + top + ' 0 ' + seg);
      if (svg) svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      before.style.clipPath = 'path("M 0 0 L ' + top + ' 0 ' + seg + ' L 0 ' + H + ' Z")';
      knobPos.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + (H / 2).toFixed(2) + 'px,0)';
      box.style.setProperty('--split', (position * 100).toFixed(2) + '%');
      box.style.setProperty('--line-x', (position * 100).toFixed(2) + '%');
      var pct = String(Math.round(position * 100));
      var minV = String(Math.round(MIN_P * 100)), maxV = String(Math.round(MAX_P * 100));
      if (handle.getAttribute('min') !== minV) handle.setAttribute('min', minV);
      if (handle.getAttribute('max') !== maxV) handle.setAttribute('max', maxV);
      if (handle.getAttribute('aria-valuenow') !== pct) handle.setAttribute('aria-valuenow', pct);
      handle.setAttribute('aria-valuetext', pct + '%');
      if (handle.value !== pct) handle.value = pct;

      var beforeBtn = box.parentNode.querySelector('[data-cmp-preset="before"]');
      var afterBtn = box.parentNode.querySelector('[data-cmp-preset="after"]');
      if (beforeBtn) beforeBtn.setAttribute('aria-pressed', position >= 0.86 ? 'true' : 'false');
      if (afterBtn) afterBtn.setAttribute('aria-pressed', position <= 0.14 ? 'true' : 'false');
    }

    function settle() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (destination !== null) position = destination;
      destination = null;
      ends = position;
      velocity = 0;
      paint();
    }

    function step(time) {
      frame = 0;
      var dt = Math.min(0.033, Math.max(0, (time - previousTime) / 1000));
      previousTime = time;
      if (destination !== null) {
        position += (destination - position) * (1 - Math.pow(0.0004, dt));
        if (Math.abs(destination - position) < 0.0005) {
          position = destination;
          destination = null;
        }
      }
      velocity += ((position - ends) * 620 - velocity * 44) * dt;
      ends += velocity * dt;
      if (destination === null && Math.abs(position - ends) < 0.0006 && Math.abs(velocity) < 0.002) {
        settle();
        return;
      }
      paint();
      frame = requestAnimationFrame(step);
    }

    function wake() {
      if (isReduced() || doc.hidden) { settle(); return; }
      if (frame) return;
      previousTime = window.performance.now();
      frame = requestAnimationFrame(step);
    }

    function glide(to) {
      destination = clamp(to, MIN_P, MAX_P);
      wake();
    }

    function at(clientX) {
      var b = box.getBoundingClientRect();
      return clamp((clientX - b.left) / (b.width || 1), 0, 1);
    }

    function endDrag() {
      if (!drag) return;
      var id = drag.pointerId;
      drag = null;
      box.removeAttribute('data-held');
      box.classList.remove('is-dragging');
      if (box.hasPointerCapture && box.hasPointerCapture(id)) {
        try { box.releasePointerCapture(id); } catch (e) {}
      }
    }

    function releaseHeld() {
      drag = null;
      box.removeAttribute('data-held');
      box.classList.remove('is-dragging');
    }
    handle.addEventListener('input', function () {
      userTouched = true;
      destination = null;
      position = clamp(Number(handle.value) / 100, MIN_P, MAX_P);
      paint();
      wake();
    });
    handle.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      userTouched = true;
      box.setAttribute('data-held', '');
      box.classList.add('is-dragging');
    });
    ['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach(function (evtName) {
      handle.addEventListener(evtName, releaseHeld);
    });
    handle.addEventListener('keydown', function () {
      userTouched = true;
      box.classList.add('is-knob-focus');
    });
    handle.addEventListener('blur', function () {
      box.classList.remove('is-knob-focus');
    });

    Array.prototype.forEach.call(doc.querySelectorAll('[data-cmp-preset]'), function (b) {
      b.addEventListener('click', function () {
        userTouched = true;
        glide(b.getAttribute('data-cmp-preset') === 'before' ? MAX_P : MIN_P);
      });
    });

    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { if (!frame) paint(); });
      ro.observe(box);
    } else {
      window.addEventListener('resize', paint, { passive: true });
    }
    doc.addEventListener('visibilitychange', function () { if (doc.hidden) { endDrag(); settle(); } });

    if ('IntersectionObserver' in window && !isReduced()) {
      var demoIO = new IntersectionObserver(function (entries) {
        if (!entries[0] || !entries[0].isIntersecting) return;
        demoIO.disconnect();
        setTimeout(function () {
          if (!userTouched) glide(0.63);
          setTimeout(function () { if (!userTouched) glide(0.5); }, 950);
        }, 350);
      }, { threshold: 0.35 });
      demoIO.observe(box);
    }

    paint();

    return {
      glide: glide,
      getPosition: function () { return position; },
      relabel: function () {
        var as = byId('cmpAiShort');
        if (as) as.removeAttribute('aria-hidden');
        var c = trList('home.vision.compare.configs');
        var afterItems = trList('home.vision.compare.afterItems');
        var caps = trList('home.vision.plug.caps');
        var hoursAfter = Math.max(1, Math.round(18 * 0.22));
        var unit = tr('home.vision.compare.hoursUnit');

        setTxt('cmpBeforeTitle', tr('home.vision.compare.beforeTitle'));
        setTxt('cmpAfterTitle', tr('home.vision.compare.afterTitle'));
        setTxt('cmpBeforeSpam', '38 ' + tr('home.vision.compare.spamBadge'));
        setTxt('cmpHealth', tr('home.vision.compare.healthOk'));
        setTxt('cmpBeforeHoursLabel', tr('home.vision.compare.hoursBeforeLabel'));
        setTxt('cmpBeforeBig', '18');
        setTxt('cmpHoursUnit', unit);
        setTxt('cmpWriteTitle', tr('home.vision.compare.writeTitle'));
        setTxt('cmpWritePh', tr('home.vision.compare.writePlaceholder'));
        setTxt('cmpAfterHoursLabel', tr('home.vision.compare.afterHoursLabel') + ' · ' + hoursAfter + ' ' + unit);

        var cfgList = byId('cmpCfgList');
        if (cfgList) {
          cfgList.innerHTML = c.slice(0, 5).map(function (it) {
            return '<li><span class="ck">' + esc(it.k) + '</span><span class="cv">' + esc(it.v) + '</span></li>';
          }).join('');
        }
        var aiList = byId('cmpAiList');
        if (aiList) {
          aiList.innerHTML = afterItems.map(function (s) {
            return '<li><i aria-hidden="true"></i><span>' + esc(s) + '</span></li>';
          }).join('');
        }
        var aiShort = byId('cmpAiShort');
        if (aiShort) {
          aiShort.innerHTML = caps.slice(0, 5).map(function (s) {
            return '<li>' + esc(s) + '</li>';
          }).join('');
        }
        Array.prototype.forEach.call(doc.querySelectorAll('[data-cmp-chaos]'), function (el) {
          var idx = Number(el.getAttribute('data-cmp-chaos')) || 0;
          var cfg = c[[4, 1, 5][idx] || 0];
          el.textContent = cfg ? cfg.v : '';
        });
        Array.prototype.forEach.call(doc.querySelectorAll('[data-cmp-clean]'), function (el) {
          var idx = Number(el.getAttribute('data-cmp-clean')) || 0;
          el.textContent = (caps[idx] || '') + ' · ' + tr('home.vision.compare.cfgOk');
        });
        paint();
      }
    };
  }

  /* ============================================================
   * 5. 装置 2：磁吸插头（拖近自动吸附 / 点击插拔）
   * ============================================================ */
  function initPlug() {
    var card = byId('plugCard');
    var btn = byId('plugBtn');
    var dock = byId('plugDock');
    var head = byId('plugHead');
    var capsEl = byId('plugCaps');
    var fold = byId('plugManualFold');
    var manualList = byId('plugManualList');
    var done = byId('plugDone');
    var doneText = byId('plugDoneText');
    if (!card || !head || !dock) return null;

    var plugged = false, visualX = 0, drag = null, lastDragEnd = 0, userTouched = false;

    function maxX() {
      var b = byId('plugBoard');
      if (!b) return 180;
      return Math.max(0, b.offsetLeft - head.offsetWidth);
    }

    function setX(x) {
      visualX = x;
      head.style.setProperty('--px', x.toFixed(2) + 'px');
    }

    function syncPlugHeadLabel() {
      head.removeAttribute('data-i18n-aria');
      head.removeAttribute('aria-label');
      head.setAttribute('aria-describedby', 'plugAria');
      var descEl = byId('plugAria');
      if (descEl) descEl.textContent = tr('home.vision.plug.plugAria');
    }

    function setPlugged(on) {
      plugged = !!on;
      card.classList.toggle('is-plugged', plugged);
      head.setAttribute('aria-pressed', plugged ? 'true' : 'false');
      syncPlugHeadLabel();
      if (btn) {
        btn.removeAttribute('aria-pressed');
        btn.textContent = plugged ? tr('home.vision.plug.toggleBtnOn') : tr('home.vision.plug.toggleBtnOff');
      }
      setX(plugged ? maxX() : 0);
      if (done) {
        if (plugged) done.removeAttribute('hidden');
        else done.setAttribute('hidden', '');
      }
      if (fold) fold.setAttribute('aria-hidden', plugged ? 'true' : 'false');
      if (capsEl) {
        Array.prototype.forEach.call(capsEl.querySelectorAll('li'), function (li) {
          li.classList.toggle('on', plugged);
        });
      }
      var sl = byId('plugSocketLabel');
      if (sl) sl.textContent = tr('home.vision.plug.socketLabel') + (plugged ? ' ✓' : '');
    }

    head.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      userTouched = true;
      var dockRect = dock.getBoundingClientRect();
      var headRect = head.getBoundingClientRect();
      var startX = headRect.left - dockRect.left;
      setX(startX);
      drag = { pointerId: e.pointerId, startClientX: e.clientX, startX: startX, moved: false };
      if (head.setPointerCapture) { try { head.setPointerCapture(e.pointerId); } catch (err) {} }
    });

    head.addEventListener('pointermove', function (e) {
      if (!drag || drag.pointerId !== e.pointerId) return;
      var dx = e.clientX - drag.startClientX;
      if (!drag.moved && Math.abs(dx) > 5) {
        drag.moved = true;
        head.classList.add('is-dragging');
      }
      if (drag.moved) setX(clamp(drag.startX + dx, -14, maxX() + 18));
    });

    function finishDrag(e, cancelled) {
      if (!drag || (e && drag.pointerId !== e.pointerId)) return;
      var wasMoved = drag.moved;
      drag = null;
      head.classList.remove('is-dragging');
      if (wasMoved) {
        lastDragEnd = window.performance.now();
        var mx = maxX();
        if (cancelled) { setPlugged(plugged); return; }
        if (!plugged && visualX > mx * 0.45) setPlugged(true);
        else if (plugged && visualX < mx * 0.62) setPlugged(false);
        else setPlugged(plugged);
        if (!cancelled) announceIn('visionStatus', tr(plugged ? 'home.ui.srPlugOn' : 'home.ui.srPlugOff'), card);
      }
    }
    head.addEventListener('pointerup', function (e) { finishDrag(e, false); });
    head.addEventListener('pointercancel', function (e) { finishDrag(e, true); });

    head.addEventListener('click', function () {
      if (window.performance.now() - lastDragEnd < 100) return;
      userTouched = true;
      setPlugged(!plugged);
      announceIn('visionStatus', tr(plugged ? 'home.ui.srPlugOn' : 'home.ui.srPlugOff'), card);
    });
    if (btn) btn.addEventListener('click', function () {
      userTouched = true;
      setPlugged(!plugged);
      announceIn('visionStatus', tr(plugged ? 'home.ui.srPlugOn' : 'home.ui.srPlugOff'), card);
    });

    if ('IntersectionObserver' in window && !isReduced()) {
      var io = new IntersectionObserver(function (entries) {
        if (!entries[0] || !entries[0].isIntersecting) return;
        io.disconnect();
        setTimeout(function () { if (!userTouched) setPlugged(true); }, 650);
      }, { threshold: 0.35 });
      io.observe(card);
    }

    return {
      isOn: function () { return plugged; },
      relabel: function () {
        setTxt('plugLabel', tr('home.vision.plug.plugLabel'));
        if (capsEl) {
          capsEl.innerHTML = trList('home.vision.plug.caps').map(function (c) {
            return '<li' + (plugged ? ' class="on"' : '') + '><span>' + esc(c) + '</span><i class="p-led" aria-hidden="true"></i></li>';
          }).join('');
        }
        if (manualList) {
          manualList.innerHTML = trList('home.vision.plug.manualItems').map(function (m) {
            return '<li>' + esc(m) + '</li>';
          }).join('');
        }
        if (doneText) doneText.textContent = tr('home.vision.plug.doneBar');
        syncPlugHeadLabel();
        setPlugged(plugged);
      }
    };
  }

  /* ============================================================
   * 6. 装置 3：散落插件收纳进一套（跨容器 FLIP + 错峰弹簧）
   * ============================================================ */
  function initStack() {
    var card = byId('stackCard');
    var btn = byId('stackBtn');
    var countEl = byId('stackCount');
    var pack = byId('stackPack');
    var packN = byId('stackPackN');
    var packGrid = byId('stackPackGrid');
    var loose = byId('stackLoose');
    if (!card || !packGrid || !loose) return null;

    var inPack = [];
    var chipEls = [];
    var userTouched = false;

    function ensureChips() {
      var caps = trList('home.vision.stack.caps');
      while (chipEls.length > caps.length) {
        var old = chipEls.pop();
        inPack.pop();
        if (old.parentNode) old.parentNode.removeChild(old);
      }
      for (var i = chipEls.length; i < caps.length; i++) {
        (function (idx) {
          var b = doc.createElement('button');
          b.type = 'button';
          b.className = 's-chip';
          b.innerHTML = '<span class="sc-dot" aria-hidden="true"></span><span class="sc-name"></span><span class="sc-warn"></span>';
          b.addEventListener('click', function () {
            userTouched = true;
            inPack[idx] = !inPack[idx];
            chipEls[idx].classList.toggle('in-pack', inPack[idx]);
            chipEls[idx].setAttribute('aria-pressed', inPack[idx] ? 'true' : 'false');
            placeChips(true, false);
            var packedNow = inPack.filter(Boolean).length;
            announceIn('visionStatus', packedNow === inPack.length ? tr('home.ui.srStackFull') : tr('home.ui.srStackSome', { n: packedNow }), card);
          });
          chipEls.push(b);
          inPack.push(false);
        })(i);
      }
      caps.forEach(function (cap, idx) {
        var el = chipEls[idx];
        var nm = el.querySelector('.sc-name');
        var wn = el.querySelector('.sc-warn');
        if (nm) nm.textContent = cap.name || '';
        if (wn) wn.textContent = cap.warn || '';
        el.classList.toggle('has-warn', !!cap.warn);
        el.classList.toggle('in-pack', !!inPack[idx]);
        el.setAttribute('aria-pressed', inPack[idx] ? 'true' : 'false');
        el.setAttribute('aria-label', tr('home.vision.stack.chipAria', { name: cap.name || '' }));
        el.title = cap.name || '';
      });
    }

    function syncTextUI() {
      var n = inPack.length;
      var packed = inPack.filter(Boolean).length;
      var full = n > 0 && packed === n;
      card.classList.toggle('is-full', full);
      if (pack) pack.classList.toggle('has-items', packed > 0);
      if (packN) packN.textContent = String(packed);
      if (countEl) {
        countEl.textContent = full
          ? tr('home.vision.stack.packCount', { n: n })
          : tr('home.vision.stack.looseCount', { n: n - packed });
      }
      if (btn) {
        btn.textContent = full ? tr('home.vision.stack.splitBtn') : tr('home.vision.stack.mergeBtn');
        btn.removeAttribute('aria-pressed');
      }
      setTxt('stackPackTitle', tr('home.vision.stack.packTitle'));
    }

    function placeChips(animate, cascade) {
      var first = new Map();
      chipEls.forEach(function (el) { if (el.parentNode) first.set(el, el.getBoundingClientRect()); });

      var packOrder = [], looseOrder = [];
      chipEls.forEach(function (el, idx) { (inPack[idx] ? packOrder : looseOrder).push(el); });
      packOrder.forEach(function (el) { packGrid.appendChild(el); });
      looseOrder.forEach(function (el) { loose.appendChild(el); });

      syncTextUI();

      if (!animate || isReduced()) return;
      var animCount = 0;
      chipEls.forEach(function (el, idx) {
        if (!first.has(el) || typeof el.animate !== 'function') return;
        var f = first.get(el);
        var l = el.getBoundingClientRect();
        var dx = f.left - l.left;
        var dy = f.top - l.top;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
        var delay = cascade ? animCount++ * 42 : 0;
        el.animate([
          { transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)' },
          { transform: 'translate(0, 0)' }
        ], { duration: 580, delay: delay, easing: 'cubic-bezier(.22,1.28,.36,1)', fill: 'backwards' });
      });
      if (pack && typeof pack.animate === 'function' && cascade) {
        pack.animate([
          { transform: 'scale(1)' },
          { transform: 'scale(1.018)', offset: 0.45 },
          { transform: 'scale(1)' }
        ], { duration: 480, easing: 'ease-out' });
      }
    }

    if (btn) btn.addEventListener('click', function () {
      userTouched = true;
      var n = inPack.length;
      var packed = inPack.filter(Boolean).length;
      var mergeAll = packed < n;
      inPack = inPack.map(function () { return mergeAll; });
      chipEls.forEach(function (el) {
        el.classList.toggle('in-pack', mergeAll);
        el.setAttribute('aria-pressed', mergeAll ? 'true' : 'false');
      });
      placeChips(true, true);
      announceIn('visionStatus', mergeAll ? tr('home.ui.srStackFull') : tr('home.ui.srStackSome', { n: 0 }), card);
    });

    if ('IntersectionObserver' in window && !isReduced()) {
      var io = new IntersectionObserver(function (entries) {
        if (!entries[0] || !entries[0].isIntersecting) return;
        io.disconnect();
        setTimeout(function () {
          if (userTouched || inPack.every(Boolean)) return;
          inPack = inPack.map(function () { return true; });
          chipEls.forEach(function (el) { el.classList.add('in-pack'); el.setAttribute('aria-pressed', 'true'); });
          placeChips(true, true);
        }, 500);
      }, { threshold: 0.35 });
      io.observe(card);
    }

    return {
      getPacked: function () { return inPack.filter(Boolean).length; },
      getTotal: function () { return inPack.length; },
      relabel: function (firstTime) {
        ensureChips();
        placeChips(!firstTime, false);
      }
    };
  }

  /* ============================================================
   * 7. 装置 4：垃圾评论旋涡吸入 + 撤销 + 专注开关
   * ============================================================ */
  function initSpam() {
    var card = byId('spamCard');
    var focusBtn = byId('spamFocus');
    var countEl = byId('spamCount');
    var vortex = byId('spamVortex');
    var clearBtn = byId('spamClear');
    var undoBtn = byId('spamUndo');
    var list = byId('spamList');
    if (!card || !list) return null;

    var cleared = false, focusMode = false, busy = false, epoch = 0;
    var timers = [], ghosts = [], particles = [], particleRunning = false;
    var flyLayer = null, canvas = null, ctx = null;
    var userTouched = false;

    function clearCanvas() {
      if (ctx && canvas) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

    function clearAllAsync() {
      timers.forEach(function (id) { clearTimeout(id); });
      timers = [];
      ghosts.forEach(function (g) { if (g.parentNode) g.parentNode.removeChild(g); });
      ghosts = [];
      particles = [];
      clearCanvas();
      if (vortex) vortex.classList.remove('is-sucking');
      busy = false;
    }
    function later(fn, ms, myEpoch) {
      var id = setTimeout(function () {
        if (myEpoch !== undefined && myEpoch !== epoch) return;
        fn();
      }, ms);
      timers.push(id);
      return id;
    }

    function ensureLayers() {
      if (!flyLayer) {
        flyLayer = doc.createElement('div');
        flyLayer.className = 'fly-layer';
        flyLayer.setAttribute('aria-hidden', 'true');
        doc.body.appendChild(flyLayer);
      }
      if (!canvas) {
        canvas = doc.createElement('canvas');
        canvas.className = 'vortex-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        doc.body.appendChild(canvas);
        ctx = canvas.getContext('2d');
      }
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    /* 精确首尾点的极坐标螺旋轨迹：t=0 严格落在起点，t=1 严格落在终点 */
    function polarSpiral(sx, sy, cx, cy, turns, scaleFrom, scaleTo, steps) {
      var dx = sx - cx, dy = sy - cy;
      var r0 = Math.hypot(dx, dy);
      var a0 = Math.atan2(dy, dx);
      var out = [];
      for (var i = 0; i <= steps; i++) {
        var t = i / steps;
        var ease = Math.pow(t, 1.5);
        var r = r0 * (1 - ease);
        var a = a0 + turns * Math.PI * 2 * ease;
        var x = cx + Math.cos(a) * r;
        var y = cy + Math.sin(a) * r;
        var sc = scaleFrom + (scaleTo - scaleFrom) * ease;
        out.push({ x: x, y: y, scale: sc, rot: turns * 360 * ease });
      }
      return out;
    }

    function toTranslateFrames(pts, originX, originY, opacityFn) {
      return pts.map(function (p, i) {
        return {
          transform: 'translate(' + (p.x - originX).toFixed(1) + 'px,' + (p.y - originY).toFixed(1) + 'px) rotate(' + p.rot.toFixed(1) + 'deg) scale(' + p.scale.toFixed(3) + ')',
          opacity: opacityFn(i / (pts.length - 1)).toFixed(3),
          offset: i / (pts.length - 1)
        };
      });
    }

    function spawnParticles(boxRect, target) {
      ensureLayers();
      var colors = ['#5ea0ff', '#FF7676', '#edf3ff', '#9cc6ff', '#FFA26B'];
      for (var i = 0; i < 22; i++) {
        var px = boxRect.left + Math.random() * boxRect.width;
        var py = boxRect.top + Math.random() * boxRect.height;
        particles.push({
          sx: px, sy: py,
          cx: target.x, cy: target.y,
          r0: Math.hypot(px - target.x, py - target.y),
          a0: Math.atan2(py - target.y, px - target.x),
          size: 1.8 + Math.random() * 2.6,
          delay: Math.random() * 220,
          life: 540 + Math.random() * 300,
          born: window.performance.now(),
          color: colors[i % colors.length]
        });
      }
      if (!particleRunning) {
        particleRunning = true;
        requestAnimationFrame(particleTick);
      }
    }

    function particleTick(now) {
      if (!ctx || !canvas || !particles.length) {
        particleRunning = false;
        clearCanvas();
        return;
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      var alive = [];
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        var age = now - p.born - p.delay;
        if (age < 0) { alive.push(p); continue; }
        var t = age / p.life;
        if (t >= 1) continue;
        alive.push(p);
        var ease = 1 - Math.pow(1 - t, 2.4);
        var r = p.r0 * (1 - ease);
        var a = p.a0 - 3.4 * Math.PI * ease;
        ctx.globalAlpha = (1 - t) * 0.92;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.cx + Math.cos(a) * r, p.cy + Math.sin(a) * r * 0.88, p.size * (1 - t * 0.55), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      particles = alive;
      if (particles.length) requestAnimationFrame(particleTick);
      else { particleRunning = false; clearCanvas(); }
    }

    function buildItemEl(item, idx) {
      var li = doc.createElement('li');
      li.className = 'spam-item' + (item.spam ? ' is-spam' : '');
      li.setAttribute('data-idx', idx);
      var avChar = Array.from(String(item.author || '?').trim())[0] || '·';
      li.innerHTML = '<div class="si-main"><span class="si-av" aria-hidden="true">' + esc(avChar) + '</span>'
        + '<div class="si-body"><div class="si-top"><span class="si-author">' + esc(item.author || '') + '</span>'
        + '<span class="si-tag ' + (item.spam ? 'tag-spam' : 'tag-real') + '">' + esc(item.spam ? tr('home.vision.spam.spamBadge') : tr('home.vision.spam.realBadge')) + '</span></div>'
        + '<p class="si-text">' + esc(item.text || '') + '</p></div></div>'
        + (!item.spam && item.reply
          ? '<div class="si-reply"><span class="si-r-label">' + esc(tr('home.vision.spam.replyPrefix')) + '</span><p class="si-r-text">' + esc(item.reply) + '</p></div>'
          : '');
      if (cleared && !item.spam && item.reply) li.classList.add('has-reply');
      if (cleared && item.spam) li.style.display = 'none';
      return li;
    }

    function renderList() {
      var items = trList('home.vision.spam.items');
      list.innerHTML = '';
      items.forEach(function (it, idx) { list.appendChild(buildItemEl(it, idx)); });
      updateBar();
    }

    function updateBar() {
      var items = trList('home.vision.spam.items');
      var total = items.length;
      var spamCount = items.filter(function (x) { return x.spam; }).length;
      var realCount = total - spamCount;
      if (countEl) {
        countEl.textContent = cleared
          ? tr('home.vision.spam.countAfter', { s: spamCount, r: realCount })
          : tr('home.vision.spam.countBefore', { n: total });
      }
      if (clearBtn) {
        clearBtn.textContent = cleared ? tr('home.vision.spam.againBtn') : tr('home.vision.spam.clearBtn');
        clearBtn.disabled = busy;
      }
      if (undoBtn) {
        undoBtn.textContent = tr('home.vision.spam.undoBtn');
        if (cleared && !busy) undoBtn.removeAttribute('hidden');
        else undoBtn.setAttribute('hidden', '');
      }
      if (focusBtn) focusBtn.setAttribute('aria-pressed', focusMode ? 'true' : 'false');
      card.classList.toggle('is-focus', focusMode);
    }

    var reservedH = 0;
    function measureReserve(reset) {
      if (!list) return;
      if (reset) reservedH = 0;
      var prevMin = list.style.minHeight;
      list.style.minHeight = '0px';
      var h = Math.ceil(list.getBoundingClientRect().height);
      list.style.minHeight = prevMin;
      if (h > reservedH) reservedH = h;
      if (reservedH > 0) list.style.minHeight = reservedH + 'px';
    }

    function announceClear() {
      var items = trList('home.vision.spam.items');
      var s = items.filter(function (x) { return x.spam; }).length;
      var r = items.length - s;
      announceIn('visionStatus', tr('home.ui.srSpamClear', { s: s, r: r }), card);
    }

    function doClear() {
      if (cleared || busy) return;
      epoch++;
      var myEpoch = epoch;
      cleared = true;
      busy = true;
      updateBar();

      if (isReduced()) {
        Array.prototype.forEach.call(list.children, function (li) {
          if (li.classList.contains('is-spam')) li.style.display = 'none';
          else if (li.querySelector('.si-reply')) li.classList.add('has-reply');
        });
        busy = false;
        updateBar();
        if (userTouched) announceClear();
        return;
      }

      var vc = vortex ? vortex.getBoundingClientRect() : { left: window.innerWidth - 80, top: 200, width: 34, height: 34 };
      var tx = vc.left + vc.width / 2, ty = vc.top + vc.height / 2;
      if (vortex) vortex.classList.add('is-sucking');
      ensureLayers();

      var lis = Array.prototype.slice.call(list.children);
      var firstRects = new Map();
      lis.forEach(function (li) { firstRects.set(li, li.getBoundingClientRect()); });
      var oldListH = list.getBoundingClientRect().height;

      var spamLis = lis.filter(function (li) { return li.classList.contains('is-spam') && li.style.display !== 'none'; });
      spamLis.forEach(function (li, k) {
        var r = li.getBoundingClientRect();
        var clone = li.cloneNode(true);
        clone.classList.add('fly-clone');
        clone.style.left = r.left + 'px';
        clone.style.top = r.top + 'px';
        clone.style.width = r.width + 'px';
        clone.style.height = r.height + 'px';
        flyLayer.appendChild(clone);
        ghosts.push(clone);

        var pts = polarSpiral(r.left + r.width / 2, r.top + r.height / 2, tx, ty, -1.25, 1, 0.12, 22);
        var frames = toTranslateFrames(pts, r.left + r.width / 2, r.top + r.height / 2, function (t) { return 1 - 0.85 * t; });
        var anim = clone.animate(frames, {
          duration: 760 + k * 110,
          easing: 'cubic-bezier(.45,0,.85,.6)',
          fill: 'forwards'
        });
        anim.onfinish = function () {
          if (clone.parentNode) clone.parentNode.removeChild(clone);
          ghosts = ghosts.filter(function (g) { return g !== clone; });
        };
        spawnParticles(r, { x: tx, y: ty });
      });

      later(function () {
        if (myEpoch !== epoch) return;
        lis.forEach(function (li) {
          if (li.classList.contains('is-spam')) li.style.display = 'none';
          else if (li.querySelector('.si-reply')) li.classList.add('has-reply');
        });
        measureReserve(false);
        lis.forEach(function (li, idx) {
          if (li.classList.contains('is-spam')) return;
          var f = firstRects.get(li);
          var l = li.getBoundingClientRect();
          var dy = f.top - l.top;
          if (Math.abs(dy) > 1 && typeof li.animate === 'function') {
            li.animate([
              { transform: 'translateY(' + dy.toFixed(1) + 'px)' },
              { transform: 'translateY(0)' }
            ], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
          }
          var rb = li.querySelector('.si-reply');
          if (rb && typeof rb.animate === 'function') {
            rb.animate([
              { opacity: 0, transform: 'translateY(6px)' },
              { opacity: 1, transform: 'translateY(0)' }
            ], { duration: 360, delay: (idx % 3) * 60, easing: 'cubic-bezier(.22,1,.36,1)' });
          }
        });

        later(function () {
          busy = false;
          if (vortex) vortex.classList.remove('is-sucking');
          updateBar();
          if (userTouched) announceClear();
        }, 900, myEpoch);
      }, 210, myEpoch);
    }

    function restoreDomOrder(li) {
      var idx = Number(li.getAttribute('data-idx')) || 0;
      var ref = null;
      Array.prototype.forEach.call(list.children, function (child) {
        if ((Number(child.getAttribute('data-idx')) || 0) > idx && !ref) ref = child;
      });
      list.insertBefore(li, ref);
    }

    function doUndo(instant) {
      if (!cleared) return;
      epoch++;
      var myEpoch = epoch;
      clearAllAsync();
      cleared = false;
      busy = !instant;

      var lis = Array.prototype.slice.call(list.children);
      var nonSpamFirst = new Map();
      lis.forEach(function (li) {
        if (!li.classList.contains('is-spam')) nonSpamFirst.set(li, li.getBoundingClientRect());
      });

      var hiddenSpam = lis.filter(function (li) { return li.classList.contains('is-spam'); });
      hiddenSpam.forEach(function (li) {
        li.style.display = '';
        li.style.opacity = instant ? '' : '0';
        restoreDomOrder(li);
      });
      lis.forEach(function (li) { li.classList.remove('has-reply'); });
      updateBar();

      if (instant || isReduced()) {
        hiddenSpam.forEach(function (li) { li.style.opacity = ''; });
        busy = false;
        updateBar();
        if (!instant && userTouched) announceIn('visionStatus', tr('home.ui.srSpamUndo'), card);
        return;
      }

      var vc = vortex ? vortex.getBoundingClientRect() : { left: window.innerWidth - 80, top: 200, width: 34, height: 34 };
      var tx = vc.left + vc.width / 2, ty = vc.top + vc.height / 2;
      ensureLayers();

      hiddenSpam.forEach(function (li, k) {
        var r = li.getBoundingClientRect();
        var clone = li.cloneNode(true);
        clone.classList.add('fly-clone', 'undo-back');
        clone.style.left = r.left + 'px';
        clone.style.top = r.top + 'px';
        clone.style.width = r.width + 'px';
        clone.style.height = r.height + 'px';
        flyLayer.appendChild(clone);
        ghosts.push(clone);

        // 反向极坐标：从旋涡中心出发、逆时针卷回各自原槽位
        var backPts = polarSpiral(r.left + r.width / 2, r.top + r.height / 2, tx, ty, -1.25, 1, 0.12, 22).reverse();
        backPts.forEach(function (p, idx2) { p.rot = -p.rot; });
        var frames = toTranslateFrames(backPts, r.left + r.width / 2, r.top + r.height / 2, function (t) { return Math.min(1, t * 4); });
        var anim = clone.animate(frames, {
          duration: 680 + k * 90,
          delay: k * 80,
          easing: 'cubic-bezier(.2,.85,.25,1)',
          fill: 'backwards'
        });
        anim.onfinish = function () {
          if (clone.parentNode) clone.parentNode.removeChild(clone);
          ghosts = ghosts.filter(function (g) { return g !== clone; });
          if (myEpoch === epoch) {
            li.style.opacity = '';
            if (!ghosts.length) { busy = false; updateBar(); }
          }
        };
      });

      measureReserve(false);
      nonSpamFirst.forEach(function (f, li) {
        var l = li.getBoundingClientRect();
        var dy = f.top - l.top;
        if (Math.abs(dy) > 1 && typeof li.animate === 'function') {
          li.animate([
            { transform: 'translateY(' + dy.toFixed(1) + 'px)' },
            { transform: 'translateY(0)' }
          ], { duration: 560, easing: 'cubic-bezier(.22,1,.36,1)' });
        }
      });

      later(function () {
        hiddenSpam.forEach(function (li) { li.style.opacity = ''; });
        busy = false;
        updateBar();
        if (!instant && userTouched) announceIn('visionStatus', tr('home.ui.srSpamUndo'), card);
      }, 1250, myEpoch);
    }

    if (clearBtn) clearBtn.addEventListener('click', function () {
      userTouched = true;
      if (cleared && !busy) {
        doUndo(true);
        setTimeout(function () { if (!cleared) doClear(); }, isReduced() ? 0 : 60);
      } else if (!busy) {
        doClear();
      }
    });
    if (undoBtn) undoBtn.addEventListener('click', function () {
      userTouched = true;
      doUndo(false);
    });
    if (focusBtn) focusBtn.addEventListener('click', function () {
      userTouched = true;
      focusMode = !focusMode;
      updateBar();
      announceIn('visionStatus', tr(focusMode ? 'home.ui.srFocusOn' : 'home.ui.srFocusOff'), card);
    });

    if ('IntersectionObserver' in window && !isReduced()) {
      var io = new IntersectionObserver(function (entries) {
        if (!entries[0] || !entries[0].isIntersecting) return;
        io.disconnect();
        later(function () { if (!userTouched && !cleared) doClear(); }, 900);
      }, { threshold: 0.3 });
      io.observe(card);
    }

    return {
      isCleared: function () { return cleared; },
      isFocus: function () { return focusMode; },
      relabel: function (firstTime) {
        if (!firstTime) clearAllAsync();
        renderList();
        measureReserve(firstTime || !cleared);
      }
    };
  }

  /* ============================================================
   * 8. 装置 5：时间账本
   * ============================================================ */
  function initTime() {
    var card = byId('timeCard');
    var range = byId('timeRange');
    var fill = byId('tsTrackFill');
    if (!card || !range) return null;

    var curShown = { before: 18, after: 4, saved: 14 };
    var numRaf = 0;

    function smoothPath(pts) {
      if (!pts.length) return '';
      var d = 'M ' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
      for (var i = 0; i < pts.length - 1; i++) {
        var p0 = pts[Math.max(0, i - 1)];
        var p1 = pts[i];
        var p2 = pts[i + 1];
        var p3 = pts[Math.min(pts.length - 1, i + 2)];
        var c1x = p1[0] + (p2[0] - p0[0]) / 6;
        var c1y = p1[1] + (p2[1] - p0[1]) / 6;
        var c2x = p2[0] - (p3[0] - p1[0]) / 6;
        var c2y = p2[1] - (p3[1] - p1[1]) / 6;
        d += ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
      }
      return d;
    }

    function drawChart(h, after) {
      var beforeBase = 82 - (h / 30) * 62;
      var afterBase = 82 - (after / 30) * 62;
      var pb = [], pa = [];
      for (var i = 0; i <= 8; i++) {
        var x = (i / 8) * 400;
        pb.push([x, clamp(beforeBase + Math.sin(i * 1.7) * 5.5 + Math.cos(i * 0.9) * 3, 6, 92)]);
        pa.push([x, clamp(afterBase + Math.sin(i * 1.3 + 1) * 2.2, 12, 92)]);
      }
      var db = smoothPath(pb), da = smoothPath(pa);
      var set = function (id, val) { var el = byId(id); if (el) el.setAttribute('d', val); };
      set('tsLineBefore', db);
      set('tsAreaBefore', db + ' L 400 96 L 0 96 Z');
      set('tsLineAfter', da);
      set('tsAreaAfter', da + ' L 400 96 L 0 96 Z');
    }

    function writeNums(vals) {
      setTxt('timeBefore', String(Math.round(vals.before)));
      setTxt('timeAfter', String(Math.round(vals.after)));
      setTxt('timeSaved', String(Math.round(vals.saved)));
    }

    function tweenNumbers(target) {
      if (numRaf) cancelAnimationFrame(numRaf);
      if (isReduced()) {
        curShown = { before: target.before, after: target.after, saved: target.saved };
        writeNums(curShown);
        return;
      }
      var startVals = { before: curShown.before, after: curShown.after, saved: curShown.saved };
      var t0 = window.performance.now();
      function tick(now) {
        var t = clamp((now - t0) / 360, 0, 1);
        var e = 1 - Math.pow(1 - t, 3);
        curShown.before = startVals.before + (target.before - startVals.before) * e;
        curShown.after = startVals.after + (target.after - startVals.after) * e;
        curShown.saved = startVals.saved + (target.saved - startVals.saved) * e;
        writeNums(curShown);
        if (t < 1) numRaf = requestAnimationFrame(tick);
        else numRaf = 0;
      }
      numRaf = requestAnimationFrame(tick);
    }

    function calc(h) {
      var after = Math.max(1, Math.round(h * 0.22));
      if (after >= h) after = Math.max(1, h - 1);
      var saved = h - after;
      return { before: h, after: after, saved: saved, articles: Math.max(1, Math.round(saved / 2)) };
    }

    function update(animate) {
      var min = Number(range.min) || 2, max = Number(range.max) || 30;
      var h = Number(range.value) || 18;
      var c = calc(h);
      var p = (h - min) / (max - min) * 100;
      if (fill) fill.style.width = p.toFixed(2) + '%';
      if (animate) tweenNumbers(c);
      else {
        if (numRaf) cancelAnimationFrame(numRaf);
        curShown = { before: c.before, after: c.after, saved: c.saved };
        writeNums(curShown);
      }
      drawChart(h, c.after);
      var unit = tr('home.vision.time.hoursUnit');
      range.setAttribute('aria-valuetext', h + ' ' + unit);
      setTxt('timeArticles', tr('home.vision.time.articlesText', { n: c.articles }));
    }

    range.addEventListener('input', function () { update(true); });

    return {
      relabel: function () {
        var unit = tr('home.vision.time.hoursUnit');
        setTxt('tsBeforeLabel', tr('home.vision.time.beforeLabel'));
        setTxt('tsAfterLabel', tr('home.vision.time.afterLabel'));
        setTxt('tsUnit1', unit); setTxt('tsUnit2', unit); setTxt('tsUnit3', unit);
        setTxt('tsSavedLabel', tr('home.vision.time.savedWeek'));
        update(false);
      }
    };
  }

  /* ---------- 扫色宣言 ---------- */
  function initManifesto() {
    var mf = byId('manifesto');
    if (!mf) return null;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (!entries[0] || !entries[0].isIntersecting) return;
        mf.classList.add('is-swept');
        io.disconnect();
      }, { threshold: 0.25 });
      io.observe(mf);
    } else {
      mf.classList.add('is-swept');
    }
    mf.addEventListener('click', function () {
      mf.classList.remove('is-swept');
      void mf.offsetWidth;
      setTimeout(function () { mf.classList.add('is-swept'); }, 70);
    });
    return {
      relabel: function () { if (isReduced()) mf.classList.add('is-swept'); }
    };
  }

  /* ---------- 首页顶栏当前区块高亮 ---------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(doc.querySelectorAll('.topbar .nav-link[href^="#"]'));
    if (!links.length) return;
    var ids = links.map(function (a) { return a.getAttribute('href').slice(1); });
    var ticking = false;
    function update() {
      ticking = false;
      var activeId = '';
      ids.forEach(function (id) {
        var sec = byId(id);
        if (sec && sec.getBoundingClientRect().top <= 130) activeId = id;
      });
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + activeId && !!activeId;
        if (on) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  /* ============================================================
   * 0b. 首屏滚动引导：点亮背景点阵中的三颗小点（自上而下）
   * ============================================================ */
  function initScrollCue() {
    var cue = byId('scrollCue');
    if (!cue) return null;
    var dots = cue.querySelectorAll('.sc-dots i');
    if (!dots.length) return null;
    var hero = cue.closest ? cue.closest('.hero') : null;
    var bg = hero ? hero.querySelector('.hero-bg') : null;
    if (!bg) return null;
    var spacing = 28;
    var originX = 1.6;
    var originY = 1.6;
    var raf = 0;
    function layout() {
      var br = bg.getBoundingClientRect();
      var cr = cue.getBoundingClientRect();
      if (!br.width || !br.height || !cr.width) return;
      var cx = cr.left + cr.width / 2 - br.left;
      var colX = originX + Math.round((cx - originX) / spacing) * spacing;
      var maxRow = Math.floor((br.height - 2 - originY) / spacing);
      if (maxRow < 2) return;
      var rows = [maxRow - 2, maxRow - 1, maxRow].map(function (n) { return originY + n * spacing; });
      var dx = colX - (cr.left - br.left);
      for (var i = 0; i < dots.length; i++) {
        var y = rows[Math.min(i, rows.length - 1)];
        dots[i].style.left = dx.toFixed(2) + 'px';
        dots[i].style.top = (y - (cr.top - br.top)).toFixed(2) + 'px';
      }
    }
    function relayout() {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; layout(); });
    }
    layout();
    window.addEventListener('resize', relayout, { passive: true });
    window.addEventListener('load', relayout, { once: true });
    if (window.ResizeObserver && hero) {
      var ro = new ResizeObserver(relayout);
      ro.observe(hero);
      var inner = hero.querySelector('.hero-in');
      if (inner) ro.observe(inner);
    }
    return { layout: layout, relayout: relayout };
  }
  /* ============================================================
   * 0c. 首屏点阵贪吃蛇：追逐目标点，吃到后长一节并刷新目标
   * ============================================================ */
  function initHeroSnake() {
    var layer = byId('heroSnake');
    var hero = layer && layer.closest ? layer.closest('.hero') : null;
    var bg = hero ? hero.querySelector('.hero-bg') : null;
    if (!layer || !hero || !bg) return null;

    var originX = 1.6, originY = 1.6, spacing = 28;
    var MIN_LEN = 3, MAX_LEN = 18, STEP_MS = 220, EAT_MS = 150, START_MS = 450;
    var DIRS = [{ di: 0, dj: -1 }, { di: -1, dj: 0 }, { di: 1, dj: 0 }, { di: 0, dj: 1 }];
    var desktopMq = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : { matches: true };
    var reducedMq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

    var segments = [], bounds = null, target = null, targetEl = null;
    var state = 'idle', timer = null, waitTimer = null, dissolveTimers = [], trimTimers = [];
    var lastDir = null, bodyLen = MIN_LEN, introActive = false;
    var resizeRaf = 0;

    function enabled() {
      return !!(desktopMq.matches && !reducedMq.matches && !isReduced());
    }
    function clampInt(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

    function computeBounds() {
      var lr = layer.getBoundingClientRect();
      if (!lr.width || !lr.height) return null;
      var tb = byId('topbar');
      var tbBottom = tb ? tb.getBoundingClientRect().bottom : 68;
      var vw = window.innerWidth, vh = window.innerHeight;
      var left = Math.max(0, -lr.left) + 10;
      var right = Math.min(lr.width, vw - lr.left) - 10;
      var top = Math.max(0, tbBottom - lr.top) + 12;
      var bottom = Math.min(lr.height, vh - lr.top) - 2;
      if (right - left < spacing * 6 || bottom - top < spacing * 4) return null;
      var b = {
        iMin: Math.ceil((left - originX) / spacing),
        iMax: Math.floor((right - originX) / spacing),
        jMin: Math.ceil((top - originY) / spacing),
        jMax: Math.floor((bottom - originY) / spacing),
        centerX: (vw / 2) - lr.left,
        bench: null
      };
      if (b.iMax - b.iMin < 5 || b.jMax - b.jMin < 4) return null;
      var bench = hero.querySelector('.bench');
      if (bench) {
        var br = bench.getBoundingClientRect();
        if (br.width > 0 && br.height > 0) {
          b.bench = {
            left: br.left - lr.left,
            top: br.top - lr.top,
            right: br.right - lr.left,
            bottom: br.bottom - lr.top
          };
        }
      }
      return b;
    }

    function inBench(b, i, j) {
      if (!b.bench) return false;
      var x = originX + i * spacing, y = originY + j * spacing, r = b.bench;
      return x >= r.left - 16 && x <= r.right + 16 && y >= r.top - 16 && y <= r.bottom + 16;
    }

    function spawnHead(b) {
      var i = clampInt(Math.round((b.centerX - originX) / spacing), b.iMin, b.iMax);
      return { i: i, j: clampInt(b.jMax - 2, b.jMin, b.jMax) };
    }

    function occupied(i, j) {
      for (var k = 0; k < segments.length; k++) {
        if (segments[k].i === i && segments[k].j === j) return true;
      }
      return false;
    }

    function pickTarget(from) {
      var b = bounds;
      if (!b) return null;
      for (var pass = 0; pass < 2; pass++) {
        for (var t = 0; t < 140; t++) {
          var ti = b.iMin + Math.floor(Math.random() * (b.iMax - b.iMin + 1));
          var tj = b.jMin + Math.floor(Math.random() * (b.jMax - b.jMin + 1));
          if (occupied(ti, tj) || inBench(b, ti, tj)) continue;
          var dist = Math.abs(ti - from.i) + Math.abs(tj - from.j);
          if (dist < 5) continue;
          if (pass === 0 && dist > 16) continue;
          return { i: ti, j: tj };
        }
      }
      for (var j = b.jMin; j <= b.jMax; j++) {
        for (var i = b.iMin; i <= b.iMax; i++) {
          if (!occupied(i, j) && !inBench(b, i, j) && Math.abs(i - from.i) + Math.abs(j - from.j) >= 2) {
            return { i: i, j: j };
          }
        }
      }
      return null;
    }

    function bfsStep(head, goal) {
      var b = bounds;
      if (!b || !goal) return null;
      var w = b.iMax - b.iMin + 1, h = b.jMax - b.jMin + 1, n = w * h;
      var blocked = new Uint8Array(n);
      for (var k = 1; k < segments.length; k++) {
        blocked[(segments[k].j - b.jMin) * w + (segments[k].i - b.iMin)] = 1;
      }
      var start = (head.j - b.jMin) * w + (head.i - b.iMin);
      var goalIdx = (goal.j - b.jMin) * w + (goal.i - b.iMin);
      if (goalIdx === start || blocked[goalIdx]) return null;

      var order = DIRS;
      if (lastDir) {
        order = [];
        for (var d = 0; d < DIRS.length; d++) {
          if (DIRS[d].di === lastDir.di && DIRS[d].dj === lastDir.dj) order.push(DIRS[d]);
        }
        for (var d2 = 0; d2 < DIRS.length; d2++) {
          if (!(DIRS[d2].di === lastDir.di && DIRS[d2].dj === lastDir.dj)) order.push(DIRS[d2]);
        }
      }

      var prev = new Int32Array(n);
      prev.fill(-2);
      var queue = new Int32Array(n);
      var qh = 0, qt = 0;
      prev[start] = -1;
      queue[qt++] = start;
      while (qh < qt) {
        var cur = queue[qh++];
        if (cur === goalIdx) break;
        var ci = cur % w, cj = (cur - ci) / w;
        for (var m = 0; m < order.length; m++) {
          var ni = ci + order[m].di, nj = cj + order[m].dj;
          if (ni < 0 || ni >= w || nj < 0 || nj >= h) continue;
          var idx = nj * w + ni;
          if (blocked[idx] || prev[idx] !== -2) continue;
          prev[idx] = cur;
          queue[qt++] = idx;
        }
      }
      if (prev[goalIdx] === -2) return null;
      var node = goalIdx;
      while (prev[node] !== start) {
        node = prev[node];
        if (node === -1) return null;
      }
      var ai = b.iMin + (node % w), aj = b.jMin + Math.floor(node / w);
      return { i: ai, j: aj, di: ai - head.i, dj: aj - head.j };
    }

    function placeTarget(node) {
      target = node;
      if (!targetEl) {
        targetEl = doc.createElement('i');
        targetEl.className = 'snake-target';
        targetEl.setAttribute('aria-hidden', 'true');
        layer.appendChild(targetEl);
      }
      targetEl.style.left = (originX + node.i * spacing).toFixed(2) + 'px';
      targetEl.style.top = (originY + node.j * spacing).toFixed(2) + 'px';
    }

    function pathStep(head) {
      if (!target) {
        var nt = pickTarget(head);
        if (!nt) return null;
        placeTarget(nt);
      }
      var step = bfsStep(head, target);
      if (step) return step;
      for (var t = 0; t < 10; t++) {
        var alt = pickTarget(head);
        if (!alt) continue;
        var s = bfsStep(head, alt);
        if (s) {
          placeTarget(alt);
          return s;
        }
      }
      return null;
    }

    function renderSegments() {
      var len = segments.length;
      for (var k = 0; k < len; k++) {
        var el = segments[k].el;
        if (k === 0) {
          el.style.opacity = '1';
          el.style.transform = 'scale(1.3)';
          el.style.boxShadow = '0 0 12px 2px rgba(156, 198, 255, .75)';
        } else {
          var t = k / Math.max(1, len - 1);
          var o = Math.max(0.1, 0.58 * Math.pow(1 - t, 1.15));
          el.style.opacity = o.toFixed(2);
          el.style.transform = 'scale(1)';
          el.style.boxShadow = 'none';
        }
      }
    }

    function addSegment(node) {
      var el = doc.createElement('i');
      el.className = 'snake-dot';
      el.setAttribute('aria-hidden', 'true');
      el.style.left = (originX + node.i * spacing).toFixed(2) + 'px';
      el.style.top = (originY + node.j * spacing).toFixed(2) + 'px';
      el.style.opacity = '0';
      el.style.transform = 'scale(.4)';
      layer.appendChild(el);
      segments.unshift({ i: node.i, j: node.j, el: el });
      el.getBoundingClientRect();
      renderSegments();
    }

    function dropTail() {
      var tail = segments.pop();
      if (!tail) return;
      var el = tail.el;
      if (el) {
        el.classList.add('is-out');
        trimTimers.push(setTimeout(function () {
          if (el.parentNode === layer) layer.removeChild(el);
        }, 540));
      }
      renderSegments();
    }

    function clearTimers() {
      if (timer) { clearTimeout(timer); timer = null; }
      if (waitTimer) { clearTimeout(waitTimer); waitTimer = null; }
      for (var i = 0; i < dissolveTimers.length; i++) clearTimeout(dissolveTimers[i]);
      dissolveTimers = [];
      for (var j = 0; j < trimTimers.length; j++) clearTimeout(trimTimers[j]);
      trimTimers = [];
      if (resizeRaf) { cancelAnimationFrame(resizeRaf); resizeRaf = 0; }
    }
    function clearDots() {
      layer.textContent = '';
      segments = [];
      targetEl = null;
    }
    function stopSnake() {
      clearTimers();
      clearDots();
      state = 'idle';
      target = null;
      lastDir = null;
      bodyLen = MIN_LEN;
      introActive = false;
    }
    function scheduleRespawn() {
      state = 'waiting';
      var wait = 900 + Math.random() * 400;
      waitTimer = setTimeout(function () {
        waitTimer = null;
        if (!enabled()) { stopSnake(); return; }
        if (doc.hidden || window.scrollY > 2) { scheduleRespawn(); return; }
        startCycle();
      }, wait);
    }
    function startCycle() {
      clearTimers();
      clearDots();
      if (!enabled()) { state = 'idle'; return; }
      bounds = computeBounds();
      if (!bounds) { state = 'idle'; return; }
      state = 'running';
      lastDir = null;
      target = null;
      introActive = false;
      bodyLen = MIN_LEN;
      var b = bounds;
      var col = clampInt(Math.round((b.centerX - originX) / spacing), b.iMin, b.iMax);
      var bottomNode = { i: col, j: b.jMax };
      var introRows = Math.min(6, b.jMax - b.jMin - 2);
      if (introRows >= 2) {
        introActive = true;
        var startJ = b.jMax - introRows;
        for (var r = startJ - (MIN_LEN - 1); r <= startJ; r++) {
          if (r >= b.jMin) addSegment({ i: col, j: r });
        }
        bodyLen = segments.length;
        placeTarget(bottomNode);
        timer = setTimeout(tick, START_MS + 220);
        return;
      }
      var head = { i: col, j: b.jMax - 2 };
      for (var r2 = b.jMax; r2 >= head.j; r2--) addSegment({ i: col, j: r2 });
      bodyLen = segments.length;
      var nt = pickTarget(head);
      if (nt) placeTarget(nt);
      timer = setTimeout(tick, START_MS);
    }
    function beginDissolve() {
      if (state === 'dissolving' || state === 'waiting' || state === 'idle') return;
      if (timer) { clearTimeout(timer); timer = null; }
      state = 'dissolving';
      if (targetEl) targetEl.classList.add('is-out');
      var list = segments.slice();
      if (!list.length) { clearDots(); scheduleRespawn(); return; }
      var total = 0;
      for (var k = 0; k < list.length; k++) {
        var delay = (list.length - 1 - k) * 34;
        if (delay > total) total = delay;
        (function (el, d) {
          dissolveTimers.push(setTimeout(function () { el.classList.add('is-out'); }, d));
        })(list[k].el, delay);
      }
      dissolveTimers.push(setTimeout(function () {
        if (state !== 'dissolving') return;
        clearDots();
        scheduleRespawn();
      }, total + 420));
    }
    function tick() {
      timer = null;
      if (!enabled()) { stopSnake(); return; }
      if (doc.hidden || window.scrollY > 2) { timer = setTimeout(tick, 280); return; }
      if (state !== 'running') return;
      var head = segments[0];
      if (!head) { beginDissolve(); return; }
      var next;
      if (introActive) {
        next = { i: head.i, j: head.j + 1, di: 0, dj: 1 };
        if (!target || next.j > target.j || next.j > bounds.jMax) {
          introActive = false;
          next = pathStep(head);
        }
      } else {
        next = pathStep(head);
      }
      if (!next) { introActive = false; beginDissolve(); return; }
      var ate = !!(target && next.i === target.i && next.j === target.j);
      if (ate) introActive = false;
      lastDir = { di: next.di, dj: next.dj };
      addSegment({ i: next.i, j: next.j });
      if (ate && bodyLen < MAX_LEN) bodyLen++;
      while (segments.length > bodyLen) dropTail();
      if (ate) {
        var nt = pickTarget(segments[0]);
        if (nt) placeTarget(nt);
        else target = null;
      }
      timer = setTimeout(tick, ate ? EAT_MS : STEP_MS);
    }
    function restart(delay) {
      stopSnake();
      if (!enabled()) return;
      state = 'waiting';
      waitTimer = setTimeout(function () {
        waitTimer = null;
        if (!enabled()) { stopSnake(); return; }
        if (doc.hidden || window.scrollY > 2) { scheduleRespawn(); return; }
        startCycle();
      }, delay == null ? 900 : delay);
    }

    window.addEventListener('resize', function () {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(function () {
        resizeRaf = 0;
        restart(360);
      });
    }, { passive: true });
    function onModeChange() {
      if (enabled()) restart(420); else stopSnake();
    }
    if (desktopMq.addEventListener) desktopMq.addEventListener('change', onModeChange);
    else if (desktopMq.addListener) desktopMq.addListener(onModeChange);
    if (reducedMq.addEventListener) reducedMq.addEventListener('change', onModeChange);
    else if (reducedMq.addListener) reducedMq.addListener(onModeChange);

    restart(900);
    return {
      reset: function () { restart(420); },
      layout: function () { restart(420); },
      isEnabled: enabled
    };
  }
  /* ---------- 启动与多语言联动 ---------- */
  var rotator = initHeroRotator();
  var scrollCue = initScrollCue();
  var heroSnake = initHeroSnake();
  var bench = initBench();
  var dock = initCapDock(bench);
  var horizon = initHorizon();
  var cmp = initCompare();
  var plug = initPlug();
  var stack = initStack();
  var spam = initSpam();
  var time = initTime();
  var mf = initManifesto();
  initFilters();
  initScrollSpy();

  if (cmp) cmp.relabel();
  if (plug) plug.relabel();
  if (stack) stack.relabel(true);
  if (spam) spam.relabel(true);
  if (time) time.relabel();

  function renderProductsInitial() {
    var grid = byId('homePlugins');
    if (!grid) return;
    grid.innerHTML = '';
    prodState.nodes = {};
    prodState.items.forEach(function (it) {
      var key = itemKey(it);
      var card = buildCardNode(it);
      card._key = key;
      prodState.nodes[key] = card;
      grid.appendChild(card);
    });
    if (!prodState.items.length) {
      grid.innerHTML = '<div class="state"><h3>' + esc(tr('home.products.emptyTitle')) + '</h3><p>' + esc(tr('home.products.emptyDesc')) + '</p></div>';
    }
    if (UI) { UI.reveal(grid); UI.bindSpotlight(); }
  }

  var ready = I18n && I18n.ready ? I18n.ready : Promise.resolve();
  var catalogBooted = false;
  function bootCatalog() {
    if (catalogBooted) return;
    catalogBooted = true;
    ready.then(function () {
      return Catalog.loadAll(base);
    }).then(function (all) {
    lastAll = all;
    prodState.items = all.plugins ? all.plugins.items : [];
    prodState.filter = 'all';
    var bar = byId('homeFilters');
    if (bar) {
      Array.prototype.forEach.call(bar.querySelectorAll('.seg-btn'), function (b) {
        var on = b.getAttribute('data-filter') === 'all';
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    renderProductsInitial();
    refreshFilterCounts();
    renderCats(all);
    renderQuickChips(prodState.items);
    updateCounts(all);

    prodState.items.forEach(function (it) {
      pluginMap[it.id] = { name: it.shortName, link: it.link };
    });
    if (bench) bench.refresh();
    grid.setAttribute('aria-busy', 'false');
    }).catch(function () {});
  }
  function scheduleCatalogBoot() {
    var runIdle = function () {
      if ('requestIdleCallback' in window) window.requestIdleCallback(function () { bootCatalog(); }, { timeout: 900 });
      else setTimeout(bootCatalog, 120);
    };
    if (doc.readyState === 'complete') setTimeout(runIdle, 120);
    else window.addEventListener('load', function () { setTimeout(runIdle, 120); }, { once: true });
    setTimeout(bootCatalog, 2200);
  }
  scheduleCatalogBoot();

  if (I18n) {
    I18n.onChange(function () {
      if (rotator) rotator.relabel();
      if (bench) bench.relabel();
      if (cmp) cmp.relabel();
      if (plug) plug.relabel();
      if (stack) stack.relabel(false);
      if (spam) spam.relabel(false);
      if (time) time.relabel();
      if (mf) mf.relabel();
      if (dock) dock.relabel();
      if (horizon) horizon.relabel();

      applyProductFilter(true, true);
      refreshFilterCounts();
      if (lastAll) {
        renderCats(lastAll);
        renderQuickChips(prodState.items);
        updateCounts(lastAll);
        if (bench) bench.refresh();
      }
      requestAnimationFrame(function () {
        moveSegThumb();
        refreshFilterCounts();
        if (scrollCue) scrollCue.layout();
        if (heroSnake) heroSnake.reset();
      });
    });
  }

  window.AieraHome = {
    getFilter: function () { return prodState.filter; },
    getPluginCount: function () { return prodState.items.length; },
    getComparePos: function () { return cmp ? cmp.getPosition() : null; },
    isPlugged: function () { return plug ? plug.isOn() : null; },
    getStackPacked: function () { return stack ? stack.getPacked() : null; },
    getStackTotal: function () { return stack && stack.getTotal ? stack.getTotal() : null; },
    isSpamCleared: function () { return spam ? spam.isCleared() : null; }
  };
})();
