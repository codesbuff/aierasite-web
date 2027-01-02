/* AI Era Site — 作品目录数据层
 * 首页、专区和分类页都从这里读取各分类的 json 清单与条目 json，
 * 新增作品只需要加文件夹 + 清单里加一行，不需要改任何 HTML。
 */
(function (global) {
  'use strict';

  var CATEGORIES = [
    {
      key: 'plugins',
      title: 'WordPress 插件',
      short: '插件',
      sub: '装进 WordPress 就能用',
      kind: 'WordPress 插件',
      desc: '装进 WordPress 就能用的自研插件。有的独立可用，有的装在主插件 Castellan 上扩展功能。',
      dir: 'wordpress/plugins/',
      manifest: 'plugins.json',
      field: 'plugins',
      entry: 'plugin.json',
      page: 'wordpress/plugins/',
      parent: { title: 'WordPress', href: 'wordpress/' }
    },
    {
      key: 'themes',
      title: 'WordPress 主题',
      short: '主题',
      sub: '换主题就能用',
      kind: 'WordPress 主题',
      desc: 'AI Era Site 自研的 WordPress 主题。',
      dir: 'wordpress/themes/',
      manifest: 'themes.json',
      field: 'themes',
      entry: 'theme.json',
      page: 'wordpress/themes/',
      parent: { title: 'WordPress', href: 'wordpress/' }
    },
    {
      key: 'tools',
      title: '小工具',
      short: '小工具',
      sub: '站长日常用得上',
      kind: '小工具',
      desc: '站长日常会用到的自研小工具。',
      dir: 'tools/',
      manifest: 'tools.json',
      field: 'tools',
      entry: 'tool.json',
      page: 'tools/'
    },
    {
      key: 'software',
      title: '网站程序与软件',
      short: '软件',
      sub: '拿来就能用的程序',
      kind: '网站程序 / 软件',
      desc: 'AI Era Site 自研的网站程序与软件。',
      dir: 'software/',
      manifest: 'software.json',
      field: 'software',
      entry: 'app.json',
      page: 'software/'
    }
  ];

  var BY_KEY = {};
  CATEGORIES.forEach(function (c) { BY_KEY[c.key] = c; });

  function I18n() { return global.AieraI18n || null; }
  function tr(key, vars) {
    var i = I18n();
    return i ? i.t(key, vars) : '';
  }

  /** 取当前语言下的分类标题/副标题/描述，缺翻译时回退默认中文 */
  function defText(def) {
    var i = I18n();
    var fb = { title: def.title, short: def.short, sub: def.sub, kind: def.kind, desc: def.desc };
    var get = function (f) {
      var v = i ? i.t('catdef.' + def.key + '.' + f) : '';
      return v && v !== 'catdef.' + def.key + '.' + f ? v : fb[f];
    };
    return { title: get('title'), short: get('short'), sub: get('sub'), kind: get('kind'), desc: get('desc') };
  }

  /** 用 assets/i18n/content.json 里的译文覆盖条目文案，未收录的条目原样展示 */
  function localizeItem(item) {
    var i = I18n();
    if (!i || !i.content) return item;
    var over = i.content(item.catKey, item.id) || (item.folder ? i.content(item.catKey, item.folder) : null);
    if (!over) return item;
    var copy = {};
    for (var k in item) if (Object.prototype.hasOwnProperty.call(item, k)) copy[k] = item[k];
    ['name', 'shortName', 'tagline', 'description'].forEach(function (f) {
      if (typeof over[f] === 'string' && over[f]) copy[f] = over[f];
    });
    return copy;
  }

  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function base() {
    var b = document.documentElement.getAttribute('data-base') || './';
    if (b.charAt(b.length - 1) !== '/') b += '/';
    return b;
  }

  /** 把站内绝对路径（/wordpress/...）或相对路径拼成当前页面可用的地址 */
  function siteUrl(basePath, p) {
    if (!p) return '';
    if (/^(https?:)?\/\//i.test(p) || /^(mailto:|tel:|#)/.test(p)) return p;
    if (p.charAt(0) === '/') return basePath + p.slice(1);
    return basePath + p;
  }

  function fetchJSON(url, timeoutMs) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, timeoutMs || 8000) : null;
    return fetch(url, { cache: 'no-cache', signal: ctrl ? ctrl.signal : undefined })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .finally(function () { if (timer) clearTimeout(timer); });
  }

  function manifestFolders(json, field) {
    if (!json) return [];
    var list = Array.isArray(json) ? json : (Array.isArray(json[field]) ? json[field] : []);
    return list.filter(function (x) { return typeof x === 'string' && x.trim(); })
      .map(function (x) { return x.trim(); });
  }

  /** 服务器开着目录列表时，直接把子文件夹也扫出来；不开就返回空数组 */
  function discoverFolders(dirUrl) {
    return fetch(dirUrl, { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) return '';
        var ct = res.headers.get('content-type') || '';
        if (ct.indexOf('text/html') === -1) return '';
        return res.text();
      })
      .then(function (html) {
        if (!html) return [];
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var dirAbs;
        try { dirAbs = new URL(dirUrl, location.href); } catch (e) { return []; }
        var dirPath = dirAbs.pathname;
        var out = [];
        Array.prototype.forEach.call(doc.querySelectorAll('a[href]'), function (a) {
          var href = a.getAttribute('href');
          if (!href || href.charAt(0) === '#') return;
          var u;
          try { u = new URL(href, dirAbs); } catch (e) { return; }
          if (u.origin !== location.origin) return;
          if (u.pathname.indexOf(dirPath) !== 0) return;
          var rest = u.pathname.slice(dirPath.length).replace(/\/+$/, '');
          if (!rest || rest.indexOf('/') > -1 || /^\.+$/.test(rest)) return;
          if (rest.indexOf('.') > -1) return; // 跳过文件
          out.push(decodeURIComponent(rest));
        });
        return out;
      })
      .catch(function () { return []; });
  }

  function normalizeItem(def, basePath, folder, meta) {
    var cover = meta.cover || '';
    if (cover) {
      if (/^(https?:)?\/\//i.test(cover)) {
        /* 外链封面原样使用 */
      } else if (cover.charAt(0) === '/') {
        cover = basePath + cover.slice(1);
      } else {
        cover = basePath + def.dir + folder + '/' + cover;
      }
    }
    var link = meta.link || (def.page + folder + '/');
    link = siteUrl(basePath, link);

    var req = null;
    if (meta.requires && typeof meta.requires === 'object') {
      req = {
        id: meta.requires.id || '',
        name: meta.requires.name || meta.requires.id || '',
        link: siteUrl(basePath, meta.requires.link || ''),
        min_version: meta.requires.min_version || ''
      };
    }

    return {
      id: meta.id || folder || meta.name,
      name: meta.name || meta.id || folder,
      shortName: meta.short_name || meta.name || meta.id || folder,
      tagline: meta.tagline || '',
      description: meta.description || '',
      cover: cover,
      link: link,
      requires: req,
      folder: folder || '',
      catKey: def.key,
      kind: def.kind,
      order: typeof meta.order === 'number' ? meta.order : 100
    };
  }

  function sortItems(a, b) {
    var ra = a.requires ? 1 : 0;
    var rb = b.requires ? 1 : 0;
    if (ra !== rb) return ra - rb;
    if (a.order !== b.order) return a.order - b.order;
    return String(a.name).localeCompare(String(b.name), 'en');
  }

  function loadItem(def, basePath, folder) {
    return fetchJSON(basePath + def.dir + folder + '/' + def.entry)
      .then(function (meta) {
        if (!meta || typeof meta !== 'object' || (!meta.name && !meta.id)) throw new Error('无效的 json');
        return normalizeItem(def, basePath, folder, meta);
      });
  }

  /**
   * 读取一个分类：清单 json + 目录扫描兜底，逐个读取条目 json。
   * 返回 { def, key, items }，任何一项失败都静默跳过，不影响其余作品显示。
   */
  function loadCategory(key, basePath) {
    var def = BY_KEY[key];
    if (!def) return Promise.reject(new Error('未知分类: ' + key));
    basePath = basePath || base();

    var manifestP = fetchJSON(basePath + def.dir + def.manifest)
      .then(function (json) { return manifestFolders(json, def.field); })
      .catch(function () { return []; });

    var listingP = discoverFolders(basePath + def.dir);

    return Promise.all([manifestP, listingP]).then(function (res) {
      var folders = [];
      res[0].concat(res[1]).forEach(function (f) {
        if (folders.indexOf(f) === -1) folders.push(f);
      });
      if (!folders.length) return [];
      return Promise.all(folders.map(function (folder) {
        return loadItem(def, basePath, folder).catch(function () { return null; });
      }));
    }).then(function (items) {
      items = items.filter(Boolean).sort(sortItems);
      return { def: def, key: key, items: items };
    });
  }

  function loadAll(basePath) {
    basePath = basePath || base();
    return Promise.all(CATEGORIES.map(function (def) {
      return loadCategory(def.key, basePath).catch(function () {
        return { def: def, key: def.key, items: [] };
      });
    })).then(function (list) {
      var map = {};
      list.forEach(function (r) { map[r.key] = r; });
      return map;
    });
  }

  /** 依赖插件简称：Castellan – AI Blog Butler -> Castellan */
  function depLabel(req) {
    if (!req) return '';
    var n = String(req.name || req.id || '').trim();
    if (/^AI Era Site\s+/i.test(n)) n = n.replace(/^AI Era Site\s+/i, '');
    if (/^Castellan\b/i.test(n)) n = 'Castellan';
    if (/\s+by\s+/i.test(n)) n = n.split(/\s+by\s+/i)[0];
    return n.trim() || '主插件';
  }

  function skeletons(n) {
    var one = '<div class="skel" aria-hidden="true">'
      + '<div class="skel-cover"></div>'
      + '<div class="skel-body">'
      + '<div class="skel-line" style="width:32%"></div>'
      + '<div class="skel-line" style="width:62%;height:18px"></div>'
      + '<div class="skel-line" style="width:92%"></div>'
      + '<div class="skel-line" style="width:74%"></div>'
      + '</div></div>';
    var out = '';
    for (var i = 0; i < (n || 4); i++) out += one;
    return out;
  }

  function renderCard(rawItem, opts) {
    opts = opts || {};
    var item = localizeItem(rawItem);
    var chip = item.requires
      ? '<span class="chip chip-dep">' + esc(tr('cat.card.dep', { name: depLabel(item.requires) })) + '</span>'
      : '<span class="chip chip-ok">' + esc(tr('cat.card.solo')) + '</span>';
    var img = item.cover
      ? '<img src="' + esc(item.cover) + '" alt="' + esc(tr('cat.card.imgAlt', { name: item.shortName })) + '" loading="' + (opts.eager ? 'eager' : 'lazy') + '" decoding="async" width="1280" height="800">'
      : '';
    return '<a class="pcard reveal" href="' + esc(item.link) + '" data-id="' + esc(item.id) + '" data-requires="' + esc(item.requires ? item.requires.id : '') + '"'
      + (opts.styleDelay ? ' style="--d:' + opts.styleDelay + 'ms"' : '') + '>'
      + '<div class="pcard-cover">' + img + '</div>'
      + '<div class="pcard-body">'
      + '<div class="pcard-head"><span class="pcard-kind">' + esc(defText(BY_KEY[item.catKey] || { key: item.catKey, kind: item.kind || '作品' }).kind) + '</span>' + chip + '</div>'
      + '<h3>' + esc(item.name) + '</h3>'
      + (item.tagline ? '<p class="pcard-tag">' + esc(item.tagline) + '</p>' : '')
      + (item.description ? '<p class="pcard-desc">' + esc(item.description) + '</p>' : '')
      + '<div class="pcard-foot"><span class="pcard-go">' + esc(tr('cat.card.view')) + ARROW + '</span></div>'
      + '</div></a>';
  }

  global.AieraCatalog = {
    CATEGORIES: CATEGORIES,
    byKey: BY_KEY,
    base: base,
    siteUrl: siteUrl,
    esc: esc,
    depLabel: depLabel,
    defText: defText,
    localizeItem: localizeItem,
    loadCategory: loadCategory,
    loadAll: loadAll,
    skeletons: skeletons,
    renderCard: renderCard
  };
})(window);