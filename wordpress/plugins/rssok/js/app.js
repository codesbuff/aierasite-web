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
     12. 收尾巨型字标随滚动横移
     ================================================================== */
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
      mark.style.setProperty('--mark-x', clamp(p, 0, 1).toFixed(4));
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();
})();