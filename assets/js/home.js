/* AI Era Site — 首页：AI 工作台演示、插件卡片、分类统计（多语言） */
(function () {
  'use strict';

  var Catalog = window.AieraCatalog;
  var UI = window.AieraUI;
  var I18n = window.AieraI18n;
  var esc = Catalog.esc;
  var base = Catalog.base();

  function tr(key, vars) {
    return I18n ? I18n.t(key, vars) : '';
  }
  function trList(key) {
    return I18n ? I18n.list(key) : [];
  }

  var ARROW_NE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';

  /* ---------- 工作台演示的任务（对应实际插件的真实能力） ---------- */
  var PLUGIN_IDS = ['aierasite', 'aierasite', 'aiera-openrepo', 'aiera-autopost', 'rssok'];

  function loadTasks() {
    var list = trList('home.bench.tasks');
    var out = [];
    for (var i = 0; i < PLUGIN_IDS.length; i++) {
      var t = list[i] || {};
      out.push({
        pluginId: PLUGIN_IDS[i],
        chip: t.chip || '',
        prompt: t.prompt || '',
        steps: Array.isArray(t.steps) ? t.steps : [],
        handoff: t.handoff || ''
      });
    }
    return out;
  }

  var FALLBACK = {
    aierasite: { name: 'Butler', link: base + 'wordpress/plugins/butler/' },
    'aiera-openrepo': { name: 'OpenRepo', link: base + 'wordpress/plugins/aiera-openrepo/' },
    'aiera-autopost': { name: 'Auto Publisher', link: base + 'wordpress/plugins/aiera-autopost/' },
    rssok: { name: 'RSSOK', link: base + 'wordpress/plugins/rssok/' }
  };
  var pluginMap = {};
  Object.keys(FALLBACK).forEach(function (k) { pluginMap[k] = FALLBACK[k]; });

  /* ---------- 工作台 ---------- */
  function initBench() {
    var bench = document.getElementById('bench');
    if (!bench) return null;

    var tasksEl = document.getElementById('benchTasks');
    var promptEl = document.getElementById('benchPrompt');
    var stepsEl = document.getElementById('benchSteps');
    var handEl = document.getElementById('benchHand');
    var handText = handEl.querySelector('p');
    var pluginEl = document.getElementById('benchPlugin');
    var linkEl = document.getElementById('benchLink');
    var modeText = document.getElementById('benchModeText');

    var timers = [];
    var current = -1;
    var auto = !UI.reduced;
    var manual = false;
    var hovering = false;
    var tasks = loadTasks();

    function clearTimers() {
      timers.forEach(function (t) { clearTimeout(t); });
      timers = [];
    }
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

    function setModeText() {
      bench.classList.toggle('is-manual', !!manual || UI.reduced);
      if (UI.reduced) modeText.textContent = tr('home.bench.modeReduced');
      else if (manual) modeText.textContent = tr('home.bench.modeManual');
      else modeText.textContent = tr('home.bench.modeAuto');
    }

    function fillInfo(id) {
      var info = pluginMap[id] || FALLBACK[id] || { name: '', link: '#' };
      pluginEl.textContent = info.name ? tr('home.bench.by', { name: info.name }) : '';
      linkEl.href = info.link;
      linkEl.setAttribute('aria-label', tr('home.bench.linkAria', { name: info.name }));
    }

    function scheduleNext() {
      if (!auto) return;
      later(function tick() {
        if (hovering || document.hidden) { later(tick, 900); return; }
        if (auto) run((current + 1) % tasks.length);
      }, 4700);
    }

    function run(i) {
      clearTimers();
      if (!tasks.length) return;
      current = i;
      var t = tasks[i];
      Array.prototype.forEach.call(tasksEl.children, function (b, k) {
        b.setAttribute('aria-selected', k === i ? 'true' : 'false');
        b.tabIndex = k === i ? 0 : -1;
      });
      promptEl.textContent = t.prompt;
      handEl.classList.remove('is-ready');
      handText.textContent = t.handoff;
      fillInfo(t.pluginId);

      var html = '';
      for (var k = 0; k < t.steps.length; k++) {
        html += '<li><span class="st" aria-hidden="true"></span><span>' + esc(t.steps[k]) + '</span></li>';
      }
      stepsEl.innerHTML = html;
      var lis = stepsEl.children;

      if (UI.reduced) {
        Array.prototype.forEach.call(lis, function (li) { li.classList.add('is-done'); });
        bench.style.setProperty('--p', '1');
        handEl.classList.add('is-ready');
        return;
      }

      bench.style.setProperty('--p', '0');
      var start = 260;
      var gap = 600;
      Array.prototype.forEach.call(lis, function (li, n) {
        later(function () {
          if (n > 0) {
            lis[n - 1].classList.remove('is-active');
            lis[n - 1].classList.add('is-done');
          }
          li.classList.add('is-active');
          bench.style.setProperty('--p', ((n + 0.5) / lis.length).toFixed(3));
        }, start + n * gap);
        later(function () {
          li.classList.remove('is-active');
          li.classList.add('is-done');
          bench.style.setProperty('--p', '1');
          if (n === lis.length - 1) {
            handEl.classList.add('is-ready');
            scheduleNext();
          }
        }, start + n * gap + 440);
      });
    }

    function buildTasks() {
      tasks = loadTasks();
      tasksEl.innerHTML = '';
      tasks.forEach(function (t, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'task';
        b.id = 'bench-tab-' + i;
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-controls', 'benchStage');
        b.setAttribute('aria-selected', 'false');
        b.tabIndex = -1;
        b.innerHTML = '<b>' + esc(t.chip) + '</b><small>' + esc((pluginMap[t.pluginId] || {}).name || '') + '</small>';
        b.addEventListener('click', function () {
          manual = true;
          auto = false;
          setModeText();
          run(i);
        });
        b.addEventListener('keydown', function (e) {
          var dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0);
          if (!dir) return;
          e.preventDefault();
          var next = (i + dir + tasks.length) % tasks.length;
          tasksEl.children[next].focus();
          tasksEl.children[next].click();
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

    buildTasks();
    setModeText();
    run(0);

    return {
      refresh: function () {
        if (current > -1) fillInfo(tasks[current].pluginId);
        Array.prototype.forEach.call(tasksEl.children, function (b, k) {
          var small = b.querySelector('small');
          if (small && pluginMap[tasks[k].pluginId]) small.textContent = pluginMap[tasks[k].pluginId].name;
        });
      },
      relabel: function () {
        var keep = current > -1 ? current : 0;
        buildTasks();
        setModeText();
        run(keep);
      }
    };
  }

  /* ---------- 插件卡片 ---------- */
  function renderProducts(res) {
    var grid = document.getElementById('homePlugins');
    if (!grid) return;
    if (!res || !res.items.length) {
      grid.innerHTML = '<div class="state">'
        + '<h3>' + esc(tr('home.products.emptyTitle')) + '</h3>'
        + '<p>' + tr('home.products.emptyDesc') + '</p>'
        + '<a class="btn btn-ghost btn-sm" href="' + esc(base + 'wordpress/plugins/') + '">' + esc(tr('home.products.emptyCta')) + '</a>'
        + '</div>';
      return;
    }
    grid.innerHTML = res.items.map(function (it, i) {
      return Catalog.renderCard(it, { eager: i < 2, styleDelay: (i % 2) * 90 });
    }).join('');
    UI.reveal(grid);
    UI.bindSpotlight();
  }

  /* ---------- 分类卡片 ---------- */
  function renderCats(all) {
    var wrap = document.getElementById('catGrid');
    if (!wrap) return;
    var unit = esc(tr('cat.unit'));
    wrap.innerHTML = Catalog.CATEGORIES.map(function (def, i) {
      var d = Catalog.defText(def);
      var n = all[def.key] ? all[def.key].items.length : 0;
      return '<a class="cat-tile reveal" style="--d:' + (i * 70) + 'ms" href="' + esc(Catalog.siteUrl(base, def.page)) + '">'
        + '<span><span class="cat-name">' + esc(d.title) + '</span><span class="cat-sub">' + esc(d.sub) + '</span></span>'
        + '<span class="cat-foot"><span><b class="cat-n">' + n + '</b>' + unit + '</span><span class="cat-arrow" aria-hidden="true">' + ARROW_NE + '</span></span>'
        + '</a>';
    }).join('');
    UI.reveal(wrap);
  }

  function updateCounts(all) {
    var n = all.plugins ? all.plugins.items.length : 0;
    Array.prototype.forEach.call(document.querySelectorAll('[data-count="plugins"]'), function (el) {
      el.textContent = n;
    });
  }

  /* ---------- 启动 ---------- */
  var bench = initBench();
  var lastAll = null;

  function rerender() {
    if (lastAll) {
      renderProducts(lastAll.plugins);
      renderCats(lastAll);
      updateCounts(lastAll);
    }
    if (bench) bench.refresh();
  }

  var ready = I18n && I18n.ready ? I18n.ready : Promise.resolve();
  ready.then(function () {
    return Catalog.loadAll(base);
  }).then(function (all) {
    lastAll = all;
    renderProducts(all.plugins);
    renderCats(all);
    updateCounts(all);

    if (all.plugins && all.plugins.items.length) {
      all.plugins.items.forEach(function (it) {
        pluginMap[it.id] = { name: it.shortName, link: it.link };
      });
      if (bench) bench.refresh();
    }
  }).catch(function () { /* 清单读取失败时保留骨架屏，不阻塞页面 */ });

  if (I18n) {
    I18n.onChange(function () {
      if (bench) bench.relabel();
      rerender();
    });
  }
})();