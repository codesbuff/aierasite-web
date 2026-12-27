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
    'zh-CN': {
      meta: {
        home: { title: 'AI Era Site｜AI 开发的 WordPress 插件、主题与站长工具', desc: 'AI Era Site 用 AI 开发 WordPress 插件、主题、小工具和网站程序：写稿、审评论、SEO、采集、归档交给 AI，站长只管内容创作。', keywords: 'AI建站,WordPress插件,WordPress主题,网站程序,站长工具,AI写作,AI SEO,内容创作', ogTitle: 'AI Era Site｜网站交给 AI，你只管创作', ogDesc: 'AI 开发的 WordPress 插件、主题、小工具和网站程序。写稿、审评论、SEO、采集、归档交给 AI，站长只管内容创作。' },
        plugins: { title: 'WordPress 插件 — AI Era Site', desc: 'AI Era Site 自研的 WordPress 插件：写稿、审评论、做 SEO、自动采集、收录开源项目、聚合 RSS 阅读页，读取插件清单自动更新。', keywords: 'WordPress插件,AI写作,AI SEO,文章采集,开源项目收录,RSS聚合', ogTitle: 'WordPress 插件 — AI Era Site', ogDesc: '装进 WordPress 就能用的自研插件：写稿、审评论、做 SEO、自动采集、收录开源项目、聚合 RSS 阅读页。' },
        themes: { title: 'WordPress 主题 — AI Era Site', desc: 'AI Era Site 自研的 WordPress 主题：AI 时代站长用的网站外观，读取主题清单自动更新，换主题就能用。', keywords: 'WordPress主题,AI建站,网站主题,站长工具', ogTitle: 'WordPress 主题 — AI Era Site', ogDesc: 'AI Era Site 自研的 WordPress 主题，换主题就能用。' },
        tools: { title: '小工具 — AI Era Site', desc: 'AI Era Site 自研的站长小工具：日常建站、写稿、做 SEO 用得上的小工具，读取工具清单自动更新，打开就能用。', keywords: '站长工具,小工具,AI建站,WordPress工具,SEO工具', ogTitle: '小工具 — AI Era Site', ogDesc: 'AI Era Site 自研的站长小工具，打开就能用。' },
        software: { title: '网站程序与软件 — AI Era Site', desc: 'AI Era Site 自研的网站程序与软件：用 AI 做的建站程序和软件，读取清单自动更新，拿来就能用。', keywords: '网站程序,建站软件,AI建站,站长工具,网站软件', ogTitle: '网站程序与软件 — AI Era Site', ogDesc: 'AI Era Site 自研的网站程序与软件，拿来就能用。' },
        wordpress: { title: 'WordPress 专区 — AI Era Site', desc: 'AI Era Site 为 WordPress 做的插件和主题：装进现有站点就能用，AI 替站长写稿、审评论、做 SEO、采集与归档。', keywords: 'WordPress插件,WordPress主题,AI建站,站长工具,AI写作', ogTitle: 'WordPress 专区 — AI Era Site', ogDesc: 'AI Era Site 为 WordPress 做的插件和主题。' },
        notfound: { title: '页面不存在 — AI Era Site', desc: '这个地址没有内容。回 AI Era Site 首页，或者去看看已经发布的 WordPress 插件。', keywords: 'AI Era Site,页面不存在,404', ogTitle: '页面不存在 — AI Era Site', ogDesc: '这个地址没有内容。' }
      },
      g: {
        skip: '跳到主要内容', brandHome: 'AI Era Site 首页', menuOpen: '打开菜单', langAria: '切换语言',
        navAria: '主导航', navAriaCat: '分类导航',
        nav: { products: '作品', division: 'AI 分工', categories: '分类', plugins: '插件', themes: '主题', tools: '小工具', software: '软件', allPlugins: '全部插件' },
        mobile: { home: '首页', plugins: 'WordPress 插件', themes: 'WordPress 主题', tools: '小工具', software: '网站程序与软件', productsSmall: '已发布的插件', divisionSmall: 'AI 干什么，你干什么', categoriesSmall: '插件 · 主题 · 小工具 · 软件' },
        foot: { tagline: 'AI 时代的站长工具箱', navAria: '页脚导航', home: '首页', plugins: 'WordPress 插件', themes: 'WordPress 主题', tools: '小工具', software: '网站程序与软件', top: '回到顶部', topArrow: '回到顶部 ↑' }
      },
      home: {
        pillPre: '已上线', pillPost: '个插件', pillAi: '全部由 AI 开发',
        title1: '网站交给 AI，', title2a: '你只管', title2hl: '创作', title2b: '。',
        lead: 'AI Era Site 用 AI 开发 WordPress 插件、主题、小工具和网站程序。写稿、审评论、做 SEO、采集、归档这些活交给 AI，站长把时间留给内容。',
        ctaProducts: '看已发布的插件', ctaCategories: '按分类浏览',
        bench: {
          aria: 'AI 接手演示', title: 'AI Era 工作台', modeAuto: '自动演示', modeManual: '点选查看', modeReduced: '已停用动效',
          taskAria: '选一件交给 AI 的事', roleYou: '你', handoffLabel: '交给你', link: '插件介绍', by: '由 {name} 接手', linkAria: '{name}：打开插件介绍',
          tasks: [
            { chip: '写一篇初稿', prompt: '按我的口吻，把这篇选题写成文章', steps: ['生成标题和大纲', '按你的口吻写正文', '改掉错别字和 AI 腔', '补上 SEO 标题、关键词和描述'], handoff: '你只需要看一眼，决定发不发。' },
            { chip: '审今天的评论', prompt: '垃圾评论拦掉，正常评论按我的口吻回', steps: ['逐条判断是不是垃圾评论', '正常评论按你的口吻起草回复', '回复先存着，等你确认'], handoff: '它不会自作主张，只替你起草。' },
            { chip: '收录开源项目', prompt: '把这个 GitHub 仓库写成站内文章', steps: ['认出是哪个平台、哪个仓库', '抓回项目简介、Star 和语言', '取回 README 和配图', '写好摘要和 SEO，存成草稿'], handoff: '草稿已经在后台，检查一下就能发。' },
            { chip: '让栏目自己更新', prompt: '盯着这个列表页，有新文章就排进发布计划', steps: ['自动认出列表页里的新文章', '去掉广告，抽出正文', '按你的口吻改写，图片存进站里', '排在原文之前定时发出'], handoff: '发布时间表已经排好，你只管看结果。' },
            { chip: '把收藏夹搬进站里', prompt: '把我 RSSOK 的公开收藏夹做成站里的阅读页', steps: ['填一次 RSSOK 用户名', '按网站分组生成卡片聚合页', '再加一页按时间排序的最新文章', '日间 / 夜间配色自动适配'], handoff: '不抓网页，也不用跑定时任务。' }
          ]
        },
        ticker: ['WordPress 插件', '主题', '小工具', '网站程序', '软件', '站长只管创作'],
        products: {
          label: '已发布', t1: '做好的东西，', t2: '直接装进你的站。',
          note: '装进 WordPress 就能用。新插件上线后，这里会自动多出来。', noteLink: '查看全部插件 →',
          noscript: '插件列表由 <a class="text-link" href="wordpress/plugins/">插件分类页</a> 读取 json 生成，请启用 JavaScript 查看。',
          emptyTitle: '没读到插件清单', emptyDesc: '检查一下 <code>wordpress/plugins/plugins.json</code> 是否存在且格式正确；也可以直接去插件分类页看看。', emptyCta: '打开插件分类页'
        },
        division: {
          label: '分工', title1: '杂活归 AI，', title2: '创作归你。',
          lead: '站长真正该花时间的，是选题、观点和表达。剩下的重复劳动，交给插件里的 AI。',
          aiTag: 'AI 接手', aiCount: '11 件杂活', youTag: '你负责', youCount: '只剩 3 件',
          chores: ['按你的口吻写初稿', '改错别字、去 AI 腔', '生成 SEO 标题、关键词、描述', '垃圾评论先拦下', '正常评论按你的口吻回复', '模型欠费或报错时自动换下一家', '抓回开源项目的 README 和配图', '列表页自动采集、去广告', '改写文章、存图、定时发布', '把公开收藏夹变成阅读页', '站点地图、SMTP 通知和前端提速'],
          you: ['定选题', '给观点', '点发布']
        },
        categories: { label: '分类', title: '按分类找。', noscript: '分类统计由 json 清单生成，请启用 JavaScript 查看。' },
        closing: { t1: '下一版网站，', t2: '让 AI 来搭。', cta: '去看插件' }
      },
      catdef: {
        plugins: { title: 'WordPress 插件', short: '插件', sub: '装进 WordPress 就能用', kind: 'WordPress 插件', desc: '装进 WordPress 就能用的自研插件。有的独立可用，有的装在主插件 Butler 上扩展功能。' },
        themes: { title: 'WordPress 主题', short: '主题', sub: '换主题就能用', kind: 'WordPress 主题', desc: 'AI Era Site 自研的 WordPress 主题。' },
        tools: { title: '小工具', short: '小工具', sub: '站长日常用得上', kind: '小工具', desc: '站长日常会用到的自研小工具。' },
        software: { title: '网站程序与软件', short: '软件', sub: '拿来就能用的程序', kind: '网站程序 / 软件', desc: 'AI Era Site 自研的网站程序与软件。' }
      },
      cat: {
        crumbAria: '面包屑', unit: ' 个作品',
        search: { plugins: '搜索插件名称或功能', themes: '搜索主题名称或功能', tools: '搜索工具名称或功能', software: '搜索程序或软件名称' },
        filterAll: '全部', filterDep: '依赖 {name}', filterDepGeneric: '带依赖', filterSolo: '独立可用',
        filterAria: { plugins: '筛选插件', themes: '筛选主题', tools: '筛选工具', software: '筛选网站程序与软件' },
        empty: { pluginsTitle: '还没有插件', otherTitle: '这个分类还没有作品', pluginsDesc: '新插件上线后会自动出现在这里。', themesDesc: '新主题上线后会自动出现在这里。', toolsDesc: '新工具上线后会自动出现在这里。', softwareDesc: '新的网站程序或软件上线后会自动出现在这里。', pluginsCta: '回首页看看', otherCta: '先去看 WordPress 插件' },
        noMatch: { pluginsTitle: '没有找到匹配的插件', title: '没有找到匹配的作品', desc: '换个关键词，或者清空筛选再看看。' },
        clear: '清空筛选', errorTitle: '没读到清单', errorDesc: '检查一下本分类的清单 json 是否存在且格式正确。',
        card: { solo: '独立可用', dep: '依赖 {name}', view: '查看介绍', imgAlt: '{name} 界面预览' }
      },
      hub: { title: 'WordPress 专区', desc: 'AI Era Site 为 WordPress 做的插件和主题，装进现有站点就能用。' },
      e404: { kicker: '404 · 页面不存在', h1a: '这个地址', h1em: '没有内容', h1b: '。', desc: '可能是链接写错了，或者页面已经搬家。回首页看看，或者去插件分类页逛逛。', home: '回到首页', plugins: '看 WordPress 插件', footTag: '网站交给 AI，你只管创作。', topLink: 'WordPress 插件' }
    },

    'zh-TW': {
      meta: {
        home: { title: 'AI Era Site｜AI 開發的 WordPress 外掛、佈景主題與站長工具', desc: 'AI Era Site 用 AI 開發 WordPress 外掛、佈景主題、小工具和網站程式：寫稿、審留言、SEO、採集、歸檔交給 AI，站長只管內容創作。', keywords: 'AI建站,WordPress外掛,WordPress佈景主題,網站程式,站長工具,AI寫作,AI SEO,內容創作', ogTitle: 'AI Era Site｜網站交給 AI，你只管創作', ogDesc: 'AI 開發的 WordPress 外掛、佈景主題、小工具和網站程式。寫稿、審留言、SEO、採集、歸檔交給 AI，站長只管內容創作。' },
        plugins: { title: 'WordPress 外掛 — AI Era Site', desc: 'AI Era Site 自研的 WordPress 外掛：寫稿、審留言、做 SEO、自動採集、收錄開源專案、聚合 RSS 閱讀頁，讀取外掛清單自動更新。', keywords: 'WordPress外掛,AI寫作,AI SEO,文章採集,開源專案收錄,RSS聚合', ogTitle: 'WordPress 外掛 — AI Era Site', ogDesc: '裝進 WordPress 就能用的自研外掛：寫稿、審留言、做 SEO、自動採集、收錄開源專案、聚合 RSS 閱讀頁。' },
        themes: { title: 'WordPress 佈景主題 — AI Era Site', desc: 'AI Era Site 自研的 WordPress 佈景主題：AI 時代站長用的網站外觀，讀取主題清單自動更新，換佈景主題就能用。', keywords: 'WordPress佈景主題,AI建站,網站佈景主題,站長工具', ogTitle: 'WordPress 佈景主題 — AI Era Site', ogDesc: 'AI Era Site 自研的 WordPress 佈景主題，換主題就能用。' },
        tools: { title: '小工具 — AI Era Site', desc: 'AI Era Site 自研的站長小工具：日常建站、寫稿、做 SEO 用得上的小工具，讀取工具清單自動更新，打開就能用。', keywords: '站長工具,小工具,AI建站,WordPress工具,SEO工具', ogTitle: '小工具 — AI Era Site', ogDesc: 'AI Era Site 自研的站長小工具，打開就能用。' },
        software: { title: '網站程式與軟體 — AI Era Site', desc: 'AI Era Site 自研的網站程式與軟體：用 AI 做的建站程式和軟體，讀取清單自動更新，拿來就能用。', keywords: '網站程式,建站軟體,AI建站,站長工具,網站軟體', ogTitle: '網站程式與軟體 — AI Era Site', ogDesc: 'AI Era Site 自研的網站程式與軟體，拿來就能用。' },
        wordpress: { title: 'WordPress 專區 — AI Era Site', desc: 'AI Era Site 為 WordPress 做的外掛和佈景主題：裝進現有網站就能用，AI 替站長寫稿、審留言、做 SEO、採集與歸檔。', keywords: 'WordPress外掛,WordPress佈景主題,AI建站,站長工具,AI寫作', ogTitle: 'WordPress 專區 — AI Era Site', ogDesc: 'AI Era Site 為 WordPress 做的外掛和佈景主題。' },
        notfound: { title: '頁面不存在 — AI Era Site', desc: '這個網址沒有內容。回 AI Era Site 首頁，或者去看看已經發佈的 WordPress 外掛。', keywords: 'AI Era Site,頁面不存在,404', ogTitle: '頁面不存在 — AI Era Site', ogDesc: '這個網址沒有內容。' }
      },
      g: {
        skip: '跳到主要內容', brandHome: 'AI Era Site 首頁', menuOpen: '開啟選單', langAria: '切換語言',
        navAria: '主導覽', navAriaCat: '分類導覽',
        nav: { products: '作品', division: 'AI 分工', categories: '分類', plugins: '外掛', themes: '佈景主題', tools: '小工具', software: '軟體', allPlugins: '全部外掛' },
        mobile: { home: '首頁', plugins: 'WordPress 外掛', themes: 'WordPress 佈景主題', tools: '小工具', software: '網站程式與軟體', productsSmall: '已發佈的外掛', divisionSmall: 'AI 做什麼，你做什麼', categoriesSmall: '外掛 · 佈景主題 · 小工具 · 軟體' },
        foot: { tagline: 'AI 時代的站長工具箱', navAria: '頁尾導覽', home: '首頁', plugins: 'WordPress 外掛', themes: 'WordPress 佈景主題', tools: '小工具', software: '網站程式與軟體', top: '回到頂部', topArrow: '回到頂部 ↑' }
      },
      home: {
        pillPre: '已上線', pillPost: '個外掛', pillAi: '全部由 AI 開發',
        title1: '網站交給 AI，', title2a: '你只管', title2hl: '創作', title2b: '。',
        lead: 'AI Era Site 用 AI 開發 WordPress 外掛、佈景主題、小工具和網站程式。寫稿、審留言、做 SEO、採集、歸檔這些活交給 AI，站長把時間留給內容。',
        ctaProducts: '看已發佈的外掛', ctaCategories: '按分類瀏覽',
        bench: {
          aria: 'AI 接手示範', title: 'AI Era 工作台', modeAuto: '自動示範', modeManual: '點選查看', modeReduced: '已停用動效',
          taskAria: '選一件交給 AI 的事', roleYou: '你', handoffLabel: '交給你', link: '外掛介紹', by: '由 {name} 接手', linkAria: '{name}：開啟外掛介紹',
          tasks: [
            { chip: '寫一篇初稿', prompt: '照我的口吻，把這個選題寫成文章', steps: ['產生標題和大綱', '照你的口吻寫正文', '改掉錯字和 AI 腔', '補上 SEO 標題、關鍵字和描述'], handoff: '你只需要看一眼，決定發不發。' },
            { chip: '審今天的留言', prompt: '垃圾留言擋掉，正常留言照我的口吻回', steps: ['逐條判斷是不是垃圾留言', '正常留言照你的口吻起草回覆', '回覆先存著，等你確認'], handoff: '它不會自作主張，只替你起草。' },
            { chip: '收錄開源專案', prompt: '把這個 GitHub 倉庫寫成站內文章', steps: ['認出是哪個平台、哪個倉庫', '抓回專案簡介、Star 和語言', '取回 README 和配圖', '寫好摘要和 SEO，存成草稿'], handoff: '草稿已經在後台，檢查一下就能發。' },
            { chip: '讓欄目自己更新', prompt: '盯著這個列表頁，有新文章就排進發佈計畫', steps: ['自動認出列表頁裡的新文章', '去掉廣告，抽出正文', '照你的口吻改寫，圖片存進站裡', '排在原文之前定時發出'], handoff: '發佈時間表已經排好，你只管看結果。' },
            { chip: '把收藏夾搬進站裡', prompt: '把我 RSSOK 的公開收藏夾做成站裡的閱讀頁', steps: ['填一次 RSSOK 使用者名稱', '依網站分組產生卡片聚合頁', '再加一頁依時間排序的最新文章', '日間 / 夜間配色自動適配'], handoff: '不抓網頁，也不用跑排程。' }
          ]
        },
        ticker: ['WordPress 外掛', '佈景主題', '小工具', '網站程式', '軟體', '站長只管創作'],
        products: {
          label: '已發佈', t1: '做好的東西，', t2: '直接裝進你的站。',
          note: '裝進 WordPress 就能用。新外掛上線後，這裡會自動多出來。', noteLink: '查看全部外掛 →',
          noscript: '外掛列表由 <a class="text-link" href="wordpress/plugins/">外掛分類頁</a> 讀取 json 產生，請啟用 JavaScript 查看。',
          emptyTitle: '沒讀到外掛清單', emptyDesc: '檢查一下 <code>wordpress/plugins/plugins.json</code> 是否存在且格式正確；也可以直接去外掛分類頁看看。', emptyCta: '開啟外掛分類頁'
        },
        division: {
          label: '分工', title1: '雜活歸 AI，', title2: '創作歸你。',
          lead: '站長真正該花時間的，是選題、觀點和表達。剩下的重複勞動，交給外掛裡的 AI。',
          aiTag: 'AI 接手', aiCount: '11 件雜活', youTag: '你負責', youCount: '只剩 3 件',
          chores: ['照你的口吻寫初稿', '改錯字、去 AI 腔', '產生 SEO 標題、關鍵字、描述', '垃圾留言先擋下', '正常留言照你的口吻回覆', '模型欠費或出錯時自動換下一家', '抓回開源專案的 README 和配圖', '列表頁自動採集、去廣告', '改寫文章、存圖、定時發佈', '把公開收藏夾變成閱讀頁', '網站地圖、SMTP 通知和前端加速'],
          you: ['定選題', '給觀點', '點發佈']
        },
        categories: { label: '分類', title: '按分類找。', noscript: '分類統計由 json 清單產生，請啟用 JavaScript 查看。' },
        closing: { t1: '下一版網站，', t2: '讓 AI 來搭。', cta: '去看外掛' }
      },
      catdef: {
        plugins: { title: 'WordPress 外掛', short: '外掛', sub: '裝進 WordPress 就能用', kind: 'WordPress 外掛', desc: '裝進 WordPress 就能用的自研外掛。有的獨立可用，有的裝在主外掛 Butler 上擴充功能。' },
        themes: { title: 'WordPress 佈景主題', short: '佈景主題', sub: '換佈景主題就能用', kind: 'WordPress 佈景主題', desc: 'AI Era Site 自研的 WordPress 佈景主題。' },
        tools: { title: '小工具', short: '小工具', sub: '站長日常用得上', kind: '小工具', desc: '站長日常會用到的自研小工具。' },
        software: { title: '網站程式與軟體', short: '軟體', sub: '拿來就能用的程式', kind: '網站程式 / 軟體', desc: 'AI Era Site 自研的網站程式與軟體。' }
      },
      cat: {
        crumbAria: '麵包屑', unit: ' 個作品',
        search: { plugins: '搜尋外掛名稱或功能', themes: '搜尋佈景主題名稱或功能', tools: '搜尋工具名稱或功能', software: '搜尋程式或軟體名稱' },
        filterAll: '全部', filterDep: '依賴 {name}', filterDepGeneric: '需搭配外掛', filterSolo: '獨立可用',
        filterAria: { plugins: '篩選外掛', themes: '篩選佈景主題', tools: '篩選工具', software: '篩選網站程式與軟體' },
        empty: { pluginsTitle: '還沒有外掛', otherTitle: '這個分類還沒有作品', pluginsDesc: '新外掛上線後會自動出現在這裡。', themesDesc: '新佈景主題上線後會自動出現在這裡。', toolsDesc: '新工具上線後會自動出現在這裡。', softwareDesc: '新的網站程式或軟體上線後會自動出現在這裡。', pluginsCta: '回首頁看看', otherCta: '先去看 WordPress 外掛' },
        noMatch: { pluginsTitle: '沒有找到符合的外掛', title: '沒有找到符合的作品', desc: '換個關鍵字，或者清空篩選再看看。' },
        clear: '清空篩選', errorTitle: '沒讀到清單', errorDesc: '檢查一下本分類的清單 json 是否存在且格式正確。',
        card: { solo: '獨立可用', dep: '依賴 {name}', view: '查看介紹', imgAlt: '{name} 介面預覽' }
      },
      hub: { title: 'WordPress 專區', desc: 'AI Era Site 為 WordPress 做的外掛和佈景主題，裝進現有網站就能用。' },
      e404: { kicker: '404 · 頁面不存在', h1a: '這個網址', h1em: '沒有內容', h1b: '。', desc: '可能是連結寫錯了，或者頁面已經搬家。回首頁看看，或者去外掛分類頁逛逛。', home: '回到首頁', plugins: '看 WordPress 外掛', footTag: '網站交給 AI，你只管創作。', topLink: 'WordPress 外掛' }
    },

    en: {
      meta: {
        home: { title: 'AI Era Site | AI-built WordPress plugins, themes and tools', desc: 'AI-built WordPress plugins, themes and tools. Drafting, comments, SEO and scraping go to AI — site owners just create.', keywords: 'AI website builder,WordPress plugins,WordPress themes,web apps,site tools,AI writing,AI SEO,content creation', ogTitle: 'AI Era Site | Hand your site to AI, you just create', ogDesc: 'WordPress plugins, themes, tools and web apps built with AI. Drafting, comments, SEO and scraping go to AI — you create.' },
        plugins: { title: 'WordPress Plugins — AI Era Site', desc: 'Self-built WordPress plugins for drafting, comments, SEO, scraping, repo indexing and RSS reading — updated from JSON.', keywords: 'WordPress plugins,AI writing,AI SEO,content scraping,open-source indexing,RSS reader', ogTitle: 'WordPress Plugins — AI Era Site', ogDesc: 'Install on WordPress and go: drafting, comment moderation, SEO, scraping, repo indexing and RSS reading.' },
        themes: { title: 'WordPress Themes — AI Era Site', desc: 'Self-built WordPress themes from AI Era Site, ready to switch in and updated automatically from a JSON list.', keywords: 'WordPress themes,AI site builder,website themes,site tools', ogTitle: 'WordPress Themes — AI Era Site', ogDesc: 'Self-built WordPress themes from AI Era Site, ready to switch in.' },
        tools: { title: 'Small Tools — AI Era Site', desc: 'Handy self-built tools for site owners: drafting, SEO and everyday site work. Updated automatically from a JSON list.', keywords: 'site tools,small tools,AI site builder,WordPress tools,SEO tools', ogTitle: 'Small Tools — AI Era Site', ogDesc: 'Handy self-built tools for site owners, ready to use.' },
        software: { title: 'Web Apps & Software — AI Era Site', desc: 'Self-built web apps and software made with AI — ready to run and updated automatically from a JSON list.', keywords: 'web apps,site software,AI site builder,site tools,web software', ogTitle: 'Web Apps & Software — AI Era Site', ogDesc: 'Self-built web apps and software from AI Era Site, ready to run.' },
        wordpress: { title: 'WordPress Hub — AI Era Site', desc: 'Plugins and themes by AI Era Site for WordPress — install on your existing site and let AI handle the busywork.', keywords: 'WordPress plugins,WordPress themes,AI site builder,site tools,AI writing', ogTitle: 'WordPress Hub — AI Era Site', ogDesc: 'Plugins and themes by AI Era Site for WordPress.' },
        notfound: { title: 'Page not found — AI Era Site', desc: 'This address has no content. Head back to AI Era Site or browse the published WordPress plugins.', keywords: 'AI Era Site,page not found,404', ogTitle: 'Page not found — AI Era Site', ogDesc: 'This address has no content.' }
      },
      g: {
        skip: 'Skip to content', brandHome: 'AI Era Site home', menuOpen: 'Open menu', langAria: 'Change language',
        navAria: 'Main navigation', navAriaCat: 'Category navigation',
        nav: { products: 'Work', division: 'How AI helps', categories: 'Categories', plugins: 'Plugins', themes: 'Themes', tools: 'Tools', software: 'Software', allPlugins: 'All plugins' },
        mobile: { home: 'Home', plugins: 'WordPress plugins', themes: 'WordPress themes', tools: 'Tools', software: 'Website apps & software', productsSmall: 'Published plugins', divisionSmall: 'What AI does, what you do', categoriesSmall: 'Plugins · Themes · Tools · Software' },
        foot: { tagline: 'The site owner’s toolkit for the AI era', navAria: 'Footer navigation', home: 'Home', plugins: 'WordPress plugins', themes: 'WordPress themes', tools: 'Tools', software: 'Website apps & software', top: 'Back to top', topArrow: 'Back to top ↑' }
      },
      home: {
        pillPre: 'Live:', pillPost: 'plugins', pillAi: 'all built with AI',
        title1: 'Hand your site to AI,', title2a: 'you just ', title2hl: 'create', title2b: '.',
        lead: 'AI Era Site builds WordPress plugins, themes, small tools and web apps with AI. Drafting, comment moderation, SEO, scraping and archiving go to AI — you keep your time for the content.',
        ctaProducts: 'See the plugins', ctaCategories: 'Browse categories',
        bench: {
          aria: 'AI handoff demo', title: 'AI Era Workspace', modeAuto: 'Auto demo', modeManual: 'Manual view', modeReduced: 'Motion off',
          taskAria: 'Pick a task to hand to AI', roleYou: 'You', handoffLabel: 'Over to you', link: 'Plugin page', by: 'Handled by {name}', linkAria: '{name}: open plugin page',
          tasks: [
            { chip: 'Write a first draft', prompt: 'Turn this topic into a post in my voice', steps: ['Create the title and outline', 'Write the body in your voice', 'Fix typos and remove the AI tone', 'Add the SEO title, keywords and description'], handoff: 'You take one look and decide whether to publish.' },
            { chip: 'Review today’s comments', prompt: 'Block spam, reply to real comments in my voice', steps: ['Check each comment for spam', 'Draft replies to real comments in your voice', 'Hold replies until you approve'], handoff: 'It never acts on its own — it only drafts for you.' },
            { chip: 'Index an open-source repo', prompt: 'Turn this GitHub repo into a post on my site', steps: ['Identify the platform and repository', 'Pull the summary, stars and language', 'Fetch the README and images', 'Write the excerpt and SEO, save as draft'], handoff: 'The draft is in your dashboard — check it and publish.' },
            { chip: 'Keep a section fresh', prompt: 'Watch this list page and schedule new posts', steps: ['Spot new articles on the list page', 'Strip ads and extract the body', 'Rewrite in your voice, save images locally', 'Schedule them ahead of the source'], handoff: 'The schedule is set — you just review the results.' },
            { chip: 'Bring bookmarks on-site', prompt: 'Turn my public RSSOK bookmarks into a reading page', steps: ['Enter your RSSOK username once', 'Build grouped cards by site', 'Add a latest-posts stream by time', 'Adapt day / night colors automatically'], handoff: 'No scraping and no cron jobs needed.' }
          ]
        },
        ticker: ['WordPress plugins', 'Themes', 'Small tools', 'Web apps', 'Software', 'You just create'],
        products: {
          label: 'Published', t1: 'Made and ready,', t2: 'drop into your site.',
          note: 'Install on WordPress and go. New plugins show up here automatically.', noteLink: 'View all plugins →',
          noscript: 'The plugin list is generated from JSON on the <a class="text-link" href="wordpress/plugins/">plugins page</a>. Please enable JavaScript.',
          emptyTitle: 'Couldn’t read the plugin list', emptyDesc: 'Check that <code>wordpress/plugins/plugins.json</code> exists and is valid JSON, or open the plugins page.', emptyCta: 'Open the plugins page'
        },
        division: {
          label: 'Division of labor', title1: 'Chores go to AI,', title2: 'you create.',
          lead: 'What deserves your time is the topic, the take and the voice. The repetitive work goes to the AI inside the plugins.',
          aiTag: 'AI takes over', aiCount: '11 chores', youTag: 'You handle', youCount: 'Only 3 left',
          chores: ['Draft posts in your voice', 'Fix typos and remove the AI tone', 'Write SEO titles, keywords and descriptions', 'Filter spam comments first', 'Reply to real comments in your voice', 'Switch models on billing or API errors', 'Fetch READMEs and images for open-source repos', 'Scrape list pages and strip ads', 'Rewrite, store images and schedule posts', 'Turn public bookmarks into a reading page', 'Sitemap, SMTP alerts and front-end speed'],
          you: ['Pick the topic', 'Share your take', 'Hit publish']
        },
        categories: { label: 'Categories', title: 'Browse by category.', noscript: 'Category counts come from JSON manifests. Please enable JavaScript.' },
        closing: { t1: 'For your next site,', t2: 'let AI build it.', cta: 'See the plugins' }
      },
      catdef: {
        plugins: { title: 'WordPress plugins', short: 'Plugins', sub: 'Install on WordPress and go', kind: 'WordPress plugin', desc: 'Self-built plugins that work as soon as you install them on WordPress. Some run standalone; others extend the main Butler plugin.' },
        themes: { title: 'WordPress themes', short: 'Themes', sub: 'Switch and go', kind: 'WordPress theme', desc: 'Self-built WordPress themes from AI Era Site.' },
        tools: { title: 'Small tools', short: 'Tools', sub: 'Handy for site owners', kind: 'Tool', desc: 'Small self-built tools for everyday site work.' },
        software: { title: 'Web apps & software', short: 'Software', sub: 'Ready-to-run programs', kind: 'Web app / Software', desc: 'Self-built web apps and software from AI Era Site.' }
      },
      cat: {
        crumbAria: 'Breadcrumb', unit: ' items',
        search: { plugins: 'Search plugin name or feature', themes: 'Search theme name or feature', tools: 'Search tool name or feature', software: 'Search app or software name' },
        filterAll: 'All', filterDep: 'Needs {name}', filterDepGeneric: 'Has dependency', filterSolo: 'Standalone',
        filterAria: { plugins: 'Filter plugins', themes: 'Filter themes', tools: 'Filter tools', software: 'Filter apps and software' },
        empty: { pluginsTitle: 'No plugins yet', otherTitle: 'Nothing in this category yet', pluginsDesc: 'New plugins appear here automatically once published.', themesDesc: 'New themes appear here automatically once published.', toolsDesc: 'New tools appear here automatically once published.', softwareDesc: 'New web apps and software appear here automatically once published.', pluginsCta: 'Back to home', otherCta: 'See WordPress plugins first' },
        noMatch: { pluginsTitle: 'No matching plugins', title: 'No matching items', desc: 'Try another keyword, or clear the filters.' },
        clear: 'Clear filters', errorTitle: 'Couldn’t read the list', errorDesc: 'Check that this category’s JSON manifest exists and is valid.',
        card: { solo: 'Standalone', dep: 'Needs {name}', view: 'View details', imgAlt: '{name} preview' }
      },
      hub: { title: 'WordPress hub', desc: 'Plugins and themes by AI Era Site for WordPress — install on your existing site and go.' },
      e404: { kicker: '404 · Page not found', h1a: 'Nothing ', h1em: 'here', h1b: '.', desc: 'The link may be wrong, or the page has moved. Head back home or browse the plugins.', home: 'Back home', plugins: 'See WordPress plugins', footTag: 'Hand your site to AI — you just create.', topLink: 'WordPress plugins' }
    },

    ja: {
      meta: {
        home: { title: 'AI Era Site｜AI が作る WordPress プラグイン・テーマ・サイト運営ツール', desc: 'AI Era Site は AI で WordPress プラグイン、テーマ、小さなツール、ウェブアプリを作ります。記事執筆、コメント審査、SEO、収集、整理は AI に任せ、サイト運営者はコンテンツに集中。', keywords: 'AIサイト制作,WordPressプラグイン,WordPressテーマ,ウェブアプリ,サイト運営ツール,AI執筆,AI SEO,コンテンツ制作', ogTitle: 'AI Era Site｜サイトは AI に、あなたは創作だけ', ogDesc: 'AI が作る WordPress プラグイン・テーマ・ツール・ウェブアプリ。面倒な作業は AI に任せ、あなたはコンテンツに集中。' },
        plugins: { title: 'WordPress プラグイン — AI Era Site', desc: 'AI Era Site の自作 WordPress プラグイン：記事執筆、コメント審査、SEO、自動収集、オープンソース収録、RSS リーディングページ。JSON から自動更新。', keywords: 'WordPressプラグイン,AI執筆,AI SEO,記事収集,オープンソース収録,RSS集約', ogTitle: 'WordPress プラグイン — AI Era Site', ogDesc: 'WordPress に入れるだけで使える自作プラグイン：執筆、コメント審査、SEO、自動収集、オープンソース収録、RSS リーディングページ。' },
        themes: { title: 'WordPress テーマ — AI Era Site', desc: 'AI Era Site の自作 WordPress テーマ：AI 時代のサイト運営者のための外観。テーマ一覧の JSON から自動更新、切り替えるだけ。', keywords: 'WordPressテーマ,AIサイト制作,ウェブテーマ,サイト運営ツール', ogTitle: 'WordPress テーマ — AI Era Site', ogDesc: 'AI Era Site の自作 WordPress テーマ、切り替えるだけ。' },
        tools: { title: '小さなツール — AI Era Site', desc: 'AI Era Site の自作サイト運営ツール：日々のサイト制作、執筆、SEO に役立つツール。ツール一覧の JSON から自動更新、開くだけ。', keywords: 'サイト運営ツール,小さなツール,AIサイト制作,WordPressツール,SEOツール', ogTitle: '小さなツール — AI Era Site', ogDesc: 'AI Era Site の自作サイト運営ツール、開くだけ。' },
        software: { title: 'ウェブアプリ・ソフトウェア — AI Era Site', desc: 'AI Era Site の自作ウェブアプリとソフトウェア：AI で作ったサイト構築プログラムやソフト。一覧の JSON から自動更新、すぐ使える。', keywords: 'ウェブアプリ,サイト制作ソフト,AIサイト制作,サイト運営ツール,ウェブソフト', ogTitle: 'ウェブアプリ・ソフトウェア — AI Era Site', ogDesc: 'AI Era Site の自作ウェブアプリとソフトウェア、すぐ使える。' },
        wordpress: { title: 'WordPress コーナー — AI Era Site', desc: 'AI Era Site が WordPress 向けに作ったプラグインとテーマ：既存サイトに入れるだけ。執筆、コメント審査、SEO、収集と整理を AI が担当。', keywords: 'WordPressプラグイン,WordPressテーマ,AIサイト制作,サイト運営ツール,AI執筆', ogTitle: 'WordPress コーナー — AI Era Site', ogDesc: 'AI Era Site が WordPress 向けに作ったプラグインとテーマ。' },
        notfound: { title: 'ページが見つかりません — AI Era Site', desc: 'この URL にコンテンツはありません。AI Era Site のトップへ戻るか、公開中の WordPress プラグインをご覧ください。', keywords: 'AI Era Site,ページが見つかりません,404', ogTitle: 'ページが見つかりません — AI Era Site', ogDesc: 'この URL にコンテンツはありません。' }
      },
      g: {
        skip: '本文へスキップ', brandHome: 'AI Era Site トップ', menuOpen: 'メニューを開く', langAria: '言語を切り替える',
        navAria: 'メインナビ', navAriaCat: 'カテゴリナビ',
        nav: { products: '作品', division: 'AI の役割', categories: 'カテゴリ', plugins: 'プラグイン', themes: 'テーマ', tools: 'ツール', software: 'ソフト', allPlugins: 'すべてのプラグイン' },
        mobile: { home: 'トップ', plugins: 'WordPress プラグイン', themes: 'WordPress テーマ', tools: '小さなツール', software: 'ウェブアプリ・ソフトウェア', productsSmall: '公開中のプラグイン', divisionSmall: 'AI がやること、あなたがやること', categoriesSmall: 'プラグイン · テーマ · ツール · ソフト' },
        foot: { tagline: 'AI 時代のサイト運営ツールボックス', navAria: 'フッターナビ', home: 'トップ', plugins: 'WordPress プラグイン', themes: 'WordPress テーマ', tools: '小さなツール', software: 'ウェブアプリ・ソフトウェア', top: 'ページ上部へ', topArrow: 'ページ上部へ ↑' }
      },
      home: {
        pillPre: '公開中', pillPost: '個のプラグイン', pillAi: 'すべて AI が開発',
        title1: 'サイトは AI に、', title2a: 'あなたは', title2hl: '創作', title2b: 'だけ。',
        lead: 'AI Era Site は AI で WordPress プラグイン、テーマ、小さなツール、ウェブアプリを作ります。記事執筆、コメント審査、SEO、収集、整理は AI に任せ、サイト運営者はコンテンツに時間を使えます。',
        ctaProducts: '公開中のプラグインを見る', ctaCategories: 'カテゴリから探す',
        bench: {
          aria: 'AI 引き継ぎデモ', title: 'AI Era ワークスペース', modeAuto: '自動デモ', modeManual: 'クリックで表示', modeReduced: '動きを停止',
          taskAria: 'AI に任せる仕事を選ぶ', roleYou: 'あなた', handoffLabel: '引き継ぎ', link: 'プラグイン紹介', by: '{name} が担当', linkAria: '{name}：プラグイン紹介を開く',
          tasks: [
            { chip: '下書きを書く', prompt: 'このテーマを私の口調で記事にして', steps: ['タイトルと構成を作る', 'あなたの口調で本文を書く', '誤字と AI っぽさを直す', 'SEO タイトル・キーワード・説明を付ける'], handoff: 'ひと目確認して、公開するか決めるだけ。' },
            { chip: '今日のコメントを審査', prompt: 'スパムは止めて、正常なコメントに私の口調で返信', steps: ['1 件ずつスパムか判定する', '正常なコメントへの返信をあなたの口調で下書き', '返信は確認待ちで保存'], handoff: '勝手に送信せず、下書きだけ残します。' },
            { chip: 'オープンソースを収録', prompt: 'この GitHub リポジトリをサイトの記事にして', steps: ['プラットフォームとリポジトリを判別', '概要・スター数・言語を取得', 'README と画像を取得', '要約と SEO を書いて下書き保存'], handoff: '下書きは管理画面にあります。確認して公開するだけ。' },
            { chip: 'コーナーを自動更新', prompt: 'この一覧ページを見張って、新着記事を公開予定に入れて', steps: ['一覧ページの新着記事を自動で認識', '広告を除いて本文を抽出', 'あなたの口調で書き直し、画像をサイトに保存', '元記事より前に予約投稿'], handoff: '公開スケジュールは設定済み。結果を見るだけ。' },
            { chip: 'ブックマークをサイトへ', prompt: 'RSSOK の公開ブックマークをサイトのリーディングページにして', steps: ['RSSOK ユーザー名を一度入力', 'サイトごとにグループ化したカード一覧を生成', '時系列の最新記事フィードを追加', '昼夜テーマを自動で適用'], handoff: 'ページ取得も cron も不要です。' }
          ]
        },
        ticker: ['WordPress プラグイン', 'テーマ', '小さなツール', 'ウェブアプリ', 'ソフト', '運営者は創作だけ'],
        products: {
          label: '公開中', t1: 'できあがったものは、', t2: 'そのままサイトに入る。',
          note: 'WordPress に入れるだけ。新しいプラグインが公開されると、ここに自動で増えます。', noteLink: 'すべてのプラグインを見る →',
          noscript: 'プラグイン一覧は <a class="text-link" href="wordpress/plugins/">プラグインページ</a> が JSON から生成します。JavaScript を有効にしてください。',
          emptyTitle: 'プラグイン一覧を読み込めませんでした', emptyDesc: '<code>wordpress/plugins/plugins.json</code> が存在し、形式が正しいか確認してください。プラグインページもご覧いただけます。', emptyCta: 'プラグインページを開く'
        },
        division: {
          label: '役割分担', title1: '面倒な仕事は AI に、', title2: '創作はあなたに。',
          lead: 'サイト運営者が本当に時間を使うべきなのは、テーマ選び、意見、表現です。残りの繰り返し作業はプラグイン内の AI に任せましょう。',
          aiTag: 'AI が担当', aiCount: '11 の雑務', youTag: 'あなたの担当', youCount: '残り 3 つ',
          chores: ['あなたの口調で下書きを書く', '誤字修正と AI っぽさの除去', 'SEO タイトル・キーワード・説明を生成', 'スパムコメントを先に止める', '正常なコメントにあなたの口調で返信', '残高切れやエラー時は次のモデルへ自動切替', 'オープンソースの README と画像を取得', '一覧ページを自動収集して広告を除去', '記事を書き直し、画像を保存して予約投稿', '公開ブックマークをリーディングページに', 'サイトマップ、SMTP 通知、フロント高速化'],
          you: ['テーマを決める', '意見を出す', '公開を押す']
        },
        categories: { label: 'カテゴリ', title: 'カテゴリから探す。', noscript: 'カテゴリの件数は JSON 一覧から生成します。JavaScript を有効にしてください。' },
        closing: { t1: '次のサイトは、', t2: 'AI に作ってもらおう。', cta: 'プラグインを見る' }
      },
      catdef: {
        plugins: { title: 'WordPress プラグイン', short: 'プラグイン', sub: 'WordPress に入れるだけ', kind: 'WordPress プラグイン', desc: 'WordPress に入れるだけで使える自作プラグイン。単体で動くものと、メインプラグイン Butler に載せて機能を広げるものがあります。' },
        themes: { title: 'WordPress テーマ', short: 'テーマ', sub: '切り替えるだけ', kind: 'WordPress テーマ', desc: 'AI Era Site の自作 WordPress テーマ。' },
        tools: { title: '小さなツール', short: 'ツール', sub: '日々の運営に', kind: 'ツール', desc: 'サイト運営の日常に役立つ自作ツール。' },
        software: { title: 'ウェブアプリ・ソフトウェア', short: 'ソフト', sub: 'すぐ使えるプログラム', kind: 'ウェブアプリ / ソフトウェア', desc: 'AI Era Site の自作ウェブアプリとソフトウェア。' }
      },
      cat: {
        crumbAria: 'パンくずリスト', unit: ' 件',
        search: { plugins: 'プラグイン名や機能を検索', themes: 'テーマ名や機能を検索', tools: 'ツール名や機能を検索', software: 'アプリやソフト名を検索' },
        filterAll: 'すべて', filterDep: '{name} が必要', filterDepGeneric: '依存あり', filterSolo: '単体で動作',
        filterAria: { plugins: 'プラグインを絞り込む', themes: 'テーマを絞り込む', tools: 'ツールを絞り込む', software: 'ウェブアプリ・ソフトウェアを絞り込む' },
        empty: { pluginsTitle: 'プラグインはまだありません', otherTitle: 'このカテゴリにはまだ作品がありません', pluginsDesc: '新しいプラグインが公開されると、ここに自動で表示されます。', themesDesc: '新しいテーマが公開されると、ここに自動で表示されます。', toolsDesc: '新しいツールが公開されると、ここに自動で表示されます。', softwareDesc: '新しいウェブアプリやソフトが公開されると、ここに自動で表示されます。', pluginsCta: 'トップへ戻る', otherCta: 'まず WordPress プラグインを見る' },
        noMatch: { pluginsTitle: '一致するプラグインがありません', title: '一致する作品がありません', desc: '別のキーワードを試すか、絞り込みを解除してください。' },
        clear: '絞り込みを解除', errorTitle: '一覧を読み込めませんでした', errorDesc: 'このカテゴリの一覧 JSON が存在し、形式が正しいか確認してください。',
        card: { solo: '単体で動作', dep: '{name} が必要', view: '紹介を見る', imgAlt: '{name} の画面プレビュー' }
      },
      hub: { title: 'WordPress コーナー', desc: 'AI Era Site が WordPress 向けに作ったプラグインとテーマ。既存のサイトに入れるだけ。' },
      e404: { kicker: '404 · ページが見つかりません', h1a: 'この URL に', h1em: 'コンテンツはありません', h1b: '。', desc: 'リンクが間違っているか、ページが移動した可能性があります。トップへ戻るか、プラグインページをご覧ください。', home: 'トップへ戻る', plugins: 'WordPress プラグインを見る', footTag: 'サイトは AI に、あなたは創作だけ。', topLink: 'WordPress プラグイン' }
    },

    ko: {
      meta: {
        home: { title: 'AI Era Site | AI가 만든 WordPress 플러그인·테마·운영 도구', desc: 'AI Era Site는 AI로 WordPress 플러그인, 테마, 작은 도구, 웹 앱을 만듭니다. 글쓰기, 댓글 검토, SEO, 수집, 정리는 AI에 맡기고 운영자는 콘텐츠에만 집중하세요.', keywords: 'AI사이트제작,WordPress플러그인,WordPress테마,웹앱,사이트운영도구,AI글쓰기,AI SEO,콘텐츠제작', ogTitle: 'AI Era Site | 사이트는 AI가, 당신은 창작만', ogDesc: 'AI가 만든 WordPress 플러그인·테마·도구·웹 앱. 번거로운 일은 AI에 맡기고 콘텐츠에 집중하세요.' },
        plugins: { title: 'WordPress 플러그인 — AI Era Site', desc: 'AI Era Site의 자체 제작 WordPress 플러그인: 글쓰기, 댓글 검토, SEO, 자동 수집, 오픈소스 수록, RSS 읽기 페이지. JSON에서 자동 갱신.', keywords: 'WordPress플러그인,AI글쓰기,AI SEO,글수집,오픈소스수록,RSS수집', ogTitle: 'WordPress 플러그인 — AI Era Site', ogDesc: 'WordPress에 설치하면 바로 쓰는 자체 플러그인: 글쓰기, 댓글 검토, SEO, 자동 수집, 오픈소스 수록, RSS 읽기 페이지.' },
        themes: { title: 'WordPress 테마 — AI Era Site', desc: 'AI Era Site의 자체 제작 WordPress 테마: AI 시대 운영자를 위한 사이트 디자인. 테마 목록 JSON에서 자동 갱신, 적용만 하면 됩니다.', keywords: 'WordPress테마,AI사이트제작,웹테마,사이트운영도구', ogTitle: 'WordPress 테마 — AI Era Site', ogDesc: 'AI Era Site의 자체 제작 WordPress 테마, 적용만 하면 끝.' },
        tools: { title: '작은 도구 — AI Era Site', desc: 'AI Era Site의 자체 제작 운영 도구: 일상적인 사이트 제작, 글쓰기, SEO에 유용한 도구. 도구 목록 JSON에서 자동 갱신, 열면 바로 사용.', keywords: '사이트운영도구,작은도구,AI사이트제작,WordPress도구,SEO도구', ogTitle: '작은 도구 — AI Era Site', ogDesc: 'AI Era Site의 자체 제작 운영 도구, 열면 바로 사용.' },
        software: { title: '웹 앱·소프트웨어 — AI Era Site', desc: 'AI Era Site의 자체 제작 웹 앱과 소프트웨어: AI로 만든 사이트 제작 프로그램과 소프트웨어. 목록 JSON에서 자동 갱신, 바로 사용.', keywords: '웹앱,사이트제작소프트웨어,AI사이트제작,사이트운영도구,웹소프트웨어', ogTitle: '웹 앱·소프트웨어 — AI Era Site', ogDesc: 'AI Era Site의 자체 제작 웹 앱과 소프트웨어, 바로 사용.' },
        wordpress: { title: 'WordPress 코너 — AI Era Site', desc: 'AI Era Site가 WordPress용으로 만든 플러그인과 테마: 기존 사이트에 설치하면 끝. 글쓰기, 댓글 검토, SEO, 수집과 정리를 AI가 맡습니다.', keywords: 'WordPress플러그인,WordPress테마,AI사이트제작,사이트운영도구,AI글쓰기', ogTitle: 'WordPress 코너 — AI Era Site', ogDesc: 'AI Era Site가 WordPress용으로 만든 플러그인과 테마.' },
        notfound: { title: '페이지를 찾을 수 없습니다 — AI Era Site', desc: '이 주소에는 내용이 없습니다. AI Era Site 홈으로 돌아가거나 공개된 WordPress 플러그인을 둘러보세요.', keywords: 'AI Era Site,페이지 없음,404', ogTitle: '페이지를 찾을 수 없습니다 — AI Era Site', ogDesc: '이 주소에는 내용이 없습니다.' }
      },
      g: {
        skip: '본문으로 건너뛰기', brandHome: 'AI Era Site 홈', menuOpen: '메뉴 열기', langAria: '언어 전환',
        navAria: '주요 메뉴', navAriaCat: '카테고리 메뉴',
        nav: { products: '작품', division: 'AI 역할', categories: '카테고리', plugins: '플러그인', themes: '테마', tools: '도구', software: '소프트웨어', allPlugins: '모든 플러그인' },
        mobile: { home: '홈', plugins: 'WordPress 플러그인', themes: 'WordPress 테마', tools: '작은 도구', software: '웹 앱·소프트웨어', productsSmall: '공개된 플러그인', divisionSmall: 'AI가 하는 일, 내가 하는 일', categoriesSmall: '플러그인 · 테마 · 도구 · 소프트웨어' },
        foot: { tagline: 'AI 시대의 사이트 운영 도구함', navAria: '바닥글 메뉴', home: '홈', plugins: 'WordPress 플러그인', themes: 'WordPress 테마', tools: '작은 도구', software: '웹 앱·소프트웨어', top: '맨 위로', topArrow: '맨 위로 ↑' }
      },
      home: {
        pillPre: '공개 중', pillPost: '개 플러그인', pillAi: '모두 AI가 개발',
        title1: '사이트는 AI가,', title2a: '당신은 ', title2hl: '창작', title2b: '만.',
        lead: 'AI Era Site는 AI로 WordPress 플러그인, 테마, 작은 도구, 웹 앱을 만듭니다. 글쓰기, 댓글 검토, SEO, 수집, 정리는 AI에 맡기고 운영자는 콘텐츠에 시간을 쓰세요.',
        ctaProducts: '공개된 플러그인 보기', ctaCategories: '카테고리로 찾기',
        bench: {
          aria: 'AI 인계 시연', title: 'AI Era 워크스페이스', modeAuto: '자동 시연', modeManual: '클릭해서 보기', modeReduced: '움직임 꺼짐',
          taskAria: 'AI에 맡길 일 고르기', roleYou: '나', handoffLabel: '인계', link: '플러그인 소개', by: '{name} 담당', linkAria: '{name}: 플러그인 소개 열기',
          tasks: [
            { chip: '초안 쓰기', prompt: '이 주제를 내 말투로 글로 써 줘', steps: ['제목과 개요 만들기', '내 말투로 본문 쓰기', '오타와 AI 말투 고치기', 'SEO 제목·키워드·설명 붙이기'], handoff: '한 번 보고 발행할지만 정하면 됩니다.' },
            { chip: '오늘 댓글 검토', prompt: '스팸은 막고 정상 댓글은 내 말투로 답해 줘', steps: ['댓글마다 스팸인지 판단', '정상 댓글 답글을 내 말투로 초안 작성', '답글은 확인 대기로 저장'], handoff: '제멋대로 보내지 않고 초안만 남깁니다.' },
            { chip: '오픈소스 수록', prompt: '이 GitHub 저장소를 사이트 글로 써 줘', steps: ['플랫폼과 저장소 판별', '소개·스타·언어 가져오기', 'README와 이미지 가져오기', '요약과 SEO를 써서 초안 저장'], handoff: '초안이 관리 화면에 있습니다. 확인하고 발행만.' },
            { chip: '코너 자동 갱신', prompt: '이 목록 페이지를 보고 새 글이 생기면 예약 발행해', steps: ['목록 페이지의 새 글 자동 인식', '광고를 빼고 본문 추출', '내 말투로 재작성, 이미지 저장', '원문보다 앞서 예약 발행'], handoff: '발행 일정은 끝났습니다. 결과만 보면 됩니다.' },
            { chip: '즐겨찾기를 사이트로', prompt: '내 RSSOK 공개 즐겨찾기를 사이트 읽기 페이지로 만들어', steps: ['RSSOK 사용자 이름 한 번 입력', '사이트별 카드 모음 생성', '시간순 최신 글 피드 추가', '주간/야간 색상 자동 적용'], handoff: '페이지 수집도, 크론 작업도 필요 없습니다.' }
          ]
        },
        ticker: ['WordPress 플러그인', '테마', '작은 도구', '웹 앱', '소프트웨어', '운영자는 창작만'],
        products: {
          label: '공개됨', t1: '만들어 둔 것,', t2: '바로 내 사이트에.',
          note: 'WordPress에 설치하면 바로 씁니다. 새 플러그인이 나오면 여기에 자동으로 추가됩니다.', noteLink: '모든 플러그인 보기 →',
          noscript: '플러그인 목록은 <a class="text-link" href="wordpress/plugins/">플러그인 페이지</a>에서 JSON으로 생성합니다. JavaScript를 켜 주세요.',
          emptyTitle: '플러그인 목록을 읽지 못했습니다', emptyDesc: '<code>wordpress/plugins/plugins.json</code>이 있는지, 형식이 맞는지 확인하세요. 플러그인 페이지에서도 볼 수 있습니다.', emptyCta: '플러그인 페이지 열기'
        },
        division: {
          label: '역할 분담', title1: '잡일은 AI가,', title2: '창작은 당신이.',
          lead: '운영자가 시간을 써야 할 일은 주제, 관점, 표현입니다. 나머지 반복 작업은 플러그인 속 AI에 맡기세요.',
          aiTag: 'AI 담당', aiCount: '잡일 11가지', youTag: '내 담당', youCount: '이제 3가지',
          chores: ['내 말투로 초안 쓰기', '오타와 AI 말투 고치기', 'SEO 제목·키워드·설명 생성', '스팸 댓글 먼저 차단', '정상 댓글에 내 말투로 답글', '한도 초과나 오류 시 다음 모델로 자동 전환', '오픈소스 README와 이미지 가져오기', '목록 페이지 자동 수집, 광고 제거', '글 재작성, 이미지 저장, 예약 발행', '공개 즐겨찾기를 읽기 페이지로', '사이트맵, SMTP 알림, 프런트 속도'],
          you: ['주제 정하기', '관점 내기', '발행 누르기']
        },
        categories: { label: '카테고리', title: '카테고리로 찾기.', noscript: '카테고리 통계는 JSON 목록에서 생성합니다. JavaScript를 켜 주세요.' },
        closing: { t1: '다음 사이트는,', t2: 'AI가 짓게 하세요.', cta: '플러그인 보기' }
      },
      catdef: {
        plugins: { title: 'WordPress 플러그인', short: '플러그인', sub: 'WordPress에 설치하면 끝', kind: 'WordPress 플러그인', desc: 'WordPress에 설치하면 바로 쓰는 자체 플러그인. 단독으로 쓰는 것과 메인 플러그인 Butler 위에서 기능을 넓히는 것이 있습니다.' },
        themes: { title: 'WordPress 테마', short: '테마', sub: '적용하면 끝', kind: 'WordPress 테마', desc: 'AI Era Site의 자체 제작 WordPress 테마.' },
        tools: { title: '작은 도구', short: '도구', sub: '운영에 바로 쓰는', kind: '도구', desc: '사이트 운영에 매일 쓰는 자체 도구.' },
        software: { title: '웹 앱·소프트웨어', short: '소프트웨어', sub: '바로 쓰는 프로그램', kind: '웹 앱 / 소프트웨어', desc: 'AI Era Site의 자체 제작 웹 앱과 소프트웨어.' }
      },
      cat: {
        crumbAria: '경로', unit: '개',
        search: { plugins: '플러그인 이름이나 기능 검색', themes: '테마 이름이나 기능 검색', tools: '도구 이름이나 기능 검색', software: '앱이나 소프트웨어 이름 검색' },
        filterAll: '전체', filterDep: '{name} 필요', filterDepGeneric: '의존 있음', filterSolo: '단독 사용',
        filterAria: { plugins: '플러그인 필터', themes: '테마 필터', tools: '도구 필터', software: '웹 앱·소프트웨어 필터' },
        empty: { pluginsTitle: '아직 플러그인이 없습니다', otherTitle: '이 카테고리에는 아직 작품이 없습니다', pluginsDesc: '새 플러그인이 공개되면 여기에 자동으로 나타납니다.', themesDesc: '새 테마가 공개되면 여기에 자동으로 나타납니다.', toolsDesc: '새 도구가 공개되면 여기에 자동으로 나타납니다.', softwareDesc: '새 웹 앱이나 소프트웨어가 공개되면 여기에 자동으로 나타납니다.', pluginsCta: '홈으로 돌아가기', otherCta: '먼저 WordPress 플러그인 보기' },
        noMatch: { pluginsTitle: '일치하는 플러그인이 없습니다', title: '일치하는 작품이 없습니다', desc: '다른 키워드를 입력하거나 필터를 지워 보세요.' },
        clear: '필터 지우기', errorTitle: '목록을 읽지 못했습니다', errorDesc: '이 카테고리의 목록 JSON이 있는지, 형식이 맞는지 확인하세요.',
        card: { solo: '단독 사용', dep: '{name} 필요', view: '소개 보기', imgAlt: '{name} 화면 미리보기' }
      },
      hub: { title: 'WordPress 코너', desc: 'AI Era Site가 WordPress용으로 만든 플러그인과 테마. 기존 사이트에 설치하면 바로 씁니다.' },
      e404: { kicker: '404 · 페이지를 찾을 수 없습니다', h1a: '이 주소에는 ', h1em: '내용이 없습니다', h1b: '.', desc: '링크가 잘못되었거나 페이지가 옮겨졌을 수 있습니다. 홈으로 가거나 플러그인 페이지를 둘러보세요.', home: '홈으로', plugins: 'WordPress 플러그인 보기', footTag: '사이트는 AI가, 당신은 창작만.', topLink: 'WordPress 플러그인' }
    },

    de: {
      meta: {
        home: { title: 'AI Era Site | KI-Bau: WordPress-Plugins, Themes & Tools', desc: 'KI-gebaute WordPress-Plugins, Themes und Tools: Texte, Kommentare, SEO und Sammeln übernimmt die KI – du gestaltest nur.', keywords: 'KI Website,WordPress Plugins,WordPress Themes,Web Apps,Website Tools,KI Texte,KI SEO,Content', ogTitle: 'AI Era Site | Website an KI geben, du gestaltest', ogDesc: 'WordPress-Plugins, Themes, Tools und Web-Apps mit KI gebaut. Text, Kommentare, SEO und Sammeln übernimmt die KI.' },
        plugins: { title: 'WordPress-Plugins — AI Era Site', desc: 'Eigene WordPress-Plugins für Texte, Kommentare, SEO, Sammeln, Repo-Import und RSS – automatisch aus JSON aktualisiert.', keywords: 'WordPress Plugins,KI Texte,KI SEO,Content Sammler,Open Source Import,RSS Reader', ogTitle: 'WordPress-Plugins — AI Era Site', ogDesc: 'Auf WordPress installieren und los: Texte, Kommentare, SEO, Sammeln, Repo-Import und RSS.' },
        themes: { title: 'WordPress-Themes — AI Era Site', desc: 'Eigene WordPress-Themes von AI Era Site – schnell aktiviert und automatisch aus einer JSON-Liste aktualisiert.', keywords: 'WordPress Themes,KI Website,Website Themes,Website Tools', ogTitle: 'WordPress-Themes — AI Era Site', ogDesc: 'Eigene WordPress-Themes von AI Era Site, schnell aktiviert.' },
        tools: { title: 'Kleine Werkzeuge — AI Era Site', desc: 'Eigenbau-Tools für Website-Betreiber: Texte, SEO und Alltag. Automatisch aus einer JSON-Liste aktualisiert.', keywords: 'Website Tools,Web Werkzeuge,KI Website,WordPress Tools,SEO Tools', ogTitle: 'Kleine Werkzeuge — AI Era Site', ogDesc: 'Praktische Eigenbau-Tools für Website-Betreiber.' },
        software: { title: 'Web-Apps & Software — AI Era Site', desc: 'Eigene Web-Apps und Software, mit KI gebaut – sofort einsatzbereit und automatisch aus einer JSON-Liste aktualisiert.', keywords: 'Web Apps,Website Software,KI Website,Website Tools,Web Software', ogTitle: 'Web-Apps & Software — AI Era Site', ogDesc: 'Eigene Web-Apps und Software von AI Era Site.' },
        wordpress: { title: 'WordPress-Bereich — AI Era Site', desc: 'Plugins und Themes von AI Era Site für WordPress – installieren und die KI macht die Fleißarbeit.', keywords: 'WordPress Plugins,WordPress Themes,KI Website,Website Tools,KI Texte', ogTitle: 'WordPress-Bereich — AI Era Site', ogDesc: 'Plugins und Themes von AI Era Site für WordPress.' },
        notfound: { title: 'Seite nicht gefunden — AI Era Site', desc: 'Unter dieser Adresse gibt es nichts. Zurück zu AI Era Site oder zu den WordPress-Plugins.', keywords: 'AI Era Site,Seite nicht gefunden,404', ogTitle: 'Seite nicht gefunden — AI Era Site', ogDesc: 'Unter dieser Adresse gibt es nichts.' }
      },
      g: {
        skip: 'Zum Inhalt springen', brandHome: 'AI Era Site Startseite', menuOpen: 'Menü öffnen', langAria: 'Sprache wechseln',
        navAria: 'Hauptnavigation', navAriaCat: 'Kategorienavigation',
        nav: { products: 'Projekte', division: 'KI-Aufgaben', categories: 'Kategorien', plugins: 'Plugins', themes: 'Themes', tools: 'Tools', software: 'Software', allPlugins: 'Alle Plugins' },
        mobile: { home: 'Start', plugins: 'WordPress-Plugins', themes: 'WordPress-Themes', tools: 'Kleine Tools', software: 'Web-Apps & Software', productsSmall: 'Veröffentlichte Plugins', divisionSmall: 'Was die KI macht, was du machst', categoriesSmall: 'Plugins · Themes · Tools · Software' },
        foot: { tagline: 'Das Werkzeug für Website-Betreiber in der KI-Zeit', navAria: 'Fußzeilen-Navigation', home: 'Start', plugins: 'WordPress-Plugins', themes: 'WordPress-Themes', tools: 'Kleine Tools', software: 'Web-Apps & Software', top: 'Nach oben', topArrow: 'Nach oben ↑' }
      },
      home: {
        pillPre: 'Live:', pillPost: 'Plugins', pillAi: 'alle mit KI gebaut',
        title1: 'Die Website macht die KI,', title2a: 'du ', title2hl: 'gestaltest', title2b: ' nur.',
        lead: 'AI Era Site baut WordPress-Plugins, Themes, kleine Tools und Web-Apps mit KI. Texte, Kommentare, SEO, Sammeln und Archivieren übernimmt die KI – Website-Betreiber behalten Zeit für Inhalte.',
        ctaProducts: 'Veröffentlichte Plugins ansehen', ctaCategories: 'Nach Kategorie stöbern',
        bench: {
          aria: 'KI-Übergabe-Demo', title: 'AI Era Arbeitsplatz', modeAuto: 'Auto-Demo', modeManual: 'Klick-Ansicht', modeReduced: 'Bewegung aus',
          taskAria: 'Eine Aufgabe an die KI geben', roleYou: 'Du', handoffLabel: 'Für dich', link: 'Plugin-Seite', by: 'Übernommen von {name}', linkAria: '{name}: Plugin-Seite öffnen',
          tasks: [
            { chip: 'Ersten Entwurf schreiben', prompt: 'Mach aus diesem Thema einen Artikel in meinem Ton', steps: ['Titel und Gliederung anlegen', 'Den Text in deinem Ton schreiben', 'Tippfehler und KI-Ton entfernen', 'SEO-Titel, Keywords und Beschreibung ergänzen'], handoff: 'Ein Blick genügt, du entscheidest über Veröffentlichen.' },
            { chip: 'Heutige Kommentare prüfen', prompt: 'Spam blocken, echte Kommentare in meinem Ton beantworten', steps: ['Jeden Kommentar auf Spam prüfen', 'Antworten in deinem Ton entwerfen', 'Antworten bis zur Freigabe zurückhalten'], handoff: 'Es handelt nie allein – es entwirft nur für dich.' },
            { chip: 'Open-Source-Projekt aufnehmen', prompt: 'Mach aus diesem GitHub-Repo einen Beitrag auf meiner Website', steps: ['Plattform und Repository erkennen', 'Beschreibung, Stars und Sprache holen', 'README und Bilder abrufen', 'Teaser und SEO schreiben, als Entwurf speichern'], handoff: 'Der Entwurf liegt im Dashboard – prüfen und veröffentlichen.' },
            { chip: 'Rubrik automatisch füllen', prompt: 'Beobachte diese Listen-Seite und plane neue Artikel ein', steps: ['Neue Artikel auf der Liste erkennen', 'Werbung entfernen und Text extrahieren', 'In deinem Ton umschreiben, Bilder speichern', 'Vor dem Original geplant veröffentlichen'], handoff: 'Der Plan steht – du schaust nur aufs Ergebnis.' },
            { chip: 'Lesezeichen auf die Website', prompt: 'Mach aus meinen öffentlichen RSSOK-Lesezeichen eine Leseseite', steps: ['RSSOK-Benutzernamen einmal eintragen', 'Karten nach Website gruppiert erzeugen', 'Einen Strom der neuesten Artikel ergänzen', 'Tag- und Nachtfarben automatisch anpassen'], handoff: 'Kein Scraping und keine Cron-Jobs nötig.' }
          ]
        },
        ticker: ['WordPress-Plugins', 'Themes', 'Kleine Tools', 'Web-Apps', 'Software', 'Du gestaltest nur'],
        products: {
          label: 'Veröffentlicht', t1: 'Fertig gebaut,', t2: 'direkt für deine Website.',
          note: 'Auf WordPress installieren und loslegen. Neue Plugins erscheinen hier automatisch.', noteLink: 'Alle Plugins ansehen →',
          noscript: 'Die Plugin-Liste wird auf der <a class="text-link" href="wordpress/plugins/">Plugin-Seite</a> aus JSON erzeugt. Bitte JavaScript aktivieren.',
          emptyTitle: 'Plugin-Liste konnte nicht gelesen werden', emptyDesc: 'Prüfe, ob <code>wordpress/plugins/plugins.json</code> existiert und gültig ist, oder öffne die Plugin-Seite.', emptyCta: 'Plugin-Seite öffnen'
        },
        division: {
          label: 'Arbeitsteilung', title1: 'Fleißarbeit an die KI,', title2: 'Gestalten an dich.',
          lead: 'Deine Zeit gehört Thema, Haltung und Ausdruck. Die wiederkehrende Arbeit übernimmt die KI in den Plugins.',
          aiTag: 'KI übernimmt', aiCount: '11 Aufgaben', youTag: 'Du machst', youCount: 'nur noch 3',
          chores: ['Entwürfe in deinem Ton schreiben', 'Tippfehler korrigieren, KI-Ton entfernen', 'SEO-Titel, Keywords und Beschreibung erstellen', 'Spam-Kommentare zuerst abfangen', 'Echte Kommentare in deinem Ton beantworten', 'Bei Guthaben- oder API-Fehler zum nächsten Modell wechseln', 'README und Bilder von Open-Source-Projekten holen', 'Listen-Seiten sammeln und Werbung entfernen', 'Artikel umschreiben, Bilder speichern, planen', 'Öffentliche Lesezeichen zur Leseseite machen', 'Sitemap, SMTP-Hinweise und Frontend-Tempo'],
          you: ['Thema wählen', 'Haltung zeigen', 'Veröffentlichen']
        },
        categories: { label: 'Kategorien', title: 'Nach Kategorie suchen.', noscript: 'Die Kategoriezahlen kommen aus JSON-Listen. Bitte JavaScript aktivieren.' },
        closing: { t1: 'Die nächste Website', t2: 'baut die KI.', cta: 'Zu den Plugins' }
      },
      catdef: {
        plugins: { title: 'WordPress-Plugins', short: 'Plugins', sub: 'Auf WordPress installieren und los', kind: 'WordPress-Plugin', desc: 'Eigene Plugins, die nach der Installation auf WordPress sofort laufen. Manche arbeiten allein, andere erweitern das Haupt-Plugin Butler.' },
        themes: { title: 'WordPress-Themes', short: 'Themes', sub: 'Aktivieren und los', kind: 'WordPress-Theme', desc: 'Eigene WordPress-Themes von AI Era Site.' },
        tools: { title: 'Kleine Tools', short: 'Tools', sub: 'Praktisch für Betreiber', kind: 'Tool', desc: 'Kleine Eigenbau-Tools für den Website-Alltag.' },
        software: { title: 'Web-Apps & Software', short: 'Software', sub: 'Sofort nutzbare Programme', kind: 'Web-App / Software', desc: 'Eigene Web-Apps und Software von AI Era Site.' }
      },
      cat: {
        crumbAria: 'Brotkrümelnavigation', unit: ' Einträge',
        search: { plugins: 'Plugin-Name oder Funktion suchen', themes: 'Theme-Name oder Funktion suchen', tools: 'Tool-Name oder Funktion suchen', software: 'App- oder Software-Name suchen' },
        filterAll: 'Alle', filterDep: 'Braucht {name}', filterDepGeneric: 'Mit Abhängigkeit', filterSolo: 'Eigenständig',
        filterAria: { plugins: 'Plugins filtern', themes: 'Themes filtern', tools: 'Tools filtern', software: 'Web-Apps und Software filtern' },
        empty: { pluginsTitle: 'Noch keine Plugins', otherTitle: 'Noch nichts in dieser Kategorie', pluginsDesc: 'Neue Plugins erscheinen hier automatisch nach der Veröffentlichung.', themesDesc: 'Neue Themes erscheinen hier automatisch nach der Veröffentlichung.', toolsDesc: 'Neue Tools erscheinen hier automatisch nach der Veröffentlichung.', softwareDesc: 'Neue Web-Apps und Software erscheinen hier automatisch nach der Veröffentlichung.', pluginsCta: 'Zur Startseite', otherCta: 'Erst WordPress-Plugins ansehen' },
        noMatch: { pluginsTitle: 'Keine passenden Plugins', title: 'Keine passenden Einträge', desc: 'Anderes Stichwort versuchen oder Filter zurücksetzen.' },
        clear: 'Filter zurücksetzen', errorTitle: 'Liste konnte nicht gelesen werden', errorDesc: 'Prüfe, ob die JSON-Liste dieser Kategorie existiert und gültig ist.',
        card: { solo: 'Eigenständig', dep: 'Braucht {name}', view: 'Details ansehen', imgAlt: 'Vorschau von {name}' }
      },
      hub: { title: 'WordPress-Bereich', desc: 'Plugins und Themes von AI Era Site für WordPress – auf der bestehenden Website installieren und loslegen.' },
      e404: { kicker: '404 · Seite nicht gefunden', h1a: 'Hier gibt es ', h1em: 'nichts', h1b: '.', desc: 'Vielleicht ist der Link falsch oder die Seite umgezogen. Zurück zur Startseite oder zu den Plugins.', home: 'Zur Startseite', plugins: 'WordPress-Plugins ansehen', footTag: 'Website an KI geben, du gestaltest.', topLink: 'WordPress-Plugins' }
    },

    fr: {
      meta: {
        home: { title: 'AI Era Site | Plugins, thèmes et outils WordPress par IA', desc: 'Plugins, thèmes et outils WordPress créés par IA. Rédaction, commentaires, SEO et collecte passent à l’IA — vous créez.', keywords: 'creation site IA,plugins WordPress,themes WordPress,applications web,outils de site,redaction IA,SEO IA,contenu', ogTitle: 'AI Era Site | Le site à l’IA, vous créez', ogDesc: 'Plugins WordPress, thèmes, outils et applis web conçus par IA. Rédaction, commentaires, SEO et collecte passent à l’IA.' },
        plugins: { title: 'Plugins WordPress — AI Era Site', desc: 'Plugins WordPress maison : rédaction, commentaires, SEO, collecte, import de dépôts et lecture RSS, pilotés via JSON.', keywords: 'plugins WordPress,redaction IA,SEO IA,collecte de contenu,import open source,lecteur RSS', ogTitle: 'Plugins WordPress — AI Era Site', ogDesc: 'Installez sur WordPress et c’est prêt : rédaction, commentaires, SEO, collecte, import et RSS.' },
        themes: { title: 'Thèmes WordPress — AI Era Site', desc: 'Thèmes WordPress maison d’AI Era Site, prêts à activer et mis à jour automatiquement depuis une liste JSON.', keywords: 'themes WordPress,creation site IA,themes de site,outils de site', ogTitle: 'Thèmes WordPress — AI Era Site', ogDesc: 'Thèmes WordPress maison d’AI Era Site, prêts à activer.' },
        tools: { title: 'Petits outils — AI Era Site', desc: 'Outils maison pratiques pour créateurs de sites : rédaction, SEO et quotidien. Mis à jour via JSON.', keywords: 'outils de site,petits outils,creation site IA,outils WordPress,outils SEO', ogTitle: 'Petits outils — AI Era Site', ogDesc: 'Outils maison pratiques pour créateurs de sites.' },
        software: { title: 'Applications web et logiciels — AI Era Site', desc: 'Applications web et logiciels maison conçus avec l’IA — prêts à l’emploi et mis à jour automatiquement via JSON.', keywords: 'applications web,logiciels de site,creation site IA,outils de site,logiciels web', ogTitle: 'Applications web et logiciels — AI Era Site', ogDesc: 'Applications web et logiciels maison d’AI Era Site.' },
        wordpress: { title: 'Espace WordPress — AI Era Site', desc: 'Plugins et thèmes d’AI Era Site pour WordPress — installez sur votre site et laissez l’IA faire le travail répétitif.', keywords: 'plugins WordPress,themes WordPress,creation site IA,outils de site,redaction IA', ogTitle: 'Espace WordPress — AI Era Site', ogDesc: 'Plugins et thèmes d’AI Era Site pour WordPress.' },
        notfound: { title: 'Page introuvable — AI Era Site', desc: 'Cette adresse ne contient rien. Revenez sur AI Era Site ou parcourez les plugins WordPress publiés.', keywords: 'AI Era Site,page introuvable,404', ogTitle: 'Page introuvable — AI Era Site', ogDesc: 'Cette adresse ne contient rien.' }
      },
      g: {
        skip: 'Aller au contenu', brandHome: 'Accueil AI Era Site', menuOpen: 'Ouvrir le menu', langAria: 'Changer de langue',
        navAria: 'Navigation principale', navAriaCat: 'Navigation par catégorie',
        nav: { products: 'Réalisations', division: 'Répartition IA', categories: 'Catégories', plugins: 'Plugins', themes: 'Thèmes', tools: 'Outils', software: 'Logiciels', allPlugins: 'Tous les plugins' },
        mobile: { home: 'Accueil', plugins: 'Plugins WordPress', themes: 'Thèmes WordPress', tools: 'Petits outils', software: 'Applications web et logiciels', productsSmall: 'Plugins publiés', divisionSmall: 'Ce que fait l’IA, ce que vous faites', categoriesSmall: 'Plugins · Thèmes · Outils · Logiciels' },
        foot: { tagline: 'La boîte à outils du créateur de site à l’ère de l’IA', navAria: 'Navigation de pied de page', home: 'Accueil', plugins: 'Plugins WordPress', themes: 'Thèmes WordPress', tools: 'Petits outils', software: 'Applications web et logiciels', top: 'Haut de page', topArrow: 'Haut de page ↑' }
      },
      home: {
        pillPre: 'En ligne :', pillPost: 'plugins', pillAi: 'tous conçus par IA',
        title1: 'Le site à l’IA,', title2a: 'vous ', title2hl: 'créez', title2b: ', c’est tout.',
        lead: 'AI Era Site conçoit des plugins WordPress, des thèmes, des petits outils et des applications web avec l’IA. Rédaction, modération, SEO, collecte et archivage passent à l’IA — vous gardez le temps pour le contenu.',
        ctaProducts: 'Voir les plugins publiés', ctaCategories: 'Parcourir par catégorie',
        bench: {
          aria: 'Démo de relais IA', title: 'Espace de travail AI Era', modeAuto: 'Démo auto', modeManual: 'Vue au clic', modeReduced: 'Animations coupées',
          taskAria: 'Choisir une tâche à confier à l’IA', roleYou: 'Vous', handoffLabel: 'À vous', link: 'Page du plugin', by: 'Pris en charge par {name}', linkAria: '{name} : ouvrir la page du plugin',
          tasks: [
            { chip: 'Rédiger un premier jet', prompt: 'Transforme ce sujet en article dans mon style', steps: ['Créer le titre et le plan', 'Rédiger le texte dans votre style', 'Corriger les fautes et le ton IA', 'Ajouter titre SEO, mots-clés et description'], handoff: 'Un coup d’œil suffit, vous décidez de publier.' },
            { chip: 'Trier les commentaires du jour', prompt: 'Bloque le spam, réponds aux vrais commentaires dans mon style', steps: ['Tester chaque commentaire contre le spam', 'Rédiger les réponses dans votre style', 'Garder les réponses en attente de validation'], handoff: 'Il n’agit jamais seul, il rédige seulement pour vous.' },
            { chip: 'Importer un projet open source', prompt: 'Transforme ce dépôt GitHub en article sur mon site', steps: ['Identifier la plateforme et le dépôt', 'Récupérer le résumé, les étoiles et le langage', 'Récupérer le README et les images', 'Rédiger le chapô et le SEO, enregistrer en brouillon'], handoff: 'Le brouillon est dans l’admin : vérifiez et publiez.' },
            { chip: 'Faire vivre une rubrique', prompt: 'Surveille cette page de liste et programme les nouveaux articles', steps: ['Repérer les nouveaux articles de la liste', 'Retirer les pubs et extraire le texte', 'Réécrire dans votre style, stocker les images', 'Programmer avant la source'], handoff: 'Le planning est prêt, vous n’avez qu’à vérifier.' },
            { chip: 'Amener les favoris sur le site', prompt: 'Transforme mes favoris publics RSSOK en page de lecture', steps: ['Saisir une fois votre nom RSSOK', 'Créer des cartes groupées par site', 'Ajouter un flux des derniers articles', 'Adapter les couleurs jour / nuit'], handoff: 'Aucun scraping et aucune tâche cron nécessaires.' }
          ]
        },
        ticker: ['Plugins WordPress', 'Thèmes', 'Petits outils', 'Applications web', 'Logiciels', 'Vous créez, c’est tout'],
        products: {
          label: 'Publiés', t1: 'Déjà prêts,', t2: 'à poser sur votre site.',
          note: 'Installez sur WordPress et c’est parti. Les nouveaux plugins apparaissent ici automatiquement.', noteLink: 'Voir tous les plugins →',
          noscript: 'La liste des plugins est générée depuis le JSON sur la <a class="text-link" href="wordpress/plugins/">page des plugins</a>. Activez JavaScript.',
          emptyTitle: 'Impossible de lire la liste des plugins', emptyDesc: 'Vérifiez que <code>wordpress/plugins/plugins.json</code> existe et est valide, ou ouvrez la page des plugins.', emptyCta: 'Ouvrir la page des plugins'
        },
        division: {
          label: 'Répartition', title1: 'Les corvées à l’IA,', title2: 'la création à vous.',
          lead: 'Ce qui mérite votre temps, c’est le sujet, le point de vue et le style. Le reste, répétitif, va à l’IA des plugins.',
          aiTag: 'L’IA prend', aiCount: '11 corvées', youTag: 'À votre charge', youCount: 'plus que 3',
          chores: ['Rédiger un premier jet dans votre style', 'Corriger les fautes et le ton IA', 'Générer titre SEO, mots-clés et description', 'Bloquer d’abord les commentaires spam', 'Répondre aux vrais commentaires dans votre style', 'Basculer de modèle en cas de solde épuisé ou d’erreur', 'Récupérer README et images des projets open source', 'Collecter les pages de liste et retirer les pubs', 'Réécrire, stocker les images et programmer', 'Transformer les favoris publics en page de lecture', 'Sitemap, alertes SMTP et accélération front'],
          you: ['Choisir le sujet', 'Donner votre avis', 'Cliquer sur publier']
        },
        categories: { label: 'Catégories', title: 'Trouver par catégorie.', noscript: 'Les compteurs de catégories viennent de listes JSON. Activez JavaScript.' },
        closing: { t1: 'Votre prochain site,', t2: 'l’IA le construit.', cta: 'Voir les plugins' }
      },
      catdef: {
        plugins: { title: 'Plugins WordPress', short: 'Plugins', sub: 'Installez sur WordPress et c’est prêt', kind: 'Plugin WordPress', desc: 'Plugins maison qui fonctionnent dès l’installation sur WordPress. Certains sont autonomes, d’autres étendent le plugin principal Butler.' },
        themes: { title: 'Thèmes WordPress', short: 'Thèmes', sub: 'Activez et c’est prêt', kind: 'Thème WordPress', desc: 'Thèmes WordPress maison d’AI Era Site.' },
        tools: { title: 'Petits outils', short: 'Outils', sub: 'Utiles au quotidien', kind: 'Outil', desc: 'Petits outils maison pour le travail quotidien du site.' },
        software: { title: 'Applications web et logiciels', short: 'Logiciels', sub: 'Programmes prêts à l’emploi', kind: 'Application web / Logiciel', desc: 'Applications web et logiciels maison d’AI Era Site.' }
      },
      cat: {
        crumbAria: 'Fil d’Ariane', unit: ' éléments',
        search: { plugins: 'Rechercher un plugin ou une fonction', themes: 'Rechercher un thème ou une fonction', tools: 'Rechercher un outil ou une fonction', software: 'Rechercher une application ou un logiciel' },
        filterAll: 'Tous', filterDep: 'Nécessite {name}', filterDepGeneric: 'Avec dépendance', filterSolo: 'Autonome',
        filterAria: { plugins: 'Filtrer les plugins', themes: 'Filtrer les thèmes', tools: 'Filtrer les outils', software: 'Filtrer les applications et logiciels' },
        empty: { pluginsTitle: 'Aucun plugin pour l’instant', otherTitle: 'Rien dans cette catégorie pour l’instant', pluginsDesc: 'Les nouveaux plugins apparaissent ici automatiquement dès leur publication.', themesDesc: 'Les nouveaux thèmes apparaissent ici automatiquement dès leur publication.', toolsDesc: 'Les nouveaux outils apparaissent ici automatiquement dès leur publication.', softwareDesc: 'Les nouvelles applications et logiciels apparaissent ici automatiquement dès leur publication.', pluginsCta: 'Retour à l’accueil', otherCta: 'Voir d’abord les plugins WordPress' },
        noMatch: { pluginsTitle: 'Aucun plugin correspondant', title: 'Aucun résultat', desc: 'Essayez un autre mot-clé ou effacez les filtres.' },
        clear: 'Effacer les filtres', errorTitle: 'Impossible de lire la liste', errorDesc: 'Vérifiez que la liste JSON de cette catégorie existe et est valide.',
        card: { solo: 'Autonome', dep: 'Nécessite {name}', view: 'Voir la fiche', imgAlt: 'Aperçu de {name}' }
      },
      hub: { title: 'Espace WordPress', desc: 'Plugins et thèmes d’AI Era Site pour WordPress — installez sur votre site et c’est prêt.' },
      e404: { kicker: '404 · Page introuvable', h1a: 'Rien ', h1em: 'ici', h1b: '.', desc: 'Le lien est peut-être erroné ou la page a déménagé. Revenez à l’accueil ou parcourez les plugins.', home: 'Retour à l’accueil', plugins: 'Voir les plugins WordPress', footTag: 'Le site à l’IA, vous créez.', topLink: 'Plugins WordPress' }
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

  /* ---------- 语言切换器 ---------- */
  function renderSwitcher() {
    mounted.forEach(function (wrap) {
      var btn = wrap.querySelector('[data-lang-btn]');
      var full = wrap.querySelector('.lang-full');
      var shortEl = wrap.querySelector('.lang-short');
      var menu = wrap.querySelector('[data-lang-menu]');
      if (!btn || !menu) return;
      var cur = langInfo(current);
      if (full) full.textContent = cur.label;
      if (shortEl) shortEl.textContent = cur.short;
      btn.setAttribute('aria-label', t('g.langAria'));
      btn.setAttribute('title', t('g.langAria'));
      menu.innerHTML = '';
      LANGS.forEach(function (l) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'lang-opt';
        b.setAttribute('role', 'option');
        b.setAttribute('aria-selected', l.code === current ? 'true' : 'false');
        b.setAttribute('lang', l.code);
        b.textContent = l.label;
        b.addEventListener('click', function () {
          setLang(l.code);
          closeMenu(wrap);
          btn.focus();
        });
        menu.appendChild(b);
      });
    });
  }
  function closeMenu(wrap) {
    var menu = wrap.querySelector('[data-lang-menu]');
    var btn = wrap.querySelector('[data-lang-btn]');
    if (menu) menu.setAttribute('hidden', '');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  function openMenu(wrap) {
    mounted.forEach(function (w) { if (w !== wrap) closeMenu(w); });
    var menu = wrap.querySelector('[data-lang-menu]');
    var btn = wrap.querySelector('[data-lang-btn]');
    if (menu) menu.removeAttribute('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'true');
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
      if (btn.getAttribute('aria-expanded') === 'true') closeMenu(wrap);
      else openMenu(wrap);
    });
    menu.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Home' && e.key !== 'End') return;
      var opts = Array.prototype.slice.call(menu.querySelectorAll('.lang-opt'));
      if (!opts.length) return;
      e.preventDefault();
      var idx = opts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') idx = (idx + 1) % opts.length;
      else if (e.key === 'ArrowUp') idx = (idx - 1 + opts.length) % opts.length;
      else if (e.key === 'Home') idx = 0;
      else idx = opts.length - 1;
      opts[idx].focus();
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) closeMenu(wrap);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        closeMenu(wrap);
        btn.focus();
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

  function init() {
    var initial = detectLang();
    current = initial;
    initSwitchers();
    document.documentElement.lang = current;
    applyStatic(document);
    applyMeta();
    renderSwitcher();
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