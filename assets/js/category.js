/* AI Era Site — 分类页 / 专区页：读取 json 清单渲染作品，支持搜索、筛选与多语言 */
(function () {
  'use strict';

  var Catalog = window.AieraCatalog;
  var UI = window.AieraUI;
  var I18n = window.AieraI18n;
  var esc = Catalog.esc;
  var base = Catalog.base();
  var body = document.body;

  function tr(key, vars) {
    return I18n ? I18n.t(key, vars) : '';
  }

  var ready = I18n && I18n.ready ? I18n.ready : Promise.resolve();

  if (body.getAttribute('data-hub')) initHub(body.getAttribute('data-hub'));
  else if (body.getAttribute('data-cat')) initCategory(body.getAttribute('data-cat'));

  /* ---------- 专区页：只统计各分类作品数 ---------- */
  function initHub(hub) {
    var keys = hub === 'wordpress' ? ['plugins', 'themes'] : Catalog.CATEGORIES.map(function (c) { return c.key; });
    ready.then(function () {
      keys.forEach(function (key) {
        Catalog.loadCategory(key, base).then(function (res) {
          Array.prototype.forEach.call(document.querySelectorAll('[data-hub-count="' + key + '"]'), function (el) {
            el.textContent = res.items.length;
          });
        }).catch(function () { /* 统计失败不影响页面 */ });
      });
    });
  }

  /* ---------- 分类页 ---------- */
  function initCategory(key) {
    var def = Catalog.byKey[key];
    var grid = document.getElementById('catGrid');
    if (!def || !grid) return;

    var emptyBox = document.getElementById('catEmpty');
    var noMatch = document.getElementById('catNoMatch');
    var tools = document.getElementById('catTools');
    var filtersEl = document.getElementById('catFilters');
    var searchEl = document.getElementById('catSearch');
    var clearEl = document.getElementById('catClear');

    // 筛选按钮组（非 tabs，不虚构 tabpanel），筛选结果容器用 aria-busy 表达忙碌，单例 status 只播报简短计数
    if (filtersEl) filtersEl.setAttribute('role', 'group');
    grid.removeAttribute('aria-live');
    grid.setAttribute('aria-busy', 'true');

    var statusEl = document.getElementById('catStatus');
    if (!statusEl) {
      statusEl = document.createElement('p');
      statusEl.id = 'catStatus';
      statusEl.className = 'sr-only';
      statusEl.setAttribute('role', 'status');
      statusEl.setAttribute('aria-atomic', 'true');
      document.body.appendChild(statusEl);
    }

    var items = [];
    var groups = [];
    var state = { group: 'all', q: '' };
    var filterBtns = [];
    var failed = false;
    var lastCount = 0, announceTimer = 0;

    function scheduleAnnounce() {
      clearTimeout(announceTimer);
      var n = lastCount;
      announceTimer = setTimeout(function () {
        statusEl.textContent = tr('cat.resultCount', { n: n });
      }, 550);
    }

    grid.innerHTML = Catalog.skeletons(4);
    grid.setAttribute('aria-busy', 'true');

    function buildGroups() {
      var depNames = [];
      var depCount = 0;
      items.forEach(function (it) {
        if (!it.requires) return;
        depCount++;
        var label = Catalog.depLabel(it.requires);
        if (depNames.indexOf(label) === -1) depNames.push(label);
      });
      var soloCount = items.length - depCount;

      groups = [{ key: 'all', label: tr('cat.filterAll'), test: function () { return true; } }];
      if (depCount > 0) {
        groups.push({
          key: 'dep',
          label: depNames.length === 1 ? tr('cat.filterDep', { name: depNames[0] }) : tr('cat.filterDepGeneric'),
          test: function (it) { return !!it.requires; }
        });
      }
      if (soloCount > 0) {
        groups.push({ key: 'solo', label: tr('cat.filterSolo'), test: function (it) { return !it.requires; } });
      }
    }

    function buildFilters() {
      if (!filtersEl) return;
      if (groups.length <= 1) {
        filtersEl.hidden = true;
        filtersEl.innerHTML = '';
        filterBtns = [];
        return;
      }
      filtersEl.hidden = false;
      filtersEl.innerHTML = groups.map(function (g) {
        var n = items.filter(g.test).length;
        return '<button type="button" class="filter" data-group="' + esc(g.key) + '" aria-pressed="' + (g.key === state.group ? 'true' : 'false') + '">'
          + esc(g.label) + '<b>' + n + '</b></button>';
      }).join('');
      filterBtns = Array.prototype.slice.call(filtersEl.querySelectorAll('.filter'));
      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.group = btn.getAttribute('data-group');
          filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
          apply(true);
        });
      });
    }

    function resetState() {
      state.group = 'all';
      state.q = '';
      if (searchEl) searchEl.value = '';
      filterBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-group') === 'all' ? 'true' : 'false');
      });
    }

    function renderError() {
      grid.hidden = false;
      grid.setAttribute('aria-busy', 'false');
      grid.innerHTML = '<div class="state"><h3>' + esc(tr('cat.errorTitle')) + '</h3><p>' + esc(tr('cat.errorDesc')) + '</p></div>';
    }

    function apply(announce) {
      grid.setAttribute('aria-busy', 'true');
      var g = groups.filter(function (x) { return x.key === state.group; })[0] || groups[0];
      var q = state.q.trim().toLowerCase();
      var list = items.filter(function (it) {
        if (g && !g.test(it)) return false;
        if (!q) return true;
        var loc = Catalog.localizeItem(it);
        var hay = [loc.name, loc.shortName, loc.tagline, loc.description].join(' ').toLowerCase();
        return hay.indexOf(q) > -1;
      });
      lastCount = list.length;

      if (!list.length) {
        grid.innerHTML = '';
        grid.hidden = true;
        grid.setAttribute('aria-busy', 'false');
        if (noMatch) noMatch.hidden = false;
        if (announce) scheduleAnnounce();
        return;
      }
      if (noMatch) noMatch.hidden = true;
      grid.hidden = false;
      grid.innerHTML = list.map(function (it, i) {
        return Catalog.renderCard(it, { eager: i < 2, styleDelay: Math.min(i, 4) * 60 });
      }).join('');
      UI.reveal(grid);
      UI.bindSpotlight();
      grid.setAttribute('aria-busy', 'false');
      if (announce) scheduleAnnounce();
    }

    ready.then(function () {
      return Catalog.loadCategory(key, base);
    }).then(function (res) {
      items = res.items || [];

      Array.prototype.forEach.call(document.querySelectorAll('[data-cat-count]'), function (el) {
        el.textContent = items.length;
      });

      if (!items.length) {
        grid.innerHTML = '';
        grid.hidden = true;
        grid.setAttribute('aria-busy', 'false');
        if (emptyBox) emptyBox.hidden = false;
        return;
      }

      if (tools) tools.hidden = false;

      buildGroups();
      buildFilters();

      if (searchEl) {
        var timer = 0;
        searchEl.addEventListener('input', function () {
          clearTimeout(timer);
          timer = setTimeout(function () {
            state.q = searchEl.value || '';
            apply(true);
          }, 120);
        });
      }
      if (clearEl) {
        clearEl.addEventListener('click', function () {
          resetState();
          apply(true);
          if (searchEl) searchEl.focus();
        });
      }

      apply(false);

      if (I18n) {
        I18n.onChange(function () {
          buildGroups();
          if (groups.every(function (x) { return x.key !== state.group; })) state.group = 'all';
          buildFilters();
          apply(false);
        });
      }
    }).catch(function () {
      failed = true;
      renderError();
      if (I18n) I18n.onChange(function () { if (failed) renderError(); });
    });
  }

})();