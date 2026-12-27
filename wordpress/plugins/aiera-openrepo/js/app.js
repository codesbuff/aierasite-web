/* OpenRepo by AI Era Site — 插件介绍页交互
   无依赖；所有 URL 均由 location 动态生成，不写死域名。 */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. 动态 URL 元信息（canonical / og:url / JSON-LD）
     ------------------------------------------------------------------ */
  (function initMeta() {
    var origin = location.origin;
    var base = origin + location.pathname.replace(/index\.html?$/i, '');
    var siteRoot = origin + '/';
    var canonical = document.getElementById('canonical-link');
    var ogUrl = document.getElementById('og-url');
    if (canonical) canonical.setAttribute('href', base);
    if (ogUrl) ogUrl.setAttribute('content', base);

    // 分享封面：相对路径写在 HTML 里，运行时补成绝对地址供爬虫与社交卡片抓取
    var coverAbs = base + 'assets/img/overview.webp';
    var ogImg = document.getElementById('og-image');
    var twImg = document.getElementById('twitter-image');
    if (ogImg) ogImg.setAttribute('content', coverAbs);
    if (twImg) twImg.setAttribute('content', coverAbs);

    var year = document.querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());

    // 页面文案（与 <title> / meta description 保持一致）
    var pageTitle = 'WordPress 开源项目一键获取插件｜OpenRepo by AI Era Site';
    var pageDesc = 'WordPress 开源项目收录插件：贴一个 GitHub、GitLab、Gitee 等 5 个平台的仓库地址，自动抓回项目简介、Star、语言、README、配图和 SEO，存成草稿，检查一下就能发。';
    var orgId = 'https://aierasite.com/#organization';

    // FAQ 直接从页面上的 <details class="faq-item"> 读取，改问答时不用再改结构化数据
    var faqEntities = Array.prototype.slice.call(document.querySelectorAll('.faq-item')).map(function (item) {
      var q = item.querySelector('summary');
      var a = item.querySelector('p');
      return {
        '@type': 'Question',
        'name': q ? q.textContent.replace(/\s+/g, ' ').trim() : '',
        'acceptedAnswer': { '@type': 'Answer', 'text': a ? a.textContent.replace(/\s+/g, ' ').trim() : '' }
      };
    }).filter(function (q) { return q.name && q.acceptedAnswer.text; });

    var ld = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': orgId,
          'name': 'AI Era Site',
          'url': 'https://aierasite.com/'
        },
        {
          '@type': 'WebSite',
          '@id': siteRoot + '#website',
          'url': siteRoot,
          'name': 'AI Era Site',
          'inLanguage': 'zh-CN',
          'publisher': { '@id': orgId }
        },
        {
          '@type': 'WebPage',
          '@id': base + '#webpage',
          'url': base,
          'name': pageTitle,
          'description': pageDesc,
          'inLanguage': 'zh-CN',
          'isPartOf': { '@id': siteRoot + '#website' },
          'about': { '@id': base + '#software' },
          'primaryImageOfPage': { '@type': 'ImageObject', 'url': coverAbs, 'width': 1440, 'height': 960 },
          'breadcrumb': { '@id': base + '#breadcrumb' }
        },
        {
          '@type': 'SoftwareApplication',
          '@id': base + '#software',
          'name': 'OpenRepo by AI Era Site',
          'alternateName': 'aiera-openrepo',
          'softwareVersion': '0.1.15',
          'applicationCategory': 'DeveloperApplication',
          'applicationSubCategory': 'WordPress 插件',
          'operatingSystem': 'WordPress 7.0+, PHP 8.0+',
          'url': base,
          'image': coverAbs,
          'screenshot': coverAbs,
          'inLanguage': 'zh-CN',
          'isAccessibleForFree': true,
          'license': 'https://www.gnu.org/licenses/gpl-2.0-or-later.html',
          'description': pageDesc,
          'author': { '@id': orgId },
          'publisher': { '@id': orgId },
          'softwareRequirements': 'Butler by AI Era Site 2.2.0+',
          'featureList': [
            '粘贴 GitHub、GitLab、Gitee、GitCode、Bitbucket 仓库地址，自动抓取项目资料',
            '抓取项目简介、Star、Fork、语言占比、许可证、最新版本和更新日志',
            'README 原文存 Markdown，正文由服务端渲染，内置开源项目专用 Markdown 编辑器',
            '正文图片下载到 WordPress 媒体库并转 WebP，GIF 保留动图',
            'AI 根据仓库简介与 README 节选生成中文摘要、SEO 标题、描述和关键词',
            '收录完成默认存成草稿，支持定时错峰刷新、批量导入与批量发布',
            '自带独立前台模板：开源项目目录、滚动项目长廊、24 套配色和 44 套占位封面'
          ]
        },
        {
          '@type': 'BreadcrumbList',
          '@id': base + '#breadcrumb',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'AI Era Site 首页', 'item': siteRoot },
            { '@type': 'ListItem', 'position': 2, 'name': 'WordPress 插件', 'item': origin + '/wordpress/plugins/' },
            { '@type': 'ListItem', 'position': 3, 'name': 'OpenRepo by AI Era Site', 'item': base }
          ]
        }
      ]
    };
    if (faqEntities.length) {
      ld['@graph'].push({ '@type': 'FAQPage', '@id': base + '#faq', 'mainEntity': faqEntities });
      ld['@graph'][2]['mainEntity'] = { '@id': base + '#faq' };
    }

    // 用完整动态版覆盖页面里的静态 JSON-LD，页面里只保留一份
    var script = document.getElementById('ld-json');
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'ld-json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(ld);
  })();

  /* ------------------------------------------------------------------
     2. 滚动驱动：顶部进度条、顶栏玻璃、章节栏、回到顶部环
     ------------------------------------------------------------------ */
  (function initScrollUi() {
    var header = document.querySelector('.site-header');
    var backTop = document.querySelector('.back-top');
    var rail = document.querySelector('[data-section-rail]');
    var railLinks = rail ? Array.prototype.slice.call(rail.querySelectorAll('.rail-link')) : [];
    var sections = [
      { id: 'top', el: document.getElementById('top') },
      { id: 'pipeline', el: document.getElementById('pipeline') },
      { id: 'features', el: document.getElementById('features') },
      { id: 'front', el: document.getElementById('front') },
      { id: 'install', el: document.getElementById('install') }
    ].filter(function (s) { return s.el; });

    var ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var doc = document.documentElement;
        var max = Math.max(1, doc.scrollHeight - window.innerHeight);
        var y = Math.max(0, Math.min(window.scrollY || doc.scrollTop || 0, max));
        var p = y / max;

        root.style.setProperty('--scroll-progress', p.toFixed(4));
        if (rail) rail.style.setProperty('--rail-progress', p.toFixed(4));
        if (header) header.classList.toggle('is-scrolled', y > 12);
        if (backTop) backTop.classList.toggle('is-visible', y > window.innerHeight * 0.55);

        // 当前章节
        var probe = y + window.innerHeight * 0.32;
        var current = sections[0] ? sections[0].id : 'top';
        var maxScroll = y >= max - 4;
        for (var i = 0; i < sections.length; i++) {
          var top = sections[i].el.getBoundingClientRect().top + y;
          if (top <= probe) current = sections[i].id;
        }
        if (maxScroll) current = sections[sections.length - 1].id;
        railLinks.forEach(function (a) {
          if (a.getAttribute('data-rail') === current) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    if (backTop) {
      backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }
  })();

  /* ------------------------------------------------------------------
     3. 移动端 Popover 导航
     ------------------------------------------------------------------ */
  (function initNav() {
    var menu = document.getElementById('site-menu');
    var toggle = document.querySelector('.nav-toggle');
    if (!menu || !toggle) return;

    function sync(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    }

    menu.addEventListener('toggle', function (e) {
      sync(e.newState ? e.newState === 'open' : menu.matches(':popover-open'));
    });

    menu.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (!a) return;
      try { if (menu.hidePopover) menu.hidePopover(); } catch (err) {}
      sync(false);
    });

    // 窗口拉宽回桌面时收起浮层
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && menu.matches(':popover-open')) {
        try { menu.hidePopover(); } catch (err) {}
      }
    });
  })();

  /* ------------------------------------------------------------------
     4. 滚动显现
     ------------------------------------------------------------------ */
  (function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    // 同组兄弟依次延迟
    var groups = new Map();
    items.forEach(function (el) {
      var parent = el.parentElement;
      if (!groups.has(parent)) groups.set(parent, 0);
      var i = groups.get(parent);
      el.style.setProperty('--reveal-i', String(Math.min(i, 5)));
      groups.set(parent, i + 1);
    });

    if (!('IntersectionObserver' in window) || reduceMotion) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.classList.add('is-in');
          if (el.hasAttribute('data-tilt-card')) {
            // 显现动画结束后交还 transform 控制权给倾斜交互
            setTimeout(function () {
              el.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, opacity 0.4s';
            }, 1000);
          }
          io.unobserve(el);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });
  })();

  /* ------------------------------------------------------------------
     5. 收录终端演示（六阶段）
     ------------------------------------------------------------------ */
  (function initDemo() {
    var form = document.getElementById('demo-form');
    var input = document.getElementById('demo-url');
    if (!form || !input) return;

    var row = form.querySelector('.demo-row');
    var runBtn = document.getElementById('demo-run');
    var runBtnLabel = runBtn.querySelector('span');
    var phaseEl = document.getElementById('demo-phase');
    var pctEl = document.getElementById('demo-pct');
    var barEl = document.getElementById('demo-bar');
    var barWrap = document.getElementById('demo-progressbar');
    var logEl = document.getElementById('demo-log');
    var resultEl = document.getElementById('demo-result');
    var resultTitle = document.getElementById('demo-result-title');
    var resultSub = resultEl.querySelector('.demo-result-main > span:last-child');
    var stepEls = Array.prototype.slice.call(document.querySelectorAll('[data-demo-step]'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('.demo-chip'));
    var defaultBtnText = runBtnLabel.textContent;

    var runId = 0;
    var running = false;
    var activeTimers = [];

    var PLATFORMS = [
      { key: 'github', label: 'GitHub', hosts: ['github.com', 'www.github.com'] },
      { key: 'gitlab', label: 'GitLab', hosts: ['gitlab.com', 'www.gitlab.com'] },
      { key: 'gitee', label: 'Gitee', hosts: ['gitee.com', 'www.gitee.com'] },
      { key: 'gitcode', label: 'GitCode', hosts: ['gitcode.com', 'www.gitcode.com', 'gitcode.net'] },
      { key: 'bitbucket', label: 'Bitbucket', hosts: ['bitbucket.org', 'www.bitbucket.org'] }
    ];
    var LANGS = ['TypeScript', 'Go', 'Rust', 'Python', 'JavaScript', 'PHP', 'C++'];

    function parseRepo(raw) {
      var text = String(raw || '').trim();
      if (!text) return null;
      if (!/^https?:\/\//i.test(text)) text = 'https://' + text;
      var u;
      try { u = new URL(text); } catch (e) { return null; }
      var host = u.hostname.toLowerCase().replace(/^www\./, '');
      var platform = null;
      for (var i = 0; i < PLATFORMS.length; i++) {
        if (PLATFORMS[i].hosts.indexOf(host) !== -1) { platform = PLATFORMS[i]; break; }
      }
      if (!platform) return null;
      var segs = u.pathname.split('/').filter(Boolean).map(function (s) {
        try { return decodeURIComponent(s); } catch (e) { return s; }
      });
      if (segs.length < 2) return null;
      var owner = segs[0];
      var repo = segs[1].replace(/\.git$/i, '');
      if (!owner || !repo) return null;
      // 去掉常见子页面路径
      return { url: u.origin + '/' + owner + '/' + repo, platform: platform, owner: owner, repo: repo };
    }

    function hash(str) {
      var h = 0;
      for (var i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
      return Math.abs(h);
    }

    function fmtStars(n) {
      return n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n);
    }

    function clearTimers() {
      activeTimers.forEach(function (t) { clearTimeout(t); });
      activeTimers = [];
    }

    function later(fn, ms, id) {
      var t = setTimeout(function () {
        if (id === runId) fn();
      }, ms);
      activeTimers.push(t);
    }

    function syncChipsByValue() {
      var parsed = parseRepo(input.value);
      chips.forEach(function (c) {
        var cp = parseRepo(c.getAttribute('data-repo'));
        var on = !!(parsed && cp && parsed.platform.key === cp.platform.key);
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function addLog(text) {
      var li = document.createElement('li');
      li.textContent = text;
      logEl.appendChild(li);
      // 日志最多保留 8 行，超出移除最早的
      while (logEl.children.length > 8) logEl.removeChild(logEl.firstElementChild);
    }

    function resetSteps() {
      stepEls.forEach(function (el) { el.classList.remove('is-active', 'is-done'); });
    }

    function setProgress(pct) {
      pct = Math.max(0, Math.min(100, Math.round(pct)));
      pctEl.textContent = pct + '%';
      barEl.style.width = pct + '%';
      barWrap.setAttribute('aria-valuenow', String(pct));
    }

    function animatePct(from, to, ms, id) {
      var start = performance.now();
      function tick(now) {
        if (id !== runId) return;
        var t = Math.min(1, (now - start) / ms);
        var eased = 1 - Math.pow(1 - t, 3);
        setProgress(from + (to - from) * eased);
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    function showError(message) {
      running = false;
      runBtn.disabled = false;
      runBtnLabel.textContent = defaultBtnText;
      resetSteps();
      setProgress(0);
      phaseEl.textContent = '地址没认出来';
      logEl.innerHTML = '';
      resultEl.hidden = true;
      addLog('✕ ' + message);
      row.classList.remove('is-shake');
      void row.offsetWidth;
      row.classList.add('is-shake');
      input.focus();
    }

    function runDemo(repo) {
      if (running) { clearTimers(); }
      runId += 1;
      var id = runId;
      running = true;
      runBtn.disabled = true;
      runBtnLabel.textContent = '正在收录…';
      resultEl.hidden = true;
      logEl.innerHTML = '';
      resetSteps();
      setProgress(0);
      barEl.style.width = '0%';

      var seed = hash(repo.owner + '/' + repo.repo);
      var lang = LANGS[seed % LANGS.length];
      var stars = 380 + (seed % 24000);
      var imgCount = 3 + (seed % 5);
      var kw = 5 + (seed % 3);
      var full = repo.owner + '/' + repo.repo;
      var hasZh = seed % 4 !== 0;

      var phases = [
        {
          pct: 5, dur: 480, name: '① 解析地址', logs: [
            '[解析] 收到链接：' + repo.url,
            '[平台] ' + repo.platform.label + ' · 仓库 ' + full
          ]
        },
        {
          pct: 25, dur: 950, name: '② 抓取项目和 README', logs: [
            '[抓取] 读到了项目资料和更新记录（' + repo.platform.label + '）',
            hasZh ? '[文档] 仓库里有中文 README，直接用中文' : '[文档] 没找到中文 README，保留原文'
          ]
        },
        {
          pct: 55, dur: 720, name: '③ 生成排版好的正文', logs: [
            '[存档] README 原文已经存好',
            '[正文] 标题、表格、代码块都排版好了'
          ]
        },
        {
          pct: 78, dur: 950, name: '④ 下载正文图片', logs: [
            '[图片] 正文里有 ' + (imgCount + 1) + ' 张图，徽标自动跳过',
            '[媒体] ' + imgCount + ' 张图已下载到媒体库'
          ]
        },
        {
          pct: 95, dur: 820, name: '⑤ 生成摘要和 SEO', logs: [
            '[摘要] 中文摘要和 SEO 标题、描述、关键词写好了',
            '[SEO] 关键词 ' + kw + ' 个已填好'
          ]
        },
        {
          pct: 100, dur: 480, name: '⑥ 存成草稿', logs: [
            '[草稿] ' + full + ' 已存成草稿，检查一下就能发布'
          ]
        }
      ];

      var elapsed = 0;
      var prevPct = 0;

      phases.forEach(function (ph, i) {
        var at = elapsed;
        later(function () {
          phaseEl.textContent = ph.name;
          stepEls.forEach(function (el) {
            var s = Number(el.getAttribute('data-demo-step'));
            el.classList.toggle('is-done', s < i);
            el.classList.toggle('is-active', s === i);
          });
          if (reduceMotion) setProgress(ph.pct);
          else animatePct(prevPct, ph.pct, ph.dur * 0.9, id);
          prevPct = ph.pct;
          ph.logs.forEach(function (line, k) {
            later(function () { addLog(line); }, k * 170, id);
          });
        }, at, id);
        elapsed += ph.dur;
      });

      later(function () {
        stepEls.forEach(function (el) { el.classList.remove('is-active'); el.classList.add('is-done'); });
        setProgress(100);
        phaseEl.textContent = '收录完成，已存为草稿';
        resultTitle.textContent = full;
        resultSub.textContent = '资料、README、' + imgCount + ' 张图片和 SEO 都处理好了，去后台看一眼再发布';
        resultEl.hidden = false;
        running = false;
        runBtn.disabled = false;
        runBtnLabel.textContent = defaultBtnText;
      }, elapsed, id);
    }

    function submit() {
      var repo = parseRepo(input.value);
      if (!repo) {
        showError('这不像一个仓库地址，粘贴类似 https://github.com/owner/repo 的链接');
        return;
      }
      input.value = repo.url;
      syncChipsByValue();
      runDemo(repo);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      submit();
    });

    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', 'false');
      chip.addEventListener('click', function () {
        input.value = chip.getAttribute('data-repo');
        syncChipsByValue();
        submit();
      });
    });

    var inputTimer = null;
    input.addEventListener('input', function () {
      syncChipsByValue();
      clearTimeout(inputTimer);
      inputTimer = setTimeout(syncChipsByValue, 120);
    });

    syncChipsByValue();

    // 首屏主按钮：跳到演示区并跑一遍
    var jump = document.querySelector('[data-jump-demo]');
    if (jump) {
      jump.addEventListener('click', function (e) {
        e.preventDefault();
        var demo = document.getElementById('demo');
        if (!demo) return;
        demo.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        setTimeout(function () {
          if (!running) submit();
          try { input.focus({ preventScroll: true }); } catch (err) { input.focus(); }
        }, reduceMotion ? 0 : 520);
      });
    }
  })();

  /* ------------------------------------------------------------------
     6. 六步流水线切换
     ------------------------------------------------------------------ */
  (function initPipeline() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.pipe-step'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('.pipe-panel'));
    if (!tabs.length) return;

    function activate(index, focus) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.setAttribute('tabindex', on ? '0' : '-1');
        if (on && focus) tab.focus();
      });
      panels.forEach(function (panel, i) {
        var on = i === index;
        panel.classList.toggle('is-active', on);
        panel.hidden = !on;
      });
      document.dispatchEvent(new CustomEvent('aor:pipe', { detail: { index: index } }));
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(i, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        switch (e.key) {
          case 'ArrowDown':
          case 'ArrowRight': next = (i + 1) % tabs.length; break;
          case 'ArrowUp':
          case 'ArrowLeft': next = (i - 1 + tabs.length) % tabs.length; break;
          case 'Home': next = 0; break;
          case 'End': next = tabs.length - 1; break;
          default: return;
        }
        e.preventDefault();
        activate(next, true);
      });
    });
  })();

  /* ------------------------------------------------------------------
     7. 前台预览：24 套配色切换
     ------------------------------------------------------------------ */
  (function initPalette() {
    var grid = document.getElementById('palette-grid');
    var mock = document.getElementById('front-mock');
    var nameEl = document.querySelector('[data-palette-name]');
    if (!grid || !mock) return;
    var scope = document.querySelector('.section-front') || mock;

    var PALETTES = [
      { n: '暮山凝紫', a: [92, 92, 255], b: [92, 92, 255] },
      { n: '晴蓝遥光', a: [83, 174, 245], b: [249, 141, 40] },
      { n: '霁青琥珀', a: [99, 187, 208], b: [254, 186, 7] },
      { n: '桃夭玄青', a: [246, 190, 203], b: [61, 59, 79] },
      { n: '晨曦潮水', a: [234, 137, 88], b: [41, 131, 187] },
      { n: '荷青芋紫', a: [91, 195, 180], b: [148, 127, 217] },
      { n: '桃夭云棠', a: [242, 137, 154], b: [249, 209, 158] },
      { n: '品蓝宫殿绿', a: [42, 116, 176], b: [32, 134, 77] },
      { n: '暮笺烟紫', a: [242, 201, 183], b: [180, 160, 219] },
      { n: '无心绿鹤顶红', a: [191, 209, 178], b: [188, 56, 35] },
      { n: '青碧沧柔', a: [48, 177, 188], b: [96, 212, 191] },
      { n: '橙晞浅驼', a: [246, 189, 172], b: [240, 138, 40] },
      { n: '葭灰暮山紫', a: [211, 212, 211], b: [97, 95, 116] },
      { n: '法蓝嫩鹅黄', a: [48, 174, 207], b: [242, 200, 103] },
      { n: '花青驿刚', a: [14, 50, 101], b: [245, 176, 135] },
      { n: '浅赭涵青', a: [246, 216, 184], b: [105, 123, 145] },
      { n: '烟灰紫葯', a: [212, 198, 202], b: [122, 102, 153] },
      { n: '春汀青遥', a: [176, 206, 135], b: [156, 188, 207] },
      { n: '紫霞云笺', a: [154, 151, 224], b: [253, 241, 217] },
      { n: '青圭深海', a: [144, 140, 92], b: [26, 60, 52] },
      { n: '井天蓝浅肉粉', a: [195, 215, 223], b: [238, 222, 204] },
      { n: '蛋壳黄木槿紫', a: [248, 245, 135], b: [163, 129, 186] },
      { n: '嫩黄晴芽', a: [227, 248, 122], b: [194, 233, 140] },
      { n: '朱缥东方亮', a: [233, 71, 33], b: [245, 251, 254] }
    ];

    var INK = '#101311';
    var PAPER = '#F1F2EE';
    var L_INK = 0.006;
    var L_PAPER = 0.878;

    function channel(c) {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }
    function luminance(rgb) {
      return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
    }
    function inkOn(rgb) {
      var L = luminance(rgb);
      var onInk = (L + 0.05) / (L_INK + 0.05);
      var onPaper = (L_PAPER + 0.05) / (L + 0.05);
      return onInk >= onPaper ? INK : PAPER;
    }
    function mix(x, y, t) {
      return [
        Math.round(x[0] + (y[0] - x[0]) * t),
        Math.round(x[1] + (y[1] - x[1]) * t),
        Math.round(x[2] + (y[2] - x[2]) * t)
      ];
    }
    function css(rgb) { return 'rgb(' + rgb[0] + ', ' + rgb[1] + ', ' + rgb[2] + ')'; }

    var buttons = [];
    var selectedIndex = 0;

    function apply(p, index, isPreview) {
      var a = p.a;
      var b = p.b;
      var c = mix(a, b, 0.5);
      var cLight = mix(c, [250, 251, 248], 0.18);
      var tint = mix(a, [250, 251, 248], 0.86);

      scope.style.setProperty('--pv-a', css(a));
      scope.style.setProperty('--pv-b', css(b));
      scope.style.setProperty('--pv-c', css(cLight));
      scope.style.setProperty('--pv-a-ink', inkOn(a));
      scope.style.setProperty('--pv-b-ink', inkOn(b));
      scope.style.setProperty('--pv-c-ink', inkOn(cLight));
      scope.style.setProperty('--pv-a-tint', css(tint));
      mock.setAttribute('data-palette', p.n);
      if (!isPreview) selectedIndex = index;

      if (nameEl) nameEl.textContent = p.n;
      buttons.forEach(function (btn, i) {
        var on = i === index;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    PALETTES.forEach(function (p, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch';
      btn.title = p.n;
      btn.setAttribute('aria-label', '切换到配色：' + p.n);
      btn.setAttribute('aria-pressed', 'false');
      var dot = document.createElement('span');
      dot.className = 'swatch-dot';
      var left = document.createElement('i');
      left.style.background = css(p.a);
      var right = document.createElement('i');
      right.style.background = css(p.b);
      dot.appendChild(left);
      dot.appendChild(right);
      btn.appendChild(dot);
      btn.addEventListener('click', function () { previewIndex = -1; apply(p, i); });
      grid.appendChild(btn);
      buttons.push(btn);
    });

    // 悬停 / 聚焦先预览，移开或取消聚焦就回到已选中的那套
    var previewIndex = -1;
    function previewAt(target) {
      var btn = target && target.closest ? target.closest('.swatch') : null;
      if (!btn) return;
      var idx = buttons.indexOf(btn);
      if (idx < 0 || idx === previewIndex) return;
      previewIndex = idx;
      apply(PALETTES[idx], idx, true);
    }
    function restore() {
      if (previewIndex === -1) return;
      previewIndex = -1;
      apply(PALETTES[selectedIndex], selectedIndex);
    }
    if (!reduceMotion) {
      grid.addEventListener('pointerover', function (e) { previewAt(e.target); });
      grid.addEventListener('pointerleave', restore);
      grid.addEventListener('focusin', function (e) { previewAt(e.target); });
      grid.addEventListener('focusout', function (e) {
        if (!e.relatedTarget || !grid.contains(e.relatedTarget)) restore();
      });
    }

    apply(PALETTES[0], 0);
  })();

  /* ==================================================================
     8. 动效与强交互层
        （滚动视差 / 滚动驱动长廊 / 标语带随滚动加减速 / 光标 / 磁吸 /
          倾斜 / 准星 / 数字滚动 / 流程自动轮播 / 收尾字标横移）
       所有指针类交互只在精确指针设备 + 未开启减弱动效时运行。
     ================================================================== */
  var finePointer = false;
  try { finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(any-pointer: coarse)').matches; } catch (e) {}

  /* 8.1 数字滚动 */
  (function initCounters() {
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-count-to]'));
    if (!els.length || reduceMotion || !('IntersectionObserver' in window)) return;
    function run(el) {
      var target = parseInt(el.getAttribute('data-count-to'), 10) || 0;
      var start = performance.now();
      var dur = 950;
      el.textContent = '0';
      function tick(now) {
        var t = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* 8.2 跟随光标：外环延迟跟随，悬停可交互元素放大，深浅底色自动反色 */
  (function initCursor() {
    var ring = document.querySelector('.cursor-ring');
    var dot = document.querySelector('.cursor-dot');
    if (!ring || !dot || !finePointer || reduceMotion) return;
    root.classList.add('has-cursor');

    var tx = -100, ty = -100, rx = -100, ry = -100, visible = false, raf = null;
    var hoverSel = 'a, button, summary, .swatch, .feat, .corr-card, .pipe-step, input';
    var lightSel = '.section-pipeline, .section-front, .section-install, .final-cta, .kinetic-band';

    function loop() {
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;
      if (Math.abs(tx - rx) < 0.2 && Math.abs(ty - ry) < 0.2) {
        rx = tx; ry = ty;
        ring.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)';
        raf = null;
        return;
      }
      ring.style.transform = 'translate3d(' + rx.toFixed(2) + 'px,' + ry.toFixed(2) + 'px,0)';
      raf = requestAnimationFrame(loop);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }

    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      tx = e.clientX; ty = e.clientY;
      if (!visible) {
        visible = true; rx = tx; ry = ty;
        ring.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)';
        ring.classList.add('is-visible');
        dot.classList.add('is-visible');
      }
      dot.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)';
      var t = e.target;
      var interactive = t && t.closest ? t.closest(hoverSel) : null;
      ring.classList.toggle('is-hover', !!interactive);
      var inCorridor = !!(t && t.closest && t.closest('.corridor'));
      var onLight = !!(t && t.closest && t.closest(lightSel)) && !inCorridor;
      ring.classList.toggle('on-light', onLight);
      dot.classList.toggle('on-light', onLight);
      kick();
    }, { passive: true });

    function hide() {
      visible = false;
      ring.classList.remove('is-visible');
      dot.classList.remove('is-visible');
    }
    document.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
  })();

  /* 8.3 磁吸按钮 */
  (function initMagnetic() {
    if (!finePointer || reduceMotion) return;
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-magnetic]'));
    var STRENGTH = 0.28, MAX = 7;
    els.forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = el.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2);
        var dy = e.clientY - (r.top + r.height / 2);
        var mx = Math.max(-MAX, Math.min(MAX, dx * STRENGTH));
        var my = Math.max(-MAX, Math.min(MAX, dy * STRENGTH));
        el.style.setProperty('--mag-x', mx.toFixed(1) + 'px');
        el.style.setProperty('--mag-y', my.toFixed(1) + 'px');
      });
      el.addEventListener('pointerleave', function () {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      });
    });
  })();

  /* 8.4 3D 倾斜：终端跟随首屏鼠标，前台 mock 跟随左栏鼠标 */
  (function initTilt() {
    if (!finePointer || reduceMotion) return;
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-tilt]'));
    els.forEach(function (el) {
      var scope = document.querySelector(el.getAttribute('data-tilt-scope')) || el.parentElement;
      if (!scope) return;
      var max = parseFloat(el.getAttribute('data-tilt-max')) || 3;
      var cx = 0, cy = 0, tx = 0, ty = 0, raf = null, active = false;
      function loop() {
        cx += (tx - cx) * 0.12;
        cy += (ty - cy) * 0.12;
        el.style.setProperty('--tilt-x', cx.toFixed(3));
        el.style.setProperty('--tilt-y', cy.toFixed(3));
        if (active || Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
          raf = requestAnimationFrame(loop);
        } else {
          el.style.setProperty('--tilt-x', '0');
          el.style.setProperty('--tilt-y', '0');
          raf = null;
        }
      }
      function kick() { if (!raf) raf = requestAnimationFrame(loop); }
      scope.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = scope.getBoundingClientRect();
        var nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        var ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        nx = Math.max(-1, Math.min(1, nx));
        ny = Math.max(-1, Math.min(1, ny));
        active = true; tx = nx * max; ty = ny * max;
        kick();
      });
      scope.addEventListener('pointerleave', function () { active = false; tx = 0; ty = 0; kick(); });
    });
  })();

  /* 8.5 首屏滚动视差 + 标题高亮块跟随鼠标 */
  (function initHeroParallax() {
    var hero = document.getElementById('hero');
    if (!hero) return;
    var mark = hero.querySelector('.hero-title mark');
    var ticking = false;

    function update() {
      ticking = false;
      var h = hero.offsetHeight || 1;
      var p = Math.max(0, Math.min(1, (window.scrollY || 0) / h));
      hero.style.setProperty('--hero-p', p.toFixed(4));
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    if (!finePointer || reduceMotion || !mark) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, inside = false;
    function loop() {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      mark.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px,0) rotate(' + (-2 + cx * 0.32).toFixed(2) + 'deg)';
      if (inside || Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
        raf = requestAnimationFrame(loop);
      } else { raf = null; }
    }
    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 10;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 8;
      inside = true;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener('pointerleave', function () {
      inside = false; tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    });
  })();

  /* 8.6 标语带：平时匀速走，滚动时加速、反向或减速，滚得越快变化越明显 */
  (function initMarquee() {
    var band = document.getElementById('kinetic');
    if (!band || reduceMotion) return;
    var tracks = Array.prototype.slice.call(band.querySelectorAll('[data-marquee]'));
    if (!tracks.length) return;
    band.classList.add('js-marquee');

    var offA = 0, offB = 0, lastT = performance.now(), lastScroll = window.scrollY || 0;
    var inView = false, raf = null;

    function frame(now) {
      var dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      var sy = window.scrollY || 0;
      var ds = sy - lastScroll;
      lastScroll = sy;

      offA += dt * 72 + ds * 0.6;
      offB += -dt * 48 + ds * 1.15;

      tracks.forEach(function (tr) {
        var loop = (tr.scrollWidth / 2) || 1;
        var off = tr.getAttribute('data-marquee') === 'a' ? offA : offB;
        var x = ((off % loop) + loop) % loop;
        tr.style.transform = 'translate3d(' + (-x).toFixed(2) + 'px,0,0)';
      });
      raf = inView ? requestAnimationFrame(frame) : null;
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView && !raf) {
          lastT = performance.now();
          lastScroll = window.scrollY || 0;
          raf = requestAnimationFrame(frame);
        }
      }, { rootMargin: '12% 0px' });
      io.observe(band);
    } else {
      inView = true;
      raf = requestAnimationFrame(frame);
    }
  })();

  /* 8.7 Bento：光标准星 + 卡片跟随倾斜 */
  (function initBento() {
    var bento = document.getElementById('bento');
    var reticle = bento ? bento.querySelector('.bento-reticle') : null;
    if (!bento || !reticle || !finePointer || reduceMotion) return;
    var cards = Array.prototype.slice.call(bento.querySelectorAll('[data-tilt-card]'));
    var rx = 0, ry = 0, tx = 0, ty = 0, over = false, raf = null;

    function loop() {
      rx += (tx - rx) * 0.24;
      ry += (ty - ry) * 0.24;
      reticle.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
      if (over || Math.abs(tx - rx) > 0.2 || Math.abs(ty - ry) > 0.2) {
        raf = requestAnimationFrame(loop);
      } else { raf = null; }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }

    bento.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var br = bento.getBoundingClientRect();
      tx = e.clientX - br.left;
      ty = e.clientY - br.top;
      if (!over) { rx = tx; ry = ty; }
      over = true;
      reticle.classList.add('is-on');
      var card = e.target.closest ? e.target.closest('.feat') : null;
      reticle.classList.toggle('is-pick', !!card);
      cards.forEach(function (c) {
        if (c === card) {
          var cr = c.getBoundingClientRect();
          var nx = (e.clientX - (cr.left + cr.width / 2)) / (cr.width / 2);
          var ny = (e.clientY - (cr.top + cr.height / 2)) / (cr.height / 2);
          nx = Math.max(-1, Math.min(1, nx));
          ny = Math.max(-1, Math.min(1, ny));
          c.style.transform = 'perspective(1000px) rotateX(' + (-ny * 2.4).toFixed(2) + 'deg) rotateY(' + (nx * 2.8).toFixed(2) + 'deg) translateY(-4px)';
        } else if (c.style.transform) {
          c.style.transform = '';
        }
      });
      kick();
    });

    bento.addEventListener('pointerleave', function () {
      over = false;
      reticle.classList.remove('is-on', 'is-pick');
      cards.forEach(function (c) { c.style.transform = ''; });
      kick();
    });
  })();

  /* 8.8 滚动穿越项目长廊：滚动进度驱动横向位移、计数、进度条与卡片景深 */
  (function initCorridor() {
    var corridor = document.getElementById('corridor');
    if (!corridor) return;
    var sticky = corridor.querySelector('.corridor-sticky');
    var view = corridor.querySelector('[data-corr-view]');
    var track = corridor.querySelector('[data-corr-track]');
    var cards = Array.prototype.slice.call(corridor.querySelectorAll('[data-corr-card]'));
    var nowEl = corridor.querySelector('[data-corr-now]');
    var hintEl = corridor.querySelector('[data-corr-hint]');
    var mqMobile = window.matchMedia('(max-width: 960px)');
    var lastIdx = -1, ticking = false;

    function pad2(n) { return n < 10 ? '0' + n : String(n); }
    function isStatic() { return mqMobile.matches || reduceMotion; }

    function setState(p) {
      p = Math.max(0, Math.min(1, p));
      sticky.style.setProperty('--corr-p', p.toFixed(4));
      if (hintEl) hintEl.textContent = p >= 0.985 ? '看完了，继续往下' : '继续往下滚';
      var idx = Math.min(cards.length - 1, Math.max(0, Math.round(p * (cards.length - 1))));
      if (idx !== lastIdx) {
        lastIdx = idx;
        if (nowEl) nowEl.textContent = pad2(idx + 1);
      }
    }

    function updateDesktop() {
      ticking = false;
      if (isStatic() || !track) return;
      var rect = corridor.getBoundingClientRect();
      var range = corridor.offsetHeight - window.innerHeight;
      if (range <= 0) { setState(0); return; }
      var p = Math.max(0, Math.min(1, -rect.top / range));
      setState(p);

      var maxShift = Math.max(0, track.scrollWidth - window.innerWidth);
      track.style.transform = 'translate3d(' + (-p * maxShift).toFixed(1) + 'px,0,0)';

      var vw = window.innerWidth;
      cards.forEach(function (card) {
        var r = card.getBoundingClientRect();
        var center = r.left + r.width / 2;
        var d = Math.max(-1.2, Math.min(1.2, (center - vw / 2) / (vw * 0.62)));
        var ad = Math.abs(d);
        card.style.transform = 'translate3d(0,' + (ad * 16).toFixed(1) + 'px,0) scale(' + (1 - ad * 0.055).toFixed(4) + ')';
        var b = card.querySelector('.corr-cover b');
        if (b) b.style.transform = 'translate3d(' + (-d * 18).toFixed(1) + 'px,0,0)';
      });
    }

    function updateMobile() {
      if (!view) return;
      var max = Math.max(1, view.scrollWidth - view.clientWidth);
      setState(view.scrollLeft / max);
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateDesktop);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', function () { lastIdx = -1; requestUpdate(); });
    if (mqMobile.addEventListener) {
      mqMobile.addEventListener('change', function () { lastIdx = -1; requestUpdate(); });
    }
    if (view) {
      view.addEventListener('scroll', function () {
        if (isStatic()) updateMobile();
      }, { passive: true });
    }
    updateDesktop();
  })();

  /* 8.9 收尾巨型字标随滚动横移 */
  (function initFinalMark() {
    var mark = document.getElementById('final-mark');
    var sec = document.getElementById('final');
    if (!mark || !sec) return;
    var ticking = false;
    function update() {
      ticking = false;
      if (reduceMotion) { mark.style.setProperty('--mark-x', '0.5'); return; }
      var r = sec.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      var p = (vh - r.top) / (vh + r.height);
      mark.style.setProperty('--mark-x', Math.max(0, Math.min(1, p)).toFixed(4));
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

  /* 8.10 六步流程自动轮播：步骤底部细线走进度，鼠标移入或手动点选即停 */
  (function initPipeAutoplay() {
    var layout = document.querySelector('.pipe-layout');
    var steps = Array.prototype.slice.call(document.querySelectorAll('.pipe-step'));
    if (!layout || !steps.length || reduceMotion) return;

    var DURATION = 6500;
    var current = 0, pinned = false, paused = false, inView = false, elapsed = 0;
    var last = performance.now(), raf = null;

    document.addEventListener('aor:pipe', function (e) {
      if (e.detail && typeof e.detail.index === 'number') {
        current = e.detail.index;
        elapsed = 0;
      }
    });

    layout.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('.pipe-step')) pinned = true;
    });
    // 真实用户点击（鼠标 / 键盘 / 读屏）后固定，不再自动轮播；
    // 自动轮播自己触发的 step.click() 不可信，不会误停。
    layout.addEventListener('click', function (e) {
      if (e.isTrusted && e.target.closest && e.target.closest('.pipe-step')) pinned = true;
    }, true);
    layout.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('.pipe-step')) pinned = true;
    });
    layout.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'touch') paused = true;
    });
    layout.addEventListener('pointerleave', function () {
      paused = false;
      last = performance.now();
    });
    layout.addEventListener('focusin', function () { paused = true; });
    layout.addEventListener('focusout', function () {
      paused = false;
      last = performance.now();
    });

    function frame(now) {
      var dt = Math.min(100, Math.max(0, now - last));
      last = now;
      if (inView && !paused && !pinned) {
        elapsed += dt;
        if (elapsed >= DURATION) {
          elapsed = 0;
          var next = (current + 1) % steps.length;
          steps[next].click();
        }
      }
      steps.forEach(function (s, i) {
        s.style.setProperty('--pipe-t', i === current ? Math.max(0, Math.min(1, elapsed / DURATION)).toFixed(4) : '0');
      });
      raf = inView ? requestAnimationFrame(frame) : null;
      if (!inView) last = now;
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        last = performance.now();
        if (inView && !raf) raf = requestAnimationFrame(frame);
      }, { threshold: 0.25 }).observe(layout);
    }
  })();

  /* 8.11 GitHub 下载：仓库尚未开放，所有下载按钮统一弹底部提示 */
  (function initDownload() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-download-github]'));
    var toast = document.getElementById('toast');
    if (!triggers.length || !toast) return;
    var textEl = toast.querySelector('.toast-text');
    var timer = null;

    function showToast(msg) {
      if (textEl) textEl.textContent = msg;
      toast.classList.add('is-on');
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove('is-on'); timer = null; }, 3200);
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        showToast('GitHub 仓库正在准备中，正式开放下载后会放在这里。');
        btn.classList.remove('is-bump');
        void btn.offsetWidth;
        btn.classList.add('is-bump');
      });
    });
  })();
})();