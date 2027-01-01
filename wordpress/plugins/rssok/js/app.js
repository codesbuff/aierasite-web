(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var finePointer = false;
  try {
    finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(any-pointer: coarse)').matches;
  } catch (e) {}

  root.classList.add('js');

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ==================================================================
     1. 文档元信息：页面内不写死域名。静态 head 用站内相对路径，
        运行时按当前访问域名补全 canonical / og:url / og:image / twitter:image / JSON-LD
     ================================================================== */
  (function initMeta() {
    var canonical = document.getElementById('canonical-link');
    var ogUrl = document.getElementById('og-url');
    try {
      var http = /^https?:$/.test(window.location.protocol);
      var origin = http ? window.location.origin : '';
      var pageUrl = http ? origin + window.location.pathname : window.location.pathname;
      if (canonical) canonical.setAttribute('href', pageUrl);
      if (ogUrl) ogUrl.setAttribute('content', pageUrl);

      if (http) {
        var abs = function (u) {
          return typeof u === 'string' && u.charAt(0) === '/' && u.charAt(1) !== '/' ? origin + u : u;
        };
        Array.prototype.forEach.call(document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]'), function (m) {
          m.setAttribute('content', abs(m.getAttribute('content')));
        });
        var ld = document.querySelector('script[type="application/ld+json"]');
        if (ld && ld.textContent) {
          try {
            var walk = function (v) {
              if (Array.isArray(v)) {
                for (var i = 0; i < v.length; i++) v[i] = walk(v[i]);
                return v;
              }
              if (v && typeof v === 'object') {
                for (var k in v) {
                  if (Object.prototype.hasOwnProperty.call(v, k)) v[k] = walk(v[k]);
                }
                return v;
              }
              return abs(v);
            };
            ld.textContent = JSON.stringify(walk(JSON.parse(ld.textContent)));
          } catch (e) {}
        }
      }
    } catch (e) {}

    Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  })();

  /* ==================================================================
     2. 移动端菜单（Popover）：同步 aria-expanded，点链接后自动收起
     ================================================================== */
  (function initNav() {
    var toggle = document.querySelector('.nav-toggle');
    var menu = document.getElementById('site-menu');
    if (!toggle || !menu) return;

    function sync() {
      var open = false;
      try { open = menu.matches(':popover-open'); } catch (e) {}
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    menu.addEventListener('toggle', sync);
    ['beforetoggle'].forEach(function (evt) {
      menu.addEventListener(evt, function () { setTimeout(sync, 0); });
    });

    Array.prototype.forEach.call(menu.querySelectorAll('[data-nav-link]'), function (link) {
      link.addEventListener('click', function () {
        try { menu.hidePopover(); } catch (e) {}
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 880) {
        try { menu.hidePopover(); } catch (e) {}
      }
    });
    sync();

    // 桌面导航高亮胶囊：在链接间弹性滑走，跟随悬停 / 键盘聚焦
    var nav = document.querySelector('.site-nav');
    var pill = document.createElement('span');
    if (nav) {
      pill.className = 'nav-pill';
      pill.setAttribute('aria-hidden', 'true');
      nav.appendChild(pill);
    }
    var pillLink = null;
    var navLinks = Array.prototype.slice.call(menu.querySelectorAll('a[data-nav-link]:not(.nav-home)'));
    function placePill(link) {
      var nr = nav.getBoundingClientRect();
      var lr = link.getBoundingClientRect();
      pill.style.setProperty('--pill-x', (lr.left - nr.left).toFixed(1) + 'px');
      pill.style.setProperty('--pill-y', (lr.top - nr.top).toFixed(1) + 'px');
      pill.style.width = lr.width.toFixed(1) + 'px';
      pill.style.height = lr.height.toFixed(1) + 'px';
    }
    function movePill(link) {
      if (!nav || window.innerWidth <= 880) return;
      if (!link) {
        nav.classList.remove('has-pill');
        pillLink = null;
        return;
      }
      if (link === pillLink) return;
      var showing = nav.classList.contains('has-pill');
      pillLink = link;
      if (!showing) {
        // 首次出现：先定位再淡入，不从左上角滑过来
        pill.style.transition = 'none';
        placePill(link);
        void pill.offsetWidth;
        pill.style.transition = '';
        nav.classList.add('has-pill');
      } else {
        placePill(link);
      }
    }
    if (nav) {
      navLinks.forEach(function (a) {
        a.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') movePill(a); });
        a.addEventListener('focus', function () { movePill(a); });
      });
      Array.prototype.forEach.call(menu.querySelectorAll('.menu-home, .menu-cta'), function (el) {
        el.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') movePill(null); });
      });
      menu.addEventListener('pointerleave', function () { movePill(null); });
      menu.addEventListener('focusout', function (e) {
        if (!menu.contains(e.relatedTarget)) movePill(null);
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth <= 880) {
          nav.classList.remove('has-pill');
          pillLink = null;
        } else if (pillLink) {
          var keep = pillLink;
          pillLink = null;
          movePill(keep);
        }
      });
    }
  })();

  /* ==================================================================
     3. 滚动：进度条、顶栏状态、章节轨、回到顶部、深色区域反色
     ================================================================== */
  var getDarkState = function () { return false; };

  (function initScrollUI() {
    var header = document.querySelector('.site-header');
    var rail = document.querySelector('[data-section-rail]');
    var railLinks = Array.prototype.slice.call(document.querySelectorAll('.rail-link'));
    var railMap = {};
    railLinks.forEach(function (a) { railMap[a.getAttribute('data-rail')] = a; });
    var backTop = document.querySelector('.back-top');
    var finalSec = document.getElementById('final');
    var rawSections = [
      { key: 'top', el: document.getElementById('hero') },
      { key: 'steps', el: document.getElementById('steps') },
      { key: 'front', el: document.getElementById('front') },
      { key: 'install', el: document.getElementById('install') }
    ].filter(function (s) { return !!s.el; });

    var lastKey = '';
    var ticking = false;

    function update() {
      ticking = false;
      var vh = window.innerHeight || 1;
      var docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      var maxScroll = Math.max(1, docH - vh);
      var sy = window.scrollY || 0;
      var overall = clamp(sy / maxScroll, 0, 1);
      root.style.setProperty('--scroll-progress', overall.toFixed(4));
      if (header) header.classList.toggle('is-scrolled', sy > 8);

      var line = sy + vh * 0.42;
      var activeKey = rawSections[0].key;
      rawSections.forEach(function (s) {
        var top = s.el.getBoundingClientRect().top + sy;
        if (line >= top) activeKey = s.key;
      });
      if (activeKey !== lastKey) {
        lastKey = activeKey;
        railLinks.forEach(function (a) {
          var on = a.getAttribute('data-rail') === activeKey;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      }
      if (rail) {
        rail.style.setProperty('--rail-p', overall.toFixed(4));
        // 章节轨长度只到「安装」结束，进度按可见比例收敛
        var firstH = rawSections[0].el.getBoundingClientRect().top + sy;
        var lastEl = rawSections[rawSections.length - 1].el;
        var endY = lastEl.getBoundingClientRect().top + sy + lastEl.offsetHeight;
        var localP = clamp((sy + vh * 0.42 - firstH) / Math.max(1, endY - firstH), 0, 1);
        rail.style.setProperty('--rail-p', localP.toFixed(4));
      }

      var finalTop = finalSec ? finalSec.getBoundingClientRect().top + sy : Infinity;
      var isDark = activeKey === 'front' || (sy + vh * 0.5 >= finalTop);
      if (header) header.classList.toggle('on-dark', isDark);
      if (rail) rail.classList.toggle('is-dark', isDark);
      if (backTop) {
        backTop.classList.toggle('is-visible', sy > vh * 0.75);
        backTop.classList.toggle('on-dark', isDark);
        backTop.style.setProperty('--bt-p', overall.toFixed(4));
      }
      getDarkState = function () { return isDark; };
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    if (backTop) {
      backTop.addEventListener('click', function () {
        try { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); }
        catch (e) { window.scrollTo(0, 0); }
      });
    }
    update();
  })();

  /* ==================================================================
     4. 入场显形（IntersectionObserver + 同组错峰）
     ================================================================== */
  (function initReveal() {
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (!els.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    // 同父元素内依次错峰
    var parentMap = new Map();
    els.forEach(function (el) {
      var p = el.parentElement;
      var n = parentMap.get(p) || 0;
      el.style.setProperty('--reveal-d', String(Math.min(n, 5)));
      parentMap.set(p, n + 1);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ==================================================================
     5. 首屏：预览数据 + 分类切换 + 加载更多 + 昼夜切换 + 视差
     ================================================================== */
  var PALETTE = ['#60a5fa', '#f14d42', '#34c17a', '#f59e0b', '#a78bfa', '#06b6d4', '#ec4899', '#84cc16'];

  var DEMO = {
    tech: {
      title: '技术',
      feeds: [
        { n: '雾起时', c: 0, d: '12-25', a: [
          '把博客从 WordPress 搬到静态生成器之后|12-25', '我为什么又开始写周刊了|12-21', '自托管服务的备份清单|12-16',
          '用 RSS 重新组织每天的阅读|12-11', '一台旧笔记本当家庭服务器|12-04', '给博客加上全文搜索的三种办法|11-28',
          '从托管平台迁回 VPS 的全过程|11-19', '我的终端配置，三年没大改|11-09', '用 SQLite 记下每一次部署|10-30', '独立博客第十年：还在写|10-18'
        ] },
        { n: 'Another Dayu', c: 1, d: '12-24', a: [
          '用脚本把相册整理进博客|12-24', '读完《数据可视化之美》|12-20', '给博客做了一次性能体检|12-15',
          '谈谈 RSS 阅读器的复兴|12-09', '自建评论系统的第 30 天|12-02', '那些年我用过的笔记软件|11-25',
          '用 Makefile 管理个人项目|11-15', '把常看的播客也接进 RSS|11-06', '一次 DNS 故障复盘|10-27', '聊聊暗色模式的设计细节|10-15'
        ] },
        { n: '神经蛙', c: 2, d: '12-23', a: [
          '我如何用 RSS 追踪台风路径|12-23', '一个想法：给博客做年度报告|12-18', '轻量级 CMS 对比手记|12-13',
          '把手机上的阅读迁移回电脑|12-06', 'VPS 内存不够用之后|11-30', '我的手机折腾记录|11-21',
          '在飞机上写代码的一周|11-12', '用 Git 管理生活文档|11-03', '数据经纪人：你从没听说过的生意|10-24', '旧硬盘里的 2008 年|10-12'
        ] },
        { n: '隐云', c: 3, d: '12-22', a: [
          '给家里的 NAS 换了两块新盘|12-22', '远程办公第三年|12-17', '关于时间管理的复盘|12-10',
          'RSS 协议简史|12-05', '我在用的 12 个命令行工具|11-27', '记一次博客被刷流量的处理|11-18',
          '用小主机跑 Home Assistant|11-08', '从印象笔记到纯文本|10-29', '为什么我关掉了所有推送|10-19', '书单：今年读完的十本技术书|10-08'
        ] },
        { n: '后小沟', c: 4, d: '12-19', a: [
          '再谈博客的长期主义|12-19', '一个人维护三个站点的日常|12-14', '我理解的数字花园|12-08',
          '博客 SEO 的几件小事|11-29', '从零写一个 RSS 解析器|11-20', '用 CDN 省下流量费|11-11',
          '关于密码管理器的选择|11-01', '家里的网络拓扑|10-22', '用旧手机做个信息看板|10-10', '写在博客八周年|09-28'
        ] },
        { n: '木木的笔记', c: 5, d: '12-18', a: [
          '前端新人的避坑笔记|12-18', '我用过的六款 RSS 阅读器|12-12', '把收藏夹公开之后|12-07',
          '静态站点评论方案横评|11-26', '关于独立开发的一点体会|11-17', '让博客支持 MCP 的第一个周末|11-07',
          '把文章导出成电子书|10-28', '我用 Docker 做的个人服务|10-17', '小工具：RSS 订阅源检测|10-06', '写给一年后的自己|09-25'
        ] }
      ]
    },
    photo: {
      title: '摄影',
      feeds: [
        { n: '林徽博客', c: 6, d: '12-25', a: [
          '初冬的银杏大道|12-25', '用 35mm 拍了一整个秋天|12-19', '夜景人像的光比控制|12-14',
          '一张照片的后期思路|12-08', '城市扫街三十天|12-01', '关于构图的三个习惯|11-23',
          '我常用的三支定焦|11-13', '雨天的快门速度|11-04', '胶片冲扫店怎么选|10-25', '年度九张|10-13'
        ] },
        { n: '慢门笔记', c: 7, d: '12-23', a: [
          '海边长曝的器材清单|12-23', 'ND 滤镜的档位怎么算|12-17', '拍星轨的第五次尝试|12-09',
          '慢门拍云的十分钟|12-03', '三脚架选购避坑|11-24', '城市车流的拍摄点|11-14',
          '从日落到蓝调时刻|11-05', '一次失败的极光拍摄|10-26', '快门线与遥控 App|10-14', '后期堆栈入门|10-02'
        ] },
        { n: '一卷小记', c: 0, d: '12-20', a: [
          '柯达 400 的一卷冬天|12-20', '过期胶卷还能不能拍|12-15', '中画幅第一次上手|12-06',
          '自冲黑白的一些记录|11-28', '一卷 36 张的取舍|11-19', '扫描仪对比：平板与底扫|11-09',
          '拍立得的色彩脾气|10-31', '暗房里的三个小时|10-21', '我的胶卷冰箱|10-09', '一卷 2025 年的回忆|09-27'
        ] },
        { n: '光影札记', c: 1, d: '12-16', a: [
          '窗边人像怎么拍|12-16', '逆光的黄金二十分钟|12-10', '一盏灯的棚拍布置|12-02',
          '闪光灯的入门用法|11-22', '色彩管理从屏幕开始|11-12', '给朋友拍证件照|11-02',
          '棚拍背景纸怎么选|10-23', '光线方向决定情绪|10-11', '用反光板补光的细节|09-30', '一次商业拍摄的复盘|09-18'
        ] },
        { n: '街角焦外', c: 2, d: '12-13', a: [
          '50mm 扫街的一个下午|12-13', '不打扰的拍摄距离|12-04', '地铁里的一组剪影|11-26',
          '菜市场的颜色|11-16', '街头摄影的伦理边界|11-06', '雨天橱窗的反光|10-27',
          '等待决定性瞬间|10-16', '用黑白看城市|10-04', '一张照片的三年|09-22', '扫街之后的选片|09-11'
        ] },
        { n: '胶片日记', c: 3, d: '12-11', a: [
          '把旧照片重新扫一遍|12-11', '定影液配比备忘录|12-05', '放大机下的第一张|11-27',
          '显影罐使用心得|11-17', '相纸的二十种白|11-07', '胶片与数码的色彩差异|10-28',
          '一组关于夏天的底片|10-18', '胶卷涨价之后|10-07', '相机防潮箱的日常|09-26', '暗房安全检查表|09-15'
        ] }
      ]
    },
    travel: {
      title: '旅行',
      feeds: [
        { n: '拾光地图', c: 4, d: '12-22', a: [
          '十二月的哈尔滨|12-22', '泉州老城的两天|12-16', '坐夜车去西安|12-09',
          '一座小城的书店地图|12-01', '县城旅行指南|11-21', '住过的青旅盘点|11-11',
          '一个人的庐山|10-31', '用相机记路线|10-20', '车站附近的早餐店|10-08', '出发前的 24 小时|09-24'
        ] },
        { n: '小王子', c: 5, d: '12-18', a: [
          '云南的雨季与菌子|12-18', '徒步雨崩的第四天|12-11', '在洱海边住了十天|12-04',
          '香格里拉的青旅故事|11-25', '高反这件事|11-15', '背包里的十件东西|11-04',
          '骑行环湖的一周|10-24', '梅里雪山的日照金山|10-12', '从丽江到大理|09-29', '下次还想去的村子|09-17'
        ] },
        { n: '远山与海', c: 6, d: '12-15', a: [
          '群岛露营的第一次|12-15', '冬天的海边小城|12-07', '海钓入门|11-29',
          '灯塔与潮汐表|11-18', '沿着海岸线自驾|11-08', '小岛的最后一班船|10-29',
          '渔村里的民宿|10-17', '看日出要几点起|10-05', '海边的等风一天|09-23', '把贝壳寄回家|09-12'
        ] },
        { n: '慢车计划', c: 7, d: '12-12', a: [
          '绿皮车的靠窗位置|12-12', '一条铁路线走到底|12-03', '夜卧铺的睡眠指南|11-24',
          '小站随停随走|11-14', '高铁上的窗外|11-03', '把通勤过成旅行|10-22',
          '一张站台票的回忆|10-10', '铁路迷的相册|09-28', '慢车上的早餐|09-16', '下一站在哪|09-05'
        ] },
        { n: '城市漫步', c: 0, d: '12-08', a: [
          '老城区的梧桐路|12-08', '菜市场的城市学|11-30', '巷子里的修表铺|11-20',
          '一座城的桥|11-09', '公园长椅观察|10-30', '城市里的台阶|10-19',
          '雨棚下的街道|10-06', '早市与夜市|09-25', '步行一万步的路线|09-13', '拐角那家面馆|09-02'
        ] },
        { n: '行李清单', c: 1, d: '12-05', a: [
          '冬季长途的打包法|12-05', '一机三镜怎么装|11-26', '轻量化背包小结|11-16',
          '旅途中的洗衣方案|11-05', '电子设备的收纳|10-25', '药品与急救包|10-13',
          '出国旅行的插座|10-01', '防雨装备清单|09-20', '极简出差三天|09-08', '我的随身包|08-28'
        ] }
      ]
    },
    life: {
      title: '生活',
      feeds: [
        { n: '山茶小站', c: 2, d: '12-24', a: [
          '阳台上的山茶开了|12-24', '冬夜的一碗面|12-17', '整理书架的下午|12-10',
          '今年种活的植物|12-02', '煮一壶陈皮水|11-22', '家里的猫又胖了|11-12',
          '周末的两小时|11-01', '手冲咖啡记录|10-20', '给植物换盆|10-09', '窗台的光|09-26'
        ] },
        { n: '城南旧事', c: 3, d: '12-19', a: [
          '外婆家的老灶台|12-19', '巷口的小卖部|12-12', '小学门口的那棵树|12-05',
          '旧相册里的冬天|11-26', '老房子的木窗|11-15', '一张粮票|11-05',
          '老街的理发店|10-25', '广场上的露天电影|10-13', '方言里的称呼|10-01', '写信的年代|09-19'
        ] },
        { n: '森林志', c: 4, d: '12-16', a: [
          '冬天进山的准备|12-16', '认识的十种树|12-08', '林间的鸟鸣|11-30',
          '苔藓与雾|11-19', '一条小溪的四季|11-08', '徒步捡垃圾|10-28',
          '山里的星空|10-17', '雨后蘑菇观察|10-06', '森林浴的一天|09-24', '野外导航课|09-12'
        ] },
        { n: '厨房实验', c: 5, d: '12-14', a: [
          '第一次做肉桂卷|12-14', '一周早餐计划|12-06', '用铸铁锅烤面包|11-27',
          '自制酸奶的失败记录|11-17', '冬季炖汤的三种底|11-06', '冰箱整理法|10-26',
          '电饭煲能做什么|10-15', '囤菜一周不坏|10-03', '厨房小工具盘点|09-21', '给家人做生日面|09-10'
        ] },
        { n: '慢生活周刊', c: 6, d: '12-10', a: [
          '第 48 周：把节奏放慢|12-10', '第 47 周：整理房间|12-03', '第 46 周：读完两本书|11-26',
          '第 45 周：换条上班路|11-18', '第 44 周：少看手机|11-11', '第 43 周：学会早睡|11-04',
          '第 42 周：给朋友写信|10-28', '第 41 周：做一顿午饭|10-21', '第 40 周：国庆在家|10-14', '第 39 周：换季衣物|10-07'
        ] },
        { n: '露台花园', c: 7, d: '12-07', a: [
          '冬天也能种的菜|12-07', '露台的防风措施|11-29', '月季修剪笔记|11-20',
          '多肉过冬|11-09', '自制堆肥桶|10-29', '阳台番茄收获|10-18',
          '香草三兄弟|10-06', '浇水这件小事|09-25', '园艺工具清单|09-13', '第一年的露台|09-01'
        ] }
      ]
    }
  };

  (function initDemo() {
    var view = document.getElementById('demo-view');
    var grid = document.getElementById('demo-grid');
    var moreBtn = document.getElementById('demo-more');
    var modeBtn = document.getElementById('demo-mode');
    var catTitle = document.getElementById('demo-cat-title');
    var catCount = document.getElementById('demo-cat-count');
    var chips = Array.prototype.slice.call(document.querySelectorAll('.reader-chip'));
    if (!view || !grid || !moreBtn) return;

    var CATS = ['tech', 'photo', 'travel', 'life'];
    var PER = 2;
    var state = { cat: 'tech', shown: PER, busy: false };

    function cardHTML(f, i) {
      var items = f.a.map(function (raw, j) {
        var p = raw.split('|');
        return '<li><span class="pv-idx">' + pad2(j + 1) + '</span><span class="pv-ttl">' + esc(p[0]) + '</span><span class="pv-dt">' + esc(p[1]) + '</span></li>';
      }).join('');
      var initial = f.n.charAt(0);
      if (/[a-z]/i.test(initial)) initial = initial.toUpperCase();
      return '<article class="pv-card" style="--cc:' + PALETTE[f.c] + ';--i:' + i + '">' +
        '<div class="pv-head">' +
          '<span class="pv-icon">' + esc(initial) + '</span>' +
          '<span class="pv-name">' + esc(f.n) + '</span>' +
          '<span class="pv-date">' + esc(f.d) + ' 发布</span>' +
        '</div>' +
        '<ul class="pv-list">' + items + '</ul>' +
      '</article>';
    }

    function syncMore() {
      var total = DEMO[state.cat].feeds.length;
      var left = total - state.shown;
      if (left <= 0) {
        moreBtn.hidden = true;
        moreBtn.disabled = true;
        return;
      }
      moreBtn.hidden = false;
      moreBtn.disabled = false;
      moreBtn.classList.remove('is-loading');
      var text = moreBtn.querySelector('.rm-text');
      if (text) text.textContent = '加载更多网站';
      moreBtn.title = '还有 ' + left + ' 个网站';
    }

    function render() {
      var cat = DEMO[state.cat];
      var list = cat.feeds.slice(0, state.shown);
      grid.innerHTML = list.map(cardHTML).join('');
      if (catTitle) catTitle.textContent = cat.title;
      if (catCount) catCount.textContent = cat.feeds.length + ' 个网站';
    }

    function setCat(key) {
      if (!DEMO[key] || key === state.cat) return;
      state.cat = key;
      state.shown = PER;
      state.busy = false;
      chips.forEach(function (c) {
        var on = c.getAttribute('data-demo-cat') === key;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-selected', on ? 'true' : 'false');
        c.tabIndex = on ? 0 : -1;
      });
      render();
      syncMore();
    }

    chips.forEach(function (chip, idx) {
      chip.tabIndex = idx === 0 ? 0 : -1;
      chip.addEventListener('click', function () {
        setCat(chip.getAttribute('data-demo-cat'));
      });
      chip.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var next = (idx + d + chips.length) % chips.length;
        chips[next].focus();
        setCat(chips[next].getAttribute('data-demo-cat'));
      });
    });

    moreBtn.addEventListener('click', function () {
      if (state.busy) return;
      var cat = DEMO[state.cat];
      var total = cat.feeds.length;
      if (state.shown >= total) { syncMore(); return; }
      state.busy = true;
      moreBtn.disabled = true;
      moreBtn.classList.add('is-loading');
      var text = moreBtn.querySelector('.rm-text');
      if (text) text.textContent = '加载中…';
      window.setTimeout(function () {
        state.shown = Math.min(total, state.shown + PER);
        state.busy = false;
        render();
        syncMore();
      }, reduceMotion ? 60 : 420);
    });

    if (modeBtn) {
      modeBtn.addEventListener('click', function () {
        var dark = view.getAttribute('data-theme') === 'dark';
        view.setAttribute('data-theme', dark ? 'light' : 'dark');
        modeBtn.setAttribute('aria-pressed', dark ? 'false' : 'true');
      });
    }

    render();
    syncMore();
  })();

  /* 首屏滚动视差 + 标题高亮块跟随鼠标 */
  (function initHeroMotion() {
    var hero = document.getElementById('hero');
    if (!hero) return;
    var mark = hero.querySelector('.hero-title mark');
    var ticking = false;

    function update() {
      ticking = false;
      if (reduceMotion) { hero.style.setProperty('--hero-p', '0'); return; }
      var h = hero.offsetHeight || 1;
      var p = clamp((window.scrollY || 0) / h, 0, 1);
      hero.style.setProperty('--hero-p', p.toFixed(4));
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    if (!finePointer || reduceMotion || !mark) return;
    mark.style.transition = 'none';
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, inside = false;
    function loop() {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      mark.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px,0) rotate(' + (-1.6 + cx * 0.32).toFixed(2) + 'deg)';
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

  /* ==================================================================
     6. 磁吸 / 3D 倾斜（使用系统原生光标，不做自定义指针）
     ================================================================== */
  (function initMagnetic() {
    if (!finePointer || reduceMotion) return;
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-magnetic]'));
    var STRENGTH = 0.2, MAX = 4;
    els.forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = el.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2);
        var dy = e.clientY - (r.top + r.height / 2);
        var mx = clamp(dx * STRENGTH, -MAX, MAX);
        var my = clamp(dy * STRENGTH, -MAX, MAX);
        el.style.setProperty('--mag-x', mx.toFixed(1) + 'px');
        el.style.setProperty('--mag-y', my.toFixed(1) + 'px');
        el.style.translate = mx.toFixed(1) + 'px ' + my.toFixed(1) + 'px';
      });
      el.addEventListener('pointerleave', function () {
        el.style.translate = '';
      });
    });
  })();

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
        var nx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
        var ny = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
        active = true; tx = nx * max; ty = ny * max;
        kick();
      });
      scope.addEventListener('pointerleave', function () { active = false; tx = 0; ty = 0; kick(); });
    });
  })();

  /* ==================================================================
     7. GitHub 下载按钮：发布包未上线，点击只提示「正在准备中」
     ================================================================== */
  (function initGithubDownload() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-github-download]'));
    var toast = document.getElementById('toast');
    if (!btns.length) return;
    var timer = null;
    function show() {
      if (!toast) return;
      toast.textContent = 'GitHub 下载正在准备中，稍后就能拿到发布包';
      toast.classList.add('is-show');
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(function () { toast.classList.remove('is-show'); }, 2600);
    }
    btns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        show();
      });
    });
  })();

  /* ==================================================================
     8. 三步配好：点选 + 键盘 + 自动轮播（用户操作后停住）
     ================================================================== */
  (function initSteps() {
    var layout = document.getElementById('steps-layout');
    var steps = Array.prototype.slice.call(document.querySelectorAll('.step-btn'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('.step-panel'));
    if (!layout || !steps.length || !panels.length) return;

    var DURATION = 6500;
    var current = 0, pinned = false, paused = false, inView = false, elapsed = 0;
    var last = performance.now(), raf = null;
    var firstPaint = true;

    // 编号滚轮：把数字包一层内层 span，切换时滚动进入
    function wrapRoll(el) {
      if (!el) return;
      var span = document.createElement('span');
      span.className = 'roll';
      while (el.firstChild) span.appendChild(el.firstChild);
      el.appendChild(span);
    }
    function rollIn(el) {
      if (reduceMotion || !el || !el.animate) return;
      var span = el.querySelector('.roll');
      if (!span) return;
      span.animate(
        [{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }],
        { duration: 420, easing: 'cubic-bezier(0.2, 1.1, 0.3, 1)' }
      );
    }
    steps.forEach(function (btn) { wrapRoll(btn.querySelector('.step-no')); });

    function setStep(index, focusTab) {
      current = (index + steps.length) % steps.length;
      elapsed = 0;
      var animate = !firstPaint;
      firstPaint = false;
      steps.forEach(function (btn, i) {
        var on = i === current;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
        btn.tabIndex = on ? 0 : -1;
        if (on && focusTab) btn.focus();
      });
      panels.forEach(function (p, i) {
        var on = i === current;
        p.hidden = !on;
        p.classList.toggle('is-active', on);
      });
      steps.forEach(function (btn) {
        if (btn !== steps[current]) btn.style.setProperty('--step-t', '0');
      });
      if (animate && !reduceMotion) {
        rollIn(steps[current].querySelector('.step-no'));
        var panel = panels[current];
        if (panel && panel.animate) {
          var copy = panel.querySelector('.step-copy');
          var visual = panel.querySelector('.step-visual');
          if (copy) copy.animate(
            [{ opacity: 0, transform: 'translate3d(-14px, 0, 0)' }, { opacity: 1, transform: 'none' }],
            { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          );
          if (visual) visual.animate(
            [{ opacity: 0, transform: 'translate3d(0, 16px, 0) scale(0.975) rotate(-0.6deg)' }, { opacity: 1, transform: 'none' }],
            { duration: 480, easing: 'cubic-bezier(0.2, 1.15, 0.3, 1)' }
          );
        }
      }
    }

    steps.forEach(function (btn, i) {
      btn.addEventListener('click', function (e) {
        if (e.isTrusted) pinned = true;
        setStep(i);
      });
      btn.addEventListener('keydown', function (e) {
        var d = 0;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') d = 1;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') d = -1;
        else if (e.key === 'Home') { e.preventDefault(); pinned = true; setStep(0, true); return; }
        else if (e.key === 'End') { e.preventDefault(); pinned = true; setStep(steps.length - 1, true); return; }
        if (!d) return;
        e.preventDefault();
        pinned = true;
        setStep(current + d, true);
      });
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

    if (reduceMotion) { setStep(0); return; }

    function frame(now) {
      var dt = Math.min(100, Math.max(0, now - last));
      last = now;
      if (inView && !paused && !pinned) {
        elapsed += dt;
        if (elapsed >= DURATION) {
          setStep(current + 1);
        }
      }
      var activeBtn = steps[current];
      if (activeBtn) {
        activeBtn.style.setProperty('--step-t', clamp(elapsed / DURATION, 0, 1).toFixed(4));
      }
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

    setStep(0);
  })();

  /* ==================================================================
     9. 前台效果：滚动关灯（浅色 → 暗色圆形翻转）+ 按钮可点
     ================================================================== */
  (function initFlip() {
    var flip = document.getElementById('flip');
    if (!flip) return;
    var btn = document.getElementById('flip-btn');
    var manualDark = false;
    var ticking = false;

    function apply() {
      ticking = false;
      var p;
      if (reduceMotion) {
        p = manualDark ? 1 : 0;
      } else {
        var rect = flip.getBoundingClientRect();
        var range = flip.offsetHeight - window.innerHeight;
        p = range <= 0 ? 0 : clamp(-rect.top / range, 0, 1);
      }
      flip.style.setProperty('--flip-p', p.toFixed(4));
      var dark = p > 0.5;
      flip.classList.toggle('is-dark', dark);
      if (btn) btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    if (btn) {
      btn.addEventListener('click', function () {
        if (reduceMotion) {
          manualDark = !manualDark;
          apply();
          return;
        }
        var darkNow = flip.classList.contains('is-dark');
        var rect = flip.getBoundingClientRect();
        var range = flip.offsetHeight - window.innerHeight;
        if (range <= 0) return;
        var targetP = darkNow ? 0.02 : 0.99;
        var targetY = window.scrollY + rect.top + range * targetP;
        try { window.scrollTo({ top: targetY, behavior: 'smooth' }); }
        catch (e) { window.scrollTo(0, targetY); }
      });
    }

    apply();
  })();

  /* ==================================================================
     10. 其他页面截图切换
     ================================================================== */
  (function initShots() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.shot-tab'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('[data-shot-panel]'));
    var urlEl = document.getElementById('shot-url');
    if (!tabs.length) return;

    var META = {
      latest: { url: 'your-site.com / rssok / latest' },
      mobile: { url: 'your-site.com / rssok / latest' },
      admin: { url: 'your-site.com / wp-admin/options-general.php?page=rssok' },
      fav: { url: 'rss.xxmd.com / favorites' }
    };

    // 编号滚轮 + 记录当前激活序号，用于切换方向
    var prevIndex = 0;
    tabs.forEach(function (tab, i) {
      var no = tab.querySelector('.shot-no');
      if (no) {
        var span = document.createElement('span');
        span.className = 'roll';
        while (no.firstChild) span.appendChild(no.firstChild);
        no.appendChild(span);
      }
      if (tab.classList.contains('is-active')) prevIndex = i;
    });

    function rollShot(el) {
      if (reduceMotion || !el || !el.animate) return;
      var span = el.querySelector('.roll');
      if (!span) return;
      span.animate(
        [{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }],
        { duration: 400, easing: 'cubic-bezier(0.2, 1.1, 0.3, 1)' }
      );
    }

    tabs.forEach(function (tab, idx) {
      tab.tabIndex = idx === 0 ? 0 : -1;
      tab.addEventListener('click', function () { activate(idx); });
      tab.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var next = (idx + d + tabs.length) % tabs.length;
        activate(next);
        tabs[next].focus();
      });
    });

    function activate(index) {
      var key = tabs[index].getAttribute('data-shot');
      var changed = index !== prevIndex;
      var dir = index > prevIndex ? 1 : -1;
      prevIndex = index;
      tabs.forEach(function (t, i) {
        var on = i === index;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (p) {
        var on = p.getAttribute('data-shot-panel') === key;
        p.hidden = !on;
        p.classList.toggle('is-active', on);
        if (on) {
          p.scrollTop = 0;
          var screenEl = p.querySelector('.phone-screen');
          if (screenEl) screenEl.scrollTop = 0;
          if (changed && !reduceMotion && p.animate) {
            // 新截图从切换方向轻弹进来（旧图直接移出，不堆叠）
            p.animate(
              [{ opacity: 0, transform: 'translate3d(0,' + (20 * dir) + 'px,0) rotate(' + (0.5 * dir) + 'deg) scale(0.985)' },
               { opacity: 1, transform: 'none' }],
              { duration: 500, easing: 'cubic-bezier(0.2, 1.12, 0.3, 1)' }
            );
          }
        }
      });
      if (changed) rollShot(tabs[index].querySelector('.shot-no'));
      var meta = META[key] || META.latest;
      if (urlEl) urlEl.textContent = meta.url;
    }
  })();

  /* ==================================================================
     11. 数字滚动
     ================================================================== */
  (function initCounters() {
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-count-to]'));
    if (!els.length || reduceMotion || !('IntersectionObserver' in window)) return;
    function run(el) {
      var target = parseInt(el.getAttribute('data-count-to'), 10) || 0;
      if (!target) return;
      var start = performance.now();
      var dur = 900;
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


  /* ==================================================================
     12. 收尾果冻舞台：深灰玻璃果冻砖 RSSOK! 字标 + 右侧横向小飞机彩蛋
     待机：飞机停在右侧 ! 顶部，反复起飞巡逻 / 降落，配四角脉冲取景框引起注意
     点击画面或飞机：飞机在右侧上下移动、自动向左稀疏连发，每发打掉 1 个果冻砖并触发 Q 弹回震
     结束动效：停火 → 优先回溯 ! → 巡检补全字标 → 回旋 → 降落停在 ! 上 → 熄火
     ================================================================== */
  (function initFinalPixelGame() {
    var stage = document.getElementById('final-stage');
    var canvas = document.getElementById('final-canvas');
    if (!stage || !canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var planeBtn = document.getElementById('final-plane');
    var controls = document.getElementById('final-controls');
    var pauseBtn = controls ? controls.querySelector('[data-game-action="pause"]') : null;
    var restartBtn = controls ? controls.querySelector('[data-game-action="restart"]') : null;
    var exitBtn = controls ? controls.querySelector('[data-game-action="exit"]') : null;
    var soundBtn = controls ? controls.querySelector('[data-game-action="sound"]') : null;
    var idleCtl = document.getElementById('final-idle-ctl');
    var idlePaused = false;
    var resultEl = document.getElementById('final-result');
    var resultTime = document.getElementById('final-result-time');
    var resultScore = document.getElementById('final-result-score');
    var resultRank = document.getElementById('final-result-rank');
    var replayBtn = document.getElementById('final-replay');
    var closeBtn = document.getElementById('final-close');
    var statusEl = document.getElementById('final-status');

    var MUTE = '#8F9AA6';
    var W = 435;
    var ROWS = 7;
    var ROW_COUNT = 7;
    var CELL = 12;
    var LETTER_GAP = 6;
    var GRID_W = 282;
    var GRID_H = 84;
    var LANE_GAP = 3;
    var TAU = Math.PI * 2;
    var FIRE_INTERVAL = 0.24;
    var FIRE_INTERVAL_REDUCED = 0.32;
    var BULLET_SPEED = 600;
    var RANK_S_TIME = 25;
    var RANK_A_TIME = 32;
    var BONUS_BASE = 26;

    /* 待机吸引动画时间轴（秒） */
    var ATTR_TAKEOFF_START = 0.70;
    var ATTR_PATROL_START = 1.60;
    var ATTR_RETURN_START = 3.70;
    var ATTR_LAND_START = 4.55;
    var ATTR_REST_START = 5.35;
    var ATTR_PERIOD = 5.90;
    var IDLE_COOLDOWN = 1.2;

    /* Q 版螺旋桨小飞机：机头朝左、尾焰朝右；18×10 逻辑像素（约 1.5 块果冻砖宽，轻巧不抢字标） */
    var PLANE_W = 18;
    var PLANE_H = 10;
    var PLANE_SPRITE = [
      '..................',
      '....WWCCc.....YY..',
      '...WWWCCcc....YYY.',
      '..YWWCCCccWWWWYYYG',
      '..YWWccccWWWWWWYYG',
      '..YWWWWWWWWWWWWWGG',
      '...YGGGWWWWWWWGG..',
      '.....GGWWWWWGG....',
      '.......GDDG.......',
      '.......GWDG.......'
    ];
    var PLANE_COLORS = {
      W: '#F2F5F8',
      G: '#A9B5C2',
      D: '#6F7D8C',
      C: '#B8F1FF',
      c: '#58B6D2',
      Y: '#C7F135'
    };
    var EXHAUST_COLORS = ['#F4FFD0', '#C7F135', '#9BD126'];
    var BULLET_CORE = '#FFFFFF';
    var BULLET_TRAIL = 'rgba(199,241,53,0.72)';
    var BULLET_TAIL = 'rgba(199,241,53,0.26)';

    /* 品牌双色果冻材质：烟白玻璃砖 + 青柠玻璃砖（不再一字母一色） */
    var GLASS_PAL = {
      main: '#E3ECF5',
      hi: '#FFFFFF',
      lo: '#8FA1B4',
      body: 'rgba(196,214,232,0.20)',
      rim: 'rgba(236,244,251,0.74)',
      inner: 'rgba(255,255,255,0.22)',
      glow: 'rgba(190,212,235,0.10)',
      spec: 'rgba(255,255,255,0.64)',
      caustic: 'rgba(242,245,248,0.22)',
      core: 'rgba(255,255,255,0.075)',
      flashBody: 'rgba(255,255,255,0.78)',
      acid: false
    };
    var LIME_PAL = {
      main: '#C7F135',
      hi: '#F4FFD0',
      lo: '#7FA31B',
      body: 'rgba(199,241,53,0.30)',
      rim: 'rgba(208,246,76,0.96)',
      inner: 'rgba(244,255,208,0.30)',
      glow: 'rgba(199,241,53,0.20)',
      spec: 'rgba(255,255,255,0.70)',
      caustic: 'rgba(212,248,96,0.42)',
      core: 'rgba(244,255,208,0.16)',
      flashBody: 'rgba(244,255,208,0.82)',
      acid: true
    };
    var LETTER_DEFS = [
      { ch: 'R', pal: GLASS_PAL },
      { ch: 'S', pal: GLASS_PAL },
      { ch: 'S', pal: GLASS_PAL },
      { ch: 'O', pal: GLASS_PAL },
      { ch: 'K', pal: GLASS_PAL },
      { ch: '!', pal: LIME_PAL }
    ];
    var LETTERS = [];
    for (var li = 0; li < LETTER_DEFS.length; li++) {
      var ld = LETTER_DEFS[li];
      var lp = ld.pal;
      LETTERS.push({
        ch: ld.ch,
        main: lp.main,
        hi: lp.hi,
        lo: lp.lo,
        body: lp.body,
        rim: lp.rim,
        inner: lp.inner,
        glow: lp.glow,
        spec: lp.spec,
        caustic: lp.caustic,
        core: lp.core,
        flashBody: lp.flashBody,
        acid: lp.acid
      });
    }

    /* 4 格宽像素字；! 为单列不加粗，飞机仍停在 ! 顶部中央 */
    var GLYPHS = {
      R: ['1110', '1001', '1001', '1110', '1010', '1001', '1001'],
      S: ['0111', '1000', '1000', '0110', '0001', '0001', '1110'],
      O: ['0110', '1001', '1001', '1001', '1001', '1001', '0110'],
      K: ['1001', '1010', '1100', '1000', '1100', '1010', '1001'],
      '!': ['1', '1', '1', '1', '1', '0', '1']
    };
    var WORD = ['R', 'S', 'S', 'O', 'K', '!'];
    var BANG_CENTER_OFFSET = 276; /* 从网格左边缘到单列 ! 中心 */

    var H = 105;
    var scaleX = 1;
    var scaleY = 1;
    var ux = 1;
    var uy = 1;
    var backingDpr = 1;
    var cell = CELL;
    var gridX = 0;
    var gridY = 0;
    var gridW = GRID_W;
    var gridH = GRID_H;
    var laneTopY = 0;
    var laneBottomY = 0;
    var centerY = 0;
    var parkX = 0;
    var parkY = 0;
    var combatX = 0;
    var laneGap = LANE_GAP;
    var planeW = PLANE_W;
    var planeH = PLANE_H;
    var lastStageW = 0;
    var lastStageH = 0;
    var blocks = [];
    var totalBlocks = 0;
    var totalNonBang = 0;
    var gridCache = document.createElement('canvas');
    var planeCache = document.createElement('canvas');

    var mode = 'idle';
    var paused = false;
    var reduce = reduceMotion;
    var clock = 0;
    var stageVisible = false;
    var rafId = 0;
    var lastTs = 0;
    var particles = [];
    var bullets = [];
    var flashes = [];
    var dragging = false;
    var activePointer = null;
    var remaining = 0;
    var destroyedOrder = [];
    var gameTime = 0;
    var score = 0;
    var fireT = 0;
    var muzzleT = 0;
    var takeoffT = 0;
    var takeoffDur = 0.85;
    var takeoffStartX = 0;
    var takeoffStartY = 0;
    var clearT = 0;
    var clearDur = 0.95;
    var clearStartY = 0;
    var clearEndY = 0;
    var restartPlan = null;
    var exitPlan = null;
    var exitSpeed = 1;
    var particleSeq = 1;
    var targetRow = 3;
    var recoil = 0;
    var shake = 0;
    var plane = { x: 0, y: 0, ty: 0, flame: 0 };
    var attractT = 0;
    var attractDustDone = false;

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    function hash01(n) {
      var x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    }
    function rnd() {
      particleSeq = (particleSeq * 1664525 + 1013904223) % 4294967296;
      return particleSeq / 4294967296;
    }
    function setStatus(msg) {
      if (statusEl) statusEl.textContent = msg || '';
    }
    function planeHalfW() { return planeW / 2; }
    function planeHalfH() { return planeH / 2; }
    function rowCenter(row) { return gridY + row * cell + cell / 2; }
    function pxBase() { return scaleX < 2 ? 2 : 1; }
    function hoverLift() { return Math.max(6, Math.round(cell * 0.8)); }

    /* ---------- 音效：Web Audio 实时合成，无外部音频文件、无音乐 ----------
       - 打击感做法：短促噪声瞬态 + 中频主体 + 低频冲击三层叠加，总线再走压缩器 + 轻微软削波，响亮扎实不破音
       - 发射：锯齿波下坠“啾” + 190→68Hz 实心低频“咚” + 枪口噪声爆裂 + 气流尾音
       - 击破果冻：170→52Hz 低鼓冲击 + 590→135Hz 泡泡被扎爆“啵” + 高频脆响 + 高通扎爆瞬态 + 带通果冻湿响
       - 整字清空：加深低频轰鸣、加长泡泡主音，并追加两颗连爆小泡泡
       - 只在用户开始游戏（真实手势）后创建 AudioContext；暂停/结算/退出/静音时 suspend，恢复时 resume */
    var soundOn = false;
    var audioCtx = null;
    var audioMaster = null;
    var audioNoise = null;
    var lastShootSfx = -10;
    var lastPopSfx = -10;
    var SFX_MASTER = 0.90;

    function getAudioNoise(ctx) {
      if (audioNoise && audioNoise.sampleRate === ctx.sampleRate) return audioNoise;
      var len = Math.floor(ctx.sampleRate * 0.25);
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      audioNoise = buf;
      return buf;
    }
    function makeDriveCurve() {
      var n = 1024;
      var curve = new Float32Array(n);
      var k = Math.tanh(2.4);
      for (var i = 0; i < n; i++) {
        var x = (i / (n - 1)) * 2 - 1;
        curve[i] = Math.tanh(2.4 * x) / k;
      }
      return curve;
    }
    function ensureAudio() {
      if (!soundOn) return null;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        if (!audioCtx) {
          audioCtx = new AC();
          audioMaster = audioCtx.createGain();
          audioMaster.gain.value = 1;
          var comp = audioCtx.createDynamicsCompressor();
          if (comp.threshold) comp.threshold.value = -20;
          if (comp.knee) comp.knee.value = 18;
          if (comp.ratio) comp.ratio.value = 6;
          if (comp.attack) comp.attack.value = 0.002;
          if (comp.release) comp.release.value = 0.12;
          var drive = audioCtx.createWaveShaper();
          drive.curve = makeDriveCurve();
          drive.oversample = '2x';
          var out = audioCtx.createGain();
          out.gain.value = SFX_MASTER;
          audioMaster.connect(comp);
          comp.connect(drive);
          drive.connect(out);
          out.connect(audioCtx.destination);
        }
        if (audioCtx.state === 'suspended') {
          var p = audioCtx.resume();
          if (p && p.catch) p.catch(function () {});
        }
        return audioCtx;
      } catch (err) {
        audioCtx = null;
        audioMaster = null;
        return null;
      }
    }
    function suspendAudio() {
      if (!audioCtx || audioCtx.state !== 'running') return;
      try {
        var p = audioCtx.suspend();
        if (p && p.catch) p.catch(function () {});
      } catch (err) {}
    }
    function syncAudioState() {
      if (!audioCtx) return;
      var shouldRun = soundOn && !document.hidden && !paused &&
        (mode === 'takeoff' || mode === 'playing' || mode === 'clearing' || mode === 'restarting');
      if (shouldRun) {
        if (audioCtx.state === 'suspended') {
          try {
            var p = audioCtx.resume();
            if (p && p.catch) p.catch(function () {});
          } catch (err) {}
        }
      } else {
        suspendAudio();
      }
    }
    /* 音色积木：振荡器扫频 + 指数包络 */
    function sfxOsc(type, f0, f1, peak, attack, dur, at) {
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, f0), at);
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), at + dur * 0.86);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), at + Math.max(0.001, attack));
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      osc.connect(g);
      g.connect(audioMaster);
      osc.start(at);
      osc.stop(at + dur + 0.02);
    }
    /* 带低通收口的振荡器：让枪声/尾音更厚实不发尖 */
    function sfxSweepOsc(type, f0, f1, peak, attack, dur, at, cut0, cut1) {
      var osc = audioCtx.createOscillator();
      var lp = audioCtx.createBiquadFilter();
      var g = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, f0), at);
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), at + dur * 0.86);
      lp.type = 'lowpass';
      lp.Q.value = 1.1;
      lp.frequency.setValueAtTime(cut0, at);
      lp.frequency.exponentialRampToValueAtTime(Math.max(120, cut1), at + dur * 0.9);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), at + Math.max(0.001, attack));
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      osc.connect(lp);
      lp.connect(g);
      g.connect(audioMaster);
      osc.start(at);
      osc.stop(at + dur + 0.02);
    }
    /* 噪声层：高通做扎爆瞬态，带通做气流/果冻湿响 */
    function sfxNoise(type, f0, f1, q, peak, attack, dur, at) {
      var src = audioCtx.createBufferSource();
      src.buffer = getAudioNoise(audioCtx);
      var flt = audioCtx.createBiquadFilter();
      flt.type = type;
      flt.frequency.setValueAtTime(Math.max(40, f0), at);
      flt.frequency.exponentialRampToValueAtTime(Math.max(40, f1), at + dur * 0.8);
      flt.Q.value = q;
      var g = audioCtx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), at + Math.max(0.001, attack));
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      src.connect(flt);
      flt.connect(g);
      g.connect(audioMaster);
      src.start(at);
      src.stop(at + dur + 0.02);
    }
    function playShootSfx() {
      if (!soundOn || !audioCtx || audioCtx.state !== 'running') return;
      var t = audioCtx.currentTime;
      if (t - lastShootSfx < 0.07) return;
      lastShootSfx = t;
      try {
        /* 主体“啾”：锯齿波 760→190Hz 快速下坠 + 低通收口，带一点咬劲 */
        sfxSweepOsc('sawtooth', 760, 190, 0.115, 0.004, 0.09, t, 3000, 850);
        /* 胸口低频“咚”：190→68Hz，给每发子弹一颗实心冲击 */
        sfxOsc('sine', 190, 68, 0.17, 0.002, 0.095, t);
        /* 枪口瞬态：极短高通噪声“啪”，先声夺人 */
        sfxNoise('highpass', 1800, 3200, 0.7, 0.075, 0.001, 0.035, t);
        /* 擦出的气流尾音 */
        sfxNoise('bandpass', 1400, 2400, 1.1, 0.035, 0.002, 0.06, t);
      } catch (err) {}
    }
    function playPopSfx(big) {
      if (!soundOn || !audioCtx || audioCtx.state !== 'running') return;
      var t = audioCtx.currentTime;
      if (t - lastPopSfx < 0.035) return;
      lastPopSfx = t;
      try {
        var vary = 0.94 + Math.random() * 0.12;
        if (!big) {
          /* 1) 低鼓冲击：170→52Hz，给“打破”一颗实心下潜 */
          sfxOsc('sine', 170, 52, 0.19, 0.002, 0.11, t);
          /* 2) 泡泡被扎爆的主音：590→135Hz 快速下坠“啵” */
          sfxOsc('sine', 590 * vary, 135, 0.16, 0.004, 0.095, t);
          /* 3) 破口脆响：三角波高频快速滑落 */
          sfxOsc('triangle', 2300, 1050, 0.05, 0.002, 0.032, t);
          /* 4) 扎爆瞬态：高通噪声极短“啪” */
          sfxNoise('highpass', 2600, 3600, 0.7, 0.11, 0.001, 0.026, t);
          /* 5) 果冻湿响：带通噪声向下扫，模拟果冻被戳破的 Q 弹汁水感 */
          sfxNoise('bandpass', 1050 * vary, 340, 3.0, 0.10, 0.003, 0.085, t);
        } else {
          sfxOsc('sine', 150, 42, 0.22, 0.002, 0.18, t);
          sfxOsc('sine', 860 * vary, 150, 0.19, 0.004, 0.12, t);
          sfxOsc('triangle', 2600, 1150, 0.06, 0.002, 0.036, t);
          sfxNoise('highpass', 2200, 3400, 0.7, 0.13, 0.001, 0.034, t);
          sfxNoise('bandpass', 900 * vary, 280, 2.8, 0.115, 0.003, 0.12, t);
          /* 整字清空：追加两颗连爆小泡泡，爽快收尾（只做打击反馈，不做音乐） */
          sfxOsc('sine', 1060 * vary, 300, 0.095, 0.004, 0.08, t + 0.05);
          sfxOsc('sine', 1340 * vary, 380, 0.07, 0.004, 0.07, t + 0.10);
        }
      } catch (err) {}
    }
    function toggleSound() {
      soundOn = !soundOn;
      if (soundOn) ensureAudio();
      syncUI();
    }

    /* ---------- 布局与像素字网格 ---------- */
    function buildBlocks() {
      var list = [];
      var id = 0;
      var relX = 0;
      for (var w = 0; w < WORD.length; w++) {
        var letter = LETTERS[w];
        var g = GLYPHS[letter.ch];
        var gw = g[0].length;
        for (var r = 0; r < ROWS; r++) {
          for (var c = 0; c < gw; c++) {
            if (g[r].charAt(c) === '1') {
              list.push({
                id: id++,
                letter: w,
                ch: letter.ch,
                pal: letter,
                col: c,
                row: r,
                x: gridX + relX + c * cell,
                y: gridY + r * cell,
                alive: true,
                restoreAt: null,
                flashUntil: -1,
                pulseAt: -10,
                pulseAmp: 0
              });
            }
          }
        }
        relX += gw * cell + LETTER_GAP;
      }
      blocks = list;
      totalBlocks = list.length;
      totalNonBang = 0;
      for (var i = 0; i < list.length; i++) {
        if (list[i].ch !== '!') totalNonBang++;
      }
      remaining = totalBlocks;
    }

    function reviveAllBlocks() {
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        b.alive = true;
        b.restoreAt = null;
        b.flashUntil = -1;
        b.pulseAt = -10;
        b.pulseAmp = 0;
      }
      remaining = totalBlocks;
      destroyedOrder = [];
    }

    function prepare() {
      var rect = stage.getBoundingClientRect();
      var cw = Math.max(280, rect.width || 360);
      var ch = Math.max(120, rect.height || 180);
      lastStageW = rect.width || cw;
      lastStageH = rect.height || ch;

      /* 两种排版二选一，取能让方块更大的那种：
         - 紧凑版：右侧不预留控制按钮，改为顶部留 43px 安全区
         - 桌面版：右侧给四个控制按钮（静音/暂停/重开/退出）预留 176px
         宽屏/窄屏都按比例自适应，飞机始终是 18×10 逻辑像素（Q 版螺旋桨小飞机）。 */
      var sDesk = Math.min((cw - 8 - 176) / (GRID_W + LANE_GAP + PLANE_W), ch / (PLANE_H + GRID_H + 8));
      var sComp = Math.min((cw - 16) / (GRID_W + LANE_GAP + PLANE_W), (ch - 43) / (PLANE_H + GRID_H + 8));
      var compact = sComp > sDesk;

      planeW = PLANE_W;
      planeH = PLANE_H;

      cell = CELL;
      gridW = GRID_W;
      gridH = GRID_H;
      laneGap = LANE_GAP;

      var totalW = gridW + laneGap + planeW;
      var totalH = planeH + gridH;
      var s = Math.max(0.5, compact ? sComp : sDesk);
      W = Math.max(1, cw / s);
      H = Math.max(1, ch / s);
      scaleX = cw / W;
      scaleY = ch / H;

      /* 果冻砖要圆角和高光：按设备像素渲染高分辨率画布，不再用低分辨率像素放大 */
      backingDpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(cw * backingDpr));
      canvas.height = Math.max(1, Math.round(ch * backingDpr));
      ux = canvas.width / W;
      uy = canvas.height / H;

      /* 贴底放置：上下各留约 4 逻辑像素；紧凑版多余高度自然留在顶部给控制按钮 */
      var topY = Math.max(1, H - totalH - 4);
      gridY = topY + planeH;

      gridX = Math.round((W - totalW) / 2);
      /* 桌面端右侧同时避让固定章节导航与右上角四个游戏控制按钮 */
      var safeRightCss = compact ? cw : (cw - 176);
      var rails = document.querySelectorAll('.section-rail');
      for (var ri = 0; ri < rails.length; ri++) {
        var rel = rails[ri];
        var rcs = window.getComputedStyle(rel);
        var rr = rel.getBoundingClientRect();
        if (rr.width < 8 || rr.height < 8) continue;
        if (rcs.display === 'none' || rcs.visibility === 'hidden' || parseFloat(rcs.opacity) === 0) continue;
        if (rr.left > rect.left + cw * 0.55 && rr.left < rect.right) {
          safeRightCss = Math.min(safeRightCss, rr.left - rect.left - 8);
        }
      }
      var maxGridX = Math.floor(safeRightCss / scaleX - totalW);
      if (maxGridX < gridX) gridX = maxGridX;
      gridX = Math.max(4, Math.min(gridX, W - totalW - 2));

      laneTopY = rowCenter(0);
      laneBottomY = rowCenter(ROW_COUNT - 1);
      centerY = rowCenter(3);
      parkX = gridX + BANG_CENTER_OFFSET;
      parkY = gridY - planeHalfH();
      combatX = gridX + gridW + laneGap + planeHalfW();

      buildPlaneCache();
      buildBlocks();
      rebuildIdleCache();
    }

    /* ---------- 果冻砖绘制：半透明糖体 + 玻璃厚边 + 左上高光 + 底部透光 ---------- */
    function roundRectPath(c, x, y, w, h, r) {
      c.beginPath();
      if (typeof c.roundRect === 'function') c.roundRect(x, y, w, h, r);
      else c.rect(x, y, w, h);
    }

    function drawBlockOn(c, b, useFlash) {
      if (!b.alive) return;
      var ins = 0.85;
      var tx = b.x + ins;
      var ty = b.y + ins;
      var size = cell - ins * 2;
      var rad = 3.15;
      var pal = b.pal;
      var flash = !!useFlash && b.flashUntil > clock;

      /* QQ 弹弹：受击/落地/恢复时按相位阻尼回弹；待机和游戏中也保持很轻的果冻呼吸晃动 */
      var wob = 0;
      if (useFlash && b.pulseAt != null) {
        var age = clock - b.pulseAt;
        if (age >= 0 && age < 0.96) {
          var decay = Math.exp(-age * 4.6);
          wob += Math.sin(age * 28) * decay * (b.pulseAmp || 0);
        }
      }
      if (useFlash && !reduce) {
        var ph = b.x * 0.11 + b.y * 0.17;
        wob += Math.sin(clock * 2.25 + ph) * 0.05 + Math.sin(clock * 3.5 + ph * 1.6) * 0.017;
      }
      var sx = 1 + wob * 0.55;
      var sy = 1 - wob * 0.55;
      if (flash) { sx *= 1.08; sy *= 1.08; }

      c.save();
      if (sx !== 1 || sy !== 1) {
        var ccx = b.x + cell / 2;
        var ccy = b.y + cell / 2;
        c.translate(ccx, ccy);
        c.scale(sx, sy);
        c.translate(-ccx, -ccy);
      }

      /* 很淡的外圈糖霜晕 */
      c.fillStyle = pal.glow;
      roundRectPath(c, tx - 1.05, ty - 1.05, size + 2.1, size + 2.1, rad + 0.8);
      c.fill();

      /* 半透明果冻本体：厚实糖体 + 内部果冻芯 */
      c.fillStyle = flash ? pal.flashBody : pal.body;
      roundRectPath(c, tx, ty, size, size, rad);
      c.fill();

      c.fillStyle = pal.core;
      roundRectPath(c, tx + 1.9, ty + 1.9, size - 3.8, size - 3.8, Math.max(1, rad - 1.2));
      c.fill();

      /* 内侧一圈果冻厚度：靠近边缘略亮，像有弹性的凝胶边 */
      c.strokeStyle = pal.inner;
      c.lineWidth = 1.05;
      roundRectPath(c, tx + 1.25, ty + 1.25, size - 2.5, size - 2.5, Math.max(1, rad - 0.8));
      c.stroke();

      /* 底部透光：果冻特有的底部聚光 + 一点弧形反光 */
      c.fillStyle = pal.caustic;
      roundRectPath(c, tx + 1.7, ty + size - 2.55, size - 3.4, 1.45, 0.72);
      c.fill();

      /* 外沿玻璃亮边 */
      c.strokeStyle = flash ? '#FFFFFF' : pal.rim;
      c.lineWidth = flash ? 1.1 : 1.0;
      roundRectPath(c, tx, ty, size, size, rad);
      c.stroke();

      /* 左上镜面高光：一条胖椭圆光斑 + 小高光点 + 右侧细反光 */
      c.fillStyle = flash ? 'rgba(255,255,255,0.92)' : pal.spec;
      roundRectPath(c, tx + 1.7, ty + 1.35, size * 0.5, 1.55, 0.78);
      c.fill();
      c.beginPath();
      c.arc(tx + 2.15, ty + 4.35, 0.55, 0, TAU);
      c.fill();
      c.save();
      c.globalAlpha = 0.55;
      c.fillStyle = pal.spec;
      roundRectPath(c, tx + size - 1.75, ty + 3.1, 0.62, 2.35, 0.31);
      c.fill();
      c.restore();

      c.restore();
    }

    function buildPlaneCache() {
      planeCache.width = PLANE_W;
      planeCache.height = PLANE_H;
      var pc = planeCache.getContext('2d');
      if (!pc) return;
      pc.clearRect(0, 0, PLANE_W, PLANE_H);
      for (var r = 0; r < PLANE_H; r++) {
        var row = PLANE_SPRITE[r];
        for (var c = 0; c < PLANE_W; c++) {
          var ch = row.charAt(c);
          if (ch === '.') continue;
          pc.fillStyle = PLANE_COLORS[ch] || PLANE_COLORS.W;
          pc.fillRect(c, r, 1, 1);
        }
      }
    }

    function rebuildIdleCache() {
      gridCache.width = canvas.width || 1;
      gridCache.height = canvas.height || 1;
      var g = gridCache.getContext('2d');
      if (!g) return;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, gridCache.width, gridCache.height);
      g.setTransform(ux, 0, 0, uy, 0, 0);
      for (var i = 0; i < blocks.length; i++) {
        if (blocks[i].alive) drawBlockOn(g, blocks[i], false);
      }
      g.setTransform(1, 0, 0, 1, 0, 0);
    }

    function anyBlockPulsing() {
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        if (!b.alive || b.pulseAt == null) continue;
        var a = clock - b.pulseAt;
        if (a >= 0 && a < 0.96) return true;
      }
      return false;
    }

    function jiggleBang(amp) {
      if (reduce) return;
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        if (b.ch !== '!') continue;
        b.pulseAt = clock + (5 - b.row) * 0.012;
        b.pulseAmp = amp;
      }
    }

    /* ---------- 粒子 / 打击反馈 ---------- */
    function spawnBurst(x, y, count, minSpeed, maxSpeed, pal, opts) {
      if (reduce) return;
      var colors = (opts && opts.colors) || [pal.hi, pal.main, pal.lo, '#C7F135'];
      var bpx = Math.max(1.3, cell * 0.125);
      var grav = opts && opts.g !== undefined ? opts.g : 120;
      for (var i = 0; i < count; i++) {
        var a = rnd() * TAU;
        var sp = lerp(minSpeed, maxSpeed, rnd());
        particles.push({
          x: x,
          y: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 12,
          g: grav,
          life: 0.32 + rnd() * 0.3,
          max: 0.62,
          size: bpx * (0.8 + rnd() * (rnd() < 0.25 ? 0.95 : 0.55)),
          color: colors[Math.floor(rnd() * colors.length) % colors.length]
        });
      }
    }
    function spawnDust(x, y) {
      if (reduce) return;
      var bpx = pxBase();
      for (var i = 0; i < 8; i++) {
        var dir = i % 2 === 0 ? -1 : 1;
        particles.push({
          x: x + (rnd() - 0.5) * cell,
          y: y,
          vx: dir * (14 + rnd() * 32),
          vy: -(5 + rnd() * 16),
          g: 60,
          life: 0.26 + rnd() * 0.2,
          max: 0.46,
          size: bpx,
          color: i % 3 === 0 ? '#C7F135' : (i % 3 === 1 ? '#F2F5F8' : MUTE)
        });
      }
    }
    function updateParticles(step) {
      for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        p.life -= step;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        p.vy += p.g * step;
        p.x += p.vx * step;
        p.y += p.vy * step;
      }
    }
    function updateFlashes(step) {
      for (var i = flashes.length - 1; i >= 0; i--) {
        flashes[i].t += step;
        if (flashes[i].t >= flashes[i].dur) flashes.splice(i, 1);
      }
    }
    function spawnHitEffects(blk) {
      var cx = blk.x + cell / 2;
      var cy = blk.y + cell / 2;
      if (!reduce) {
        spawnBurst(cx, cy, 11, 34, 106, blk.pal, { g: 150 });
        flashes.push({ x: blk.x, y: blk.y, t: 0, dur: 0.26, pal: blk.pal });
        shake = Math.max(shake, 1.5);
        recoil = Math.max(recoil, 1.2);

        /* 果冻连锁回弹：附近的果冻砖被震一下，距离越近回弹越明显 */
        for (var nb = 0; nb < blocks.length; nb++) {
          var other = blocks[nb];
          if (!other.alive || other === blk) continue;
          var ddx = other.x - blk.x;
          var ddy = other.y - blk.y;
          var dist = Math.sqrt(ddx * ddx + ddy * ddy);
          if (dist <= cell * 1.55) {
            other.pulseAt = clock + Math.min(0.055, dist * 0.004);
            other.pulseAmp = 1.15 / (1 + dist / cell);
          }
        }
      }
      muzzleT = Math.max(muzzleT, 0.05);

      var anyAlive = false;
      for (var i = 0; i < blocks.length; i++) {
        if (blocks[i].letter === blk.letter && blocks[i].alive) { anyAlive = true; break; }
      }
      if (!anyAlive && !reduce) {
        var minX = blk.x, maxX = blk.x + cell, minY = blk.y, maxY = blk.y + cell;
        for (var j = 0; j < blocks.length; j++) {
          if (blocks[j].letter !== blk.letter) continue;
          if (blocks[j].x < minX) minX = blocks[j].x;
          if (blocks[j].x + cell > maxX) maxX = blocks[j].x + cell;
          if (blocks[j].y < minY) minY = blocks[j].y;
          if (blocks[j].y + cell > maxY) maxY = blocks[j].y + cell;
        }
        spawnBurst((minX + maxX) / 2, (minY + maxY) / 2, 20, 42, 138, blk.pal, { g: 140 });
        shake = Math.max(shake, 2.4);
        /* 打掉一整字时，其余果冻字标也轻轻回弹一下 */
        for (var wb = 0; wb < blocks.length; wb++) {
          if (!blocks[wb].alive) continue;
          blocks[wb].pulseAt = clock + 0.02 + (blocks[wb].x / Math.max(1, gridW)) * 0.06;
          blocks[wb].pulseAmp = 0.55;
        }
      }
    }

    /* ---------- 时间回溯调度 ---------- */
    function scheduleRestoreList(list, startAt, dur) {
      if (!list.length) return;
      var lead = 0.26;
      var tail = 0.08;
      var span = Math.max(0.04, dur - lead - tail);
      for (var i = 0; i < list.length; i++) {
        var frac = list.length === 1 ? 0.6 : i / (list.length - 1);
        list[i].restoreAt = startAt + lead + frac * span;
        list[i].flashUntil = -1;
      }
    }
    function checkRestores() {
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        if (!b.alive && b.restoreAt != null && clock >= b.restoreAt) {
          b.alive = true;
          b.restoreAt = null;
          if (!reduce) {
            b.flashUntil = clock + 0.14;
            b.pulseAt = clock;
            b.pulseAmp = 1.2;
            spawnBurst(b.x + cell / 2, b.y + cell / 2, 3, 10, 28, b.pal, { g: 40 });
          } else {
            b.flashUntil = -1;
            b.pulseAt = -10;
            b.pulseAmp = 0;
          }
          remaining++;
        }
      }
    }

    /* ---------- 状态与 UI ---------- */
    function idleAnimating() {
      return mode === 'idle' && !reduce && !idlePaused && stageVisible && !document.hidden;
    }
    function needsLoop() {
      if (mode === 'idle') return idleAnimating();
      if (mode === 'playing' && paused) return false;
      return mode === 'takeoff' || mode === 'playing' || mode === 'clearing' ||
        mode === 'restarting' || mode === 'exiting';
    }
    function ensureLoop() {
      if (rafId) return;
      lastTs = 0;
      rafId = requestAnimationFrame(tick);
    }
    function stopLoop() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }
    function tick(ts) {
      rafId = 0;
      if (!needsLoop()) return;
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
      lastTs = ts;
      update(dt);
      render();
      if (needsLoop()) rafId = requestAnimationFrame(tick);
    }

    function syncUI() {
      var active = mode === 'takeoff' || mode === 'playing' || mode === 'clearing' ||
        mode === 'restarting' || mode === 'exiting' || mode === 'result';
      stage.classList.toggle('is-active', active);
      /* 游戏进行期间收起右侧固定章节导航，避免它压在右上角控制按钮上拦截点击 */
      document.documentElement.classList.toggle('final-game-active', active);
      stage.classList.toggle('is-playing', mode === 'playing' && !paused);
      stage.classList.toggle('is-paused', paused && mode === 'playing');
      stage.classList.toggle('is-exiting', mode === 'exiting');
      stage.classList.toggle('is-result', mode === 'result');
      stage.classList.toggle('is-idle-paused', mode === 'idle' && idlePaused);
      stage.classList.toggle('is-muted', !soundOn);
      if (controls) controls.hidden = mode !== 'playing';
      if (idleCtl) {
        idleCtl.hidden = reduce || active;
        idleCtl.setAttribute('aria-label', idlePaused ? '继续待机动画' : '暂停待机动画');
      }
      if (resultEl) resultEl.hidden = mode !== 'result';
      if (planeBtn) planeBtn.hidden = active;
      if (pauseBtn) {
        pauseBtn.setAttribute('aria-label', paused ? '继续游戏' : '暂停游戏');
      }
      if (soundBtn) {
        soundBtn.setAttribute('aria-label', soundOn ? '关闭音效' : '开启音效');
      }
      syncAudioState();
    }
    function focusQuiet(el) {
      if (!el) return;
      try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    }
    function setMode(next) {
      mode = next;
      syncUI();
    }

    function setPaused(next) {
      if (mode !== 'playing') return;
      if (paused === next) return;
      paused = next;
      syncUI();
      if (paused) {
        stopLoop();
        setStatus('已暂停');
      } else {
        ensureLoop();
        setStatus('继续游戏');
      }
    }

    /* ---------- 待机：反复起飞 / 巡逻 / 降落 ---------- */
    function isAttractResting() {
      if (reduce) return true;
      if (attractT < 0) return true;
      return attractT < ATTR_TAKEOFF_START || attractT >= ATTR_REST_START;
    }
    function updateAttractPose() {
      var t = attractT;
      var flick = Math.floor(clock * 24) % 2;
      if (t < 0 || t < ATTR_TAKEOFF_START) {
        plane.x = parkX;
        plane.y = parkY;
        plane.flame = 0;
        plane.ty = parkY;
        return;
      }
      if (t < ATTR_PATROL_START) {
        var p = (t - ATTR_TAKEOFF_START) / (ATTR_PATROL_START - ATTR_TAKEOFF_START);
        if (p < 0.18) {
          var q0 = p / 0.18;
          plane.x = parkX;
          plane.y = parkY + Math.sin(q0 * Math.PI) * 0.6;
          plane.flame = 1 + (Math.floor(clock * 20) % 2);
        } else {
          var q = (p - 0.18) / 0.82;
          var e = easeInOutCubic(q);
          plane.x = lerp(parkX, combatX, e);
          plane.y = lerp(parkY, centerY, e) - Math.sin(Math.PI * q) * Math.max(3, cell * 0.5);
          plane.flame = q < 0.65 ? 3 : 2 + flick;
        }
        plane.ty = centerY;
        return;
      }
      if (t < ATTR_RETURN_START) {
        var pp = (t - ATTR_PATROL_START) / (ATTR_RETURN_START - ATTR_PATROL_START);
        var amp = Math.max(0, (laneBottomY - laneTopY) / 2);
        plane.x = combatX;
        plane.y = centerY - Math.sin(pp * TAU) * amp;
        plane.flame = 2 + flick;
        plane.ty = centerY;
        return;
      }
      if (t < ATTR_LAND_START) {
        var pr = (t - ATTR_RETURN_START) / (ATTR_LAND_START - ATTR_RETURN_START);
        var er = easeInOutCubic(pr);
        var hy = parkY - hoverLift();
        plane.x = lerp(combatX, parkX, er);
        plane.y = lerp(centerY, hy, er) - Math.sin(Math.PI * pr) * 2.5;
        plane.flame = 2 + flick;
        plane.ty = hy;
        attractDustDone = false;
        return;
      }
      if (t < ATTR_REST_START) {
        var pl = (t - ATTR_LAND_START) / (ATTR_REST_START - ATTR_LAND_START);
        var hy2 = parkY - hoverLift();
        var touch = 0.72;
        plane.x = parkX;
        if (pl < touch) {
          var ql = pl / touch;
          plane.y = lerp(hy2, parkY, easeInOutCubic(ql));
          plane.flame = ql < 0.3 ? 3 : (ql < 0.72 ? 2 : 1);
        } else {
          var qb = (pl - touch) / (1 - touch);
          plane.y = parkY - Math.sin(qb * Math.PI) * Math.max(0.8, cell * 0.12) * (1 - qb * 0.3);
          plane.flame = qb < 0.45 ? 1 : 0;
          if (!attractDustDone) {
            attractDustDone = true;
            spawnDust(parkX, gridY - 1);
            jiggleBang(0.5);
          }
        }
        plane.ty = parkY;
        return;
      }
      plane.x = parkX;
      plane.y = parkY;
      plane.flame = 0;
      plane.ty = parkY;
    }
    function updateIdle(dt) {
      if (reduce) return;
      clock += dt;
      if (attractT < 0) {
        attractT += dt;
        if (attractT > 0) attractT = 0;
      } else {
        attractT += dt;
        if (attractT >= ATTR_PERIOD) {
          attractT -= ATTR_PERIOD;
          attractDustDone = false;
        }
      }
      updateAttractPose();
      updateParticles(dt);
      updateFlashes(dt);
    }

    /* ---------- 开始 / 起飞 ---------- */
    function startGame() {
      if (mode !== 'idle') return;
      attractT = 0;
      attractDustDone = false;
      reviveAllBlocks();
      bullets = [];
      particles = [];
      flashes = [];
      gameTime = 0;
      score = 0;
      fireT = 0;
      muzzleT = 0;
      recoil = 0;
      shake = 0;
      paused = false;
      exitSpeed = 1;
      dragging = false;
      activePointer = null;
      takeoffStartX = plane.x;
      takeoffStartY = plane.y;
      plane.ty = centerY;
      takeoffT = 0;
      takeoffDur = reduce ? 0.25 : 0.85;
      targetRow = 3;
      /* 每次点击开始：默认开启音效（在用户手势内创建/解锁 AudioContext） */
      soundOn = true;
      ensureAudio();
      setMode('takeoff');
      setStatus('游戏开始');
      ensureLoop();
    }

    function updateTakeoff(step) {
      takeoffT += step;
      var p = clamp(takeoffT / takeoffDur, 0, 1);
      plane.ty = centerY;
      if (reduce) {
        plane.x = combatX;
        plane.y = centerY;
        plane.flame = 2;
      } else if (p < 0.18) {
        var q0 = p / 0.18;
        plane.x = takeoffStartX;
        plane.y = takeoffStartY + Math.sin(q0 * Math.PI) * 0.7;
        plane.flame = 1 + (Math.floor(clock * 22) % 2);
      } else {
        var q = (p - 0.18) / 0.82;
        var e = easeInOutCubic(q);
        var needArc = Math.abs(takeoffStartX - combatX) > 2 ? Math.max(3, cell * 0.5) : 0;
        plane.x = lerp(takeoffStartX, combatX, e);
        plane.y = lerp(takeoffStartY, centerY, e) - Math.sin(Math.PI * q) * needArc;
        plane.flame = q < 0.65 ? 3 : 2 + (Math.floor(clock * 26) % 2);
      }
      if (takeoffT >= takeoffDur) {
        plane.x = combatX;
        plane.y = centerY;
        plane.ty = centerY;
        targetRow = 3;
        plane.flame = 2;
        fireT = 0.08;
        setMode('playing');
        setStatus('游戏进行中');
        focusQuiet(pauseBtn);
      }
    }

    /* ---------- 游戏中：右侧向右发射，向左打击 ---------- */
    function updatePlaying(step) {
      gameTime += step;
      plane.x = combatX;
      plane.ty = rowCenter(targetRow);
      var follow = Math.min(1, step * 22);
      plane.y += (plane.ty - plane.y) * follow;
      plane.y = clamp(plane.y, laneTopY, laneBottomY);
      plane.flame = 2 + (Math.floor(clock * 28) % 2);

      fireT -= step;
      while (fireT <= 0) {
        fireT += reduce ? FIRE_INTERVAL_REDUCED : FIRE_INTERVAL;
        if (bullets.length < 24) {
          bullets.push({
            x: Math.round(plane.x + recoil - planeHalfW() - 1),
            y: plane.y
          });
          muzzleT = 0.06;
          playShootSfx();
        }
      }

      for (var i = bullets.length - 1; i >= 0; i--) {
        var b = bullets[i];
        var prevTip = b.x;
        b.x -= BULLET_SPEED * step;
        var hit = null;
        for (var j = 0; j < blocks.length; j++) {
          var blk = blocks[j];
          if (!blk.alive) continue;
          if (b.y < blk.y || b.y >= blk.y + cell) continue;
          var tileLeft = blk.x + 1;
          var tileRight = blk.x + cell - 1;
          if (b.x > tileRight) continue;
          if (prevTip < tileLeft) continue;
          if (!hit || blk.x > hit.x) hit = blk;
        }
        if (hit) {
          bullets.splice(i, 1);
          destroyBlock(hit);
          if (mode !== 'playing') return;
          continue;
        }
        if (b.x < -12) bullets.splice(i, 1);
      }
    }

    function destroyBlock(blk) {
      blk.alive = false;
      remaining--;
      destroyedOrder.push(blk);
      score += 20;
      var letterDone = true;
      for (var si = 0; si < blocks.length; si++) {
        if (blocks[si].letter === blk.letter && blocks[si].alive) { letterDone = false; break; }
      }
      playPopSfx(letterDone);
      spawnHitEffects(blk);
      if (remaining <= 0) startClearing();
    }

    /* ---------- 清空结算 ---------- */
    function startClearing() {
      paused = false;
      bullets = [];
      clearT = 0;
      clearDur = reduce ? 0.25 : 0.95;
      clearStartY = plane.y;
      clearEndY = centerY;
      if (!reduce) {
        var allColors = [LIME_PAL.hi, LIME_PAL.main, '#FFFFFF', GLASS_PAL.main, '#9DAFC1'];
        spawnBurst(gridX + gridW / 2, gridY + gridH / 2, 26, 60, 180, LETTERS[5], { g: 130, colors: allColors });
        for (var k = 0; k < 4; k++) {
          spawnBurst(gridX + gridW * (0.16 + 0.22 * k), gridY + gridH * (0.24 + 0.14 * k), 8, 42, 135, LETTERS[k % 5], { g: 135, colors: allColors });
        }
        shake = 3.0;
      }
      setMode('clearing');
      setStatus('字标已清空');
    }
    function updateClearing(step) {
      clearT += step;
      var p = clamp(clearT / clearDur, 0, 1);
      plane.x = combatX;
      plane.ty = centerY;
      plane.y = lerp(clearStartY, clearEndY, easeInOutCubic(p)) - Math.sin(Math.PI * p) * 2.4;
      plane.flame = p < 0.45 ? 3 : 2;
      if (clearT >= clearDur) {
        plane.x = combatX;
        plane.y = centerY;
        plane.ty = centerY;
        targetRow = 3;
        showResult();
      }
    }
    function showResult() {
      if (mode === 'result') return;
      stopLoop();
      var t = Math.max(0.1, gameTime);
      var bonus = Math.max(0, Math.round((BONUS_BASE - t) * 30));
      var finalScore = score + bonus;
      var rank = t <= RANK_S_TIME ? 'S' : (t <= RANK_A_TIME ? 'A' : 'B');
      if (resultTime) resultTime.textContent = t.toFixed(1) + 's';
      if (resultScore) resultScore.textContent = ('00000' + finalScore).slice(-5);
      if (resultRank) resultRank.textContent = rank;
      setMode('result');
      setStatus('字标已清空，用时 ' + t.toFixed(1) + ' 秒，得分 ' + finalScore + '，评级 ' + rank);
      if (replayBtn) focusQuiet(replayBtn);
    }

    /* ---------- 重开（重开 / 再来一局） ---------- */
    function startRestart() {
      if (!(mode === 'playing' || mode === 'result')) return;
      if (soundOn) ensureAudio();
      paused = false;
      dragging = false;
      activePointer = null;
      bullets = [];
      particles = [];
      flashes = [];
      muzzleT = 0;
      recoil = 0;
      shake = 0;
      var deadCount = 0;
      for (var i = 0; i < blocks.length; i++) if (!blocks[i].alive) deadCount++;
      var rewindDur = reduce ? 0.18 : clamp(0.68 + 0.5 * (deadCount / Math.max(1, totalBlocks)), 0.72, 1.18);
      var ordered = destroyedOrder.slice().reverse();
      if (ordered.length) scheduleRestoreList(ordered, clock + 0.16, rewindDur);
      var chargeDur = reduce ? 0.16 : 0.5;
      restartPlan = {
        t: 0,
        rewindDur: rewindDur,
        chargeStart: 0.16 + rewindDur,
        chargeDur: chargeDur,
        total: 0.16 + rewindDur + chargeDur,
        startY: plane.y
      };
      gameTime = 0;
      score = 0;
      fireT = 0;
      setMode('restarting');
      setStatus('重新开始');
      ensureLoop();
    }
    function updateRestarting(step) {
      restartPlan.t += step;
      var t = restartPlan.t;
      var moveEnd = Math.max(0.2, restartPlan.chargeStart);
      var p = clamp(t / moveEnd, 0, 1);
      var e = easeInOutCubic(p);
      plane.x = combatX;
      plane.ty = centerY;
      plane.y = lerp(restartPlan.startY, centerY, e) - Math.sin(Math.PI * p) * 2.2;
      if (t < restartPlan.chargeStart) {
        plane.flame = 2 + (Math.floor(clock * 18) % 2);
      } else {
        plane.y = centerY + Math.sin((t - restartPlan.chargeStart) * 12) * 0.7;
        plane.flame = 3 + (Math.floor(clock * 26) % 2);
      }
      if (t >= restartPlan.total) {
        plane.x = combatX;
        plane.y = centerY;
        plane.ty = centerY;
        targetRow = 3;
        plane.flame = 2;
        bullets = [];
        particles = [];
        flashes = [];
        destroyedOrder = [];
        reviveAllBlocks();
        gameTime = 0;
        score = 0;
        fireT = 0.06;
        recoil = 0;
        shake = 0;
        muzzleT = 0;
        restartPlan = null;
        setMode('playing');
        setStatus('再来一局');
        focusQuiet(pauseBtn);
      }
    }

    /* ---------- 结束：停火 → 先补 ! → 巡检补全 → 回旋 → 降落 ! 上 → 熄火 ---------- */
    function startExit(fromResult) {
      if (!(mode === 'playing' || mode === 'result')) return;
      paused = false;
      dragging = false;
      activePointer = null;
      muzzleT = 0;
      recoil = 0;
      for (var i = 0; i < bullets.length; i++) {
        var b = bullets[i];
        spawnBurst(b.x, b.y, 2, 8, 24, LETTERS[5], { g: 20 });
      }
      bullets = [];

      var now = clock;
      var missingBang = [];
      var missingOther = [];
      for (var k = 0; k < blocks.length; k++) {
        var blk = blocks[k];
        if (!blk.alive) {
          if (blk.ch === '!') missingBang.push(blk);
          else missingOther.push(blk);
        }
      }

      var plan = {
        t: 0,
        startY: plane.y,
        hoverY: parkY - hoverLift(),
        focusBack: true,
        touched: false,
        missingBang: missingBang.length,
        missingOther: missingOther.length
      };
      var stopDur = reduce ? 0.12 : 0.45;
      plan.stopDur = stopDur;
      var t = stopDur;

      plan.repairStart = stopDur;
      if (missingBang.length) {
        var repairDur = reduce ? 0.12 : 1.1;
        plan.repairDur = repairDur;
        if (reduce) {
          for (var rbi = 0; rbi < missingBang.length; rbi++) {
            missingBang[rbi].restoreAt = now + stopDur + 0.01 + rbi * 0.001;
          }
        } else {
          missingBang.sort(function (a, b) { return (b.row - a.row) || (a.x - b.x); });
          scheduleRestoreList(missingBang, now + stopDur, repairDur);
        }
        t += repairDur;
      } else {
        plan.repairDur = 0;
      }

      plan.sweepStart = t;
      if (missingOther.length) {
        var sweepDur = reduce ? 0.12 : clamp(0.55 + 1.4 * (missingOther.length / Math.max(1, totalNonBang)), 0.55, 1.6);
        plan.sweepDur = sweepDur;
        var ordered = missingOther.slice().sort(function (a, b) {
          return (b.x - a.x) || (a.y - b.y);
        });
        if (reduce) {
          for (var moi = 0; moi < ordered.length; moi++) {
            ordered[moi].restoreAt = now + t + 0.01 + moi * 0.001;
          }
        } else {
          scheduleRestoreList(ordered, now + t, sweepDur);
        }
        t += sweepDur;
      } else {
        plan.sweepDur = 0;
      }

      plan.returnStart = t;
      var sweepRatio = clamp(missingOther.length / Math.max(1, totalNonBang * 0.5), 0, 1);
      var returnDur = reduce ? 0.12 : clamp(0.45 + 0.5 * sweepRatio, 0.45, 0.95);
      plan.returnDur = returnDur;
      t += returnDur;

      plan.landStart = t;
      var landDur = reduce ? 0.15 : 1.15;
      plan.landDur = landDur;
      t += landDur;

      plan.settleStart = t;
      var settleDur = reduce ? 0.12 : 0.6;
      plan.settleDur = settleDur;
      t += settleDur;
      plan.total = t;

      exitPlan = plan;
      exitSpeed = 1;
      setMode('exiting');
      setStatus('正在返航修复字标');
      ensureLoop();
    }

    function updateExiting(step) {
      exitPlan.t += step;
      var t = exitPlan.t;
      var cy = centerY;
      var hy = exitPlan.hoverY;
      var px = combatX;
      var py = cy;
      var flame = 2;

      if (t < exitPlan.stopDur) {
        var p = exitPlan.stopDur ? clamp(t / exitPlan.stopDur, 0, 1) : 1;
        px = combatX;
        py = lerp(exitPlan.startY, cy, easeInOutCubic(p)) - 1.5 * Math.sin(Math.PI * p);
        flame = 2 + (Math.floor(clock * 22) % 2);
      } else if (t < exitPlan.repairStart + exitPlan.repairDur) {
        var rp = exitPlan.repairDur ? clamp((t - exitPlan.repairStart) / exitPlan.repairDur, 0, 1) : 1;
        px = combatX;
        py = cy + Math.sin(clock * 3.4) * 1.2;
        flame = (rp < 0.25 || rp > 0.85) ? 2 : 2 + (Math.floor(clock * 14) % 2);
      } else if (t < exitPlan.returnStart) {
        var sp = exitPlan.sweepDur ? clamp((t - exitPlan.sweepStart) / exitPlan.sweepDur, 0, 1) : 1;
        var amp = Math.max(0, (laneBottomY - laneTopY) / 2);
        px = combatX;
        py = cy - Math.sin(sp * TAU) * amp;
        flame = 2 + (Math.floor(clock * 24) % 2);
      } else if (t < exitPlan.landStart) {
        var ap = exitPlan.returnDur ? clamp((t - exitPlan.returnStart) / exitPlan.returnDur, 0, 1) : 1;
        var ae = easeInOutCubic(ap);
        px = lerp(combatX, parkX, ae);
        py = lerp(cy, hy, ae) - Math.sin(Math.PI * ap) * 3;
        flame = 2 + (Math.floor(clock * 20) % 2);
      } else if (t < exitPlan.settleStart) {
        var lp = exitPlan.landDur ? clamp((t - exitPlan.landStart) / exitPlan.landDur, 0, 1) : 1;
        var touchdown = 0.86;
        if (lp < touchdown) {
          var lq = lp / touchdown;
          px = parkX;
          py = lerp(hy, parkY, easeInOutCubic(lq));
          flame = lq < 0.3 ? 3 : (lq < 0.68 ? 2 : 1);
        } else {
          var bq = (lp - touchdown) / (1 - touchdown);
          px = parkX;
          py = parkY - Math.sin(bq * Math.PI) * Math.max(0.8, cell * 0.12) * (1 - bq * 0.3);
          flame = bq < 0.45 ? 1 : 0;
          if (!exitPlan.touched) {
            exitPlan.touched = true;
            spawnDust(parkX, gridY - 1);
            jiggleBang(0.6);
            if (!reduce) shake = Math.max(shake, 1.4);
          }
        }
      } else {
        var stp = exitPlan.settleDur ? clamp((t - exitPlan.settleStart) / exitPlan.settleDur, 0, 1) : 1;
        px = parkX;
        py = parkY;
        flame = stp < 0.24 ? 1 : 0;
        if (!exitPlan.touched) {
          exitPlan.touched = true;
          spawnDust(parkX, gridY - 1);
          jiggleBang(0.6);
        }
      }

      plane.x = px;
      plane.y = py;
      plane.ty = parkY;
      plane.flame = flame;

      if (t >= exitPlan.total) finishExit(exitPlan.focusBack);
    }

    function finishExit(focusBack) {
      exitPlan = null;
      exitSpeed = 1;
      paused = false;
      dragging = false;
      activePointer = null;
      bullets = [];
      particles = [];
      flashes = [];
      shake = 0;
      recoil = 0;
      muzzleT = 0;
      reviveAllBlocks();
      rebuildIdleCache();
      plane.x = parkX;
      plane.y = parkY;
      plane.ty = parkY;
      targetRow = 3;
      plane.flame = 0;
      attractT = -IDLE_COOLDOWN;
      attractDustDone = false;
      setMode('idle');
      setStatus('已返回页面');
      drawIdleScene();
      if (idleAnimating()) ensureLoop();
      if (focusBack && planeBtn) focusQuiet(planeBtn);
    }

    function hardResetIdle() {
      stopLoop();
      exitPlan = null;
      restartPlan = null;
      exitSpeed = 1;
      paused = false;
      dragging = false;
      activePointer = null;
      bullets = [];
      particles = [];
      flashes = [];
      shake = 0;
      recoil = 0;
      muzzleT = 0;
      reviveAllBlocks();
      rebuildIdleCache();
      plane.x = parkX;
      plane.y = parkY;
      plane.ty = parkY;
      targetRow = 3;
      plane.flame = 0;
      attractT = 0;
      attractDustDone = false;
      setMode('idle');
      syncUI();
    }

    /* ---------- 每帧更新 ---------- */
    function update(dt) {
      if (mode === 'idle') {
        updateIdle(dt);
        return;
      }
      if (mode === 'result') return;
      if (mode === 'playing' && paused) return;
      var step = dt * (mode === 'exiting' ? exitSpeed : 1);
      clock += step;
      if (mode === 'takeoff') updateTakeoff(step);
      else if (mode === 'playing') updatePlaying(step);
      else if (mode === 'clearing') updateClearing(step);
      else if (mode === 'restarting') updateRestarting(step);
      else if (mode === 'exiting') updateExiting(step);
      if (mode === 'restarting' || mode === 'exiting') checkRestores();
      updateParticles(step);
      updateFlashes(step);
      muzzleT = Math.max(0, muzzleT - step);
      recoil = Math.max(0, recoil - step * 18);
      if (shake > 0.05) shake *= Math.exp(-step * 14);
      else shake = 0;
    }

    /* ---------- 绘制 ---------- */
    function drawPropeller(left, top, spinning) {
      var hx = left + 1.0;
      var hy = top + 4.9;
      /* 停机时螺旋桨竖直静止；飞行时按 6 个像素相位快速转动，保持像素质感（随 18×10 机身等比缩小） */
      var step = spinning ? (Math.floor(clock * 30) % 6) : 3;
      var ang = step * (Math.PI / 6);
      var ca = Math.cos(ang), sa = Math.sin(ang);
      for (var side = -1; side <= 1; side += 2) {
        for (var k = 0; k < 5; k++) {
          var d = 0.72 + k * 0.57;
          var px = Math.round(hx + ca * d * side);
          var py = Math.round(hy + sa * d * side);
          ctx.fillStyle = k >= 3 ? '#C7F135' : (k === 0 ? '#A9B5C2' : '#F2F5F8');
          ctx.fillRect(px - 0.62, py - 0.62, 1.24, 1.24);
        }
      }
      /* 转动时的淡色桨盘弧，提示螺旋桨在高速旋转 */
      if (spinning) {
        ctx.save();
        ctx.strokeStyle = 'rgba(242,245,248,0.24)';
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.arc(hx, hy, 3.1, -1.15, 1.15);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(hx, hy, 3.1, Math.PI - 1.15, Math.PI + 1.15);
        ctx.stroke();
        ctx.restore();
      }
      /* 青柠色桨毂，压在机头最前方 */
      ctx.fillStyle = '#A9B5C2';
      ctx.beginPath();
      ctx.arc(hx, hy, 1.25, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#C7F135';
      ctx.beginPath();
      ctx.arc(hx, hy, 0.92, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      ctx.arc(hx - 0.25, hy - 0.27, 0.27, 0, TAU);
      ctx.fill();
    }

    function drawPlane(x, y, flame) {
      var left = Math.round(x - planeHalfW());
      var top = Math.round(y - planeHalfH());
      var fl = Math.max(0, flame | 0);
      var spinning = fl > 0;
      /* 尾焰从机尾右侧喷出 */
      if (fl > 0) {
        var len = Math.min(3, fl + ((Math.floor(clock * 26) % 2 === 0) ? 1 : 0));
        var cy = top + 4.9;
        for (var k = 1; k <= len; k++) {
          var fx = left + PLANE_W + (k - 1);
          ctx.fillStyle = EXHAUST_COLORS[Math.min(EXHAUST_COLORS.length - 1, k - 1)];
          ctx.fillRect(fx, cy + ((k % 2) ? 0 : 0.55), 0.88, 1.2);
        }
      }
      drawPropeller(left, top, spinning);
      /* 机身是像素 Q 版螺旋桨飞机，配软果冻字标；最近邻缩放保持像素边缘利落 */
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(planeCache, left, top, PLANE_W, PLANE_H);
      ctx.restore();
      if (fl > 0) {
        ctx.fillStyle = (Math.floor(clock * 30) % 2 === 0) ? '#FFFFFF' : '#C7F135';
        ctx.beginPath();
        ctx.arc(left + PLANE_W + 1.2, top + 5.2 + ((Math.floor(clock * 22) % 2) ? 0.28 : -0.28), 0.7, 0, TAU);
        ctx.fill();
      }
    }

    function drawPromptBrackets(cx, cy) {
      var hw = planeHalfW() + 3;
      var hh = planeHalfH() + 2;
      var x0 = Math.round(cx - hw);
      var x1 = Math.round(cx + hw);
      var y0 = Math.round(cy - hh);
      var y1 = Math.round(cy + hh);
      var len = Math.max(4, Math.round(cell * 0.38));
      var th = scaleX < 1.4 ? 1.5 : 1;
      var alpha = reduce ? 0.85 : (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(clock * 4.4)));
      ctx.fillStyle = 'rgba(199,241,53,' + alpha.toFixed(2) + ')';
      ctx.fillRect(x0, y0, len, th);
      ctx.fillRect(x0, y0, th, len);
      ctx.fillRect(x1 - len + 1, y0, len, th);
      ctx.fillRect(x1 - th + 1, y0, th, len);
      ctx.fillRect(x0, y1 - th + 1, len, th);
      ctx.fillRect(x0, y1 - len + 1, th, len);
      ctx.fillRect(x1 - len + 1, y1 - th + 1, len, th);
      ctx.fillRect(x1 - th + 1, y1 - len + 1, th, len);
    }

    function drawMuzzle() {
      var mx = plane.x + recoil - planeHalfW() - 0.4;
      var my = plane.y;
      ctx.fillStyle = 'rgba(199,241,53,0.5)';
      ctx.beginPath();
      ctx.arc(mx, my, 1.9, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#F4FFD0';
      ctx.beginPath();
      ctx.arc(mx, my, 1.05, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(mx, my, 0.52, 0, TAU);
      ctx.fill();
    }

    function drawIdleScene() {
      if (mode !== 'idle') return;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
      ctx.save();
      ctx.setTransform(ux, 0, 0, uy, 0, 0);
      if (reduce) {
        ctx.drawImage(gridCache, 0, 0, W, H);
      } else {
        for (var bi = 0; bi < blocks.length; bi++) {
          if (blocks[bi].alive) drawBlockOn(ctx, blocks[bi], true);
        }
      }
      if (isAttractResting()) drawPromptBrackets(plane.x, plane.y);
      drawPlane(plane.x, plane.y, plane.flame);
      drawParticles();
      ctx.restore();
    }

    function drawGather() {
      if (reduce) return;
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        if (b.alive || b.restoreAt == null) continue;
        var start = b.restoreAt - 0.32;
        if (clock < start || clock >= b.restoreAt) continue;
        var p = (clock - start) / 0.32;
        var e = p * p * (3 - 2 * p);
        var cx = b.x + cell / 2;
        var cy = b.y + cell / 2;
        var s = Math.max(1, Math.round(cell * 0.18));
        for (var k = 0; k < 4; k++) {
          var a = hash01(b.id * 13.7 + k * 4.3) * TAU;
          var rr = cell * (1.05 + hash01(b.id * 7.1 + k * 2.9) * 1.1);
          var sx = cx + Math.cos(a) * rr * 0.85;
          var sy = cy - rr * (0.55 + hash01(b.id * 3.3 + k * 5.1) * 0.75);
          var qx = lerp(sx, cx, e);
          var qy = lerp(sy, cy, e);
          ctx.fillStyle = (k % 2 === 0) ? b.pal.hi : (k % 3 === 0 ? '#C7F135' : b.pal.main);
          ctx.beginPath();
          ctx.arc(qx, qy, Math.max(0.6, s * 0.48), 0, TAU);
          ctx.fill();
        }
      }
    }

    /* 命中反馈：留下一个压扁、横向摊开再消散的果冻残影 */
    function drawFlashes() {
      for (var i = 0; i < flashes.length; i++) {
        var f = flashes[i];
        var p = f.dur ? clamp(f.t / f.dur, 0, 1) : 1;
        var cx = f.x + cell / 2;
        var cy = f.y + cell / 2;
        var ease = easeOutCubic(p);
        var sxScale = 1 + 0.46 * ease;
        var syScale = 1 - 0.44 * Math.sin(Math.min(1, p * 1.28) * Math.PI) + 0.16 * ease;
        var tx = f.x + 1;
        var ty = f.y + 1;
        var size = cell - 2;
        var rad = 2.35;
        var hot = p < 0.3;
        ctx.save();
        ctx.globalAlpha = Math.pow(1 - p, 1.35);
        ctx.translate(cx, cy);
        ctx.scale(sxScale, syScale);
        ctx.translate(-cx, -cy);
        ctx.fillStyle = hot ? f.pal.flashBody : f.pal.body;
        roundRectPath(ctx, tx, ty, size, size, rad);
        ctx.fill();
        ctx.fillStyle = f.pal.caustic;
        roundRectPath(ctx, tx + 2.4, ty + size - 3.1, size - 4.8, 1.25, 0.62);
        ctx.fill();
        ctx.strokeStyle = hot ? '#FFFFFF' : f.pal.rim;
        ctx.lineWidth = hot ? 1.05 : 0.9;
        roundRectPath(ctx, tx, ty, size, size, rad);
        ctx.stroke();
        ctx.fillStyle = hot ? 'rgba(255,255,255,0.9)' : f.pal.spec;
        roundRectPath(ctx, tx + 2.1, ty + 1.65, size * 0.44, 1.2, 0.6);
        ctx.fill();
        ctx.restore();
        /* 冲击波：从命中点弹开的一圈细白环，强化打击瞬间 */
        if (p < 0.55) {
          var rp = p / 0.55;
          var rw = cell * 0.62 + cell * 0.72 * easeOutCubic(rp);
          var rh = cell * 0.56 + cell * 0.3 * easeOutCubic(rp);
          ctx.save();
          ctx.globalAlpha = (1 - rp) * 0.75;
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = Math.max(0.7, 1.6 * (1 - rp));
          ctx.beginPath();
          ctx.ellipse(cx, cy, rw, rh, 0, 0, TAU);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    function drawParticles() {
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        ctx.save();
        ctx.globalAlpha = p.life < 0.14 ? Math.max(0, p.life / 0.14) : 1;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.45, p.size * 0.5), 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    }

    function drawBullets() {
      for (var i = 0; i < bullets.length; i++) {
        var b = bullets[i];
        var x = b.x;
        var y = b.y;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = BULLET_TAIL;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x + 4, y);
        ctx.lineTo(x + 12, y);
        ctx.stroke();
        ctx.strokeStyle = BULLET_TRAIL;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(x + 3, y);
        ctx.lineTo(x + 9, y);
        ctx.stroke();
        ctx.fillStyle = BULLET_CORE;
        roundRectPath(ctx, x, y - 0.9, 4.2, 1.8, 0.9);
        ctx.fill();
        ctx.fillStyle = '#C7F135';
        ctx.beginPath();
        ctx.arc(x + 4.1, y, 0.75, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    }

    function render() {
      if (mode === 'idle') { drawIdleScene(); return; }
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
      ctx.save();
      ctx.setTransform(ux, 0, 0, uy, 0, 0);
      if (!reduce && shake > 0.12) {
        var ax = Math.round(Math.sin(clock * 137.1) * shake);
        var ay = Math.round(Math.cos(clock * 173.7) * shake);
        ctx.translate(ax, ay);
      }
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        if (b.alive) drawBlockOn(ctx, b, true);
      }
      drawGather();
      drawFlashes();
      drawParticles();
      drawBullets();
      drawPlane(plane.x + recoil, plane.y, plane.flame || 0);
      if (muzzleT > 0 && mode === 'playing' && !paused) drawMuzzle();
      ctx.restore();
    }

    /* ---------- 交互 ---------- */
    function pointerToRow(e) {
      var r = canvas.getBoundingClientRect();
      if (!r.height) return targetRow;
      var ly = ((e.clientY - r.top) / r.height) * H;
      var row = Math.floor((ly - gridY) / cell);
      return clamp(row, 0, ROW_COUNT - 1);
    }
    function setRowFromEvent(e) {
      targetRow = pointerToRow(e);
    }
    function moveRow(delta) {
      targetRow = clamp(targetRow + delta, 0, ROW_COUNT - 1);
    }

    if (planeBtn) {
      planeBtn.addEventListener('click', startGame);
    }
    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () {
        if (mode !== 'playing') return;
        setPaused(!paused);
      });
    }
    if (idleCtl) {
      idleCtl.addEventListener('click', function () {
        if (mode !== 'idle' || reduce) return;
        idlePaused = !idlePaused;
        syncUI();
        if (idlePaused) {
          stopLoop();
          setStatus('待机动画已暂停');
        } else {
          ensureLoop();
          setStatus('待机动画继续');
        }
      });
    }
    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        if (mode !== 'playing') return;
        startRestart();
      });
    }
    if (exitBtn) {
      exitBtn.addEventListener('click', function () {
        if (mode === 'playing') startExit(false);
      });
    }
    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        toggleSound();
      });
    }
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        if (mode === 'result') startRestart();
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        if (mode === 'result') startExit(true);
      });
    }

    canvas.addEventListener('pointerdown', function (e) {
      if (mode === 'exiting') {
        exitSpeed = 2;
        return;
      }
      if (mode !== 'playing' || paused) return;
      if (e.pointerType === 'mouse') {
        setRowFromEvent(e);
        return;
      }
      dragging = true;
      activePointer = e.pointerId;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      setRowFromEvent(e);
      e.preventDefault();
    });
    canvas.addEventListener('pointermove', function (e) {
      if (mode !== 'playing' || paused) return;
      if (e.pointerType === 'mouse') {
        setRowFromEvent(e);
        return;
      }
      if (dragging && (activePointer === null || e.pointerId === activePointer)) {
        setRowFromEvent(e);
        e.preventDefault();
      }
    });
    function endDrag(e) {
      if (e && activePointer !== null && e.pointerId !== activePointer) return;
      dragging = false;
      activePointer = null;
    }
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('lostpointercapture', endDrag);

    function isTypingTarget(el) {
      if (!el) return false;
      var tag = el.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    }
    window.addEventListener('keydown', function (e) {
      if (isTypingTarget(e.target)) return;
      if (e.key === 'Escape') {
        if (mode === 'exiting') { exitSpeed = 2; e.preventDefault(); return; }
        if (mode === 'playing') { startExit(false); e.preventDefault(); return; }
        if (mode === 'result') { startExit(true); e.preventDefault(); return; }
        return;
      }
      if (mode !== 'playing') return;
      if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Space') {
        var tag = e.target && e.target.tagName;
        if (tag === 'BUTTON' || tag === 'A') return;
        e.preventDefault();
        setPaused(!paused);
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        moveRow(-1);
        e.preventDefault();
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        moveRow(1);
        e.preventDefault();
      }
    });
    window.addEventListener('blur', function () {
      dragging = false;
      activePointer = null;
    });

    /* ---------- 视口 / 可见性 ---------- */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        var en = entries[0];
        if (!en) return;
        stageVisible = en.isIntersecting;
        if (stageVisible) {
          if (idleAnimating()) ensureLoop();
        } else {
          if (mode === 'exiting') {
            finishExit(false);
          } else if (mode === 'playing' && !paused) {
            setPaused(true);
          } else if (mode === 'idle') {
            stopLoop();
            attractT = 0;
            attractDustDone = false;
            plane.x = parkX;
            plane.y = parkY;
            plane.flame = 0;
            particles = [];
            drawIdleScene();
          }
        }
      }, { threshold: 0.35 });
      io.observe(stage);
    } else {
      stageVisible = true;
      if (!reduce) ensureLoop();
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (mode === 'playing' && !paused) setPaused(true);
        if (mode === 'idle') stopLoop();
      } else {
        if (mode === 'idle' && idleAnimating()) ensureLoop();
      }
      syncAudioState();
    });

    /* ---------- 尺寸变化 ---------- */
    var resizeTimer = 0;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        var rectNow = stage.getBoundingClientRect();
        // 仅舞台自身尺寸变化才重排；移动端地址栏展开/收起不影响舞台高度，也不会打断当前状态
        if (Math.abs(rectNow.width - lastStageW) < 1 && Math.abs(rectNow.height - lastStageH) < 1) return;
        if (mode !== 'idle') hardResetIdle();
        prepare();
        plane.x = parkX;
        plane.y = parkY;
        plane.ty = parkY;
        targetRow = 3;
        plane.flame = 0;
        attractT = 0;
        attractDustDone = false;
        particles = [];
        drawIdleScene();
        if (idleAnimating()) ensureLoop();
      }, 140);
    });

    /* ---------- 初始化 ---------- */
    prepare();
    plane.x = parkX;
    plane.y = parkY;
    plane.ty = parkY;
    targetRow = 3;
    plane.flame = 0;
    attractT = 0;
    attractDustDone = false;
    syncUI();
    stage.classList.add('is-ready');
    drawIdleScene();
    if (idleAnimating()) ensureLoop();
  })();
})();
