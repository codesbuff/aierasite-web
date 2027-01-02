/* AI Era Site — 全站多语言（简体中文 / 繁體中文 / English / 日本語 / 한국어 / Deutsch / Français）
 * 默认简体中文；切换语言写入 localStorage，也支持 URL 参数 ?lang=en。
 * 新增文案：在下面各语言的 DICT 里补同一个 key；插件/主题等条目翻译放在 assets/i18n/content.json。
 */
(function (global) {
  'use strict';

  var LANGS = [
    { code: 'zh-CN', label: '简体中文', short: '简' },
    { code: 'zh-TW', label: '繁體中文', short: '繁' },
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'ja', label: '日本語', short: '日' },
    { code: 'ko', label: '한국어', short: '한' },
    { code: 'de', label: 'Deutsch', short: 'DE' },
    { code: 'fr', label: 'Français', short: 'FR' }
  ];

  var DICT = {
  "zh-CN": {
    "meta": {
      "home": {
        "title": "AI 时代的网站应该是什么样的？- AI Era Site｜网站观与建站工具",
        "desc": "AI 时代的网站应该是什么样的？AI Era Site 认为网站应自己运转、替站长干活：分享 AI 建站理念，也做 WordPress/Typecho 主题插件、建站程序、网站管理工具与提效工具。",
        "keywords": "AI时代的网站,AI时代的网站应该是什么样的,AI网站,AI建站,AI建站理念,WordPress AI主题,Typecho AI插件,Typecho主题,建站程序,网站管理工具,网站提效工具,AI Era Site",
        "ogTitle": "AI 时代的网站应该是什么样的？- AI Era Site",
        "ogDesc": "网站不该由人伺候，而是自己运转、替站长干活。AI Era Site 分享 AI 时代的网站观，也做建站主题插件、程序与管理提效工具。"
      },
      "plugins": {
        "title": "WordPress 插件 · AI Era Site",
        "desc": "AI Era Site 自研的 WordPress 插件：写稿、审评论、做 SEO、自动采集、收录开源项目、聚合 RSS 阅读页，读取插件清单自动更新。",
        "keywords": "WordPress插件,AI写作,AI SEO,文章采集,开源项目收录,RSS聚合",
        "ogTitle": "WordPress 插件 · AI Era Site",
        "ogDesc": "装进 WordPress 就能用的自研插件：写稿、审评论、做 SEO、自动采集、收录开源项目、聚合 RSS 阅读页。"
      },
      "themes": {
        "title": "AI 时代的 WordPress 主题 - AI Era Site｜站长主题",
        "desc": "AI 时代的网站应该是什么样？AI Era Site 的 WordPress 主题从网站观出发，为站长打造清晰耐看的外观与阅读体验，换主题即可用。",
        "keywords": "AI时代的WordPress主题,WordPress AI主题,WordPress主题,AI建站主题,WordPress站长主题,WordPress博客主题,AI网站设计,AI Era Site",
        "ogTitle": "AI 时代的 WordPress 主题 - AI Era Site",
        "ogDesc": "从 AI 时代的网站观出发，为站长打造清晰耐看的 WordPress 主题。"
      },
      "tools": {
        "title": "AI 时代站长小工具 - AI Era Site｜网站管理与提效工具",
        "desc": "围绕 AI 时代的网站该怎么打理，AI Era Site 收拢站长日常会用到的网站管理工具与提效小工具，打开即用，清单持续更新。",
        "keywords": "AI时代的网站工具,站长小工具,网站管理工具,网站提效工具,AI建站工具,站长效率工具,在线网站工具,AI Era Site",
        "ogTitle": "AI 时代站长小工具 - AI Era Site",
        "ogDesc": "站长日常会用到的网站管理工具与提效小工具，打开即用。"
      },
      "software": {
        "title": "AI 时代建站程序与网站软件 - AI Era Site",
        "desc": "AI 时代的网站该怎么做？从网站建站程序到网站管理软件，AI Era Site 用 AI 打造拿来即用的网站程序与软件，让建站和运营更省心。",
        "keywords": "AI时代建站,建站程序,网站软件,AI建站程序,网站管理软件,Typecho建站,开源建站程序,网站工具,AI Era Site",
        "ogTitle": "AI 时代建站程序与网站软件 - AI Era Site",
        "ogDesc": "从网站建站程序到网站管理软件，用 AI 打造拿来即用的网站程序。"
      },
      "wordpress": {
        "title": "AI 时代的 WordPress 网站：主题与插件 - AI Era Site",
        "desc": "围绕 AI 时代的网站该是什么样，AI Era Site 为 WordPress 打造主题与插件：装进现有站点，让网站更省心、更会替站长干活。",
        "keywords": "AI时代的WordPress,AI WordPress,WordPress AI主题,WordPress AI插件,AI建站,WordPress建站,WordPress网站设计,WordPress管理,AI Era Site",
        "ogTitle": "AI 时代的 WordPress 网站：主题与插件 - AI Era Site",
        "ogDesc": "AI Era Site 的 WordPress 专区：围绕 AI 时代的网站观，提供 WordPress 主题与插件。"
      },
      "notfound": {
        "title": "页面不存在 - AI Era Site｜回到 AI 时代的网站观",
        "desc": "这个地址没有内容。回到 AI Era Site，一起看 AI 时代的网站应该是什么样的，找到建站理念、主题插件与站长工具。",
        "keywords": "AI Era Site,AI时代的网站,页面不存在,404",
        "ogTitle": "页面不存在 - AI Era Site",
        "ogDesc": "这个地址没有内容。"
      }
    },
    "g": {
      "skip": "跳到主要内容",
      "brandHome": "AI Era Site 首页",
      "menuOpen": "打开菜单",
      "langAria": "切换语言",
      "navAria": "主导航",
      "navAriaCat": "分类导航",
      "nav": {
        "products": "作品",
        "vision": "网站观",
        "categories": "分类",
        "plugins": "插件",
        "themes": "主题",
        "tools": "小工具",
        "software": "软件",
        "allPlugins": "全部插件"
      },
      "mobile": {
        "home": "首页",
        "plugins": "WordPress 插件",
        "themes": "WordPress 主题",
        "tools": "小工具",
        "software": "网站程序与软件",
        "productsSmall": "已发布的插件",
        "visionSmall": "AI 时代的网站该是什么样",
        "categoriesSmall": "插件 · 主题 · 小工具 · 软件"
      },
      "foot": {
        "tagline": "AI 时代的站长工具箱",
        "navAria": "页脚导航",
        "home": "首页",
        "plugins": "WordPress 插件",
        "themes": "WordPress 主题",
        "tools": "小工具",
        "software": "网站程序与软件",
        "top": "回到顶部",
        "topArrow": "回到顶部 ↑"
      },
      "menuLabel": "菜单",
      "mobileNavAria": "移动端导航"
    },
    "home": {
      "pillPre": "已上线",
      "pillPost": "个作品",
      "pillAi": "全部由 AI 开发",
      "title1": "AI 时代的网站，",
      "title2a": "应该",
      "title2hl": "自己运转",
      "title2b": "。",
      "lead": "不该是站长伺候网站，而是网站替站长干活。杂活交给 AI，时间还给你，你只管创作。",
      "ctaProducts": "看已发布作品",
      "ctaVision": "看看 AI 时代的网站",
      "heroStripLabel": "快速直达作品介绍",
      "bench": {
        "aria": "AI 时代的网站 · 互动演示",
        "title": "AI 时代的网站",
        "modeAuto": "自动演示",
        "modeManual": "点选查看",
        "modeReduced": "已停用动效",
        "taskAria": "看网站替你打理的一幕",
        "roleYou": "你",
        "handoffLabel": "交给你",
        "link": "插件介绍",
        "by": "由 {name} 接手",
        "linkAria": "{name}：打开插件介绍",
        "tasks": [
          {
            "chip": "你休息时",
            "tag": "网站自己值班",
            "prompt": "周末不想碰后台，网站能自己照顾自己吗？",
            "steps": [
              "网站自己完成日常打理",
              "该处理的事，AI 已经先做完",
              "只留一份简报，不堆一堆待办"
            ],
            "handoff": "你打开后台，没有待办，只有今天想写的话题。"
          },
          {
            "chip": "你创作时",
            "tag": "只做想做的事",
            "prompt": "今天我只有一个想法，剩下的网站会接住吗？",
            "steps": [
              "你写下想法，AI 顺着你的口吻成稿",
              "配图、排版、发布顺带就位",
              "该被看见的地方，网站自己安排好"
            ],
            "handoff": "你只管写，发布之前的琐事不用再操心。"
          },
          {
            "chip": "你离开时",
            "tag": "网站继续运转",
            "prompt": "出门一整天，网站还能照常开门吗？",
            "steps": [
              "内容照常，网站照常运转",
              "出了小状况，AI 自己绕路处理",
              "你回来时，一切已经恢复平静"
            ],
            "handoff": "不用盯着后台，网站有自己的节奏。"
          },
          {
            "chip": "有人来访时",
            "tag": "网站替你守着",
            "prompt": "半夜来了很多留言和噪音，会吵醒我吗？",
            "steps": [
              "噪音被默默拦下，不用你动手",
              "值得回的留言，AI 先拟好等你点头",
              "需要你知道的，才轻轻提醒你"
            ],
            "handoff": "你醒来只看到真正值得回的留言。"
          },
          {
            "chip": "往前看时",
            "tag": "朝着这个方向",
            "prompt": "AI 时代的网站，到这里就够了吗？",
            "steps": [
              "从替你干活，到更懂你的网站",
              "从被动响应，到主动打理",
              "我们正朝这个方向持续进化"
            ],
            "handoff": "不止于此，我们在为这个目标无限进步。"
          }
        ],
        "pause": "暂停",
        "play": "继续",
        "pauseAria": "暂停自动演示",
        "playAria": "继续自动演示",
        "modePaused": "已暂停",
        "stepNext": "下一项",
        "stepNextAria": "已停用自动演示，点击手动查看下一项"
      },
      "ui": {
        "scrollCue": "向下探索",
        "srPlugOn": "AI 已接通，网站开始自己运转",
        "srPlugOff": "AI 已拔下，网站回到手动打理",
        "srStackFull": "全部功能已收进一套插件",
        "srStackSome": "当前已收进 {n} 项功能",
        "srSpamClear": "已自动拦截 {s} 条垃圾评论，{r} 条读者评论已自动回复",
        "srSpamUndo": "已撤销审核清理，恢复全部评论",
        "srFocusOn": "已开启专注阅读，弱化垃圾评论并突出读者留言",
        "srFocusOff": "已关闭专注阅读",
        "srFilter": "当前筛选显示 {n} 个作品",
        "dockLabel": "真实能力",
        "dockAll": "查看全部",
        "dockGroupAria": "按能力域查看真实能力",
        "dockPanelAria": "真实能力清单",
        "dockScrollAria": "能力域能力清单（可滚动区域）"
      },
      "ticker": [
        "SMTP发信",
        "评论自动审核与回复",
        "SEO优化增强",
        "网站性能优化",
        "外链跳转提示",
        "关键词自动内链",
        "远程图片本地化处理",
        "内容批量采集",
        "AI模型接入",
        "AI写稿",
        "模型自动切换",
        "错别字纠正",
        "文章润色",
        "自动摘要",
        "RSS输出控制",
        "文章别名自动翻译",
        "文章自动封面"
      ],
      "products": {
        "title1": "做好的东西，",
        "title2": "装进网站就能用。",
        "note": "独立插件直接装，需要底座的会标明。",
        "noteLink": "查看全部插件",
        "filterAria": "按使用条件筛选作品",
        "filters": {
          "all": "全部",
          "solo": "独立可用",
          "dep": "需要主插件"
        },
        "noscript": "请启用 JavaScript 查看插件列表，或直接打开插件分类页。",
        "emptyTitle": "暂时没读到插件清单",
        "emptyDesc": "请稍后再试，或直接前往插件分类页查看。",
        "emptyCta": "打开插件分类页"
      },
      "vision": {
        "title1": "我们认为 AI 时代的网站",
        "title2": "应该是什么样子",
        "lead": "不该是站长伺候网站，而是网站替站长干活。",
        "compare": {
          "beforeTitle": "以前：人伺候网站",
          "afterTitle": "现在：网站替人干活",
          "handleAria": "拖动分隔线，对比以前的网站和 AI 时代的网站",
          "beforeBtn": "看以前",
          "afterBtn": "看现在",
          "cfgTitle": "后台里的待办",
          "configs": [
            {
              "k": "网站配置",
              "v": "一项项手动填"
            },
            {
              "k": "日常维护",
              "v": "自己盯着才放心"
            },
            {
              "k": "内容琐事",
              "v": "写完还要收拾半天"
            },
            {
              "k": "读者留言",
              "v": "半夜也得爬起来看"
            },
            {
              "k": "突发状况",
              "v": "报错了才发现"
            },
            {
              "k": "重复劳动",
              "v": "日复一日耗时间"
            }
          ],
          "cfgOk": "已经处理好",
          "cfgAiVal": "自动完成",
          "spamBadge": "条未读打扰",
          "errBadge": "个隐患",
          "queueTitle": "后台消息轰炸",
          "hoursBeforeLabel": "每周手动杂活",
          "hoursUnit": "小时",
          "aiListTitle": "网站正在替你运转",
          "afterItems": [
            "网站自己醒来，先把日常打理好",
            "内容与发布，顺着你的想法完成",
            "留言和杂事，AI 先替你处理妥当",
            "出了问题自己绕行，不用你守着",
            "时间重新回到你手里，只留给创作"
          ],
          "writeTitle": "留给你的事",
          "writePlaceholder": "今天想写点什么？",
          "afterHoursLabel": "你每周只需花",
          "healthOk": "网站自己运转中"
        },
        "plug": {
          "title": "不用研究复杂配置",
          "plugAria": "插拔 AI 模块，体验自动完成配置",
          "toggleBtnOff": "插上试试",
          "toggleBtnOn": "拔掉看看",
          "plugLabel": "AI 引擎",
          "socketLabel": "你的网站",
          "caps": [
            "配置自动完成",
            "日常自动打理",
            "内容顺手完成",
            "异常自己绕行",
            "时间还给创作"
          ],
          "manualItems": [
            "后台参数：一项项手动填",
            "日常维护：天天盯着才放心",
            "内容琐事：写完还要收拾",
            "突发状况：报错了才知道",
            "时间精力：全耗在杂活上"
          ],
          "doneBar": "AI 已接管，网站自己运转，零手动配置"
        },
        "stack": {
          "title": "不用到处去找插件",
          "mergeBtn": "收进一套",
          "splitBtn": "拆开看看",
          "packTitle": "一个 Castellan 就够",
          "looseCount": "{n} 个小插件要装要管",
          "packCount": "1 个插件装下全部 {n} 项功能",
          "chipAria": "{name}：点击移入或移出工具箱",
          "caps": [
            {
              "name": "SMTP发信",
              "warn": "配端口"
            },
            {
              "name": "评论审核回复",
              "warn": "人工审"
            },
            {
              "name": "SEO优化增强",
              "warn": "写模板"
            },
            {
              "name": "网站性能优化",
              "warn": "调缓存"
            },
            {
              "name": "外链跳转提示",
              "warn": "改代码"
            },
            {
              "name": "关键词自动内链",
              "warn": "手动加"
            },
            {
              "name": "远程图片本地化",
              "warn": "手动存"
            },
            {
              "name": "内容批量采集",
              "warn": "配规则"
            },
            {
              "name": "AI模型接入",
              "warn": "填Key"
            },
            {
              "name": "AI写稿",
              "warn": ""
            },
            {
              "name": "模型自动切换",
              "warn": "要值守"
            },
            {
              "name": "错别字纠正",
              "warn": "逐字看"
            },
            {
              "name": "文章润色",
              "warn": "逐句改"
            },
            {
              "name": "自动摘要",
              "warn": ""
            },
            {
              "name": "RSS输出控制",
              "warn": "改模板"
            },
            {
              "name": "别名自动翻译",
              "warn": "逐个翻"
            },
            {
              "name": "文章自动封面",
              "warn": "找图慢"
            }
          ]
        },
        "spam": {
          "title": "不被垃圾评论打扰",
          "focusLabel": "专注",
          "clearBtn": "AI 自动审核",
          "againBtn": "再审核一遍",
          "undoBtn": "撤销",
          "vortexAria": "AI 垃圾评论过滤器",
          "countBefore": "{n} 条待审",
          "countAfter": "拦截 {s} 条垃圾 · 剩 {r} 条读者评论",
          "replyPrefix": "AI 自动回复：",
          "realBadge": "读者",
          "spamBadge": "垃圾",
          "items": [
            {
              "author": "老周",
              "text": "开了 SMTP发信和模型自动切换，昨晚接口波动，留言通知一封没落。",
              "reply": "谢谢反馈！主线路异常时模型自动切换会接管，SMTP 邮件通知也会照常送达。",
              "spam": false
            },
            {
              "author": "crypto_bot77",
              "text": "免费空投福利币，点我主页链接秒到账，手慢无！",
              "reply": "",
              "spam": true
            },
            {
              "author": "Mika",
              "text": "关键词自动内链和文章别名自动翻译能一起开吗？担心旧链接失效。",
              "reply": "可以一起开。内链按关键词规则生成，别名翻译也会同步维护文章链接。",
              "spam": false
            },
            {
              "author": "外链推广V",
              "text": "专业代发外链、包上首页排名，加联系方式详聊！",
              "reply": "",
              "spam": true
            },
            {
              "author": "阿凯",
              "text": "远程图片本地化处理加文章自动封面太省事了，以前配图就要半小时。",
              "reply": "远程图会自动存进本地，封面直接生成，把时间留给写正文就好。",
              "spam": false
            },
            {
              "author": "seo_links99",
              "text": "Cheap backlinks! Buy 5000 links now, rank #1 fast >>>",
              "reply": "",
              "spam": true
            }
          ]
        },
        "time": {
          "title": "减少重复劳动，节省时间",
          "sliderAria": "拖动调整每周花在网站杂活上的小时数",
          "beforeLabel": "以前手动做杂活",
          "afterLabel": "AI 接手后你只花",
          "hoursUnit": "小时",
          "savedWeek": "每周省出",
          "articlesText": "够多写约 {n} 篇原创内容",
          "legendBefore": "人伺候网站",
          "legendAfter": "网站自动运转"
        },
        "manifesto": {
          "line1": "人伺候网站 · 复杂配置 · 重复劳动",
          "line2a": "网站自己运转，",
          "line2hl": "AI 处理杂事。",
          "line3a": "你的时间，只留给",
          "line3hl": "创作",
          "line3b": "。"
        },
        "horizon": {
          "nowLabel": "已上线",
          "nowText": "AI 已经开始替你打理网站",
          "nextLabel": "正在路上",
          "note": "AI 时代的网站不止于此。我们正朝这个方向持续进化，无限进步。",
          "items": [
            "全站语义搜索",
            "自动运维巡检",
            "内容 A/B 实验",
            "读者意图适配",
            "多语言全站本地化",
            "Agent 自主运营"
          ]
        }
      },
      "categories": {
        "title1": "按分类，",
        "title2": "直接找。",
        "noscript": "启用 JavaScript 查看各分类作品数量。"
      },
      "closing": {
        "t1": "网站少操心，",
        "t2": "内容多用心。",
        "cta": "去看全部插件"
      },
      "titleTerms": [
        "自己运转",
        "智能运维",
        "接入 AI",
        "编排任务",
        "审核内容",
        "解放时间",
        "减负增效",
        "无感托管",
        "主动审计",
        "洞察流量",
        "优化 SEO"
      ]
    },
    "catdef": {
      "plugins": {
        "title": "WordPress 插件",
        "short": "插件",
        "sub": "装进 WordPress 就能用",
        "kind": "WordPress 插件",
        "desc": "装进 WordPress 就能用的自研插件。有的独立可用，有的装在主插件 Castellan 上扩展功能。"
      },
      "themes": {
        "title": "WordPress 主题",
        "short": "主题",
        "sub": "换主题就能用",
        "kind": "WordPress 主题",
        "desc": "AI Era Site 自研的 WordPress 主题。"
      },
      "tools": {
        "title": "小工具",
        "short": "小工具",
        "sub": "站长日常用得上",
        "kind": "小工具",
        "desc": "站长日常会用到的自研小工具。"
      },
      "software": {
        "title": "网站程序与软件",
        "short": "软件",
        "sub": "拿来就能用的程序",
        "kind": "网站程序 / 软件",
        "desc": "AI Era Site 自研的网站程序与软件。"
      }
    },
    "cat": {
      "crumbAria": "面包屑",
      "unit": " 个作品",
      "search": {
        "plugins": "搜索插件名称或功能",
        "themes": "搜索主题名称或功能",
        "tools": "搜索工具名称或功能",
        "software": "搜索程序或软件名称"
      },
      "filterAll": "全部",
      "filterDep": "依赖 {name}",
      "filterDepGeneric": "带依赖",
      "filterSolo": "独立可用",
      "filterAria": {
        "plugins": "筛选插件",
        "themes": "筛选主题",
        "tools": "筛选工具",
        "software": "筛选网站程序与软件"
      },
      "empty": {
        "pluginsTitle": "还没有插件",
        "otherTitle": "这个分类还没有作品",
        "pluginsDesc": "新插件上线后会自动出现在这里。",
        "themesDesc": "新主题上线后会自动出现在这里。",
        "toolsDesc": "新工具上线后会自动出现在这里。",
        "softwareDesc": "新的网站程序或软件上线后会自动出现在这里。",
        "pluginsCta": "回首页看看",
        "otherCta": "先去看 WordPress 插件"
      },
      "noMatch": {
        "pluginsTitle": "没有找到匹配的插件",
        "title": "没有找到匹配的作品",
        "desc": "换个关键词，或者清空筛选再看看。"
      },
      "clear": "清空筛选",
      "errorTitle": "没读到清单",
      "errorDesc": "检查一下本分类的清单 json 是否存在且格式正确。",
      "card": {
        "solo": "独立可用",
        "dep": "依赖 {name}",
        "view": "查看介绍",
        "imgAlt": "{name} 界面预览"
      },
      "resultCount": "显示 {n} 个作品"
    },
    "hub": {
      "title": "WordPress 专区",
      "desc": "AI Era Site 为 WordPress 做的插件和主题，装进现有站点就能用。"
    },
    "e404": {
      "kicker": "404 · 页面不存在",
      "h1a": "这个地址",
      "h1em": "没有内容",
      "h1b": "。",
      "desc": "可能是链接写错了，或者页面已经搬家。回首页看看，或者去插件分类页逛逛。",
      "home": "回到首页",
      "plugins": "看 WordPress 插件",
      "footTag": "网站交给 AI，你只管创作。",
      "topLink": "WordPress 插件"
    }
  },
  "zh-TW": {
    "meta": {
      "home": {
        "title": "AI 時代的網站應該是什麼樣的？- AI Era Site｜網站觀與建站工具",
        "desc": "AI 時代的網站應該是什麼樣的？AI Era Site 認為網站應自己運轉、替站長幹活：分享 AI 建站理念，也做 WordPress/Typecho 主題外掛、建站程式、網站管理工具與提效工具。",
        "keywords": "AI時代的網站,AI時代的網站應該是什麼樣的,AI網站,AI建站,AI建站理念,WordPress AI主題,Typecho AI外掛,Typecho主題,建站程式,網站管理工具,網站提效工具,AI Era Site",
        "ogTitle": "AI 時代的網站應該是什麼樣的？- AI Era Site",
        "ogDesc": "網站不該由人伺候，而是自己運轉、替站長幹活。AI Era Site 分享 AI 時代的網站觀，也做建站主題外掛、程式與管理提效工具。"
      },
      "plugins": {
        "title": "WordPress 外掛 · AI Era Site",
        "desc": "AI Era Site 自研的 WordPress 外掛：寫稿、審留言、做 SEO、自動採集、收錄開源專案、聚合 RSS 閱讀頁，讀取外掛清單自動更新。",
        "keywords": "WordPress外掛,AI寫作,AI SEO,文章採集,開源專案收錄,RSS聚合",
        "ogTitle": "WordPress 外掛 · AI Era Site",
        "ogDesc": "裝進 WordPress 就能用的自研外掛：寫稿、審留言、做 SEO、自動採集、收錄開源專案、聚合 RSS 閱讀頁。"
      },
      "themes": {
        "title": "AI 時代的 WordPress 佈景主題 - AI Era Site",
        "desc": "AI 時代的網站應該是什麼樣？AI Era Site 的 WordPress 佈景主題從網站觀出發，為站長打造清晰耐看的外觀與閱讀體驗，換主題即可用。",
        "keywords": "AI時代的WordPress主題,WordPress AI主題,WordPress主題,AI建站主題,WordPress站長主題,WordPress部落格主題,AI網站設計,AI Era Site",
        "ogTitle": "AI 時代的 WordPress 佈景主題 - AI Era Site",
        "ogDesc": "從 AI 時代的網站觀出發，為站長打造清晰耐看的 WordPress 主題。"
      },
      "tools": {
        "title": "AI 時代站長小工具 - AI Era Site｜網站管理與提效工具",
        "desc": "圍繞 AI 時代的網站該怎麼打理，AI Era Site 收攏站長日常會用到的網站管理工具與提效小工具，打開即用，清單持續更新。",
        "keywords": "AI時代的網站工具,站長小工具,網站管理工具,網站提效工具,AI架站工具,站長效率工具,線上網站工具,AI Era Site",
        "ogTitle": "AI 時代站長小工具 - AI Era Site",
        "ogDesc": "站長日常會用到的網站管理工具與提效小工具，打開即用。"
      },
      "software": {
        "title": "AI 時代架站程式與網站軟體 - AI Era Site",
        "desc": "AI 時代的網站該怎麼做？從網站架站程式到網站管理軟體，AI Era Site 用 AI 打造拿來即用的網站程式與軟體，讓架站和營運更省心。",
        "keywords": "AI時代架站,架站程式,網站軟體,AI架站程式,網站管理軟體,Typecho架站,開源架站程式,網站工具,AI Era Site",
        "ogTitle": "AI 時代架站程式與網站軟體 - AI Era Site",
        "ogDesc": "從網站架站程式到網站管理軟體，用 AI 打造拿來即用的網站程式。"
      },
      "wordpress": {
        "title": "AI 時代的 WordPress 網站：主題與外掛 - AI Era Site",
        "desc": "圍繞 AI 時代的網站該是什麼樣，AI Era Site 為 WordPress 打造主題與外掛：裝進現有網站，讓網站更省心、更會替站長幹活。",
        "keywords": "AI時代的WordPress,AI WordPress,WordPress AI主題,WordPress AI外掛,AI建站,WordPress建站,WordPress網站設計,WordPress管理,AI Era Site",
        "ogTitle": "AI 時代的 WordPress 網站：主題與外掛 - AI Era Site",
        "ogDesc": "AI Era Site 的 WordPress 專區：圍繞 AI 時代的網站觀，提供 WordPress 主題與外掛。"
      },
      "notfound": {
        "title": "頁面不存在 - AI Era Site｜回到 AI 時代的網站觀",
        "desc": "這個網址沒有內容。回到 AI Era Site，一起看 AI 時代的網站應該是什麼樣的，找到建站理念、主題外掛與站長工具。",
        "keywords": "AI Era Site,AI時代的網站,頁面不存在,404",
        "ogTitle": "頁面不存在 - AI Era Site",
        "ogDesc": "這個網址沒有內容。"
      }
    },
    "g": {
      "skip": "跳到主要內容",
      "brandHome": "AI Era Site 首頁",
      "menuOpen": "開啟選單",
      "langAria": "切換語言",
      "navAria": "主導覽",
      "navAriaCat": "分類導覽",
      "nav": {
        "products": "作品",
        "vision": "網站觀",
        "categories": "分類",
        "plugins": "外掛",
        "themes": "佈景主題",
        "tools": "小工具",
        "software": "軟體",
        "allPlugins": "全部外掛"
      },
      "mobile": {
        "home": "首頁",
        "plugins": "WordPress 外掛",
        "themes": "WordPress 佈景主題",
        "tools": "小工具",
        "software": "網站程式與軟體",
        "productsSmall": "已發佈的外掛",
        "visionSmall": "AI 時代的網站該是什麼樣",
        "categoriesSmall": "外掛 · 佈景主題 · 小工具 · 軟體"
      },
      "foot": {
        "tagline": "AI 時代的站長工具箱",
        "navAria": "頁尾導覽",
        "home": "首頁",
        "plugins": "WordPress 外掛",
        "themes": "WordPress 佈景主題",
        "tools": "小工具",
        "software": "網站程式與軟體",
        "top": "回到頂部",
        "topArrow": "回到頂部 ↑"
      },
      "menuLabel": "選單",
      "mobileNavAria": "行動版導覽"
    },
    "home": {
      "pillPre": "已上線",
      "pillPost": "個作品",
      "pillAi": "全部由 AI 開發",
      "title1": "AI 時代的網站，",
      "title2a": "應該",
      "title2hl": "自己運轉",
      "title2b": "。",
      "lead": "不該是站長伺候網站，而是網站替站長幹活。雜活交給 AI，時間還給你，你只管創作。",
      "ctaProducts": "看已發佈作品",
      "ctaVision": "看看 AI 時代的網站",
      "heroStripLabel": "快速直達作品介紹",
      "bench": {
        "aria": "AI 時代的網站 · 互動演示",
        "title": "AI 時代的網站",
        "modeAuto": "自動示範",
        "modeManual": "點選查看",
        "modeReduced": "已停用動效",
        "taskAria": "看網站替你打理的一幕",
        "roleYou": "你",
        "handoffLabel": "交給你",
        "link": "外掛介紹",
        "by": "由 {name} 接手",
        "linkAria": "{name}：開啟外掛介紹",
        "tasks": [
          {
            "chip": "你休息時",
            "tag": "網站自己值班",
            "prompt": "週末不想碰後台，網站能自己照顧自己嗎？",
            "steps": [
              "網站自己完成日常打理",
              "該處理的事，AI 已經先做完",
              "只留一份簡報，不堆一堆待辦"
            ],
            "handoff": "你打開後台，沒有待辦，只有今天想寫的話題。"
          },
          {
            "chip": "你創作時",
            "tag": "只做想做的事",
            "prompt": "今天我只有一個想法，剩下的網站會接住嗎？",
            "steps": [
              "你寫下想法，AI 順著你的口吻成稿",
              "配圖、排版、發布順帶就位",
              "該被看見的地方，網站自己安排好"
            ],
            "handoff": "你只管寫，發布之前的瑣事不用再操心。"
          },
          {
            "chip": "你離開時",
            "tag": "網站繼續運轉",
            "prompt": "出門一整天，網站還能照常開門嗎？",
            "steps": [
              "內容照常，網站照常運轉",
              "出了小狀況，AI 自己繞路處理",
              "你回來時，一切已經恢復平靜"
            ],
            "handoff": "不用盯著後台，網站有自己的節奏。"
          },
          {
            "chip": "有人來訪時",
            "tag": "網站替你守著",
            "prompt": "半夜來了很多留言和噪音，會吵醒我嗎？",
            "steps": [
              "噪音被默默攔下，不用你動手",
              "值得回的留言，AI 先擬好等你點頭",
              "需要你知道的，才輕輕提醒你"
            ],
            "handoff": "你醒來只看到真正值得回的留言。"
          },
          {
            "chip": "往前看時",
            "tag": "朝著這個方向",
            "prompt": "AI 時代的網站，到這裡就夠了嗎？",
            "steps": [
              "從替你幹活，到更懂你的網站",
              "從被動回應，到主動打理",
              "我們正朝這個方向持續進化"
            ],
            "handoff": "不止於此，我們正在為這個目標無限進步。"
          }
        ],
        "pause": "暫停",
        "play": "繼續",
        "pauseAria": "暫停自動演示",
        "playAria": "繼續自動演示",
        "modePaused": "已暫停",
        "stepNext": "下一項",
        "stepNextAria": "已停用自動演示，點擊手動檢視下一項"
      },
      "ui": {
        "scrollCue": "向下探索",
        "srPlugOn": "AI 已接通，網站開始自己運轉",
        "srPlugOff": "AI 已拔下，網站回到手動打理",
        "srStackFull": "全部功能已收進一套外掛",
        "srStackSome": "目前已收進 {n} 項功能",
        "srSpamClear": "已自動攔截 {s} 條垃圾留言，{r} 條讀者留言已自動回覆",
        "srSpamUndo": "已復原審核清理，恢復全部留言",
        "srFocusOn": "已開啟專注閱讀，弱化垃圾留言並突出讀者留言",
        "srFocusOff": "已關閉專注閱讀",
        "srFilter": "目前篩選顯示 {n} 個作品",
        "dockLabel": "真實能力",
        "dockAll": "查看全部",
        "dockGroupAria": "依能力域查看真實能力",
        "dockPanelAria": "真實能力清單",
        "dockScrollAria": "能力域能力清單（可滾動區域）"
      },
      "ticker": [
        "SMTP發信",
        "留言自動審核與回覆",
        "SEO優化增強",
        "網站效能最佳化",
        "外鏈跳轉提示",
        "關鍵字自動內鏈",
        "遠端圖片本地處理",
        "內容批次採集",
        "AI模型接入",
        "AI寫稿",
        "模型自動切換",
        "錯別字糾正",
        "文章潤色",
        "自動摘要",
        "RSS輸出控制",
        "文章別名自動翻譯",
        "文章自動封面"
      ],
      "products": {
        "title1": "做好的東西，",
        "title2": "裝進網站就能用。",
        "note": "獨立外掛直接裝，需要主程式底座的會標明。",
        "noteLink": "查看全部外掛",
        "filterAria": "按使用條件篩選作品",
        "filters": {
          "all": "全部",
          "solo": "獨立可用",
          "dep": "需要主外掛"
        },
        "noscript": "請啟用 JavaScript 查看外掛列表，或直接開啟外掛分類頁。",
        "emptyTitle": "暫時沒讀到外掛清單",
        "emptyDesc": "請稍後再試，或直接前往外掛分類頁查看。",
        "emptyCta": "開啟外掛分類頁"
      },
      "vision": {
        "title1": "我們認為 AI 時代的網站",
        "title2": "應該是什麼樣子",
        "lead": "不該是站長伺候網站，而是網站替站長幹活。",
        "compare": {
          "beforeTitle": "以前：人伺候網站",
          "afterTitle": "現在：網站替人幹活",
          "handleAria": "拖動分隔線，對比以前網站和 AI 時代的網站",
          "beforeBtn": "看以前",
          "afterBtn": "看現在",
          "cfgTitle": "後台裡的待辦",
          "configs": [
            {
              "k": "網站配置",
              "v": "一項項手動填"
            },
            {
              "k": "日常維護",
              "v": "自己盯著才放心"
            },
            {
              "k": "內容瑣事",
              "v": "寫完還要收拾半天"
            },
            {
              "k": "讀者留言",
              "v": "半夜也得爬起來看"
            },
            {
              "k": "突發狀況",
              "v": "報錯了才發現"
            },
            {
              "k": "重複勞動",
              "v": "日復一日耗時間"
            }
          ],
          "cfgOk": "已經處理好",
          "cfgAiVal": "自動完成",
          "spamBadge": "條未讀打擾",
          "errBadge": "個隱患",
          "queueTitle": "後台訊息轟炸",
          "hoursBeforeLabel": "每週手動雜活",
          "hoursUnit": "小時",
          "aiListTitle": "網站正在替你運轉",
          "afterItems": [
            "網站自己醒來，先把日常打理好",
            "內容與發布，順著你的想法完成",
            "留言和雜事，AI 先替你處理妥當",
            "出了問題自己繞行，不用你守著",
            "時間重新回到你手裡，只留給創作"
          ],
          "writeTitle": "留給你的事",
          "writePlaceholder": "今天想寫點什麼？",
          "afterHoursLabel": "你每週只需花",
          "healthOk": "網站自己運轉中"
        },
        "plug": {
          "title": "不用研究複雜設定",
          "plugAria": "插拔 AI 模組，體驗自動完成設定",
          "toggleBtnOff": "插上試試",
          "toggleBtnOn": "拔掉看看",
          "plugLabel": "AI 引擎",
          "socketLabel": "你的網站",
          "caps": [
            "配置自動完成",
            "日常自動打理",
            "內容順手完成",
            "異常自己繞行",
            "時間還給創作"
          ],
          "manualItems": [
            "後台參數：一項項手動填",
            "日常維護：天天盯著才放心",
            "內容瑣事：寫完還要收拾",
            "突發狀況：報錯了才知道",
            "時間精力：全耗在雜活上"
          ],
          "doneBar": "AI 已接管，網站自己運轉，零手動配置"
        },
        "stack": {
          "title": "不用到處去找外掛",
          "mergeBtn": "收進一套",
          "splitBtn": "拆開看看",
          "packTitle": "一個 Castellan 就夠",
          "looseCount": "{n} 個小外掛要裝要管",
          "packCount": "1 個外掛裝下全部 {n} 項功能",
          "chipAria": "{name}：點擊移入或移出工具箱",
          "caps": [
            {
              "name": "SMTP發信",
              "warn": "配埠號"
            },
            {
              "name": "留言審核回覆",
              "warn": "人工審"
            },
            {
              "name": "SEO優化增強",
              "warn": "寫模板"
            },
            {
              "name": "網站效能優化",
              "warn": "調快取"
            },
            {
              "name": "外鏈跳轉提示",
              "warn": "改程式"
            },
            {
              "name": "關鍵字自動內鏈",
              "warn": "手動加"
            },
            {
              "name": "遠端圖片本地化",
              "warn": "手動存"
            },
            {
              "name": "內容批次採集",
              "warn": "配規則"
            },
            {
              "name": "AI模型接入",
              "warn": "填Key"
            },
            {
              "name": "AI寫稿",
              "warn": ""
            },
            {
              "name": "模型自動切換",
              "warn": "要值守"
            },
            {
              "name": "錯別字糾正",
              "warn": "逐字看"
            },
            {
              "name": "文章潤色",
              "warn": "逐句改"
            },
            {
              "name": "自動摘要",
              "warn": ""
            },
            {
              "name": "RSS輸出控制",
              "warn": "改模板"
            },
            {
              "name": "別名自動翻譯",
              "warn": "逐個翻"
            },
            {
              "name": "文章自動封面",
              "warn": "找圖慢"
            }
          ]
        },
        "spam": {
          "title": "不被垃圾留言打擾",
          "focusLabel": "專注",
          "clearBtn": "AI 自動審核",
          "againBtn": "再審核一遍",
          "undoBtn": "復原",
          "vortexAria": "AI 垃圾留言過濾器",
          "countBefore": "{n} 則待審",
          "countAfter": "攔截 {s} 則垃圾 · 剩 {r} 則讀者留言",
          "replyPrefix": "AI 自動回覆：",
          "realBadge": "讀者",
          "spamBadge": "垃圾",
          "items": [
            {
              "author": "老周",
              "text": "開了 SMTP發信和模型自動切換，昨晚接口波動，留言通知一封沒落。",
              "reply": "謝謝回饋！主線路異常時模型自動切換會接管，SMTP 郵件通知也會照常送達。",
              "spam": false
            },
            {
              "author": "crypto_bot77",
              "text": "免費空投福利幣，點我主頁連結秒到帳，手慢無！",
              "reply": "",
              "spam": true
            },
            {
              "author": "Mika",
              "text": "關鍵字自動內鏈和文章別名自動翻譯能一起開嗎？擔心舊連結失效。",
              "reply": "可以一起開。內鏈按關鍵字規則生成，別名翻譯也會同步維護文章連結。",
              "spam": false
            },
            {
              "author": "外鏈推廣V",
              "text": "專業代發外鏈、包上首頁排名，加聯絡方式詳聊！",
              "reply": "",
              "spam": true
            },
            {
              "author": "阿凱",
              "text": "遠端圖片本地處理加文章自動封面太省事了，以前配圖就要半小時。",
              "reply": "遠端圖會自動存進本地，封面直接生成，把時間留給寫正文就好。",
              "spam": false
            },
            {
              "author": "seo_links99",
              "text": "Cheap backlinks! Buy 5000 links now, rank #1 fast >>>",
              "reply": "",
              "spam": true
            }
          ]
        },
        "time": {
          "title": "減少重複勞動，節省時間",
          "sliderAria": "拖動調整每週花在網站雜活上的小時數",
          "beforeLabel": "以前手動做雜活",
          "afterLabel": "AI 接手後你只花",
          "hoursUnit": "小時",
          "savedWeek": "每週省出",
          "articlesText": "夠多寫約 {n} 篇原創內容",
          "legendBefore": "人伺候網站",
          "legendAfter": "網站自動運轉"
        },
        "manifesto": {
          "line1": "人伺候網站 · 複雜配置 · 重複勞動",
          "line2a": "網站自己運轉，",
          "line2hl": "AI 處理雜事。",
          "line3a": "你的時間，只留給",
          "line3hl": "創作",
          "line3b": "。"
        },
        "horizon": {
          "nowLabel": "已上線",
          "nowText": "AI 已經開始替你打理網站",
          "nextLabel": "正在路上",
          "note": "AI 時代的網站不止於此。我們正朝這個方向持續進化，無限進步。",
          "items": [
            "全站語義搜尋",
            "自動維運巡檢",
            "內容 A/B 實驗",
            "讀者意圖適配",
            "多語言全站在地化",
            "Agent 自主營運"
          ]
        }
      },
      "categories": {
        "title1": "按分類，",
        "title2": "直接找。",
        "noscript": "啟用 JavaScript 查看各分類作品數量。"
      },
      "closing": {
        "t1": "網站少操心，",
        "t2": "內容多用心。",
        "cta": "去看全部外掛"
      },
      "titleTerms": [
        "自己運轉",
        "智慧維運",
        "接入 AI",
        "編排任務",
        "審核內容",
        "解放時間",
        "減負增效",
        "無感託管",
        "主動審計",
        "洞察流量",
        "優化 SEO"
      ]
    },
    "catdef": {
      "plugins": {
        "title": "WordPress 外掛",
        "short": "外掛",
        "sub": "裝進 WordPress 就能用",
        "kind": "WordPress 外掛",
        "desc": "裝進 WordPress 就能用的自研外掛。有的獨立可用，有的裝在主外掛 Castellan 上擴充功能。"
      },
      "themes": {
        "title": "WordPress 佈景主題",
        "short": "佈景主題",
        "sub": "換佈景主題就能用",
        "kind": "WordPress 佈景主題",
        "desc": "AI Era Site 自研的 WordPress 佈景主題。"
      },
      "tools": {
        "title": "小工具",
        "short": "小工具",
        "sub": "站長日常用得上",
        "kind": "小工具",
        "desc": "站長日常會用到的自研小工具。"
      },
      "software": {
        "title": "網站程式與軟體",
        "short": "軟體",
        "sub": "拿來就能用的程式",
        "kind": "網站程式 / 軟體",
        "desc": "AI Era Site 自研的網站程式與軟體。"
      }
    },
    "cat": {
      "crumbAria": "麵包屑",
      "unit": " 個作品",
      "search": {
        "plugins": "搜尋外掛名稱或功能",
        "themes": "搜尋佈景主題名稱或功能",
        "tools": "搜尋工具名稱或功能",
        "software": "搜尋程式或軟體名稱"
      },
      "filterAll": "全部",
      "filterDep": "依賴 {name}",
      "filterDepGeneric": "需搭配外掛",
      "filterSolo": "獨立可用",
      "filterAria": {
        "plugins": "篩選外掛",
        "themes": "篩選佈景主題",
        "tools": "篩選工具",
        "software": "篩選網站程式與軟體"
      },
      "empty": {
        "pluginsTitle": "還沒有外掛",
        "otherTitle": "這個分類還沒有作品",
        "pluginsDesc": "新外掛上線後會自動出現在這裡。",
        "themesDesc": "新佈景主題上線後會自動出現在這裡。",
        "toolsDesc": "新工具上線後會自動出現在這裡。",
        "softwareDesc": "新的網站程式或軟體上線後會自動出現在這裡。",
        "pluginsCta": "回首頁看看",
        "otherCta": "先去看 WordPress 外掛"
      },
      "noMatch": {
        "pluginsTitle": "沒有找到符合的外掛",
        "title": "沒有找到符合的作品",
        "desc": "換個關鍵字，或者清空篩選再看看。"
      },
      "clear": "清空篩選",
      "errorTitle": "沒讀到清單",
      "errorDesc": "檢查一下本分類的清單 json 是否存在且格式正確。",
      "card": {
        "solo": "獨立可用",
        "dep": "依賴 {name}",
        "view": "查看介紹",
        "imgAlt": "{name} 介面預覽"
      },
      "resultCount": "顯示 {n} 個作品"
    },
    "hub": {
      "title": "WordPress 專區",
      "desc": "AI Era Site 為 WordPress 做的外掛和佈景主題，裝進現有網站就能用。"
    },
    "e404": {
      "kicker": "404 · 頁面不存在",
      "h1a": "這個網址",
      "h1em": "沒有內容",
      "h1b": "。",
      "desc": "可能是連結寫錯了，或者頁面已經搬家。回首頁看看，或者去外掛分類頁逛逛。",
      "home": "回到首頁",
      "plugins": "看 WordPress 外掛",
      "footTag": "網站交給 AI，你只管創作。",
      "topLink": "WordPress 外掛"
    }
  },
  "en": {
    "meta": {
      "home": {
        "title": "What Should a Website Look Like in the AI Era? - AI Era Site",
        "desc": "AI-era sites should run themselves. Ideas, WordPress/Typecho themes and plugins, site software, tools by AI Era Site.",
        "keywords": "AI-era website,what should a website look like,WordPress AI theme,Typecho plugin,Typecho theme,site builder",
        "ogTitle": "What Should a Website Look Like in the AI Era? - AI Era Site",
        "ogDesc": "Sites should run themselves. AI Era Site builds WordPress/Typecho themes, plugins, site software and tools."
      },
      "plugins": {
        "title": "WordPress Plugins · AI Era Site",
        "desc": "Self-built WordPress plugins for drafting, comments, SEO, scraping, repo indexing and RSS reading · updated from JSON.",
        "keywords": "WordPress plugins,AI writing,AI SEO,content scraping,open-source indexing,RSS reader",
        "ogTitle": "WordPress Plugins · AI Era Site",
        "ogDesc": "Install on WordPress and go: drafting, comment moderation, SEO, scraping, repo indexing and RSS reading."
      },
      "themes": {
        "title": "AI-Era WordPress Themes - AI Era Site",
        "desc": "AI Era Site WordPress themes answer what an AI-era website should look like: clean design, easy switch, great reading.",
        "keywords": "WordPress AI theme,AI-era WordPress theme,WordPress theme,AI website design,blog theme,site owner theme",
        "ogTitle": "AI-Era WordPress Themes - AI Era Site",
        "ogDesc": "WordPress themes built around our vision for AI-era websites: clean, readable and easy to switch."
      },
      "tools": {
        "title": "AI-Era Site Tools - AI Era Site | Management & Productivity",
        "desc": "Tools for running an AI-era website: site management and daily productivity helpers from AI Era Site, ready to use.",
        "keywords": "AI-era website tools,website management tools,productivity tools,site owner tools,online site tools,AI website tools",
        "ogTitle": "AI-Era Site Tools - AI Era Site",
        "ogDesc": "Practical site management and productivity tools for AI-era websites, ready to use."
      },
      "software": {
        "title": "AI-Era Website Software & Site Builders - AI Era Site",
        "desc": "What should an AI-era site be built with? Site builders, website software and tools by AI Era Site.",
        "keywords": "AI-era website builder,site builder software,website software,AI site builder,site management software,webmaster tools",
        "ogTitle": "AI-Era Website Software & Site Builders - AI Era Site",
        "ogDesc": "Site builders, website software and management programs for AI-era websites."
      },
      "wordpress": {
        "title": "AI-Era WordPress Sites: Themes & Plugins - AI Era Site",
        "desc": "What should an AI-era WordPress site look like? AI Era Site builds themes and plugins that make sites easier to run.",
        "keywords": "AI-era WordPress,WordPress AI theme,WordPress AI plugin,AI website design,WordPress site builder,WordPress tools",
        "ogTitle": "AI-Era WordPress Sites: Themes & Plugins - AI Era Site",
        "ogDesc": "The AI Era Site WordPress hub: themes and plugins built around our vision for AI-era websites."
      },
      "notfound": {
        "title": "Page Not Found - AI Era Site",
        "desc": "This page has no content. Return to AI Era Site and explore what an AI-era website should look like.",
        "keywords": "AI Era Site,AI-era website,page not found,404",
        "ogTitle": "Page Not Found - AI Era Site",
        "ogDesc": "This page has no content."
      }
    },
    "g": {
      "skip": "Skip to content",
      "brandHome": "AI Era Site home",
      "menuOpen": "Open menu",
      "langAria": "Change language",
      "navAria": "Main navigation",
      "navAriaCat": "Category navigation",
      "nav": {
        "products": "Work",
        "vision": "Our vision",
        "categories": "Categories",
        "plugins": "Plugins",
        "themes": "Themes",
        "tools": "Tools",
        "software": "Software",
        "allPlugins": "All plugins"
      },
      "mobile": {
        "home": "Home",
        "plugins": "WordPress plugins",
        "themes": "WordPress themes",
        "tools": "Tools",
        "software": "Website apps & software",
        "productsSmall": "Published plugins",
        "visionSmall": "What an AI-era site should feel like",
        "categoriesSmall": "Plugins · Themes · Tools · Software"
      },
      "foot": {
        "tagline": "The site owner’s toolkit for the AI era",
        "navAria": "Footer navigation",
        "home": "Home",
        "plugins": "WordPress plugins",
        "themes": "WordPress themes",
        "tools": "Tools",
        "software": "Website apps & software",
        "top": "Back to top",
        "topArrow": "Back to top ↑"
      },
      "menuLabel": "Menu",
      "mobileNavAria": "Mobile navigation"
    },
    "home": {
      "pillPre": "Live:",
      "pillPost": "releases",
      "pillAi": "all built with AI",
      "title1": "In the AI era, a website",
      "title2a": "should ",
      "title2hl": "run itself",
      "title2b": ".",
      "lead": "Your site shouldn't need you to babysit it. Let the website do the work, let AI handle the chores, and keep your time for creating.",
      "ctaProducts": "See what we built",
      "ctaVision": "Explore our vision",
      "heroStripLabel": "Jump to a product",
      "bench": {
        "aria": "What an AI-era website looks like · interactive demo",
        "title": "An AI-era website",
        "modeAuto": "Auto demo",
        "modeManual": "Manual view",
        "modeReduced": "Motion off",
        "taskAria": "See a moment of your site taking care of itself",
        "roleYou": "You",
        "handoffLabel": "Over to you",
        "link": "Plugin page",
        "by": "Handled by {name}",
        "linkAria": "{name}: open plugin page",
        "tasks": [
          {
            "chip": "While you rest",
            "tag": "The site keeps watch",
            "prompt": "It's the weekend. Can the site take care of itself?",
            "steps": [
              "The site handles its daily routine on its own",
              "Whatever needs doing, AI has already finished",
              "You get one brief, not a pile of to-dos"
            ],
            "handoff": "You open the dashboard to no backlog — only today's idea."
          },
          {
            "chip": "While you create",
            "tag": "Only what you love",
            "prompt": "I have just one idea today. Will the site catch the rest?",
            "steps": [
              "You write the idea; AI drafts it in your voice",
              "Covers, layout and publish fall into place",
              "The site makes sure it reaches the right people"
            ],
            "handoff": "You only write. The chores before publishing are gone."
          },
          {
            "chip": "While you're away",
            "tag": "The site keeps running",
            "prompt": "Out all day — will the site stay open as usual?",
            "steps": [
              "Content flows and the site stays up",
              "When something hiccups, AI finds another way",
              "By the time you're back, all is calm again"
            ],
            "handoff": "No dashboard watch. The site keeps its own rhythm."
          },
          {
            "chip": "When readers visit",
            "tag": "The site stands guard",
            "prompt": "Late-night comments and noise — will they wake me?",
            "steps": [
              "Noise is quietly filtered out, no action needed",
              "Worthwhile replies are drafted for your nod",
              "Only what matters reaches you"
            ],
            "handoff": "You wake up to the comments that truly deserve a reply."
          },
          {
            "chip": "Looking ahead",
            "tag": "Toward that horizon",
            "prompt": "Is this all an AI-era website can be?",
            "steps": [
              "From doing work for you to knowing your site",
              "From reacting to taking initiative",
              "We keep evolving in this direction"
            ],
            "handoff": "Not the end. We keep improving toward this goal."
          }
        ],
        "pause": "Pause",
        "play": "Play",
        "pauseAria": "Pause automatic demo",
        "playAria": "Resume automatic demo",
        "modePaused": "Paused",
        "stepNext": "Next",
        "stepNextAria": "Auto demo off. Show next task manually"
      },
      "ui": {
        "scrollCue": "Explore below",
        "srPlugOn": "AI connected. The site starts running itself.",
        "srPlugOff": "AI unplugged. The site is back to manual care.",
        "srStackFull": "All features packed into one plugin",
        "srStackSome": "{n} features packed so far",
        "srSpamClear": "Blocked {s} spam comments and auto-replied to {r} reader comments",
        "srSpamUndo": "Cleared review undone, all comments restored",
        "srFocusOn": "Focus mode on: spam dimmed and reader comments highlighted",
        "srFocusOff": "Focus mode off",
        "srFilter": "Showing {n} plugins in this filter",
        "dockLabel": "Real features",
        "dockAll": "View all",
        "dockGroupAria": "Browse real features by area",
        "dockPanelAria": "List of real features",
        "dockScrollAria": "Capability list (scrollable region)"
      },
      "ticker": [
        "SMTP Mail",
        "Comment Auto-Moderation & Reply",
        "SEO Enhancement",
        "Site Performance Optimization",
        "External Link Notice",
        "Auto Keyword Internal Links",
        "Remote Image Localization",
        "Batch Content Import",
        "AI Model Integration",
        "AI Writing",
        "Model Auto-Switch",
        "Typo Correction",
        "Article Polishing",
        "Auto Summary",
        "RSS Output Control",
        "Slug Auto-Translation",
        "Auto Cover Image"
      ],
      "products": {
        "title1": "Built to install,",
        "title2": "ready to work.",
        "note": "Standalone plugins work on their own; dependencies are marked.",
        "noteLink": "View all plugins",
        "filterAria": "Filter products by requirement",
        "filters": {
          "all": "All",
          "solo": "Standalone",
          "dep": "Needs base plugin"
        },
        "noscript": "Enable JavaScript to load the product list, or open the plugins category page.",
        "emptyTitle": "Couldn’t load the plugin list",
        "emptyDesc": "Please try again later, or head straight to the plugins category page.",
        "emptyCta": "Open plugins category"
      },
      "vision": {
        "title1": "What an AI-era website",
        "title2": "should look like",
        "lead": "Your site shouldn't need you to babysit it. The website should work for you.",
        "compare": {
          "beforeTitle": "Before: you serve the site",
          "afterTitle": "Now: the site works for you",
          "handleAria": "Drag divider to compare a traditional site with an AI-era site",
          "beforeBtn": "Before",
          "afterBtn": "After",
          "cfgTitle": "Backlog in the dashboard",
          "configs": [
            {
              "k": "Site setup",
              "v": "Filled in by hand"
            },
            {
              "k": "Upkeep",
              "v": "Only safe if you watch"
            },
            {
              "k": "Content chores",
              "v": "Tidy up after every post"
            },
            {
              "k": "Reader comments",
              "v": "You get up at midnight"
            },
            {
              "k": "Surprises",
              "v": "Found out after it breaks"
            },
            {
              "k": "Busywork",
              "v": "Same grind every day"
            }
          ],
          "cfgOk": "already handled",
          "cfgAiVal": "Done automatically",
          "spamBadge": "unread distractions",
          "errBadge": "risks",
          "queueTitle": "Inbox overload",
          "hoursBeforeLabel": "Manual chores per week",
          "hoursUnit": "hrs",
          "aiListTitle": "The site is running for you",
          "afterItems": [
            "The site wakes up and handles the daily routine",
            "Content and publishing follow your idea",
            "AI takes care of comments and chores first",
            "Problems route around themselves",
            "Time goes back to what you want to create"
          ],
          "writeTitle": "All that's left for you",
          "writePlaceholder": "What do you want to say today?",
          "afterHoursLabel": "Your weekly time",
          "healthOk": "The site is running itself"
        },
        "plug": {
          "title": "No complex setup",
          "plugAria": "Plug or unplug the AI module to toggle auto-configuration",
          "toggleBtnOff": "Plug it in",
          "toggleBtnOn": "Unplug",
          "plugLabel": "AI engine",
          "socketLabel": "Your site",
          "caps": [
            "Setup handled",
            "Daily care handled",
            "Content falls into place",
            "Problems route around",
            "Time back for creating"
          ],
          "manualItems": [
            "Site settings: fill in by hand",
            "Upkeep: watch it every day",
            "Content chores: tidy up after",
            "Surprises: find out when it breaks",
            "Time and energy: all spent on chores"
          ],
          "doneBar": "AI is in. The site runs itself, with no manual setup."
        },
        "stack": {
          "title": "Stop hunting for plugins",
          "mergeBtn": "Bundle into one",
          "splitBtn": "Unpack them",
          "packTitle": "One Castellan is enough",
          "looseCount": "{n} tiny plugins to install and maintain",
          "packCount": "One plugin for all {n} features",
          "chipAria": "{name}: click to move in or out of the toolbox",
          "caps": [
            {
              "name": "SMTP Mail",
              "warn": "Ports"
            },
            {
              "name": "Comment Review",
              "warn": "Manual"
            },
            {
              "name": "SEO Boost",
              "warn": "Templates"
            },
            {
              "name": "Site Speed",
              "warn": "Cache"
            },
            {
              "name": "Link Notice",
              "warn": "Code"
            },
            {
              "name": "Internal Links",
              "warn": "Hand-typed"
            },
            {
              "name": "Image Localization",
              "warn": "Upload"
            },
            {
              "name": "Batch Import",
              "warn": "Rules"
            },
            {
              "name": "AI Model API",
              "warn": "API keys"
            },
            {
              "name": "AI Writing",
              "warn": ""
            },
            {
              "name": "Model Failover",
              "warn": "Watch"
            },
            {
              "name": "Typo Check",
              "warn": "Proofread"
            },
            {
              "name": "Polishing",
              "warn": "Edit"
            },
            {
              "name": "Auto Summary",
              "warn": ""
            },
            {
              "name": "RSS Control",
              "warn": "Templates"
            },
            {
              "name": "Slug Translate",
              "warn": "Per post"
            },
            {
              "name": "Auto Cover",
              "warn": "Hunt images"
            }
          ]
        },
        "spam": {
          "title": "Never bothered by spam",
          "focusLabel": "Focus",
          "clearBtn": "Run AI Review",
          "againBtn": "Review Again",
          "undoBtn": "Undo",
          "vortexAria": "AI spam filter",
          "countBefore": "{n} pending",
          "countAfter": "{s} spam blocked · {r} reader comments left",
          "replyPrefix": "AI auto-reply: ",
          "realBadge": "Reader",
          "spamBadge": "Spam",
          "items": [
            {
              "author": "Dan",
              "text": "SMTP Mail plus Model Auto-Switch saved my night. An API hiccup hit and every comment notice still arrived.",
              "reply": "Glad it held up! Model Auto-Switch handles API timeouts and SMTP Mail retries delivery.",
              "spam": false
            },
            {
              "author": "crypto_bot77",
              "text": "Free token airdrop, click my profile link for instant payout!!",
              "reply": "",
              "spam": true
            },
            {
              "author": "Mika",
              "text": "Can Auto Internal Links and Slug Auto-Translation run together without breaking old URLs?",
              "reply": "Yes. Keyword links and translated slugs update together so existing URLs stay valid.",
              "spam": false
            },
            {
              "author": "rank_boost_pro",
              "text": "We sell high-DA backlinks. Guaranteed page-one ranking, message us today!",
              "reply": "",
              "spam": true
            },
            {
              "author": "Alex",
              "text": "Remote Image Localization and Auto Cover Image cut my publishing prep from 30 minutes to seconds.",
              "reply": "Remote images copy straight to your server and covers generate automatically.",
              "spam": false
            },
            {
              "author": "seo_links99",
              "text": "Cheap backlinks! Buy 5000 links now, rank #1 fast >>>",
              "reply": "",
              "spam": true
            }
          ]
        },
        "time": {
          "title": "Cut busywork, save hours",
          "sliderAria": "Adjust weekly hours spent on site maintenance",
          "beforeLabel": "Manual chores before",
          "afterLabel": "With AI you spend",
          "hoursUnit": "hrs",
          "savedWeek": "Saved every week",
          "articlesText": "Enough for ~{n} extra original posts",
          "legendBefore": "Serving the site by hand",
          "legendAfter": "The site runs itself"
        },
        "manifesto": {
          "line1": "Serving the site · Manual setup · Busywork",
          "line2a": "The site runs itself. ",
          "line2hl": "AI handles the chores.",
          "line3a": "Your time belongs to ",
          "line3hl": "creating",
          "line3b": "."
        },
        "horizon": {
          "nowLabel": "Live now",
          "nowText": "AI is already running your site",
          "nextLabel": "On the way",
          "note": "An AI-era website does not stop here. We keep evolving toward this goal, endlessly.",
          "items": [
            "Site-wide semantic search",
            "Automated ops checks",
            "Content A/B experiments",
            "Reader-intent adaptation",
            "Full-site localization",
            "Autonomous agent operations"
          ]
        }
      },
      "categories": {
        "title1": "Browse ",
        "title2": "by category.",
        "noscript": "Enable JavaScript to see category counts."
      },
      "closing": {
        "t1": "Less site upkeep,",
        "t2": "more creating.",
        "cta": "Explore all plugins"
      },
      "titleTerms": [
        "run itself",
        "self-operate",
        "be AI-native",
        "run workflows",
        "vet comments",
        "free up time",
        "cut busywork",
        "self-manage",
        "audit security",
        "read traffic",
        "optimize SEO"
      ]
    },
    "catdef": {
      "plugins": {
        "title": "WordPress plugins",
        "short": "Plugins",
        "sub": "Install on WordPress and go",
        "kind": "WordPress plugin",
        "desc": "Self-built plugins that work as soon as you install them on WordPress. Some run standalone; others extend the main Castellan plugin."
      },
      "themes": {
        "title": "WordPress themes",
        "short": "Themes",
        "sub": "Switch and go",
        "kind": "WordPress theme",
        "desc": "Self-built WordPress themes from AI Era Site."
      },
      "tools": {
        "title": "Small tools",
        "short": "Tools",
        "sub": "Handy for site owners",
        "kind": "Tool",
        "desc": "Small self-built tools for everyday site work."
      },
      "software": {
        "title": "Web apps & software",
        "short": "Software",
        "sub": "Ready-to-run programs",
        "kind": "Web app / Software",
        "desc": "Self-built web apps and software from AI Era Site."
      }
    },
    "cat": {
      "crumbAria": "Breadcrumb",
      "unit": " items",
      "search": {
        "plugins": "Search plugin name or feature",
        "themes": "Search theme name or feature",
        "tools": "Search tool name or feature",
        "software": "Search app or software name"
      },
      "filterAll": "All",
      "filterDep": "Needs {name}",
      "filterDepGeneric": "Has dependency",
      "filterSolo": "Standalone",
      "filterAria": {
        "plugins": "Filter plugins",
        "themes": "Filter themes",
        "tools": "Filter tools",
        "software": "Filter apps and software"
      },
      "empty": {
        "pluginsTitle": "No plugins yet",
        "otherTitle": "Nothing in this category yet",
        "pluginsDesc": "New plugins appear here automatically once published.",
        "themesDesc": "New themes appear here automatically once published.",
        "toolsDesc": "New tools appear here automatically once published.",
        "softwareDesc": "New web apps and software appear here automatically once published.",
        "pluginsCta": "Back to home",
        "otherCta": "See WordPress plugins first"
      },
      "noMatch": {
        "pluginsTitle": "No matching plugins",
        "title": "No matching items",
        "desc": "Try another keyword, or clear the filters."
      },
      "clear": "Clear filters",
      "errorTitle": "Couldn’t read the list",
      "errorDesc": "Check that this category’s JSON manifest exists and is valid.",
      "card": {
        "solo": "Standalone",
        "dep": "Needs {name}",
        "view": "View details",
        "imgAlt": "{name} preview"
      },
      "resultCount": "Showing {n} items"
    },
    "hub": {
      "title": "WordPress hub",
      "desc": "Plugins and themes by AI Era Site for WordPress — install on your existing site and go."
    },
    "e404": {
      "kicker": "404 · Page not found",
      "h1a": "Nothing ",
      "h1em": "here",
      "h1b": ".",
      "desc": "The link may be wrong, or the page has moved. Head back home or browse the plugins.",
      "home": "Back home",
      "plugins": "See WordPress plugins",
      "footTag": "Hand your site to AI — you just create.",
      "topLink": "WordPress plugins"
    }
  },
  "ja": {
    "meta": {
      "home": {
        "title": "AI時代のウェブサイトとは？- AI Era Site｜サイト観と構築ツール",
        "desc": "AI時代のウェブサイトはどうあるべきか。AI Era Siteは「サイトが自ら動き、運営者の仕事を減らす」考えを発信し、WordPress・Typechoのテーマとプラグイン、構築プログラム、サイト管理・効率化ツールを作っています。",
        "keywords": "AI時代のウェブサイト,AI時代のサイト,AIサイト構築,AIウェブサイト,WordPress AIテーマ,Typechoプラグイン,Typechoテーマ,サイト構築プログラム,サイト管理ツール,効率化ツール,AI Era Site",
        "ogTitle": "AI時代のウェブサイトとは？- AI Era Site",
        "ogDesc": "サイトは人が世話するものではなく自ら動くもの。AI Era SiteはAI時代のサイト観を発信し、テーマ・プラグイン・構築プログラム・管理ツールを作ります。"
      },
      "plugins": {
        "title": "WordPress プラグイン · AI Era Site",
        "desc": "AI Era Site の自作 WordPress プラグイン：記事執筆、コメント審査、SEO、自動収集、オープンソース収録、RSS リーディングページ。JSON から自動更新。",
        "keywords": "WordPressプラグイン,AI執筆,AI SEO,記事収集,オープンソース収録,RSS集約",
        "ogTitle": "WordPress プラグイン · AI Era Site",
        "ogDesc": "WordPress に入れるだけで使える自作プラグイン：執筆、コメント審査、SEO、自動収集、オープンソース収録、RSS リーディングページ。"
      },
      "themes": {
        "title": "AI時代のWordPressテーマ - AI Era Site",
        "desc": "AI時代のウェブサイトはどうあるべきか。AI Era SiteのWordPressテーマは、その考えをもとに読みやすく飽きのこないデザインを目指します。",
        "keywords": "AI時代のWordPressテーマ,WordPress AIテーマ,WordPressテーマ,AIサイト制作テーマ,ブログテーマ,サイトデザイン,AI Era Site",
        "ogTitle": "AI時代のWordPressテーマ - AI Era Site",
        "ogDesc": "AI時代のサイト観をもとに、読みやすく飽きのこないWordPressテーマを。"
      },
      "tools": {
        "title": "AI時代のサイト運営ツール - AI Era Site",
        "desc": "AI時代のサイトはどう手入れするか。AI Era Siteはサイト管理や日々の効率化に使える小さなツールをまとめ、すぐ使える形で公開しています。",
        "keywords": "AI時代のサイト運営,サイト運営ツール,サイト管理ツール,効率化ツール,AIサイト制作,Webマスター向けツール,オンラインツール,AI Era Site",
        "ogTitle": "AI時代のサイト運営ツール - AI Era Site",
        "ogDesc": "サイト管理や日々の効率化に使える小さなツールを、すぐ使える形で。"
      },
      "software": {
        "title": "AI時代のサイト構築プログラム・ソフト - AI Era Site",
        "desc": "AI時代のサイトは何で作るか。AI Era Siteはサイト構築プログラムからサイト管理ソフトまで、AIで作ったすぐ使えるプログラムを提供します。",
        "keywords": "AI時代のサイト構築,サイト構築プログラム,サイトソフト,AIサイト制作,サイト管理ソフト,Typecho構築,オープンソース構築,サイトツール,AI Era Site",
        "ogTitle": "AI時代のサイト構築プログラム・ソフト - AI Era Site",
        "ogDesc": "サイト構築プログラムからサイト管理ソフトまで、AIで作ったすぐ使えるプログラム。"
      },
      "wordpress": {
        "title": "AI時代のWordPressサイト：テーマとプラグイン - AI Era Site",
        "desc": "AI時代のサイトはどうあるべきか。AI Era SiteはWordPress向けにテーマとプラグインを作り、既存サイトをもっと運営しやすくします。",
        "keywords": "AI時代のWordPress,AI WordPress,WordPress AIテーマ,WordPress AIプラグイン,AIサイト構築,WordPress構築,WordPressデザイン,サイト管理,AI Era Site",
        "ogTitle": "AI時代のWordPressサイト：テーマとプラグイン - AI Era Site",
        "ogDesc": "AI Era SiteのWordPress専用ページ。AI時代のサイト観をもとにテーマとプラグインを提供します。"
      },
      "notfound": {
        "title": "ページが見つかりません - AI Era Site",
        "desc": "このページには内容がありません。AI Era Siteのトップへ戻り、AI時代のウェブサイトとは何かをご覧ください。",
        "keywords": "AI Era Site,AI時代のウェブサイト,ページが見つかりません,404",
        "ogTitle": "ページが見つかりません - AI Era Site",
        "ogDesc": "このページには内容がありません。"
      }
    },
    "g": {
      "skip": "本文へスキップ",
      "brandHome": "AI Era Site トップ",
      "menuOpen": "メニューを開く",
      "langAria": "言語を切り替える",
      "navAria": "メインナビ",
      "navAriaCat": "カテゴリナビ",
      "nav": {
        "products": "作品",
        "vision": "サイト像",
        "categories": "カテゴリ",
        "plugins": "プラグイン",
        "themes": "テーマ",
        "tools": "ツール",
        "software": "ソフト",
        "allPlugins": "すべてのプラグイン"
      },
      "mobile": {
        "home": "トップ",
        "plugins": "WordPress プラグイン",
        "themes": "WordPress テーマ",
        "tools": "小さなツール",
        "software": "ウェブアプリ・ソフトウェア",
        "productsSmall": "公開中のプラグイン",
        "visionSmall": "AI 時代のサイトのあるべき姿",
        "categoriesSmall": "プラグイン · テーマ · ツール · ソフト"
      },
      "foot": {
        "tagline": "AI 時代のサイト運営ツールボックス",
        "navAria": "フッターナビ",
        "home": "トップ",
        "plugins": "WordPress プラグイン",
        "themes": "WordPress テーマ",
        "tools": "小さなツール",
        "software": "ウェブアプリ・ソフトウェア",
        "top": "ページ上部へ",
        "topArrow": "ページ上部へ ↑"
      },
      "menuLabel": "メニュー",
      "mobileNavAria": "モバイルナビゲーション"
    },
    "home": {
      "pillPre": "公開中",
      "pillPost": "作品",
      "pillAi": "すべて AI が開発",
      "title1": "AI 時代のサイトは、",
      "title2a": "自ら",
      "title2hl": "動くべき",
      "title2b": "。",
      "lead": "サイトに振り回されるのではなく、サイトがあなたのために働く。雑務は AI に任せ、時間は創作に残す。",
      "ctaProducts": "公開中の作品を見る",
      "ctaVision": "私たちの考えるサイト像",
      "heroStripLabel": "作品へ直接移動",
      "bench": {
        "aria": "AI 時代のサイト · インタラクティブデモ",
        "title": "AI 時代のサイト",
        "modeAuto": "自動デモ",
        "modeManual": "クリックで表示",
        "modeReduced": "動きを停止",
        "taskAria": "サイトが自分で動く一場面を見る",
        "roleYou": "あなた",
        "handoffLabel": "引き継ぎ",
        "link": "プラグイン紹介",
        "by": "{name} が担当",
        "linkAria": "{name}：プラグイン紹介を開く",
        "tasks": [
          {
            "chip": "あなたが休むとき",
            "tag": "サイトが見張る",
            "prompt": "週末は管理画面を開きたくない。サイトは自分でやっていける？",
            "steps": [
              "サイトが日々の手入れを自分でこなす",
              "やるべきことは AI が先に終えている",
              "残るのは簡潔なレポートだけ、todo の山はない"
            ],
            "handoff": "管理画面を開くと、todo はゼロ。今日書きたい話題だけがある。"
          },
          {
            "chip": "あなたが創るとき",
            "tag": "好きなことだけ",
            "prompt": "今日のアイデアは一つだけ。あとはサイトが受け止めてくれる？",
            "steps": [
              "書いたアイデアを AI があなたの口調で原稿に",
              "画像もレイアウトも公開もそのまま整う",
              "届くべき相手に届くようサイトが手配する"
            ],
            "handoff": "書くことだけに集中。公開前の雑務はもうない。"
          },
          {
            "chip": "あなたが離れるとき",
            "tag": "サイトは動き続ける",
            "prompt": "一日中外出しても、サイトはいつも通り開いている？",
            "steps": [
              "コンテンツもサイトもいつも通り動く",
              "小さな不調は AI が別ルートで処理",
              "戻ったときには、すべて静かに整っている"
            ],
            "handoff": "管理画面を見張らなくていい。サイトには自分のリズムがある。"
          },
          {
            "chip": "誰かが訪れるとき",
            "tag": "サイトが見守る",
            "prompt": "深夜にコメントやノイズが増えても、起こされない？",
            "steps": [
              "ノイズは静かに除外され、手を出す必要はない",
              "返す価値のあるコメントは AI が下書きし、あなたの承認を待つ",
              "知る必要があることだけ、そっと知らせてくれる"
            ],
            "handoff": "目覚めたとき、本当に返す価値のあるコメントだけが見える。"
          },
          {
            "chip": "先を見るとき",
            "tag": "この方向へ",
            "prompt": "AI 時代のサイトは、ここで完成なのだろうか？",
            "steps": [
              "あなたの代わりに働く段階から、サイトを理解する段階へ",
              "受け身の対応から、自ら動く段階へ",
              "私たちはこの方向へ進化し続けている"
            ],
            "handoff": "まだ終わらない。この目標に向けて、限りなく前進する。"
          }
        ],
        "pause": "一時停止",
        "play": "再開",
        "pauseAria": "自動デモを一時停止",
        "playAria": "自動デモを再開",
        "modePaused": "一時停止中",
        "stepNext": "次の項目",
        "stepNextAria": "自動デモをオフにしています。クリックで次の項目を表示"
      },
      "ui": {
        "scrollCue": "下へスクロール",
        "srPlugOn": "AI を接続しました。サイトが自ら動き始めます。",
        "srPlugOff": "AI を外しました。サイトは手動の手入れに戻ります。",
        "srStackFull": "すべての機能を 1 つのプラグインにまとめました",
        "srStackSome": "{n} 個の機能をまとめています",
        "srSpamClear": "スパム {s} 件を遮断し、読者コメント {r} 件に自動返信しました",
        "srSpamUndo": "審査の実行を取り消し、全コメントを元に戻しました",
        "srFocusOn": "集中モードをオンにし、スパムを薄くして読者コメントを強調しています",
        "srFocusOff": "集中モードをオフにしました",
        "srFilter": "条件に一致する作品は {n} 件です",
        "dockLabel": "実機能",
        "dockAll": "すべて見る",
        "dockGroupAria": "領域別に実機能を見る",
        "dockPanelAria": "実機能リスト",
        "dockScrollAria": "機能リスト（スクロール領域）"
      },
      "ticker": [
        "SMTP送信",
        "コメント自動審査と返信",
        "SEO最適化",
        "サイト高速化",
        "外部リンク注意書き",
        "キーワード自動内部リンク",
        "外部画像のローカル保存",
        "コンテンツ一括収集",
        "AIモデル接続",
        "AI執筆",
        "モデル自動切替",
        "誤字脱字修正",
        "文章の推敲",
        "自動要約",
        "RSS出力制御",
        "スラッグ自動翻訳",
        "アイキャッチ自動生成"
      ],
      "products": {
        "title1": "作ったものは、",
        "title2": "入れてすぐ動く。",
        "note": "単体で動くものはそのまま、依存があるものは明記しています。",
        "noteLink": "すべてのプラグイン",
        "filterAria": "条件で作品を絞り込む",
        "filters": {
          "all": "すべて",
          "solo": "単体で使える",
          "dep": "本体プラグイン必要"
        },
        "noscript": "JavaScript を有効にすると一覧を読み込みます。プラグイン一覧ページからもご覧いただけます。",
        "emptyTitle": "プラグイン一覧を読み込めません",
        "emptyDesc": "時間を置いて再度お試しいただくか、プラグイン一覧ページへお進みください。",
        "emptyCta": "プラグイン一覧を開く"
      },
      "vision": {
        "title1": "私たちが考える AI 時代",
        "title2": "サイトのあるべき姿",
        "lead": "サイトに振り回されるのではなく、サイトがあなたのために働く。",
        "compare": {
          "beforeTitle": "以前：人がサイトに仕える",
          "afterTitle": "今：サイトが人のために働く",
          "handleAria": "仕切りをドラッグして以前のサイトと AI 時代のサイトを比較",
          "beforeBtn": "以前",
          "afterBtn": "AI 時代",
          "cfgTitle": "管理画面のやる事",
          "configs": [
            {
              "k": "サイト設定",
              "v": "一つずつ手入力"
            },
            {
              "k": "日々の保守",
              "v": "見張ってないと不安"
            },
            {
              "k": "コンテンツの雑務",
              "v": "書いた後に片付け"
            },
            {
              "k": "読者のコメント",
              "v": "夜中も起きて確認"
            },
            {
              "k": "突然の不調",
              "v": "壊れてから気づく"
            },
            {
              "k": "繰り返し作業",
              "v": "毎日同じことの繰り返し"
            }
          ],
          "cfgOk": "すでに処理済み",
          "cfgAiVal": "自動で完了",
          "spamBadge": "件の未読ノイズ",
          "errBadge": "件のリスク",
          "queueTitle": "通知の洪水",
          "hoursBeforeLabel": "週の手作業時間",
          "hoursUnit": "時間",
          "aiListTitle": "サイトがあなたの代わりに稼働中",
          "afterItems": [
            "サイトが目覚め、日々の手入れを先に済ませる",
            "コンテンツも公開も、あなたのアイデアに沿って整う",
            "コメントや雑務は AI が先に引き受ける",
            "不調は自分で迂回し、あなたが見張らなくていい",
            "時間は再びあなたの手に、創作のために"
          ],
          "writeTitle": "あなたがやること",
          "writePlaceholder": "今日は何を書きますか？",
          "afterHoursLabel": "週に必要な時間",
          "healthOk": "サイトが自ら稼働中"
        },
        "plug": {
          "title": "複雑な設定はいらない",
          "plugAria": "AI モジュールを差し込み・取り外して自動設定を体験",
          "toggleBtnOff": "挿してみる",
          "toggleBtnOn": "外してみる",
          "plugLabel": "AI エンジン",
          "socketLabel": "あなたのサイト",
          "caps": [
            "設定は自動完了",
            "日々の手入れも自動",
            "コンテンツも自然に整う",
            "不調は自分で迂回",
            "時間は創作へ戻る"
          ],
          "manualItems": [
            "サイト設定：一つずつ手入力",
            "日々の保守：毎日見張る",
            "コンテンツの雑務：書いた後に片付け",
            "突然の不調：壊れてから気づく",
            "時間と気力：雑務にすべて消える"
          ],
          "doneBar": "AI を接続。サイトは自ら動き、手動設定は不要。"
        },
        "stack": {
          "title": "プラグイン探しの旅は終わり",
          "mergeBtn": "まとめる",
          "splitBtn": "分ける",
          "packTitle": "Castellan ひとつで十分",
          "looseCount": "{n} 個の小さなプラグインを管理",
          "packCount": "1 つのプラグインで {n} 機能すべて",
          "chipAria": "{name}：クリックでツールボックスに入れる・出す",
          "caps": [
            {
              "name": "SMTP送信",
              "warn": "ポート設定"
            },
            {
              "name": "コメント審査返信",
              "warn": "人手確認"
            },
            {
              "name": "SEO最適化",
              "warn": "雛形作り"
            },
            {
              "name": "サイト高速化",
              "warn": "キャッシュ"
            },
            {
              "name": "外部リンク注意",
              "warn": "コード編集"
            },
            {
              "name": "自動内部リンク",
              "warn": "手作業"
            },
            {
              "name": "画像ローカル保存",
              "warn": "手動保存"
            },
            {
              "name": "一括収集",
              "warn": "ルール設定"
            },
            {
              "name": "AIモデル接続",
              "warn": "APIキー"
            },
            {
              "name": "AI執筆",
              "warn": ""
            },
            {
              "name": "モデル自動切替",
              "warn": "監視"
            },
            {
              "name": "誤字脱字修正",
              "warn": "校閲"
            },
            {
              "name": "文章の推敲",
              "warn": "推敲"
            },
            {
              "name": "自動要約",
              "warn": ""
            },
            {
              "name": "RSS出力制御",
              "warn": "テンプレート"
            },
            {
              "name": "スラッグ翻訳",
              "warn": "1件ずつ"
            },
            {
              "name": "自動アイキャッチ",
              "warn": "画像探し"
            }
          ]
        },
        "spam": {
          "title": "スパムに邪魔されない",
          "focusLabel": "集中",
          "clearBtn": "AI 自動審査",
          "againBtn": "もう一度審査",
          "undoBtn": "元に戻す",
          "vortexAria": "AI スパムフィルター",
          "countBefore": "未審査 {n} 件",
          "countAfter": "スパム {s} 件遮断 · 読者コメント {r} 件",
          "replyPrefix": "AI の自動返信：",
          "realBadge": "読者",
          "spamBadge": "スパム",
          "items": [
            {
              "author": "佐藤",
              "text": "SMTP送信とモデル自動切替を入れたら、昨夜APIが不安定でもコメント通知が1通も欠けませんでした。",
              "reply": "ご利用ありがとうございます。主回線の障害時はモデル自動切替が引き継ぎ、SMTP通知も届きます。",
              "spam": false
            },
            {
              "author": "crypto_bot77",
              "text": "無料トークン配布中！プロフィールのリンクを今すぐクリック！！",
              "reply": "",
              "spam": true
            },
            {
              "author": "Mika",
              "text": "キーワード自動内部リンクとスラッグ自動翻訳は併用できますか？古いURLが心配です。",
              "reply": "併用できます。キーワードのリンク生成と翻訳スラッグは連動して記事URLを保ちます。",
              "spam": false
            },
            {
              "author": "link_master88",
              "text": "高品質被リンクを大量販売。検索1位を保証、今すぐご相談を！",
              "reply": "",
              "spam": true
            },
            {
              "author": "ケン",
              "text": "外部画像のローカル保存とアイキャッチ自動生成のおかげで、画像準備の30分が消えました。",
              "reply": "外部画像は自動でサーバーに保存され、アイキャッチも生成されます。執筆に集中してください。",
              "spam": false
            },
            {
              "author": "seo_links99",
              "text": "Cheap backlinks! Buy 5000 links now, rank #1 fast >>>",
              "reply": "",
              "spam": true
            }
          ]
        },
        "time": {
          "title": "繰り返し作業を減らし、時間を生む",
          "sliderAria": "週にサイトの雑務へ使う時間を調整",
          "beforeLabel": "以前の手作業",
          "afterLabel": "AI 導入後の作業",
          "hoursUnit": "時間",
          "savedWeek": "毎週浮く時間",
          "articlesText": "オリジナル記事をあと約 {n} 本書ける時間",
          "legendBefore": "人がサイトを管理",
          "legendAfter": "サイトが自動で稼働"
        },
        "manifesto": {
          "line1": "人がサイトに仕える · 複雑な設定 · 繰り返し作業",
          "line2a": "回すのはサイト、",
          "line2hl": "雑務は AI。",
          "line3a": "あなたの時間は、",
          "line3hl": "創作",
          "line3b": "だけに。"
        },
        "horizon": {
          "nowLabel": "公開中",
          "nowText": "AI はすでにあなたのサイトを動かしている",
          "nextLabel": "これから",
          "note": "AI 時代のサイトはここで終わりません。私たちはこの目標に向けて進化を続けています。",
          "items": [
            "サイト全体のセマンティック検索",
            "自動運用チェック",
            "コンテンツ A/B 実験",
            "読者意図に合わせた表示",
            "多言語サイト全体のローカライズ",
            "Agent による自律運営"
          ]
        }
      },
      "categories": {
        "title1": "カテゴリから、",
        "title2": "すぐ探す。",
        "noscript": "JavaScript を有効にすると件数が表示されます。"
      },
      "closing": {
        "t1": "サイトの心配を減らし、",
        "t2": "中身に集中する。",
        "cta": "すべてのプラグインを見る"
      },
      "titleTerms": [
        "動くべき",
        "運用する",
        "AIを導入する",
        "業務を処理する",
        "内容を審査する",
        "時間を解放する",
        "無駄を省く",
        "手間を減らす",
        "安全を監査する",
        "流入を分析する",
        "SEOを高める"
      ]
    },
    "catdef": {
      "plugins": {
        "title": "WordPress プラグイン",
        "short": "プラグイン",
        "sub": "WordPress に入れるだけ",
        "kind": "WordPress プラグイン",
        "desc": "WordPress に入れるだけで使える自作プラグイン。単体で動くものと、メインプラグイン Castellan に載せて機能を広げるものがあります。"
      },
      "themes": {
        "title": "WordPress テーマ",
        "short": "テーマ",
        "sub": "切り替えるだけ",
        "kind": "WordPress テーマ",
        "desc": "AI Era Site の自作 WordPress テーマ。"
      },
      "tools": {
        "title": "小さなツール",
        "short": "ツール",
        "sub": "日々の運営に",
        "kind": "ツール",
        "desc": "サイト運営の日常に役立つ自作ツール。"
      },
      "software": {
        "title": "ウェブアプリ・ソフトウェア",
        "short": "ソフト",
        "sub": "すぐ使えるプログラム",
        "kind": "ウェブアプリ / ソフトウェア",
        "desc": "AI Era Site の自作ウェブアプリとソフトウェア。"
      }
    },
    "cat": {
      "crumbAria": "パンくずリスト",
      "unit": " 件",
      "search": {
        "plugins": "プラグイン名や機能を検索",
        "themes": "テーマ名や機能を検索",
        "tools": "ツール名や機能を検索",
        "software": "アプリやソフト名を検索"
      },
      "filterAll": "すべて",
      "filterDep": "{name} が必要",
      "filterDepGeneric": "依存あり",
      "filterSolo": "単体で動作",
      "filterAria": {
        "plugins": "プラグインを絞り込む",
        "themes": "テーマを絞り込む",
        "tools": "ツールを絞り込む",
        "software": "ウェブアプリ・ソフトウェアを絞り込む"
      },
      "empty": {
        "pluginsTitle": "プラグインはまだありません",
        "otherTitle": "このカテゴリにはまだ作品がありません",
        "pluginsDesc": "新しいプラグインが公開されると、ここに自動で表示されます。",
        "themesDesc": "新しいテーマが公開されると、ここに自動で表示されます。",
        "toolsDesc": "新しいツールが公開されると、ここに自動で表示されます。",
        "softwareDesc": "新しいウェブアプリやソフトが公開されると、ここに自動で表示されます。",
        "pluginsCta": "トップへ戻る",
        "otherCta": "まず WordPress プラグインを見る"
      },
      "noMatch": {
        "pluginsTitle": "一致するプラグインがありません",
        "title": "一致する作品がありません",
        "desc": "別のキーワードを試すか、絞り込みを解除してください。"
      },
      "clear": "絞り込みを解除",
      "errorTitle": "一覧を読み込めませんでした",
      "errorDesc": "このカテゴリの一覧 JSON が存在し、形式が正しいか確認してください。",
      "card": {
        "solo": "単体で動作",
        "dep": "{name} が必要",
        "view": "紹介を見る",
        "imgAlt": "{name} の画面プレビュー"
      },
      "resultCount": "作品を {n} 件表示"
    },
    "hub": {
      "title": "WordPress コーナー",
      "desc": "AI Era Site が WordPress 向けに作ったプラグインとテーマ。既存のサイトに入れるだけ。"
    },
    "e404": {
      "kicker": "404 · ページが見つかりません",
      "h1a": "この URL に",
      "h1em": "コンテンツはありません",
      "h1b": "。",
      "desc": "リンクが間違っているか、ページが移動した可能性があります。トップへ戻るか、プラグインページをご覧ください。",
      "home": "トップへ戻る",
      "plugins": "WordPress プラグインを見る",
      "footTag": "サイトは AI に、あなたは創作だけ。",
      "topLink": "WordPress プラグイン"
    }
  },
  "ko": {
    "meta": {
      "home": {
        "title": "AI 시대의 웹사이트는 어떤 모습이어야 할까? - AI Era Site",
        "desc": "AI 시대의 웹사이트는 무엇이어야 할까요? AI Era Site는 스스로 운영되는 사이트라는 생각을 나누고 WordPress·Typecho 테마와 플러그인, 사이트 구축 프로그램, 관리·업무 효율 도구를 만듭니다.",
        "keywords": "AI 시대의 웹사이트,AI 시대 웹사이트란,AI 사이트 제작,WordPress AI 테마,Typecho 플러그인,Typecho 테마,사이트 구축 프로그램,사이트 관리 도구,업무 효율 도구,AI Era Site",
        "ogTitle": "AI 시대의 웹사이트는 어떤 모습이어야 할까? - AI Era Site",
        "ogDesc": "사이트는 사람이 떠받드는 것이 아니라 스스로 돌아가야 합니다. AI Era Site는 AI 시대의 사이트관을 나누고 테마·플러그인·구축 프로그램·관리 도구를 만듭니다."
      },
      "plugins": {
        "title": "WordPress 플러그인 · AI Era Site",
        "desc": "AI Era Site의 자체 제작 WordPress 플러그인: 글쓰기, 댓글 검토, SEO, 자동 수집, 오픈소스 수록, RSS 읽기 페이지. JSON에서 자동 갱신.",
        "keywords": "WordPress플러그인,AI글쓰기,AI SEO,글수집,오픈소스수록,RSS수집",
        "ogTitle": "WordPress 플러그인 · AI Era Site",
        "ogDesc": "WordPress에 설치하면 바로 쓰는 자체 플러그인: 글쓰기, 댓글 검토, SEO, 자동 수집, 오픈소스 수록, RSS 읽기 페이지."
      },
      "themes": {
        "title": "AI 시대 WordPress 테마 - AI Era Site",
        "desc": "AI 시대의 웹사이트는 어떠해야 할까요? AI Era Site의 WordPress 테마는 그 생각에서 출발해 읽기 편하고 질리지 않는 화면을 만듭니다.",
        "keywords": "AI 시대 WordPress 테마,WordPress AI 테마,WordPress 테마,AI 사이트 테마,블로그 테마,사이트 디자인,AI Era Site",
        "ogTitle": "AI 시대 WordPress 테마 - AI Era Site",
        "ogDesc": "AI 시대의 사이트관에서 출발한 읽기 편하고 질리지 않는 WordPress 테마."
      },
      "tools": {
        "title": "AI 시대 사이트 운영 도구 - AI Era Site",
        "desc": "AI 시대의 사이트는 어떻게 관리할까요? AI Era Site는 사이트 운영과 일상 업무 효율을 돕는 작은 도구를 모아 바로 쓸 수 있게 제공합니다.",
        "keywords": "AI 시대 사이트 운영,사이트 운영 도구,사이트 관리 도구,업무 효율 도구,AI 사이트 제작,웹마스터 도구,온라인 도구,AI Era Site",
        "ogTitle": "AI 시대 사이트 운영 도구 - AI Era Site",
        "ogDesc": "사이트 운영과 일상 업무 효율을 돕는 작은 도구, 바로 쓸 수 있게."
      },
      "software": {
        "title": "AI 시대 사이트 구축 프로그램·소프트웨어 - AI Era Site",
        "desc": "AI 시대의 사이트는 무엇으로 만들까요? AI Era Site는 사이트 구축 프로그램부터 관리 소프트웨어까지 AI로 만든 바로 쓰는 프로그램을 제공합니다.",
        "keywords": "AI 시대 사이트 구축,사이트 구축 프로그램,사이트 소프트웨어,AI 사이트 제작,사이트 관리 소프트웨어,Typecho 구축,오픈소스 구축,사이트 도구,AI Era Site",
        "ogTitle": "AI 시대 사이트 구축 프로그램·소프트웨어 - AI Era Site",
        "ogDesc": "사이트 구축 프로그램부터 관리 소프트웨어까지, AI로 만든 바로 쓰는 프로그램."
      },
      "wordpress": {
        "title": "AI 시대 WordPress 사이트: 테마와 플러그인 - AI Era Site",
        "desc": "AI 시대의 사이트는 어떠해야 할까요? AI Era Site는 WordPress 테마와 플러그인으로 기존 사이트 운영을 더 수월하게 만듭니다.",
        "keywords": "AI 시대 WordPress,AI WordPress,WordPress AI 테마,WordPress AI 플러그인,AI 사이트 제작,WordPress 구축,WordPress 디자인,사이트 관리,AI Era Site",
        "ogTitle": "AI 시대 WordPress 사이트: 테마와 플러그인 - AI Era Site",
        "ogDesc": "AI Era Site의 WordPress 공간: AI 시대의 사이트관을 담은 테마와 플러그인."
      },
      "notfound": {
        "title": "페이지를 찾을 수 없습니다 - AI Era Site",
        "desc": "이 주소에는 내용이 없습니다. AI Era Site 홈으로 돌아가 AI 시대의 웹사이트란 무엇인지 살펴보세요.",
        "keywords": "AI Era Site,AI 시대의 웹사이트,페이지 없음,404",
        "ogTitle": "페이지를 찾을 수 없습니다 - AI Era Site",
        "ogDesc": "이 주소에는 내용이 없습니다."
      }
    },
    "g": {
      "skip": "본문으로 건너뛰기",
      "brandHome": "AI Era Site 홈",
      "menuOpen": "메뉴 열기",
      "langAria": "언어 전환",
      "navAria": "주요 메뉴",
      "navAriaCat": "카테고리 메뉴",
      "nav": {
        "products": "작품",
        "vision": "웹사이트관",
        "categories": "카테고리",
        "plugins": "플러그인",
        "themes": "테마",
        "tools": "도구",
        "software": "소프트웨어",
        "allPlugins": "모든 플러그인"
      },
      "mobile": {
        "home": "홈",
        "plugins": "WordPress 플러그인",
        "themes": "WordPress 테마",
        "tools": "작은 도구",
        "software": "웹 앱·소프트웨어",
        "productsSmall": "공개된 플러그인",
        "visionSmall": "AI 시대 웹사이트의 모습",
        "categoriesSmall": "플러그인 · 테마 · 도구 · 소프트웨어"
      },
      "foot": {
        "tagline": "AI 시대의 사이트 운영 도구함",
        "navAria": "바닥글 메뉴",
        "home": "홈",
        "plugins": "WordPress 플러그인",
        "themes": "WordPress 테마",
        "tools": "작은 도구",
        "software": "웹 앱·소프트웨어",
        "top": "맨 위로",
        "topArrow": "맨 위로 ↑"
      },
      "menuLabel": "메뉴",
      "mobileNavAria": "모바일 탐색"
    },
    "home": {
      "pillPre": "공개 중",
      "pillPost": "개 작품",
      "pillAi": "모두 AI가 개발",
      "title1": "AI 시대의 웹사이트는",
      "title2a": "스스로 ",
      "title2hl": "돌아가야",
      "title2b": " 합니다.",
      "lead": "웹사이트가 당신을 부리는 게 아니라, 사이트가 당신을 위해 일해야 합니다. 잡무는 AI가 맡고, 시간은 창작에 남겨두세요.",
      "ctaProducts": "공개된 작품 보기",
      "ctaVision": "우리가 생각하는 웹사이트",
      "heroStripLabel": "작품 바로가기",
      "bench": {
        "aria": "AI 시대의 웹사이트 · 인터랙티브 데모",
        "title": "AI 시대의 웹사이트",
        "modeAuto": "자동 시연",
        "modeManual": "클릭해서 보기",
        "modeReduced": "움직임 꺼짐",
        "taskAria": "사이트가 스스로 돌아가는 한 장면 보기",
        "roleYou": "나",
        "handoffLabel": "인계",
        "link": "플러그인 소개",
        "by": "{name} 담당",
        "linkAria": "{name}: 플러그인 소개 열기",
        "tasks": [
          {
            "chip": "당신이 쉴 때",
            "tag": "사이트가 지킨다",
            "prompt": "주말엔 관리 화면을 보고 싶지 않아요. 사이트가 알아서 돌아갈까요?",
            "steps": [
              "사이트가 매일의 관리를 스스로 해냄",
              "해야 할 일은 AI가 먼저 끝내 둠",
              "깔끔한 요약만 남고, 할 일은 쌓이지 않음"
            ],
            "handoff": "관리 화면을 열면 할 일은 없고, 오늘 쓰고 싶은 주제만 있어요."
          },
          {
            "chip": "당신이 쓸 때",
            "tag": "하고 싶은 것만",
            "prompt": "오늘은 아이디어가 하나뿐인데, 나머지는 사이트가 받아줄까요?",
            "steps": [
              "적은 아이디어를 AI가 당신의 말투로 초안으로",
              "이미지와 배치, 발행까지 자연스럽게 자리 잡음",
              "알려져야 할 곳에 사이트가 알아서 닿게 함"
            ],
            "handoff": "쓰기만 하세요. 발행 전 잡무는 이제 없어요."
          },
          {
            "chip": "당신이 비울 때",
            "tag": "사이트는 계속 돈다",
            "prompt": "하루 종일 밖에 있어도 사이트는 평소처럼 열려 있을까요?",
            "steps": [
              "콘텐츠도 사이트도 평소처럼 흘러감",
              "작은 문제는 AI가 다른 길로 우회",
              "돌아오면 모든 게 조용히 정돈되어 있음"
            ],
            "handoff": "관리 화면을 지켜볼 필요 없어요. 사이트는 자기 리듬으로 돌아갑니다."
          },
          {
            "chip": "누군가 찾아올 때",
            "tag": "사이트가 지켜본다",
            "prompt": "밤늦게 댓글과 소음이 쏟아지면 나를 깨울까요?",
            "steps": [
              "소음은 조용히 걸러져 손댈 필요 없음",
              "답할 가치가 있는 댓글은 AI가 초안을 써서 당신의 승인을 기다림",
              "꼭 알아야 할 것만 가볍게 알려줌"
            ],
            "handoff": "일어나면 정말 답할 가치가 있는 댓글만 보입니다."
          },
          {
            "chip": "앞을 볼 때",
            "tag": "이 방향으로",
            "prompt": "AI 시대의 웹사이트는 여기서 끝일까요?",
            "steps": [
              "당신 대신 일하는 단계에서, 사이트를 이해하는 단계로",
              "수동 대응에서, 먼저 움직이는 단계로",
              "우리는 이 방향으로 계속 진화합니다"
            ],
            "handoff": "끝이 아닙니다. 이 목표를 향해 한없이 나아갑니다."
          }
        ],
        "pause": "일시정지",
        "play": "계속",
        "pauseAria": "자동 데모 일시정지",
        "playAria": "자동 데모 계속",
        "modePaused": "일시정지됨",
        "stepNext": "다음 항목",
        "stepNextAria": "자동 데모가 꺼져 있습니다. 클릭하여 다음 항목 보기"
      },
      "ui": {
        "scrollCue": "아래로 탐색",
        "srPlugOn": "AI가 연결되어 사이트가 스스로 돌아가기 시작합니다.",
        "srPlugOff": "AI 연결을 해제했습니다. 사이트가 수동 관리로 돌아갑니다.",
        "srStackFull": "모든 기능이 하나의 플러그인에 담겼습니다",
        "srStackSome": "{n}개의 기능을 모았습니다",
        "srSpamClear": "스팸 {s}개를 차단하고 독자 댓글 {r}개에 자동 답글했습니다",
        "srSpamUndo": "검토 정리를 취소하고 전체 댓글을 복원했습니다",
        "srFocusOn": "집중 모드를 켜서 스팸을 흐리게 하고 독자 댓글을 강조합니다",
        "srFocusOff": "집중 모드를 껐습니다",
        "srFilter": "조건에 맞는 작품 {n}개를 보여줍니다",
        "dockLabel": "실제 기능",
        "dockAll": "전체 보기",
        "dockGroupAria": "영역별로 실제 기능 보기",
        "dockPanelAria": "실제 기능 목록",
        "dockScrollAria": "기능 목록 (스크롤 영역)"
      },
      "ticker": [
        "SMTP 메일 발송",
        "댓글 자동 검토 및 답글",
        "SEO 최적화 강화",
        "사이트 속도 최적화",
        "외부 링크 이동 안내",
        "키워드 자동 링크",
        "원격 이미지 로컬 저장",
        "콘텐츠 일괄 수집",
        "AI 모델 연동",
        "AI 글쓰기",
        "모델 자동 전환",
        "오탈자 교정",
        "글 다듬기",
        "자동 요약",
        "RSS 출력 제어",
        "슬러그 자동 번역",
        "자동 썸네일 생성"
      ],
      "products": {
        "title1": "만든 것은,",
        "title2": "설치하면 바로 쓰게.",
        "note": "단독 플러그인은 바로 설치하고, 기반 플러그인이 필요한 건 표시해 둡니다.",
        "noteLink": "모든 플러그인 보기",
        "filterAria": "조건에 따라 작품 필터링",
        "filters": {
          "all": "전체",
          "solo": "단독 사용 가능",
          "dep": "기반 플러그인 필요"
        },
        "noscript": "JavaScript를 켜면 목록이 불러와집니다. 플러그인 분류 페이지에서도 볼 수 있습니다.",
        "emptyTitle": "플러그인 목록을 읽지 못했습니다",
        "emptyDesc": "잠시 후 다시 시도하거나 플러그인 분류 페이지로 이동해 주세요.",
        "emptyCta": "플러그인 분류 열기"
      },
      "vision": {
        "title1": "우리가 생각하는",
        "title2": "AI 시대 웹사이트의 모습",
        "lead": "웹사이트가 당신을 부리는 게 아니라, 사이트가 당신을 위해 일해야 합니다.",
        "compare": {
          "beforeTitle": "이전: 사람이 사이트를 시중듦",
          "afterTitle": "지금: 사이트가 사람을 위해 일함",
          "handleAria": "구분선을 드래그해 기존 사이트와 AI 시대 사이트 비교",
          "beforeBtn": "이전",
          "afterBtn": "AI 시대",
          "cfgTitle": "관리 화면의 할 일",
          "configs": [
            {
              "k": "사이트 설정",
              "v": "하나씩 직접 입력"
            },
            {
              "k": "매일 관리",
              "v": "직접 지켜봐야 안심"
            },
            {
              "k": "콘텐츠 잡무",
              "v": "쓴 뒤에도 정리 한참"
            },
            {
              "k": "독자 댓글",
              "v": "밤중에도 일어나 확인"
            },
            {
              "k": "갑작스러운 문제",
              "v": "고장 난 뒤에야 앎"
            },
            {
              "k": "반복 노동",
              "v": "매일 같은 일의 반복"
            }
          ],
          "cfgOk": "이미 처리됨",
          "cfgAiVal": "자동 완료",
          "spamBadge": "개의 안 읽은 방해",
          "errBadge": "개의 위험",
          "queueTitle": "알림 폭주",
          "hoursBeforeLabel": "매주 손으로 하는 잡무",
          "hoursUnit": "시간",
          "aiListTitle": "사이트가 당신 대신 돌아가는 중",
          "afterItems": [
            "사이트가 스스로 깨어나 매일의 관리를 먼저 끝냄",
            "콘텐츠와 발행은 당신의 생각을 따라 완성됨",
            "댓글과 잡무는 AI가 먼저 처리함",
            "문제는 스스로 우회해 당신이 지킬 필요 없음",
            "시간은 다시 당신에게, 창작을 위해"
          ],
          "writeTitle": "당신에게 남은 일",
          "writePlaceholder": "오늘은 무슨 이야기를 쓸까요?",
          "afterHoursLabel": "당신이 쓰는 주간 시간",
          "healthOk": "사이트가 스스로 돌아가는 중"
        },
        "plug": {
          "title": "복잡한 설정은 필요 없습니다",
          "plugAria": "AI 모듈을 꽂거나 빼서 자동 설정을 체험하세요",
          "toggleBtnOff": "꽂아 보기",
          "toggleBtnOn": "뽑아 보기",
          "plugLabel": "AI 엔진",
          "socketLabel": "당신의 사이트",
          "caps": [
            "설정 자동 완료",
            "매일 관리 자동",
            "콘텐츠 자연스럽게",
            "문제는 스스로 우회",
            "시간은 창작으로"
          ],
          "manualItems": [
            "사이트 설정: 하나씩 직접 입력",
            "매일 관리: 매일 지켜봐야 함",
            "콘텐츠 잡무: 쓴 뒤 정리",
            "갑작스러운 문제: 고장 후 발견",
            "시간과 기력: 잡무에 다 소모"
          ],
          "doneBar": "AI 연결 완료. 사이트가 스스로 돌아가고 수동 설정은 필요 없습니다."
        },
        "stack": {
          "title": "플러그인 찾아다니지 마세요",
          "mergeBtn": "하나로 모으기",
          "splitBtn": "다시 나누기",
          "packTitle": "Castellan 하나면 충분",
          "looseCount": "설치하고 관리할 작은 플러그인 {n}개",
          "packCount": "플러그인 하나에 {n}가지 기능 모두",
          "chipAria": "{name}: 클릭해 도구 상자에 넣거나 빼기",
          "caps": [
            {
              "name": "SMTP 발송",
              "warn": "포트 설정"
            },
            {
              "name": "댓글 검토 답글",
              "warn": "직접 확인"
            },
            {
              "name": "SEO 강화",
              "warn": "템플릿"
            },
            {
              "name": "속도 최적화",
              "warn": "캐시 설정"
            },
            {
              "name": "외부 링크 안내",
              "warn": "코드 수정"
            },
            {
              "name": "키워드 자동 링크",
              "warn": "손으로 연결"
            },
            {
              "name": "이미지 로컬 저장",
              "warn": "수동 업로드"
            },
            {
              "name": "일괄 수집",
              "warn": "규칙 설정"
            },
            {
              "name": "AI 모델 연동",
              "warn": "API 키"
            },
            {
              "name": "AI 글쓰기",
              "warn": ""
            },
            {
              "name": "모델 자동 전환",
              "warn": "상시 감시"
            },
            {
              "name": "오탈자 교정",
              "warn": "교정 작업"
            },
            {
              "name": "글 다듬기",
              "warn": "문장 수정"
            },
            {
              "name": "자동 요약",
              "warn": ""
            },
            {
              "name": "RSS 출력 제어",
              "warn": "템플릿"
            },
            {
              "name": "슬러그 번역",
              "warn": "일일이 번역"
            },
            {
              "name": "자동 썸네일",
              "warn": "이미지 찾기"
            }
          ]
        },
        "spam": {
          "title": "스팸 댓글에 시달리지 않기",
          "focusLabel": "집중",
          "clearBtn": "AI 자동 검토",
          "againBtn": "다시 검토",
          "undoBtn": "되돌리기",
          "vortexAria": "AI 스팸 필터",
          "countBefore": "검토 대기 {n}개",
          "countAfter": "스팸 {s}개 차단 · 독자 댓글 {r}개 남음",
          "replyPrefix": "AI 자동 답글: ",
          "realBadge": "독자",
          "spamBadge": "스팸",
          "items": [
            {
              "author": "민수",
              "text": "SMTP 메일 발송이랑 모델 자동 전환을 켰더니 어젯밤 API 오류 때도 댓글 알림이 하나도 빠지지 않았어요.",
              "reply": "좋은 소식이네요. 기본 회선 장애 시 모델 자동 전환이 이어받고 SMTP 메일 알림도 그대로 발송됩니다.",
              "spam": false
            },
            {
              "author": "crypto_bot77",
              "text": "공짜 코인 지급! 프로필 링크 클릭하면 바로 지급!!!",
              "reply": "",
              "spam": true
            },
            {
              "author": "Mika",
              "text": "키워드 자동 링크와 슬러그 자동 번역을 같이 켜도 기존 주소가 깨지지 않나요?",
              "reply": "함께 켜도 됩니다. 키워드 링크와 번역된 슬러그가 함께 맞춰져 기존 링크도 안전합니다.",
              "spam": false
            },
            {
              "author": "backlink_king",
              "text": "고품질 백링크 대량 판매, 검색 1위 보장! 지금 문의하세요!",
              "reply": "",
              "spam": true
            },
            {
              "author": "지현",
              "text": "원격 이미지 로컬 저장이랑 자동 썸네일 덕분에 30분 걸리던 이미지 준비가 1분 만에 끝나요.",
              "reply": "외부 이미지는 서버에 자동 저장되고 썸네일도 바로 만들어집니다. 글쓰기에만 집중하세요.",
              "spam": false
            },
            {
              "author": "seo_links99",
              "text": "Cheap backlinks! Buy 5000 links now, rank #1 fast >>>",
              "reply": "",
              "spam": true
            }
          ]
        },
        "time": {
          "title": "반복 업무를 줄이고 시간을 아끼세요",
          "sliderAria": "사이트 잡무에 쓰는 주간 시간을 조절하세요",
          "beforeLabel": "이전 수동 작업",
          "afterLabel": "AI 도입 후 소요",
          "hoursUnit": "시간",
          "savedWeek": "매주 아끼는 시간",
          "articlesText": "오리지널 글 약 {n}편 더 쓸 수 있는 시간",
          "legendBefore": "사람이 사이트 관리",
          "legendAfter": "사이트가 스스로 운영"
        },
        "manifesto": {
          "line1": "사람이 사이트를 시중듦 · 복잡한 설정 · 반복 노동",
          "line2a": "사이트는 스스로 돌아가고, ",
          "line2hl": "잡무는 AI가 처리합니다.",
          "line3a": "당신의 시간은 오직 ",
          "line3hl": "창작",
          "line3b": "에만."
        },
        "horizon": {
          "nowLabel": "공개 중",
          "nowText": "AI가 이미 당신의 사이트를 돌보고 있습니다",
          "nextLabel": "준비 중",
          "note": "AI 시대의 웹사이트는 여기서 멈추지 않습니다. 우리는 이 목표를 향해 계속 진화합니다.",
          "items": [
            "사이트 전체 시맨틱 검색",
            "자동 운영 점검",
            "콘텐츠 A/B 실험",
            "독자 의도 맞춤",
            "다국어 사이트 전체 현지화",
            "Agent 자율 운영"
          ]
        }
      },
      "categories": {
        "title1": "분류별로,",
        "title2": "바로 찾기.",
        "noscript": "JavaScript를 켜면 분류별 개수를 볼 수 있습니다."
      },
      "closing": {
        "t1": "사이트 걱정은 줄이고,",
        "t2": "내용에 더 집중하세요.",
        "cta": "모든 플러그인 보기"
      },
      "titleTerms": [
        "돌아가야",
        "운영돼야",
        "AI를 연결해야",
        "일을 처리해야",
        "글을 심사해야",
        "시간을 아껴야",
        "반복을 줄여야",
        "수고를 덜어야",
        "보안을 지켜야",
        "유입을 살펴야",
        "SEO를 높여야"
      ]
    },
    "catdef": {
      "plugins": {
        "title": "WordPress 플러그인",
        "short": "플러그인",
        "sub": "WordPress에 설치하면 끝",
        "kind": "WordPress 플러그인",
        "desc": "WordPress에 설치하면 바로 쓰는 자체 플러그인. 단독으로 쓰는 것과 메인 플러그인 Castellan 위에서 기능을 넓히는 것이 있습니다."
      },
      "themes": {
        "title": "WordPress 테마",
        "short": "테마",
        "sub": "적용하면 끝",
        "kind": "WordPress 테마",
        "desc": "AI Era Site의 자체 제작 WordPress 테마."
      },
      "tools": {
        "title": "작은 도구",
        "short": "도구",
        "sub": "운영에 바로 쓰는",
        "kind": "도구",
        "desc": "사이트 운영에 매일 쓰는 자체 도구."
      },
      "software": {
        "title": "웹 앱·소프트웨어",
        "short": "소프트웨어",
        "sub": "바로 쓰는 프로그램",
        "kind": "웹 앱 / 소프트웨어",
        "desc": "AI Era Site의 자체 제작 웹 앱과 소프트웨어."
      }
    },
    "cat": {
      "crumbAria": "경로",
      "unit": "개",
      "search": {
        "plugins": "플러그인 이름이나 기능 검색",
        "themes": "테마 이름이나 기능 검색",
        "tools": "도구 이름이나 기능 검색",
        "software": "앱이나 소프트웨어 이름 검색"
      },
      "filterAll": "전체",
      "filterDep": "{name} 필요",
      "filterDepGeneric": "의존 있음",
      "filterSolo": "단독 사용",
      "filterAria": {
        "plugins": "플러그인 필터",
        "themes": "테마 필터",
        "tools": "도구 필터",
        "software": "웹 앱·소프트웨어 필터"
      },
      "empty": {
        "pluginsTitle": "아직 플러그인이 없습니다",
        "otherTitle": "이 카테고리에는 아직 작품이 없습니다",
        "pluginsDesc": "새 플러그인이 공개되면 여기에 자동으로 나타납니다.",
        "themesDesc": "새 테마가 공개되면 여기에 자동으로 나타납니다.",
        "toolsDesc": "새 도구가 공개되면 여기에 자동으로 나타납니다.",
        "softwareDesc": "새 웹 앱이나 소프트웨어가 공개되면 여기에 자동으로 나타납니다.",
        "pluginsCta": "홈으로 돌아가기",
        "otherCta": "먼저 WordPress 플러그인 보기"
      },
      "noMatch": {
        "pluginsTitle": "일치하는 플러그인이 없습니다",
        "title": "일치하는 작품이 없습니다",
        "desc": "다른 키워드를 입력하거나 필터를 지워 보세요."
      },
      "clear": "필터 지우기",
      "errorTitle": "목록을 읽지 못했습니다",
      "errorDesc": "이 카테고리의 목록 JSON이 있는지, 형식이 맞는지 확인하세요.",
      "card": {
        "solo": "단독 사용",
        "dep": "{name} 필요",
        "view": "소개 보기",
        "imgAlt": "{name} 화면 미리보기"
      },
      "resultCount": "작품 {n}개 표시"
    },
    "hub": {
      "title": "WordPress 코너",
      "desc": "AI Era Site가 WordPress용으로 만든 플러그인과 테마. 기존 사이트에 설치하면 바로 씁니다."
    },
    "e404": {
      "kicker": "404 · 페이지를 찾을 수 없습니다",
      "h1a": "이 주소에는 ",
      "h1em": "내용이 없습니다",
      "h1b": ".",
      "desc": "링크가 잘못되었거나 페이지가 옮겨졌을 수 있습니다. 홈으로 가거나 플러그인 페이지를 둘러보세요.",
      "home": "홈으로",
      "plugins": "WordPress 플러그인 보기",
      "footTag": "사이트는 AI가, 당신은 창작만.",
      "topLink": "WordPress 플러그인"
    }
  },
  "de": {
    "meta": {
      "home": {
        "title": "Wie sieht eine Website im KI-Zeitalter aus? | AI Era Site",
        "desc": "KI-Zeitalter: Websites sollten selbst laufen. Ideen, WordPress/Typecho-Themes, Plugins und Tools von AI Era Site.",
        "keywords": "Website im KI-Zeitalter,KI Webdesign,WordPress KI Theme,Typecho Plugin,Typecho Theme,Website Baukasten,Website Tools",
        "ogTitle": "Wie sieht eine Website im KI-Zeitalter aus? | AI Era Site",
        "ogDesc": "Websites sollten sich selbst betreiben. AI Era Site baut WordPress/Typecho-Themes, Plugins, Website-Software und Tools."
      },
      "plugins": {
        "title": "WordPress-Plugins · AI Era Site",
        "desc": "Eigene WordPress-Plugins für Texte, Kommentare, SEO, Sammeln, Repo-Import und RSS – automatisch aus JSON aktualisiert.",
        "keywords": "WordPress Plugins,KI Texte,KI SEO,Content Sammler,Open Source Import,RSS Reader",
        "ogTitle": "WordPress-Plugins · AI Era Site",
        "ogDesc": "Auf WordPress installieren und los: Texte, Kommentare, SEO, Sammeln, Repo-Import und RSS."
      },
      "themes": {
        "title": "WordPress-Themes im KI-Zeitalter | AI Era Site",
        "desc": "Wie sollte eine Website im KI-Zeitalter aussehen? WordPress-Themes von AI Era Site: klares Design, leichter Wechsel.",
        "keywords": "WordPress KI Theme,WordPress Theme,KI Website Theme,Website Design,WordPress Blog Theme,Website Theme,AI Era Site",
        "ogTitle": "WordPress-Themes im KI-Zeitalter | AI Era Site",
        "ogDesc": "WordPress-Themes aus der Idee einer Website im KI-Zeitalter: klar, lesbar und leicht zu wechseln."
      },
      "tools": {
        "title": "Website-Tools im KI-Zeitalter | AI Era Site",
        "desc": "Wie pflegt man eine Website im KI-Zeitalter? AI Era Site bietet kleine Tools für Website-Management und Alltag.",
        "keywords": "Website Tools,KI Website Tools,Website Management Tools,Produktivitätstools,Website Betreiber Tools,Online Tools",
        "ogTitle": "Website-Tools im KI-Zeitalter | AI Era Site",
        "ogDesc": "Kleine Tools für Website-Management und den Arbeitsalltag, sofort nutzbar."
      },
      "software": {
        "title": "Website-Software & Bauprogramme im KI-Zeitalter | AI Era Site",
        "desc": "Womit baut man eine Website im KI-Zeitalter? Bauprogramme, Website-Software und Management-Tools von AI Era Site.",
        "keywords": "Website Bauprogramm,Website Software,KI Website Baukasten,Website Baukasten,Website Management Software,Webmaster Tools",
        "ogTitle": "Website-Software & Bauprogramme im KI-Zeitalter | AI Era Site",
        "ogDesc": "Bauprogramme, Website-Software und Management-Programme für Websites im KI-Zeitalter."
      },
      "wordpress": {
        "title": "WordPress im KI-Zeitalter: Themes & Plugins | AI Era Site",
        "desc": "Wie sollte eine WordPress-Website im KI-Zeitalter aussehen? AI Era Site baut Themes und Plugins für leichtere Websites.",
        "keywords": "WordPress KI-Zeitalter,WordPress KI Theme,WordPress KI Plugin,KI Webdesign,WordPress Baukasten,WordPress Tools",
        "ogTitle": "WordPress im KI-Zeitalter: Themes & Plugins | AI Era Site",
        "ogDesc": "Der WordPress-Bereich von AI Era Site: Themes und Plugins rund um die Idee einer Website im KI-Zeitalter."
      },
      "notfound": {
        "title": "Seite nicht gefunden | AI Era Site",
        "desc": "Diese Adresse hat keinen Inhalt. Zurück zu AI Era Site und schauen, wie eine Website im KI-Zeitalter aussehen sollte.",
        "keywords": "AI Era Site,Website im KI-Zeitalter,Seite nicht gefunden,404",
        "ogTitle": "Seite nicht gefunden | AI Era Site",
        "ogDesc": "Diese Adresse hat keinen Inhalt."
      }
    },
    "g": {
      "skip": "Zum Inhalt springen",
      "brandHome": "AI Era Site Startseite",
      "menuOpen": "Menü öffnen",
      "langAria": "Sprache wechseln",
      "navAria": "Hauptnavigation",
      "navAriaCat": "Kategorienavigation",
      "nav": {
        "products": "Projekte",
        "vision": "Unsere Vision",
        "categories": "Kategorien",
        "plugins": "Plugins",
        "themes": "Themes",
        "tools": "Tools",
        "software": "Software",
        "allPlugins": "Alle Plugins"
      },
      "mobile": {
        "home": "Start",
        "plugins": "WordPress-Plugins",
        "themes": "WordPress-Themes",
        "tools": "Kleine Tools",
        "software": "Web-Apps & Software",
        "productsSmall": "Veröffentlichte Plugins",
        "visionSmall": "Wie eine KI-Website sein sollte",
        "categoriesSmall": "Plugins · Themes · Tools · Software"
      },
      "foot": {
        "tagline": "Das Werkzeug für Website-Betreiber in der KI-Zeit",
        "navAria": "Fußzeilen-Navigation",
        "home": "Start",
        "plugins": "WordPress-Plugins",
        "themes": "WordPress-Themes",
        "tools": "Kleine Tools",
        "software": "Web-Apps & Software",
        "top": "Nach oben",
        "topArrow": "Nach oben ↑"
      },
      "menuLabel": "Menü",
      "mobileNavAria": "Mobile-Navigation"
    },
    "home": {
      "pillPre": "Live:",
      "pillPost": "Projekte",
      "pillAi": "alle mit KI gebaut",
      "title1": "Eine Website im KI-Zeitalter",
      "title2a": "sollte ",
      "title2hl": "von selbst laufen",
      "title2b": ".",
      "lead": "Deine Website sollte dich nicht betreuen müssen, sondern für dich arbeiten. KI übernimmt die Routine, du behältst die Zeit zum Gestalten.",
      "ctaProducts": "Projekte ansehen",
      "ctaVision": "Unsere Website-Vision",
      "heroStripLabel": "Direkt zu den Projekten",
      "bench": {
        "aria": "Website im KI-Zeitalter · interaktive Demo",
        "title": "Website im KI-Zeitalter",
        "modeAuto": "Auto-Demo",
        "modeManual": "Klick-Ansicht",
        "modeReduced": "Bewegung aus",
        "taskAria": "Sieh zu, wie deine Website sich selbst versorgt",
        "roleYou": "Du",
        "handoffLabel": "Für dich",
        "link": "Plugin-Seite",
        "by": "Übernommen von {name}",
        "linkAria": "{name}: Plugin-Seite öffnen",
        "tasks": [
          {
            "chip": "Während du ruhst",
            "tag": "Die Site hält Wache",
            "prompt": "Wochenende, kein Dashboard. Kann die Website sich selbst versorgen?",
            "steps": [
              "Die Site erledigt ihre tägliche Routine selbst",
              "Was zu tun ist, hat KI schon vorweg genommen",
              "Du bekommst ein kurzes Briefing statt einer To-do-Liste"
            ],
            "handoff": "Du öffnest das Dashboard: kein Backlog, nur das Thema von heute."
          },
          {
            "chip": "Während du gestaltest",
            "tag": "Nur das, was du liebst",
            "prompt": "Heute habe ich nur eine Idee. Fängt die Website den Rest auf?",
            "steps": [
              "Du notierst die Idee, KI entwirft in deinem Ton",
              "Bilder, Layout und Veröffentlichung fügen sich ein",
              "Die Site sorgt dafür, dass es die Richtigen erreicht"
            ],
            "handoff": "Du schreibst nur. Die Routine vor dem Veröffentlichen ist weg."
          },
          {
            "chip": "Während du weg bist",
            "tag": "Die Site läuft weiter",
            "prompt": "Den ganzen Tag unterwegs – bleibt die Website einfach offen?",
            "steps": [
              "Inhalte laufen, die Site bleibt erreichbar",
              "Bei kleinen Störungen nimmt KI einen anderen Weg",
              "Wenn du zurückkommst, ist wieder alles ruhig"
            ],
            "handoff": "Kein Blick ins Dashboard nötig. Die Site hat ihren eigenen Takt."
          },
          {
            "chip": "Wenn Besuch kommt",
            "tag": "Die Site hält ein Auge darauf",
            "prompt": "Nachts viele Kommentare und Störgeräusche – weckt mich das?",
            "steps": [
              "Störgeräusche werden still aussortiert, ohne dein Zutun",
              "Antworten, die sich lohnen, entwirft KI für dein Okay",
              "Nur Wichtiges erreicht dich, ganz leise"
            ],
            "handoff": "Du wachst auf und siehst nur die Kommentare, die wirklich zählen."
          },
          {
            "chip": "Mit Blick nach vorn",
            "tag": "In diese Richtung",
            "prompt": "Ist eine Website im KI-Zeitalter damit fertig?",
            "steps": [
              "Vom Erledigen für dich zum Verstehen deiner Site",
              "Vom Reagieren zum eigenständigen Handeln",
              "Wir entwickeln uns weiter in diese Richtung"
            ],
            "handoff": "Nicht das Ende. Wir verbessern uns diesem Ziel entgegen."
          }
        ],
        "pause": "Pause",
        "play": "Start",
        "pauseAria": "Automatische Demo pausieren",
        "playAria": "Automatische Demo fortsetzen",
        "modePaused": "Pausiert",
        "stepNext": "Weiter",
        "stepNextAria": "Auto-Demo deaktiviert. Klicken für die nächste Aufgabe"
      },
      "ui": {
        "scrollCue": "Nach unten",
        "srPlugOn": "KI verbunden. Die Website läuft von selbst.",
        "srPlugOff": "KI getrennt. Die Website wird wieder manuell gepflegt.",
        "srStackFull": "Alle Funktionen in einem Plugin gesammelt",
        "srStackSome": "{n} Funktionen eingesammelt",
        "srSpamClear": "{s} Spam-Kommentare blockiert und {r} Leserkommentare automatisch beantwortet",
        "srSpamUndo": "Prüfung rückgängig gemacht, alle Kommentare wiederhergestellt",
        "srFocusOn": "Fokusmodus aktiv: Spam abgeblendet, Leserkommentare hervorgehoben",
        "srFocusOff": "Fokusmodus deaktiviert",
        "srFilter": "{n} Plugins in dieser Ansicht",
        "dockLabel": "Echte Funktionen",
        "dockAll": "Alle ansehen",
        "dockGroupAria": "Echte Funktionen nach Bereich",
        "dockPanelAria": "Liste der echten Funktionen",
        "dockScrollAria": "Fähigkeitenliste (Scrollbarer Bereich)"
      },
      "ticker": [
        "SMTP-Versand",
        "Kommentar-Auto-Moderation & Antwort",
        "SEO-Optimierung",
        "Website-Performance",
        "Externer Link-Hinweis",
        "Stichwort-Auto-Links",
        "Bild-Lokalisierung",
        "Inhalts-Massenimport",
        "KI-Modell-Anbindung",
        "KI-Schreiben",
        "Modell-Auto-Wechsel",
        "Tippfehler-Korrektur",
        "Text-Lektorat",
        "Auto-Zusammenfassung",
        "RSS-Ausgabesteuerung",
        "Slug-Auto-Übersetzung",
        "Auto-Titelbild"
      ],
      "products": {
        "title1": "Gebaut, um zu laufen.",
        "title2": "Einfach einbauen.",
        "note": "Eigenständige Plugins laufen sofort; nötige Basis-Plugins sind markiert.",
        "noteLink": "Alle Plugins ansehen",
        "filterAria": "Projekte nach Voraussetzungen filtern",
        "filters": {
          "all": "Alle",
          "solo": "Eigenständig",
          "dep": "Basis-Plugin nötig"
        },
        "noscript": "Bitte aktiviere JavaScript für die Projektliste oder öffne direkt die Plugin-Seite.",
        "emptyTitle": "Plugin-Liste nicht geladen",
        "emptyDesc": "Versuche es später erneut oder öffne die Plugin-Kategorie.",
        "emptyCta": "Zur Plugin-Kategorie"
      },
      "vision": {
        "title1": "Wie eine Website",
        "title2": "in der KI-Ära sein sollte",
        "lead": "Nicht du betreust die Website, sondern die Website arbeitet für dich.",
        "compare": {
          "beforeTitle": "Früher: Du bedienst die Site",
          "afterTitle": "Heute: Die Site arbeitet für dich",
          "handleAria": "Trennlinie ziehen, um klassische und KI-Website zu vergleichen",
          "beforeBtn": "Früher",
          "afterBtn": "Heute",
          "cfgTitle": "Offene Punkte im Dashboard",
          "configs": [
            {
              "k": "Website-Setup",
              "v": "Alles per Hand eintragen"
            },
            {
              "k": "Wartung",
              "v": "Nur sicher, wenn du hinsiehst"
            },
            {
              "k": "Content-Kram",
              "v": "Nach jedem Beitrag aufräumen"
            },
            {
              "k": "Leserkommentare",
              "v": "Nachts aufstehen zum Prüfen"
            },
            {
              "k": "Überraschungen",
              "v": "Erst merken, wenn es klemmt"
            },
            {
              "k": "Routinearbeit",
              "v": "Jeden Tag dasselbe"
            }
          ],
          "cfgOk": "schon erledigt",
          "cfgAiVal": "Automatisch erledigt",
          "spamBadge": "ungelesene Störungen",
          "errBadge": "Risiken",
          "queueTitle": "Dashboard-Flut",
          "hoursBeforeLabel": "Manuelle Arbeit pro Woche",
          "hoursUnit": "Std.",
          "aiListTitle": "Die Site läuft für dich",
          "afterItems": [
            "Die Site wacht auf und erledigt die Routine",
            "Inhalte und Veröffentlichen folgen deiner Idee",
            "Kommentare und Kram nimmt KI dir zuerst ab",
            "Probleme umgehen sich von selbst",
            "Zeit kehrt zurück – für das, was du gestalten willst"
          ],
          "writeTitle": "Was bei dir bleibt",
          "writePlaceholder": "Worüber möchtest du heute schreiben?",
          "afterHoursLabel": "Deine Zeit pro Woche",
          "healthOk": "Die Site läuft von selbst"
        },
        "plug": {
          "title": "Keine komplizierte Konfiguration",
          "plugAria": "KI-Modul ein- und ausstecken, um Auto-Konfiguration zu testen",
          "toggleBtnOff": "Einstecken",
          "toggleBtnOn": "Ausstecken",
          "plugLabel": "KI-Engine",
          "socketLabel": "Deine Website",
          "caps": [
            "Setup erledigt",
            "Alltag erledigt",
            "Inhalte fügen sich",
            "Probleme umgehen sich",
            "Zeit fürs Gestalten"
          ],
          "manualItems": [
            "Website-Einstellungen: per Hand eintragen",
            "Wartung: täglich hinschauen",
            "Content-Kram: danach aufräumen",
            "Überraschungen: erst beim Fehler merken",
            "Zeit und Kraft: ganz von Routine gefressen"
          ],
          "doneBar": "KI ist dran. Die Site läuft von selbst, ohne manuelles Setup."
        },
        "stack": {
          "title": "Schluss mit Plugin-Suche",
          "mergeBtn": "Zusammenführen",
          "splitBtn": "Aufteilen",
          "packTitle": "Ein Castellan genügt",
          "looseCount": "{n} Einzel-Plugins installieren & pflegen",
          "packCount": "Ein Plugin für alle {n} Funktionen",
          "chipAria": "{name}: klicken zum Verschieben in die Toolbox",
          "caps": [
            {
              "name": "SMTP-Mail",
              "warn": "Ports"
            },
            {
              "name": "Kommentare",
              "warn": "Handarbeit"
            },
            {
              "name": "SEO-Boost",
              "warn": "Vorlagen"
            },
            {
              "name": "Tempo & Cache",
              "warn": "Cache"
            },
            {
              "name": "Link-Hinweis",
              "warn": "Code"
            },
            {
              "name": "Auto-Verlinkung",
              "warn": "Von Hand"
            },
            {
              "name": "Bild-Import",
              "warn": "Hochladen"
            },
            {
              "name": "Massenimport",
              "warn": "Regeln"
            },
            {
              "name": "KI-Modell-API",
              "warn": "Schlüssel"
            },
            {
              "name": "KI-Schreiben",
              "warn": ""
            },
            {
              "name": "Modell-Wechsel",
              "warn": "Überwachen"
            },
            {
              "name": "Tippfehler-Check",
              "warn": "Lesen"
            },
            {
              "name": "Lektorat",
              "warn": "Kürzen"
            },
            {
              "name": "Auto-Fazit",
              "warn": ""
            },
            {
              "name": "RSS-Steuerung",
              "warn": "Vorlagen"
            },
            {
              "name": "Slug-Übersetzung",
              "warn": "Einzeln"
            },
            {
              "name": "Auto-Titelbild",
              "warn": "Bildersuche"
            }
          ]
        },
        "spam": {
          "title": "Nie wieder von Spam gestört",
          "focusLabel": "Fokus",
          "clearBtn": "KI-Prüfung starten",
          "againBtn": "Erneut prüfen",
          "undoBtn": "Rückgängig",
          "vortexAria": "KI-Spamfilter",
          "countBefore": "{n} offen",
          "countAfter": "{s} Spam blockiert · {r} Leserkommentare übrig",
          "replyPrefix": "KI-Antwort: ",
          "realBadge": "Leser",
          "spamBadge": "Spam",
          "items": [
            {
              "author": "Jens",
              "text": "SMTP-Versand plus Modell-Auto-Wechsel haben gepasst: Gestern fiel die Haupt-API aus und kein Kommentar-Hinweis ging verloren.",
              "reply": "Schön zu hören! Bei Störungen übernimmt der Modell-Auto-Wechsel, und der SMTP-Mailversand geht weiter.",
              "spam": false
            },
            {
              "author": "crypto_bot77",
              "text": "Gratis Token Airdrop! Jetzt Profil-Link klicken und sofort auszahlen lassen!!",
              "reply": "",
              "spam": true
            },
            {
              "author": "Mika",
              "text": "Funktionieren Auto-Verlinkung und Slug-Auto-Übersetzung zusammen, ohne alte URLs zu brechen?",
              "reply": "Ja. Stichwort-Links und übersetzte Slugs greifen ineinander, bestehende Adressen bleiben gültig.",
              "spam": false
            },
            {
              "author": "link_kaufen_de",
              "text": "Wir verkaufen starke Backlinks. Platz 1 garantiert, jetzt Kontakt aufnehmen!",
              "reply": "",
              "spam": true
            },
            {
              "author": "Sven",
              "text": "Bild-Lokalisierung und Auto-Titelbild sparen mir pro Artikel eine halbe Stunde Bildersuche.",
              "reply": "Externe Bilder landen automatisch auf deinem Server und das Titelbild entsteht im selben Schritt.",
              "spam": false
            },
            {
              "author": "seo_links99",
              "text": "Cheap backlinks! Buy 5000 links now, rank #1 fast >>>",
              "reply": "",
              "spam": true
            }
          ]
        },
        "time": {
          "title": "Weniger Routine, mehr Zeit",
          "sliderAria": "Wöchentliche Stunden für Website-Kleinkram einstellen",
          "beforeLabel": "Früher per Hand",
          "afterLabel": "Mit KI pro Woche",
          "hoursUnit": "Std.",
          "savedWeek": "Jede Woche gespart",
          "articlesText": "Genug Zeit für ~{n} eigene Artikel",
          "legendBefore": "Die Site per Hand bedienen",
          "legendAfter": "Die Site läuft von selbst"
        },
        "manifesto": {
          "line1": "Die Site bedienen · Kompliziertes Setup · Routinearbeit",
          "line2a": "Die Website läuft selbst, ",
          "line2hl": "die KI macht den Kleinkram.",
          "line3a": "Deine Zeit gehört dem ",
          "line3hl": "Erstellen",
          "line3b": "."
        },
        "horizon": {
          "nowLabel": "Jetzt live",
          "nowText": "KI kümmert sich bereits um deine Website",
          "nextLabel": "In Arbeit",
          "note": "Eine Website für die KI-Ära endet hier nicht. Wir entwickeln sie in Richtung dieses Ziels weiter, endlos.",
          "items": [
            "Semantische Suche für die ganze Website",
            "Automatische Betriebsprüfung",
            "Content-A/B-Tests",
            "Anpassung an Leserabsichten",
            "Vollständige Lokalisierung",
            "Autonomer Agent-Betrieb"
          ]
        }
      },
      "categories": {
        "title1": "Nach Kategorie",
        "title2": "direkt finden.",
        "noscript": "Aktiviere JavaScript für die Kategoriezahlen."
      },
      "closing": {
        "t1": "Weniger kümmern,",
        "t2": "mehr erschaffen.",
        "cta": "Alle Plugins ansehen"
      },
      "titleTerms": [
        "von selbst laufen",
        "selbst heilen",
        "KI nativ nutzen",
        "Abläufe steuern",
        "Inhalte prüfen",
        "Zeit freimachen",
        "Routine abbauen",
        "Sie entlasten",
        "Sicherheit prüfen",
        "Traffic deuten",
        "SEO verbessern"
      ]
    },
    "catdef": {
      "plugins": {
        "title": "WordPress-Plugins",
        "short": "Plugins",
        "sub": "Auf WordPress installieren und los",
        "kind": "WordPress-Plugin",
        "desc": "Eigene Plugins, die nach der Installation auf WordPress sofort laufen. Manche arbeiten allein, andere erweitern das Haupt-Plugin Castellan."
      },
      "themes": {
        "title": "WordPress-Themes",
        "short": "Themes",
        "sub": "Aktivieren und los",
        "kind": "WordPress-Theme",
        "desc": "Eigene WordPress-Themes von AI Era Site."
      },
      "tools": {
        "title": "Kleine Tools",
        "short": "Tools",
        "sub": "Praktisch für Betreiber",
        "kind": "Tool",
        "desc": "Kleine Eigenbau-Tools für den Website-Alltag."
      },
      "software": {
        "title": "Web-Apps & Software",
        "short": "Software",
        "sub": "Sofort nutzbare Programme",
        "kind": "Web-App / Software",
        "desc": "Eigene Web-Apps und Software von AI Era Site."
      }
    },
    "cat": {
      "crumbAria": "Brotkrümelnavigation",
      "unit": " Einträge",
      "search": {
        "plugins": "Plugin-Name oder Funktion suchen",
        "themes": "Theme-Name oder Funktion suchen",
        "tools": "Tool-Name oder Funktion suchen",
        "software": "App- oder Software-Name suchen"
      },
      "filterAll": "Alle",
      "filterDep": "Braucht {name}",
      "filterDepGeneric": "Mit Abhängigkeit",
      "filterSolo": "Eigenständig",
      "filterAria": {
        "plugins": "Plugins filtern",
        "themes": "Themes filtern",
        "tools": "Tools filtern",
        "software": "Web-Apps und Software filtern"
      },
      "empty": {
        "pluginsTitle": "Noch keine Plugins",
        "otherTitle": "Noch nichts in dieser Kategorie",
        "pluginsDesc": "Neue Plugins erscheinen hier automatisch nach der Veröffentlichung.",
        "themesDesc": "Neue Themes erscheinen hier automatisch nach der Veröffentlichung.",
        "toolsDesc": "Neue Tools erscheinen hier automatisch nach der Veröffentlichung.",
        "softwareDesc": "Neue Web-Apps und Software erscheinen hier automatisch nach der Veröffentlichung.",
        "pluginsCta": "Zur Startseite",
        "otherCta": "Erst WordPress-Plugins ansehen"
      },
      "noMatch": {
        "pluginsTitle": "Keine passenden Plugins",
        "title": "Keine passenden Einträge",
        "desc": "Anderes Stichwort versuchen oder Filter zurücksetzen."
      },
      "clear": "Filter zurücksetzen",
      "errorTitle": "Liste konnte nicht gelesen werden",
      "errorDesc": "Prüfe, ob die JSON-Liste dieser Kategorie existiert und gültig ist.",
      "card": {
        "solo": "Eigenständig",
        "dep": "Braucht {name}",
        "view": "Details ansehen",
        "imgAlt": "Vorschau von {name}"
      },
      "resultCount": "{n} Einträge angezeigt"
    },
    "hub": {
      "title": "WordPress-Bereich",
      "desc": "Plugins und Themes von AI Era Site für WordPress – auf der bestehenden Website installieren und loslegen."
    },
    "e404": {
      "kicker": "404 · Seite nicht gefunden",
      "h1a": "Hier gibt es ",
      "h1em": "nichts",
      "h1b": ".",
      "desc": "Vielleicht ist der Link falsch oder die Seite umgezogen. Zurück zur Startseite oder zu den Plugins.",
      "home": "Zur Startseite",
      "plugins": "WordPress-Plugins ansehen",
      "footTag": "Website an KI geben, du gestaltest.",
      "topLink": "WordPress-Plugins"
    }
  },
  "fr": {
    "meta": {
      "home": {
        "title": "À quoi ressemble un site à l'ère de l'IA ? | AI Era Site",
        "desc": "Un site à l'ère de l'IA doit tourner seul. Idées, thèmes et plugins WordPress/Typecho, logiciels et outils AI Era Site.",
        "keywords": "site à l'ère de l'IA,création site IA,thème WordPress IA,plugin Typecho,thème Typecho,création de site,outils de site",
        "ogTitle": "À quoi ressemble un site à l'ère de l'IA ? | AI Era Site",
        "ogDesc": "Les sites doivent tourner seuls. Vision AI Era Site : thèmes, plugins WordPress/Typecho, logiciels et outils."
      },
      "plugins": {
        "title": "Plugins WordPress · AI Era Site",
        "desc": "Plugins WordPress maison : rédaction, commentaires, SEO, collecte, import de dépôts et lecture RSS, pilotés via JSON.",
        "keywords": "plugins WordPress,redaction IA,SEO IA,collecte de contenu,import open source,lecteur RSS",
        "ogTitle": "Plugins WordPress · AI Era Site",
        "ogDesc": "Installez sur WordPress et c’est prêt : rédaction, commentaires, SEO, collecte, import et RSS."
      },
      "themes": {
        "title": "Thèmes WordPress à l'ère de l'IA | AI Era Site",
        "desc": "À quoi doit ressembler un site à l'ère de l'IA ? Les thèmes WordPress AI Era Site : lecture claire, changement facile.",
        "keywords": "thème WordPress IA,thème WordPress,thème site IA,design WordPress,design de site,thème blog WordPress,AI Era Site",
        "ogTitle": "Thèmes WordPress à l'ère de l'IA | AI Era Site",
        "ogDesc": "Des thèmes WordPress issus de la vision d'un site à l'ère de l'IA : clairs, lisibles et faciles à changer."
      },
      "tools": {
        "title": "Outils pour sites à l'ère de l'IA | AI Era Site",
        "desc": "Comment gérer un site à l'ère de l'IA ? AI Era Site réunit des outils de gestion et de productivité prêts à l'emploi.",
        "keywords": "outils pour sites,outils site IA,gestion de site,outils de productivité,outils webmaster,outils en ligne,outils IA",
        "ogTitle": "Outils pour sites à l'ère de l'IA | AI Era Site",
        "ogDesc": "De petits outils de gestion de site et de productivité, prêts à l'emploi."
      },
      "software": {
        "title": "Logiciels et programmes de site à l'ère de l'IA | AI Era Site",
        "desc": "Avec quoi construire un site à l'ère de l'IA ? AI Era Site crée programmes, logiciels de site et outils de gestion.",
        "keywords": "programme de création de site,logiciel de site,création site IA,logiciel webmaster,outils de site",
        "ogTitle": "Logiciels et programmes de site à l'ère de l'IA | AI Era Site",
        "ogDesc": "Programmes de création, logiciels de site et outils de gestion pour l'ère de l'IA."
      },
      "wordpress": {
        "title": "Site WordPress à l'ère de l'IA : thèmes et plugins | AI Era Site",
        "desc": "À quoi doit ressembler un site WordPress à l'ère de l'IA ? AI Era Site crée thèmes et plugins qui simplifient le site.",
        "keywords": "WordPress ère de l'IA,thème WordPress IA,plugin WordPress IA,création site IA,site WordPress,outils WordPress",
        "ogTitle": "Site WordPress à l'ère de l'IA : thèmes et plugins | AI Era Site",
        "ogDesc": "L'espace WordPress d'AI Era Site : thèmes et plugins autour de la vision d'un site à l'ère de l'IA."
      },
      "notfound": {
        "title": "Page introuvable | AI Era Site",
        "desc": "Cette adresse est vide. Revenez à AI Era Site pour voir à quoi devrait ressembler un site à l'ère de l'IA.",
        "keywords": "AI Era Site,site à l'ère de l'IA,page introuvable,404",
        "ogTitle": "Page introuvable | AI Era Site",
        "ogDesc": "Cette adresse est vide."
      }
    },
    "g": {
      "skip": "Aller au contenu",
      "brandHome": "Accueil AI Era Site",
      "menuOpen": "Ouvrir le menu",
      "langAria": "Changer de langue",
      "navAria": "Navigation principale",
      "navAriaCat": "Navigation par catégorie",
      "nav": {
        "products": "Réalisations",
        "vision": "Notre vision",
        "categories": "Catégories",
        "plugins": "Plugins",
        "themes": "Thèmes",
        "tools": "Outils",
        "software": "Logiciels",
        "allPlugins": "Tous les plugins"
      },
      "mobile": {
        "home": "Accueil",
        "plugins": "Plugins WordPress",
        "themes": "Thèmes WordPress",
        "tools": "Petits outils",
        "software": "Applications web et logiciels",
        "productsSmall": "Plugins publiés",
        "visionSmall": "Le site idéal à l’ère de l’IA",
        "categoriesSmall": "Plugins · Thèmes · Outils · Logiciels"
      },
      "foot": {
        "tagline": "La boîte à outils du créateur de site à l’ère de l’IA",
        "navAria": "Navigation de pied de page",
        "home": "Accueil",
        "plugins": "Plugins WordPress",
        "themes": "Thèmes WordPress",
        "tools": "Petits outils",
        "software": "Applications web et logiciels",
        "top": "Haut de page",
        "topArrow": "Haut de page ↑"
      },
      "menuLabel": "Menu",
      "mobileNavAria": "Navigation mobile"
    },
    "home": {
      "pillPre": "En ligne :",
      "pillPost": "créations",
      "pillAi": "tous conçus par IA",
      "title1": "À l’ère de l’IA, un site",
      "title2a": "devrait ",
      "title2hl": "tourner seul",
      "title2b": ".",
      "lead": "Votre site ne devrait pas vous demander de le servir, mais travailler pour vous. L’IA gère les corvées, votre temps reste pour créer.",
      "ctaProducts": "Voir les créations",
      "ctaVision": "Notre vision du web",
      "heroStripLabel": "Aller directement aux créations",
      "bench": {
        "aria": "Un site à l’ère de l’IA · démo interactive",
        "title": "Un site à l’ère de l’IA",
        "modeAuto": "Démo auto",
        "modeManual": "Vue au clic",
        "modeReduced": "Animations coupées",
        "taskAria": "Voir un moment où le site s’occupe de lui-même",
        "roleYou": "Vous",
        "handoffLabel": "À vous",
        "link": "Page du plugin",
        "by": "Pris en charge par {name}",
        "linkAria": "{name} : ouvrir la page du plugin",
        "tasks": [
          {
            "chip": "Quand vous vous reposez",
            "tag": "Le site veille",
            "prompt": "C’est le week-end, pas envie du back-office. Le site peut-il s’occuper de lui-même ?",
            "steps": [
              "Le site gère sa routine quotidienne seul",
              "Ce qu’il y a à faire, l’IA l’a déjà terminé",
              "Vous recevez un brief, pas une pile de tâches"
            ],
            "handoff": "Vous ouvrez le back-office : rien en attente, juste le sujet du jour."
          },
          {
            "chip": "Quand vous créez",
            "tag": "Seulement ce que vous aimez",
            "prompt": "Aujourd’hui je n’ai qu’une idée. Le site prend le reste ?",
            "steps": [
              "Vous notez l’idée, l’IA rédige dans votre ton",
              "Images, mise en page et publication se mettent en place",
              "Le site fait en sorte que ça touche les bonnes personnes"
            ],
            "handoff": "Vous écrivez, c’est tout. Les corvées d’avant publication ont disparu."
          },
          {
            "chip": "Quand vous êtes absent",
            "tag": "Le site continue",
            "prompt": "Parti toute la journée : le site reste-t-il ouvert comme d’habitude ?",
            "steps": [
              "Les contenus tournent, le site reste en ligne",
              "En cas de petit souci, l’IA contourne",
              "À votre retour, tout est redevenu calme"
            ],
            "handoff": "Pas besoin de surveiller le back-office. Le site a son propre rythme."
          },
          {
            "chip": "Quand on vous rend visite",
            "tag": "Le site monte la garde",
            "prompt": "Des commentaires et du bruit en pleine nuit : est-ce que ça me réveille ?",
            "steps": [
              "Le bruit est filtré en silence, sans votre intervention",
              "Les réponses qui comptent sont pré-rédigées par l’IA",
              "Seul l’essentiel vous parvient, tout doucement"
            ],
            "handoff": "Au réveil, vous ne voyez que les commentaires qui méritent vraiment une réponse."
          },
          {
            "chip": "Quand on regarde loin",
            "tag": "Vers cette direction",
            "prompt": "Un site à l’ère de l’IA, c’est tout ?",
            "steps": [
              "De travailler pour vous à comprendre votre site",
              "De réagir à agir de lui-même",
              "Nous évoluons sans cesse dans cette direction"
            ],
            "handoff": "Pas encore la fin. Nous progressons sans limite vers cet objectif."
          }
        ],
        "pause": "Pause",
        "play": "Lire",
        "pauseAria": "Mettre la démo auto en pause",
        "playAria": "Reprendre la démo auto",
        "modePaused": "En pause",
        "stepNext": "Suivant",
        "stepNextAria": "Démo auto désactivée. Cliquez pour voir l’élément suivant"
      },
      "ui": {
        "scrollCue": "Découvrir la suite",
        "srPlugOn": "IA connectée. Le site commence à tourner tout seul.",
        "srPlugOff": "IA débranchée. Le site revient à l’entretien manuel.",
        "srStackFull": "Toutes les fonctions sont regroupées dans une seule extension",
        "srStackSome": "{n} fonctions regroupées",
        "srSpamClear": "{s} spams bloqués et {r} commentaires de lecteurs ont reçu une réponse auto",
        "srSpamUndo": "Nettoyage annulé, tous les commentaires sont restaurés",
        "srFocusOn": "Mode focus activé : spams atténués et commentaires des lecteurs mis en avant",
        "srFocusOff": "Mode focus désactivé",
        "srFilter": "{n} extensions affichées pour ce filtre",
        "dockLabel": "Vraies fonctions",
        "dockAll": "Tout voir",
        "dockGroupAria": "Vraies fonctions par domaine",
        "dockPanelAria": "Liste des vraies fonctions",
        "dockScrollAria": "Liste des capacités (zone défilante)"
      },
      "ticker": [
        "Envoi SMTP",
        "Modération & réponse auto des commentaires",
        "Optimisation SEO",
        "Performance du site",
        "Avis de lien externe",
        "Liens internes auto par mot-clé",
        "Localisation des images distantes",
        "Import groupé de contenus",
        "Connexion aux modèles IA",
        "Rédaction IA",
        "Bascule auto de modèle",
        "Correction des fautes",
        "Relecture d’article",
        "Résumé auto",
        "Contrôle de sortie RSS",
        "Traduction auto des slugs",
        "Couverture d’article auto"
      ],
      "products": {
        "title1": "Conçus pour servir,",
        "title2": "prêts à installer.",
        "note": "Les plugins autonomes s’installent directement ; les dépendances sont indiquées.",
        "noteLink": "Voir tous les plugins",
        "filterAria": "Filtrer les créations par prérequis",
        "filters": {
          "all": "Tous",
          "solo": "Autonomes",
          "dep": "Plugin de base requis"
        },
        "noscript": "Activez JavaScript pour afficher la liste, ou ouvrez directement la page des plugins.",
        "emptyTitle": "Liste des plugins introuvable",
        "emptyDesc": "Réessayez plus tard ou rendez-vous directement dans la catégorie des plugins.",
        "emptyCta": "Ouvrir la catégorie plugins"
      },
      "vision": {
        "title1": "Pour nous, un site IA",
        "title2": "devrait être comme ça",
        "lead": "Ce n’est pas à vous de servir le site, c’est au site de travailler pour vous.",
        "compare": {
          "beforeTitle": "Avant : vous servez le site",
          "afterTitle": "Maintenant : le site travaille pour vous",
          "handleAria": "Faites glisser la ligne pour comparer un site classique et un site à l’ère de l’IA",
          "beforeBtn": "Avant",
          "afterBtn": "Maintenant",
          "cfgTitle": "Le backlog du back-office",
          "configs": [
            {
              "k": "Réglages du site",
              "v": "À remplir un par un"
            },
            {
              "k": "Entretien",
              "v": "Rassurant seulement si vous surveillez"
            },
            {
              "k": "Corvées de contenu",
              "v": "À ranger après chaque article"
            },
            {
              "k": "Commentaires",
              "v": "Se lever la nuit pour vérifier"
            },
            {
              "k": "Imprévus",
              "v": "Découverts quand ça casse"
            },
            {
              "k": "Répétitions",
              "v": "La même chose chaque jour"
            }
          ],
          "cfgOk": "déjà géré",
          "cfgAiVal": "Fait automatiquement",
          "spamBadge": "distractions non lues",
          "errBadge": "risques",
          "queueTitle": "Trop de notifications",
          "hoursBeforeLabel": "Corvées manuelles par semaine",
          "hoursUnit": "h",
          "aiListTitle": "Le site tourne pour vous",
          "afterItems": [
            "Le site se réveille et gère sa routine",
            "Contenus et publication suivent votre idée",
            "Commentaires et corvées, l’IA s’en charge d’abord",
            "Les problèmes se contournent d’eux-mêmes",
            "Le temps revient à ce que vous voulez créer"
          ],
          "writeTitle": "Ce qu’il vous reste à faire",
          "writePlaceholder": "Qu’avez-vous envie d’écrire aujourd’hui ?",
          "afterHoursLabel": "Votre temps par semaine",
          "healthOk": "Le site tourne tout seul"
        },
        "plug": {
          "title": "Pas de configuration compliquée",
          "plugAria": "Brancher ou débrancher le module IA pour tester la configuration automatique",
          "toggleBtnOff": "Brancher",
          "toggleBtnOn": "Débrancher",
          "plugLabel": "Moteur IA",
          "socketLabel": "Votre site",
          "caps": [
            "Réglages gérés",
            "Routine gérée",
            "Contenu fluide",
            "Imprévus contournés",
            "Temps pour créer"
          ],
          "manualItems": [
            "Réglages du site : à remplir à la main",
            "Entretien : surveiller chaque jour",
            "Corvées de contenu : à ranger après",
            "Imprévus : découverts quand ça casse",
            "Temps et énergie : engloutis par les corvées"
          ],
          "doneBar": "IA branchée. Le site tourne seul, sans réglage manuel."
        },
        "stack": {
          "title": "Arrêtez de chercher des plugins",
          "mergeBtn": "Regrouper en un",
          "splitBtn": "Séparer",
          "packTitle": "Un seul Castellan suffit",
          "looseCount": "{n} petits plugins à installer et gérer",
          "packCount": "Une seule extension pour les {n} fonctions",
          "chipAria": "{name} : cliquer pour ajouter ou retirer de la boîte",
          "caps": [
            {
              "name": "SMTP",
              "warn": "Ports"
            },
            {
              "name": "Commentaires",
              "warn": "À la main"
            },
            {
              "name": "SEO",
              "warn": "Gabarits"
            },
            {
              "name": "Vitesse",
              "warn": "Cache"
            },
            {
              "name": "Avis liens externes",
              "warn": "Code"
            },
            {
              "name": "Liens internes auto",
              "warn": "Manuel"
            },
            {
              "name": "Images locales",
              "warn": "Téléverser"
            },
            {
              "name": "Import groupé",
              "warn": "Règles"
            },
            {
              "name": "API modèle IA",
              "warn": "Clés API"
            },
            {
              "name": "Rédaction IA",
              "warn": ""
            },
            {
              "name": "Bascule de modèle",
              "warn": "Surveiller"
            },
            {
              "name": "Orthographe",
              "warn": "Corriger"
            },
            {
              "name": "Relecture",
              "warn": "Éditer"
            },
            {
              "name": "Résumé auto",
              "warn": ""
            },
            {
              "name": "Sortie RSS",
              "warn": "Gabarits"
            },
            {
              "name": "Slug traduit",
              "warn": "Un par un"
            },
            {
              "name": "Couverture auto",
              "warn": "Chercher image"
            }
          ]
        },
        "spam": {
          "title": "Plus dérangé par les spams",
          "focusLabel": "Focus",
          "clearBtn": "Lancer la revue IA",
          "againBtn": "Repasser la revue",
          "undoBtn": "Annuler",
          "vortexAria": "Filtre anti-spam IA",
          "countBefore": "{n} en attente",
          "countAfter": "{s} spams bloqués · {r} vrais commentaires",
          "replyPrefix": "Réponse auto de l’IA : ",
          "realBadge": "Lecteur",
          "spamBadge": "Spam",
          "items": [
            {
              "author": "Camille",
              "text": "Avec l’envoi SMTP et la bascule auto de modèle, l’API a tiqué hier soir sans perdre une seule alerte de commentaire.",
              "reply": "Merci du retour ! La bascule auto de modèle prend le relais et les alertes SMTP continuent d’arriver.",
              "spam": false
            },
            {
              "author": "crypto_bot77",
              "text": "Airdrop gratuit de jetons ! Cliquez vite sur le lien de mon profil !!",
              "reply": "",
              "spam": true
            },
            {
              "author": "Mika",
              "text": "Liens internes auto et traduction des slugs peuvent cohabiter sans casser les anciennes URL ?",
              "reply": "Oui, les liens par mot-clé et les slugs traduits se mettent à jour ensemble, les anciennes URL restent valides.",
              "spam": false
            },
            {
              "author": "liens_seo_pro",
              "text": "On vend des backlinks de qualité. Première place Google garantie, contactez-nous !",
              "reply": "",
              "spam": true
            },
            {
              "author": "Lucas",
              "text": "Localisation d’images et couverture auto m’ont fait gagner une demi-heure d’illustration par article.",
              "reply": "Les images distantes sont copiées chez toi et la couverture se génère au passage. Reste concentré sur ton texte.",
              "spam": false
            },
            {
              "author": "seo_links99",
              "text": "Cheap backlinks! Buy 5000 links now, rank #1 fast >>>",
              "reply": "",
              "spam": true
            }
          ]
        },
        "time": {
          "title": "Moins de corvées, plus de temps",
          "sliderAria": "Ajuster les heures passées chaque semaine sur la maintenance du site",
          "beforeLabel": "À la main avant",
          "afterLabel": "Avec l’IA il vous reste",
          "hoursUnit": "h",
          "savedWeek": "Gagné chaque semaine",
          "articlesText": "Assez pour environ {n} articles de plus",
          "legendBefore": "Servir le site à la main",
          "legendAfter": "Le site tourne tout seul"
        },
        "manifesto": {
          "line1": "Servir le site · Réglages complexes · Répétitions",
          "line2a": "Le site tourne tout seul, ",
          "line2hl": "l’IA gère les corvées.",
          "line3a": "Votre temps appartient à ",
          "line3hl": "la création",
          "line3b": "."
        },
        "horizon": {
          "nowLabel": "En ligne",
          "nowText": "L’IA s’occupe déjà de votre site",
          "nextLabel": "En chemin",
          "note": "Un site de l’ère de l’IA ne s’arrête pas là. Nous évoluons sans fin vers cet objectif.",
          "items": [
            "Recherche sémantique sur tout le site",
            "Contrôles d’exploitation automatiques",
            "Tests A/B de contenu",
            "Adaptation à l’intention des lecteurs",
            "Localisation complète du site",
            "Exploitation autonome par agent"
          ]
        }
      },
      "categories": {
        "title1": "Par catégorie,",
        "title2": "trouvez vite.",
        "noscript": "Activez JavaScript pour voir les nombres de créations."
      },
      "closing": {
        "t1": "Moins de soucis techniques,",
        "t2": "plus de contenu.",
        "cta": "Voir tous les plugins"
      },
      "titleTerms": [
        "tourner seul",
        "s’auto-gérer",
        "intégrer l’IA",
        "piloter les tâches",
        "modérer les avis",
        "libérer du temps",
        "alléger la charge",
        "avancer sans vous",
        "sécuriser le site",
        "lire le trafic",
        "optimiser le SEO"
      ]
    },
    "catdef": {
      "plugins": {
        "title": "Plugins WordPress",
        "short": "Plugins",
        "sub": "Installez sur WordPress et c’est prêt",
        "kind": "Plugin WordPress",
        "desc": "Plugins maison qui fonctionnent dès l’installation sur WordPress. Certains sont autonomes, d’autres étendent le plugin principal Castellan."
      },
      "themes": {
        "title": "Thèmes WordPress",
        "short": "Thèmes",
        "sub": "Activez et c’est prêt",
        "kind": "Thème WordPress",
        "desc": "Thèmes WordPress maison d’AI Era Site."
      },
      "tools": {
        "title": "Petits outils",
        "short": "Outils",
        "sub": "Utiles au quotidien",
        "kind": "Outil",
        "desc": "Petits outils maison pour le travail quotidien du site."
      },
      "software": {
        "title": "Applications web et logiciels",
        "short": "Logiciels",
        "sub": "Programmes prêts à l’emploi",
        "kind": "Application web / Logiciel",
        "desc": "Applications web et logiciels maison d’AI Era Site."
      }
    },
    "cat": {
      "crumbAria": "Fil d’Ariane",
      "unit": " éléments",
      "search": {
        "plugins": "Rechercher un plugin ou une fonction",
        "themes": "Rechercher un thème ou une fonction",
        "tools": "Rechercher un outil ou une fonction",
        "software": "Rechercher une application ou un logiciel"
      },
      "filterAll": "Tous",
      "filterDep": "Nécessite {name}",
      "filterDepGeneric": "Avec dépendance",
      "filterSolo": "Autonome",
      "filterAria": {
        "plugins": "Filtrer les plugins",
        "themes": "Filtrer les thèmes",
        "tools": "Filtrer les outils",
        "software": "Filtrer les applications et logiciels"
      },
      "empty": {
        "pluginsTitle": "Aucun plugin pour l’instant",
        "otherTitle": "Rien dans cette catégorie pour l’instant",
        "pluginsDesc": "Les nouveaux plugins apparaissent ici automatiquement dès leur publication.",
        "themesDesc": "Les nouveaux thèmes apparaissent ici automatiquement dès leur publication.",
        "toolsDesc": "Les nouveaux outils apparaissent ici automatiquement dès leur publication.",
        "softwareDesc": "Les nouvelles applications et logiciels apparaissent ici automatiquement dès leur publication.",
        "pluginsCta": "Retour à l’accueil",
        "otherCta": "Voir d’abord les plugins WordPress"
      },
      "noMatch": {
        "pluginsTitle": "Aucun plugin correspondant",
        "title": "Aucun résultat",
        "desc": "Essayez un autre mot-clé ou effacez les filtres."
      },
      "clear": "Effacer les filtres",
      "errorTitle": "Impossible de lire la liste",
      "errorDesc": "Vérifiez que la liste JSON de cette catégorie existe et est valide.",
      "card": {
        "solo": "Autonome",
        "dep": "Nécessite {name}",
        "view": "Voir la fiche",
        "imgAlt": "Aperçu de {name}"
      },
      "resultCount": "Affichage de {n} éléments"
    },
    "hub": {
      "title": "Espace WordPress",
      "desc": "Plugins et thèmes d’AI Era Site pour WordPress — installez sur votre site et c’est prêt."
    },
    "e404": {
      "kicker": "404 · Page introuvable",
      "h1a": "Rien ",
      "h1em": "ici",
      "h1b": ".",
      "desc": "Le lien est peut-être erroné ou la page a déménagé. Revenez à l’accueil ou parcourez les plugins.",
      "home": "Retour à l’accueil",
      "plugins": "Voir les plugins WordPress",
      "footTag": "Le site à l’IA, vous créez.",
      "topLink": "Plugins WordPress"
    }
  }
};

  var STORAGE_KEY = 'aierasite-lang';
  var DEFAULT_LANG = 'zh-CN';
  var current = DEFAULT_LANG;
  var listeners = [];
  var contentData = {};
  var contentReady = null;
  var mounted = [];

  function hasLang(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return true;
    return false;
  }
  function langInfo(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
    return LANGS[0];
  }
  function dig(obj, key) {
    var parts = String(key).split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }
  function lookup(lang, key) {
    var v = dig(DICT[lang], key);
    if (v === undefined || v === null || v === '') v = dig(DICT[DEFAULT_LANG], key);
    return v;
  }
  function format(v, vars) {
    if (typeof v !== 'string' || !vars) return v;
    return v.replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] === undefined ? m : vars[k];
    });
  }
  function t(key, vars) {
    var v = lookup(current, key);
    if (v === undefined || v === null) return key;
    return format(v, vars);
  }
  function rawList(key) {
    var v = lookup(current, key);
    return Array.isArray(v) ? v : [];
  }

  function basePath() {
    var b = document.documentElement.getAttribute('data-base') || '/';
    if (b.charAt(b.length - 1) !== '/') b += '/';
    return b;
  }

  function applyMeta() {
    var page = document.documentElement.getAttribute('data-page');
    if (!page) return;
    var m = lookup(current, 'meta.' + page);
    if (!m || typeof m !== 'object') return;
    if (m.title) document.title = m.title;
    function setMeta(sel, attr, val) {
      if (!val) return;
      var el = document.head.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    }
    setMeta('meta[name="description"]', 'content', m.desc);
    setMeta('meta[name="keywords"]', 'content', m.keywords);
    setMeta('meta[property="og:title"]', 'content', m.ogTitle);
    setMeta('meta[property="og:description"]', 'content', m.ogDesc);
    setMeta('meta[name="twitter:title"]', 'content', m.ogTitle || m.title);
    setMeta('meta[name="twitter:description"]', 'content', m.ogDesc || m.desc);
    var ogLocales = { 'zh-CN': 'zh_CN', 'zh-TW': 'zh_TW', 'en': 'en_US', 'ja': 'ja_JP', 'ko': 'ko_KR', 'de': 'de_DE', 'fr': 'fr_FR' };
    setMeta('meta[property="og:locale"]', 'content', ogLocales[current]);
  }

  function applyStatic(root) {
    var scope = root || document;
    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n]'), function (el) {
      var v = lookup(current, el.getAttribute('data-i18n'));
      if (typeof v === 'string') el.textContent = v;
    });
    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-html]'), function (el) {
      var v = lookup(current, el.getAttribute('data-i18n-html'));
      if (typeof v === 'string') el.innerHTML = v;
    });
    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-aria]'), function (el) {
      var v = lookup(current, el.getAttribute('data-i18n-aria'));
      if (typeof v === 'string') el.setAttribute('aria-label', v);
    });
    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-ph]'), function (el) {
      var v = lookup(current, el.getAttribute('data-i18n-ph'));
      if (typeof v === 'string') el.setAttribute('placeholder', v);
    });
    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-title]'), function (el) {
      var v = lookup(current, el.getAttribute('data-i18n-title'));
      if (typeof v === 'string') el.setAttribute('title', v);
    });
  }

  /* ---------- 语言切换器（APG listbox 模式：可访问名称、方向键/Home/End/字符检索、Tab/Escape/焦点离开关闭） ---------- */
  var langMenuSeq = 0;
  function isMenuOpen(wrap) {
    var btn = wrap.querySelector('[data-lang-btn]');
    return !!(btn && btn.getAttribute('aria-expanded') === 'true');
  }
  function renderSwitcher() {
    mounted.forEach(function (wrap) {
      var btn = wrap.querySelector('[data-lang-btn]');
      if (!btn) return;
      var full = btn.querySelector('.lang-full');
      var shortEl = btn.querySelector('.lang-short');
      var menu = wrap.querySelector('[data-lang-menu]');
      if (!menu) return;
      var cur = langInfo(current);
      if (full) full.textContent = cur.label;
      if (shortEl) shortEl.textContent = cur.short;
      btn.removeAttribute('data-i18n-aria');
      btn.setAttribute('aria-label', cur.label + ' · ' + t('g.langAria'));
      btn.setAttribute('title', t('g.langAria'));
      btn.setAttribute('aria-haspopup', 'listbox');
      if (!menu.id) menu.id = 'lang-listbox-' + (++langMenuSeq);
      menu.setAttribute('role', 'listbox');
      menu.setAttribute('aria-label', t('g.langAria'));
      btn.setAttribute('aria-controls', menu.id);

      var hadFocusInside = menu.contains(document.activeElement);
      menu.innerHTML = '';
      var opts = [];
      LANGS.forEach(function (l) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'lang-opt';
        b.tabIndex = -1;
        b.setAttribute('role', 'option');
        b.setAttribute('aria-selected', l.code === current ? 'true' : 'false');
        b.setAttribute('lang', l.code);
        b.setAttribute('aria-label', l.label);
        b.textContent = l.label;
        b.addEventListener('click', function () {
          setLang(l.code);
          closeMenu(wrap, false);
          btn.focus({ preventScroll: true });
        });
        menu.appendChild(b);
        opts.push(b);
      });
      if (hadFocusInside && !menu.hidden && opts.length) {
        var sel = opts.filter(function (o) { return o.getAttribute('aria-selected') === 'true'; })[0] || opts[0];
        sel.focus();
      }
    });
  }
  function closeMenu(wrap, restoreFocus) {
    var menu = wrap.querySelector('[data-lang-menu]');
    var btn = wrap.querySelector('[data-lang-btn]');
    if (menu) menu.setAttribute('hidden', '');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (restoreFocus && btn) btn.focus({ preventScroll: true });
  }
  function focusOptAt(menu, idx) {
    var opts = Array.prototype.slice.call(menu.querySelectorAll('.lang-opt'));
    if (!opts.length) return;
    var target = opts[(idx + opts.length) % opts.length];
    target.focus();
  }
  function openMenu(wrap, where) {
    mounted.forEach(function (w) { if (w !== wrap) closeMenu(w, false); });
    var menu = wrap.querySelector('[data-lang-menu]');
    var btn = wrap.querySelector('[data-lang-btn]');
    if (!menu || !btn) return;
    menu.style.marginRight = '';
    menu.removeAttribute('hidden');
    btn.setAttribute('aria-expanded', 'true');

    // 视口感知的水平防溢出微调（只用 marginRight，不碰打开动画的 transform）
    var mr = menu.getBoundingClientRect();
    var vw = document.documentElement.clientWidth || global.innerWidth || 1280;
    if (mr.right > vw - 8) menu.style.marginRight = (mr.right - (vw - 8)) + 'px';
    else if (mr.left < 8) menu.style.marginRight = (mr.left - 8) + 'px';

    var opts = Array.prototype.slice.call(menu.querySelectorAll('.lang-opt'));
    if (!opts.length) return;
    var idx = 0;
    for (var i = 0; i < opts.length; i++) {
      if (opts[i].getAttribute('aria-selected') === 'true') { idx = i; break; }
    }
    if (where === 'last') idx = opts.length - 1;
    else if (where === 'first') idx = 0;
    opts[idx].focus();
  }
  function typeaheadInMenu(wrap, menu, ch) {
    var now = Date.now();
    if (!wrap._typeBuf || now - (wrap._typeAt || 0) > 650) wrap._typeBuf = '';
    wrap._typeAt = now;
    wrap._typeBuf += ch.toLowerCase();
    clearTimeout(wrap._typeTimer);
    wrap._typeTimer = setTimeout(function () { wrap._typeBuf = ''; }, 650);

    var opts = Array.prototype.slice.call(menu.querySelectorAll('.lang-opt'));
    var curIdx = opts.indexOf(document.activeElement);
    var buf = wrap._typeBuf;
    function matches(o) {
      var txt = (o.textContent || '').toLowerCase();
      var code = (o.getAttribute('lang') || '').toLowerCase();
      return txt.indexOf(buf) === 0 || code.indexOf(buf) === 0;
    }
    var order = [];
    var startAt = buf.length === 1 ? curIdx + 1 : 0;
    for (var k = 0; k < opts.length; k++) order.push((startAt + k) % opts.length);
    for (var j = 0; j < order.length; j++) {
      if (matches(opts[order[j]])) { opts[order[j]].focus(); return; }
    }
  }
  function buildSwitcher(wrap) {
    wrap.innerHTML = '<button class="lang-btn" type="button" data-lang-btn aria-haspopup="listbox" aria-expanded="false">'
      + '<svg class="lang-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>'
      + '<span class="lang-full"></span><span class="lang-short" aria-hidden="true"></span>'
      + '<svg class="lang-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
      + '</button>'
      + '<div class="lang-menu" data-lang-menu role="listbox" hidden></div>';
    var btn = wrap.querySelector('[data-lang-btn]');
    var menu = wrap.querySelector('[data-lang-menu]');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (isMenuOpen(wrap)) closeMenu(wrap, false);
      else openMenu(wrap, 'selected');
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        openMenu(wrap, 'selected');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        openMenu(wrap, 'last');
      } else if (e.key === 'Escape' && isMenuOpen(wrap)) {
        e.preventDefault();
        e.stopPropagation();
        closeMenu(wrap, true);
      }
    });
    menu.addEventListener('keydown', function (e) {
      var opts = Array.prototype.slice.call(menu.querySelectorAll('.lang-opt'));
      if (!opts.length) return;
      var idx = opts.indexOf(document.activeElement);
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeMenu(wrap, true);
        return;
      }
      if (e.key === 'Tab') {
        closeMenu(wrap, false);
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        var next = idx;
        if (e.key === 'ArrowDown') next = idx + 1;
        else if (e.key === 'ArrowUp') next = idx - 1;
        else if (e.key === 'Home') next = 0;
        else next = opts.length - 1;
        focusOptAt(menu, next);
        return;
      }
      if (e.key && e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        typeaheadInMenu(wrap, menu, e.key);
      }
    });
    document.addEventListener('focusin', function (e) {
      if (isMenuOpen(wrap) && !wrap.contains(e.target)) closeMenu(wrap, false);
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) closeMenu(wrap, false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !e.defaultPrevented && isMenuOpen(wrap)) {
        closeMenu(wrap, true);
      }
    });
  }
  function initSwitchers() {
    var list = document.querySelectorAll('[data-lang]');
    Array.prototype.forEach.call(list, function (wrap) {
      if (wrap.getAttribute('data-lang-ready') === '1') return;
      wrap.setAttribute('data-lang-ready', '1');
      buildSwitcher(wrap);
      mounted.push(wrap);
    });
    renderSwitcher();
  }

  /* ---------- 条目翻译（assets/i18n/content.json） ---------- */
  function loadContent() {
    var base = basePath();
    if (global.fetch) {
      var url = base + 'assets/i18n/content.json';
      contentReady = fetch(url, { cache: 'no-cache' })
        .then(function (res) { return res.ok ? res.json() : {}; })
        .then(function (json) { contentData = json && typeof json === 'object' ? json : {}; })
        .catch(function () { contentData = {}; });
    } else {
      contentReady = Promise.resolve();
    }
    return contentReady;
  }
  function content(kind, id) {
    if (!id) return null;
    var byLang = contentData && contentData[current];
    var bucket = byLang && byLang[kind];
    var hit = bucket && bucket[id];
    return hit && typeof hit === 'object' ? hit : null;
  }

  function applyAll() {
    document.documentElement.lang = current;
    applyStatic(document);
    applyMeta();
    renderSwitcher();
  }

  function setLang(code) {
    if (!hasLang(code) || code === current) return;
    current = code;
    try { localStorage.setItem(STORAGE_KEY, code); } catch (e) {}
    applyAll();
    listeners.forEach(function (fn) {
      try { fn(code); } catch (e) { if (global.console) console.error(e); }
    });
  }

  function detectLang() {
    try {
      var m = new RegExp('[?&]lang=([^&#]+)').exec(global.location.search);
      if (m) {
        var q = decodeURIComponent(m[1]);
        if (hasLang(q)) return q;
        var ql = q.toLowerCase();
        for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code.toLowerCase() === ql) return LANGS[i].code;
      }
    } catch (e) {}
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && hasLang(saved)) return saved;
    } catch (e) {}
    var nav = (global.navigator && (global.navigator.language || (global.navigator.languages && global.navigator.languages[0]))) || '';
    var low = String(nav).toLowerCase();
    if (low.indexOf('zh') === 0) return (low.indexOf('tw') > -1 || low.indexOf('hk') > -1 || low.indexOf('hant') > -1) ? 'zh-TW' : 'zh-CN';
    if (low.indexOf('ja') === 0) return 'ja';
    if (low.indexOf('ko') === 0) return 'ko';
    if (low.indexOf('de') === 0) return 'de';
    if (low.indexOf('fr') === 0) return 'fr';
    if (low.indexOf('en') === 0) return 'en';
    return DEFAULT_LANG;
  }

  function applySiteHost() {
    var nodes = document.querySelectorAll('[data-site-host]');
    if (!nodes.length) return;
    var host = (global.location && global.location.host) || '';
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = host;
  }

  function applyCopyYear() {
    var nodes = document.querySelectorAll('[data-copy-year]');
    if (!nodes.length) return;
    var start = 2026;
    var now = new Date().getFullYear();
    var text = now > start ? start + ' - ' + now : String(start);
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = text;
  }

  function init() {
    var initial = detectLang();
    current = initial;
    initSwitchers();
    document.documentElement.lang = current;
    applyStatic(document);
    applyMeta();
    renderSwitcher();
    applyCopyYear();
    applySiteHost();
    global.addEventListener('storage', function (e) {
      if (e.key !== STORAGE_KEY || !e.newValue || !hasLang(e.newValue) || e.newValue === current) return;
      current = e.newValue;
      applyAll();
      listeners.forEach(function (fn) { try { fn(current); } catch (err) {} });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  global.AieraI18n = {
    LANGS: LANGS,
    get lang() { return current; },
    t: t,
    list: rawList,
    setLang: setLang,
    onChange: function (fn) { if (typeof fn === 'function') listeners.push(fn); },
    applyStatic: applyStatic,
    content: content,
    ready: loadContent()
  };
})(window);