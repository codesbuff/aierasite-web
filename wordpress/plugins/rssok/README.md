# RSSOK WordPress 插件介绍页

给插件 **RSSOK（v1.3.3）** 做的静态介绍页，官网位置在 `D:\wwwroot\test.aierasite.com\wordpress\plugins\rssok\`（线上路径 `/wordpress/plugins/rssok/`），后续修改以这里为准。本地预览可在 `D:\wwwroot\test.aierasite.com` 起 HTTP 服务，访问 `/wordpress/plugins/rssok/`。

设计语言与 `openrepo/`（墨黑终端风）和根目录 RSSOK! 主落地页（亮色大色块）区分开：**冷调中性阅读台 × 图标取色** —— 冷灰白画布 `#F2F4F7`、纯白卡片、1px 发丝线，强调色取自插件内置 8 色配色板，酸性青柠 `#C7F135` 只作品牌信号，近黑 `#0B0F14` 只用于「前台效果」段与收尾/页脚。不用纸黄、书籍或期刊感的暖色，也不用渐变。沿用系列基因：Archivo 可变字体大字标、`RSSOK!` 字标（`!` 在青柠方块里）、右侧章节轨、顶部进度条、环形回到顶部、原生 Popover 移动菜单；文案只留核心信息，不放装饰性小字。

## 目录

```
rssok/
├── index.html              页面结构（全部内容与文案）
├── plugin.json             插件元信息（供官网主页 / 主插件页读取，不写死本页域名）
├── css/styles.css          样式（tokens → 组件 → 响应式 → reduced-motion）
├── js/app.js               交互与演示数据
├── assets/
│   ├── favicon.svg         青柠方块 + 阅读列表图标
│   ├── fonts/archivo-latin-var.woff2   与 openrepo 同款可变字体（复制）
│   └── img/                6 张真实截图（从插件 docs/images 只读复制）+ cover.webp（封面图，1440×960 WebP，介绍页首屏 1440×960 视口实拍）
└── README.md
```

全部资源走**相对路径**，页面里不写死本页域名：

- `canonical`、`og:url`、`og:image`、`twitter:image` 与 `JSON-LD`（WebPage / WebSite / SoftwareApplication / BreadcrumbList / Organization / ImageObject）在静态 `<head>` 里一律用站内根路径（`/wordpress/plugins/rssok/…`、`/`），**不写死任何域名**；`js/app.js` 的 `initMeta` 运行时按当前访问地址的 `location.origin + pathname` 补全成绝对地址（canonical / og:url 用当前 URL，og:image / twitter:image 与 JSON-LD 里所有以 `/` 开头的路径前补 origin），并写入页脚动态年份；换域名无需改代码；
- 站内跳转只用 `#hash` 锚点与根路径（首页 `/`）；
- 外链只有 `rss.xxmd.com`（RSSOK 平台，第三方服务）、`github.com/codesbuff/rssok-wordpress`（WordPress 版仓库）与 `github.com/codesbuff/rssok-typecho`（Typecho 版仓库）；两个仓库的 Releases 页只在「安装与问答 → 01 下载 zip」里链接（产品本身地址，不是本页域名）。
- `<link rel="alternate" type="application/json" href="plugin.json" title="RSSOK 插件信息">` 声明本页对应的插件元信息文件，与 `aiera-autopost` 的写法一致。

## 页面结构

| 区块 | 锚点 | 内容 |
| --- | --- | --- |
| 首屏 | `#hero` `#demo` | 状态胶囊（WordPress / Typecho 插件 / 免维护 · 免部署）、标题三行（品类 + 卖点）、简介、WordPress 版 GitHub + Typecho 版 GitHub + 看预览按钮、可交互的插件前台预览（演示数据）、4 个关键数字 |
| 01 三步配好 | `#steps` | 3 步 tab（自动轮播 6.5s，用户操作后停住），每步一段说明 + 一张界面示意卡 |
| 02 前台效果 | `#front` | 滚动「关灯」翻转（浅色真实截图 → 暗色真实截图，圆形从右上角按钮展开）、4 张真实页面截图切换、6 条页面事实 |
| 03 安装与问答 | `#install` | 4 步安装、运行要求、7 条 FAQ |
| 收尾与页脚 | `#final` | 近黑底青柠字 CTA（GitHub 下载 / 仓库链接）+ 巨型 `RSSOK!` 字标（随滚动横移）；页脚版权归属 AI Era Site |

## plugin.json（官网列表调用）

字段与同站 `wordpress/plugins/aiera-autopost/plugin.json` 保持同一套结构，官网主页或主插件页可以直接 `fetch('/wordpress/plugins/rssok/plugin.json')` 渲染插件卡片：

| 字段 | 含义 | 当前值 |
| --- | --- | --- |
| `id` | 插件标识（与目录名一致） | `rssok` |
| `name` | 插件名称 | `RSSOK` |
| `short_name` | 列表里用的短名 | `RSSOK` |
| `tagline` | 一句话介绍 | `RSS内容聚合插件，免维护免部署，轻松查看自己感兴趣的订阅源。` |
| `description` | 插件描述 | 见文件，事实与页面文案同源 |
| `cover` | 封面图（站内绝对路径） | `/wordpress/plugins/rssok/assets/img/cover.webp` |
| `link` | 介绍页链接 | `/wordpress/plugins/rssok/` |
| `requires` | 依赖的主插件；不依赖留空 | `null`（RSSOK 独立运行，无主插件依赖；需要依赖时写成 `aiera-autopost` 那种 `{ id, name, link, min_version }` 对象） |

## 交互与无障碍

- 导航：桌面菜单末尾（「安装与问答」之后、「装进站里」按钮之前）是「首页 ↗」按钮，指向站内根路径 `/`，新标签打开；移动端 Popover 菜单里同一入口变成整行按钮样式，深色区页头自动反色。
- 预览窗：切分类（4 类 × 6 个站 × 10 篇文章，演示数据）、AJAX 加载更多（每次 +2 张，加载完隐藏按钮）、日/夜切换。
- GitHub 下载：首屏与收尾的「从 GitHub 下载」是普通按钮（不发请求、不跳转），点击弹出底部轻提示「GitHub 下载正在准备中，稍后就能拿到发布包」，约 2.6 秒自动收起，连续点按会重置计时。
- 页脚版权：`Copyright © 2026 - {当前年} AI Era Site. All Rights Reserved. AI Era Site 版权所有`，结束年份由 `[data-year]` 运行时写入，`AI Era Site` 链到站内根路径 `/`。
- `#flip`：滚动进度写 `--flip-p`（0→1），`clip-path: circle()` 揭开暗色截图；点右上角按钮平滑滚到翻转终点/起点，`prefers-reduced-motion` 下改为直接切换。
- `#shots`：4 个截图 tab，支持方向键；长截图在框内滚动；手机端截图放在固定高度的手机外壳里，手机外框不动、截图在屏幕内滚动（切换 tab 时回到顶部）。
- 键盘：tab 列表 roving tabindex（方向键/Home/End）；`:focus-visible` 浅色区用深橄榄色环，暗色区用青柠环。
- 指针：一律使用系统原生光标（不做自定义指针，也不隐藏系统光标）；只保留按钮磁吸、预览窗/翻转框轻微 3D 倾斜与标题高亮块跟随。
- `prefers-reduced-motion: reduce`：关闭磁吸、倾斜、视差、自动轮播，翻转段改为静态布局 + 按钮切换，`[data-reveal]` 直接显示。
- 无 JS 时：文案、截图、安装步骤、FAQ、收尾与关键数字全部可见，步骤区停在第一步；预览窗会用 `<noscript>` 提示改看下方真实截图（`.js` 类由脚本添加后才启用入场动画）。

## 想改哪里

| 要改的东西 | 位置 |
| --- | --- |
| 标题 / 描述 / 关键词（均 ≤120 字，关键词英文逗号分隔） | `index.html` `<head>` 内 `title`、`description`、`keywords` 与 og/twitter |
| 分享图 / 结构化数据 / canonical / 收录 | 分享图用 `assets/img/cover.webp`（同时是 `og:image`、`twitter:image` 与 JSON-LD 的 `image`）；JSON-LD 在 `index.html` 的 `<script type="application/ld+json">`；页面内站内地址一律根路径，运行时由 `initMeta` 补全为当前域名，换域名不用改页面；站点根 `sitemap.xml` 属于站点级文件（sitemap 协议要求绝对地址），换生产域名时需同步更新 |
| 文案 | `index.html` 对应区块 |
| 品牌色 / 8 色板 / 暗色 token | `css/styles.css` 顶部 `:root` |
| 预览窗演示源与文章 | `js/app.js` 的 `PALETTE`、`DEMO`（每类 `feeds` 数组，`a` 里每条 `标题\|MM-DD`） |
| 截图切换时的地址栏 | `js/app.js` 的 `META` |
| GitHub 下载提示文案 | `js/app.js` 的 `initGithubDownload`（`toast.textContent`）与 `index.html` 底部 `#toast` |
| 页脚版权（起始年 / 归属方） | `index.html` 页脚 `.footer-bottom`（`data-year-start` 起始年，`data-year` 运行时取当前年） |
| 截图 | 替换 `assets/img/` 同名文件（`card-light.png`、`card-dark.png`、`latest.png`、`latest-mobile.png`、`admin-settings.png`、`favorites.png`） |
| 插件元信息（官网列表用） | `plugin.json` 的 `name` / `tagline` / `description` / `cover` / `link` / `requires`；换封面就替换 `assets/img/cover.webp` |
| 导航栏「首页」按钮 | `index.html` `.site-menu` 里的 `li.menu-home > a.nav-home`（地址 `/`），样式在 `css/styles.css` 的 `.menu-home` / `a.nav-home` 三段（桌面、on-dark、≤880px） |

## 数据与素材来源

- 文案事实来自 `wp-content/plugins/rssok/`（只读查看）：`rssok.php` 头部（v1.3.3 / WordPress 7.1+ / PHP 8.0+ / GPL-2.0-or-later）、`includes/class-rssok-{feed,front,admin,settings,files}.php`、`views/`、`languages/rssok.pot`、`.github/workflows/release.yml`。
- 6 张截图来自插件 `docs/images/`，未做修改；页面里「山茶小站 / 雾起时 / 林徽博客…」等名称与文章标题均为**演示数据**，仅用于展示预览窗的界面。
- 字体 `archivo-latin-var.woff2` 从 `../openrepo/assets/fonts/` 复制，与系列其他页面一致。

## 已做验证（2026-12-27）

用本机 Chrome（headless + DevTools 协议）分别以 `file://` 和 `http://127.0.0.1/rssok/` 实测：

- 1440 / 768 / 390 三档宽度无横向溢出（标语带为故意裁切），图片全部可加载，字体生效；
- HTTP 下控制台 0 报错 0 警告；
- 预览：切分类 2 张卡、加载更多 2→4→6 张后按钮隐藏、昼夜切换生效；
- 步骤：点击切到第 3 步后仅对应面板可见、`aria-selected` 与 tabindex 同步；
- 翻转：滚动到 50% 时 `is-dark` 与 `clip-path` 变化、100% 时文案变为「关灯了，继续往下看」，点按钮可从浅色区滚到暗色终点；
- 截图切换：4 个 tab、键盘方向键循环、地址与提示同步；手机端截图在手机外壳内滚动，外壳高度不随截图撑开；
- 移动端 Popover 菜单：打开位置在页头下方、点击链接后自动收起、`aria-expanded` 同步；
- `prefers-reduced-motion: reduce`：翻转段高度收敛、按钮直接切换、入场元素直接可见、磁吸与倾斜不启用；
- 全页无自定义指针元素，系统光标正常显示；
- 滚动时页头在暗色区自动反色（`.on-dark`），章节轨与回到顶部同步反色；
- 官网目录实测（以 `网站官网/` 为站点根起 HTTP）：`/wordpress/plugins/rssok/plugin.json` 200 且为合法 UTF-8 JSON（无 BOM），字段齐全，`cover` 与 `link` 均 200；导航「首页 ↗」1440 下位于「安装与问答」与「装进站里」之间、点击不拦截默认跳转，暗色页头自动反色，390 下 Popover 菜单里为整行按钮且点击后菜单自动收起；控制台与网络请求 0 报错。

> 2026-12-27 维护目录迁移：官网目录由 `C:\Users\Administrator\Desktop\网站官网\` 迁到 `D:\wwwroot\test.aierasite.com\`，插件页维护位置改为 `D:\wwwroot\test.aierasite.com\wordpress\plugins\rssok\`，后续修改以该目录为准（内容与迁移前桌面版一致，无页面改动）。

> 2026-12-27 调整（第七轮，双版本 + 挂 GitHub 链接）：页面改为 WordPress / Typecho 双版本介绍。① 首屏状态胶囊改为 `WordPress / Typecho 插件`，简介改为「装进 WordPress 或 Typecho…」；首屏、收尾、页脚「相关」都挂上两个仓库链接——WordPress 版 `https://github.com/codesbuff/rssok-wordpress`、Typecho 版 `https://github.com/codesbuff/rssok-typecho`（原「从 GitHub 下载」提示按钮与「去 GitHub 仓库」按钮改为这两个链接，点击新标签打开）；② 三步说明第 3 步、安装区四步、运行要求芯片、页脚品牌语、FAQ 口径改为双版本（安装步骤 01 给出两个仓库 Releases 的 zip 名 `rssok-1.3.3.zip` / `RSSOK-Typecho-1.2.5.zip`，并给 `.install-steps a` 补了链接样式）；③ SEO 同步：`title` `RSSOK｜WordPress / Typecho RSS 内容聚合插件，免维护免部署`（43 字），`description` 94 字，`keywords` 100 字 10 个词（加 `Typecho RSS插件`、`Typecho插件`），og/twitter/JSON-LD 同步双版本并给 SoftwareApplication 加 `sameAs` 两个仓库、`operatingSystem` 写 `WordPress 7.1+ / Typecho 1.3+ / PHP 7.4 – 8.5`；④ 实测 1440 / 390 无横向溢出，单条 JSON-LD 合法，0 报错。

> 2026-12-29 调整（封面统一 1440×960 + WebP）：`assets/img/cover.webp` 为介绍页首屏在 1440×960 视口下的真实截图，WebP 质量 0.9、约 94 KB：页头、三行标题、简介、三个按钮、右侧前台预览窗和四格关键数字全部完整入画、无裁切（旧的 `card-dark.png` 版 `cover.jpg` 已删除）；`plugin.json` 的 `cover` 改为 `/wordpress/plugins/rssok/assets/img/cover.webp`；`index.html` 的 `og:image` / `twitter:image` / JSON-LD `image`·`screenshot`·`ImageObject.url`·`contentUrl` 全部指向 `cover.webp`，`og:image:type` 改为 `image/webp`，`og:image:width/height` 与 JSON-LD `ImageObject` 宽高为 1440 / 960，分享图 alt 与 caption 为「RSSOK 插件介绍页首屏：RSS 内容聚合插件，支持 WordPress 与 Typecho」。

> 2026-12-27 调整（第六轮，SEO）：① `title` 改为 `RSSOK｜WordPress RSS 内容聚合插件，免维护免部署`；`description` 改为面向站长的直白一句（品类 + 填用户名得到什么 + 免维护不碰主题）；`keywords` 换为 `RSSOK,WordPress RSS插件,RSS聚合插件,RSS内容聚合插件,RSS阅读页,公开收藏夹,WordPress插件,AI Era Site`；三项均 ≤120 字、关键词英文逗号分隔。② `canonical` 与 `og:url` 静态写入生产地址 `https://aierasite.com/wordpress/plugins/rssok/`；`og:site_name` 由 `RSSOK!` 改为 `AI Era Site`；补齐 `og:image` / `twitter:image`（`cover.jpg`，1280×720，带宽高、类型与 alt）与 `twitter:card=summary_large_image`；`robots` 加 `max-snippet:-1`，加 `applicable-device=pc,mobile`。③ 把原先由 JS 动态注入的 `SoftwareApplication` 改为静态 `<script type="application/ld+json">`，扩展为 `@graph`（WebPage / WebSite / SoftwareApplication 含 featureList、offers、author、publisher / BreadcrumbList / Organization / ImageObject），同时删除 `js/app.js` 里的动态注入，避免重复。④ 站点根 `sitemap.xml` 补上 rssok 条目（lastmod 2026-12-27）。页面 UI 与文案未动。

> 2026-12-27 调整（第五轮，首屏直给定位）：首屏第一行标题直接写明品类「RSS 内容聚合插件」，主标题改为「填个用户名，收藏夹变阅读页。」；状态胶囊由版本号改为 `WordPress 插件 / 免维护 · 免部署`（版本与环境要求已在下文运行要求里）；精简正文：删掉步骤下方的「没有账号？」提示条与翻转区的说明小字，缩短三处区块导语、三步说明与六条功能事实（去掉「最多 9 个页码」「首字兜底」等细枝末节）；收尾标题改为「把 RSS 阅读页，装进你的站。」；`<title>` 保持不变，`description` / og / twitter 与 footer 品牌语统一为「RSS 内容聚合插件」口径。实测：1440 与 390 标题三行均不被裁切（`.line` 内 `span` 宽度小于行宽）、无横向溢出、控制台与网络 0 报错。

> 2026-12-27 调整（第四轮，官网目录）：页面挪到 `C:\Users\Administrator\Desktop\网站官网\wordpress\plugins\rssok\` 维护并同步 `D:\wwwroot\inedex\rssok\`；① 导航栏新增指向 `https://aierasite.com/` 的「首页 ↗」按钮（桌面在「安装与问答」与「装进站里」之间，移动端 Popover 菜单里为整行按钮，暗色页头自动反色）；② 新增 `plugin.json`（字段与 `aiera-autopost/plugin.json` 同构，`requires` 为 `null` 表示不依赖主插件）与 `assets/img/cover.jpg` 封面图（1280×720，由 `card-dark.png` 缩放而来），并在 `<head>` 加 `<link rel="alternate" type="application/json" href="plugin.json">`。

> 2026-12-27 调整（第三轮）：① 去掉滚动标语带（跑马灯）整段及对应 CSS/JS；② 背景由暖瓷白改为冷调中性灰 `#F2F4F7` + 纯白卡片，暗色段改为近黑 `#0B0F14`，手机截图底色与浏览器框同步改冷；③ 精简小字：删除 kicker、预览说明条、hero 备注与第二段小字、步骤要点列表 / 副标题、截图提示语与底部说明、关键数字小字、页脚元信息与口号，只留核心介绍；④ 首屏与收尾新增「从 GitHub 下载」按钮（当前为普通按钮，点击底部 toast 提示正在准备中）；⑤ 页脚简化为品牌 + 本页 + 相关三列，版权行统一为 `Copyright © 2026 - {当前年} AI Era Site. All Rights Reserved. AI Era Site 版权所有`（AI Era Site 链接 `https://aierasite.com/`）。同轮用 `check5.mjs` 复测：HTTP 下 ISSUES 为空、1440/390 无横向溢出、旧元素全部为 0、两处下载按钮均只弹 toast 不跳转、3 秒后自动收起、页脚版权与动态年份正确、手机外壳仍定高内滚。

> 2026-12-27 调整（第二轮）：去掉「03 功能细节 / 轻一点，稳一点。」整段及其导航、章节轨、页脚入口，原「04 安装与问答」改为 03；手机端预览改为固定外壳 + 屏幕内滚动；移除自定义光标。

> 2026-12-31 调整（交互强化，参考 LeiBox 组件思路自研重写）：参考 LeiBox（`github.com/leishifu666/LeiBox`，其 COPYRIGHT.md 声明「仅供学习使用」且部分条目来源许可未核实，因此未搬运其源码与素材，仅借鉴交互思路，用本页原有 CSS/JS 独立实现）补了 6 处轻量交互，未改布局、文案与 SEO，首屏静态画面不变（`cover.webp` 无需重拍）：① 桌面导航悬停 / 键盘聚焦时的弹性滑动高亮胶囊（`.site-nav .nav-pill`，JS 于 `initNav`，浅色页头与 `.on-dark` 反色适配）；② 步骤编号与截图编号切换时的数字滚轮（`.step-no` / `.shot-no` 内 `.roll`，`initSteps` / `initShots`）；③ 步骤切换时文案与示意图轻弹入场（`initSteps` 的 `setStep`）；④ 截图切换时新图按方向轻弹进入（`initShots` 的 `activate`）；⑤ 细指针设备悬停时卡片边框 1.5px 青柠走光束（`.reader` / `.steps-layout` / `.shot-frame` / `.flip-frame` 的 `::after` + `@property --beam-angle`，触屏与 `prefers-reduced-motion` 不启用）；⑥ FAQ 展开高度弹性过渡（`::details-content` + `interpolate-size: allow-keywords`，不支持的浏览器保持原样）、移动端菜单弹入（`@starting-style`）与按钮按压回弹。`check9.mjs` 实测：1440 / 390 无横向溢出，胶囊与链接左缘宽度贴合（744 / 99 = 744 / 99）、暗色页头胶囊反色、悬停光束 opacity=1、步骤切换 2 个动画 + 3 个滚轮节点、FAQ 展开、截图切换方向动画、移动端菜单正常，0 报错 0 网络失败。

> 2027-01-01 调整（清理小字介绍，重心回到视觉）：删掉 5 处独立成行的说明性小字——① 页头品牌右侧「插件」小胶囊（`.brand-sub`）；② 首屏状态胶囊整条 `WordPress / Typecho 插件 / 免维护 · 免部署`（与 H1 品类行和正文重复，`.status-pill` / `.live-dot` / `@keyframes pulse` 一并删除）；③ 三个区块大标题下的导语（`.section-lede` ×3）；④ 暗色翻转区截图左下角状态小标 `浅色 · 默认 / 暗色 · 夜间模式`（`.flip-badge`，`initFlip` 不再写它，状态由翻转画面本身表达）；⑤ 页脚品牌下的介绍小字 `给 WordPress 和 Typecho 用的 RSS 内容聚合插件。`。保留的均为必要信息：H1 品类行与简介、关键数字标签、三步与安装四步正文、运行要求芯片、FAQ、预览窗「演示数据」标注与模拟界面内文字、步骤/截图编号、章节轨与页脚导航、版权行。首屏去掉胶囊后重拍 `assets/img/cover.webp`（1440×960，93.8 KB）。`check9.mjs` 复测：1440/390 无横向溢出，胶囊/光束/步骤/FAQ/截图切换/移动端菜单全部正常，0 报错 0 网络失败。

> 2027-01-01 调整（页面不再写死域名）：`index.html` 里所有本站地址改为站内根路径——`canonical` `/wordpress/plugins/rssok/`、`og:url` 同、`og:image` 与 `twitter:image` `/wordpress/plugins/rssok/assets/img/cover.webp`、JSON-LD 中所有 `@id` / `url` / `item` / `image` / `screenshot` / `contentUrl` 改为 `/…` 与 `/`；导航「首页」与页脚 `AI Era Site` 链接改为 `/`；`js/app.js` 的 `initMeta` 在 `http(s)` 下按 `location.origin + pathname` 把 canonical / og:url / og:image / twitter:image 与 JSON-LD 内所有以 `/` 开头的字符串补成当前域名绝对地址（`file://` 下不改写、不报错），换域名或换部署路径都不用改代码。保留的外链仅为第三方（`rss.xxmd.com` 平台、两个 GitHub 仓库、schema.org / gnu 许可地址）。`check11.mjs` 实测：静态 HTML 无 `aierasite.com` 残留，`127.0.0.1:8132` 下运行时 canonical / og:url / og:image / twitter:image 与 JSON-LD 全部自动变为 `http://127.0.0.1:8132/...`、无残留根路径、JSON-LD 合法、0 报错；`check9.mjs` 交互回归全部通过。站点根 `sitemap.xml` / `robots.txt` 属站点级文件（sitemap 协议要求绝对地址），未改动，换域名时需同步。
> 2027-01-01 调整（SEO 信息重写，围绕搜索排名与点击率）：`<title>` 改为「RSSOK｜WordPress / Typecho RSS 内容聚合插件，免部署，填个用户名就有订阅阅读页」（53 字），品牌 + 核心关键词前置，后接「免部署 / 填用户名就有」点击钩子；`description` 改为 106 字：「WordPress / Typecho RSS 聚合插件：不用自建 RSS 服务，填一个 RSSOK 用户名，公开收藏夹就变成站内的卡片阅读页和最新文章页。独立模板不挑主题，日夜间配色，缓存 6 小时，免费开源。」，覆盖「WordPress / Typecho RSS 聚合插件」「公开收藏夹」「阅读页」「最新文章页」「免费开源」等搜索意图；`keywords` 改为 10 个词 110 字（英文逗号分隔，去掉了无检索量的 AI Era Site / 公开收藏夹，补入 WordPress RSS聚合插件、Typecho RSS聚合插件、RSS阅读页插件、RSS订阅聚合、RSS内容聚合、WordPress RSS阅读、Typecho RSS阅读、RSS聚合页、免部署RSS插件 等长尾词）；`og:title` / `og:description` / `twitter:title` / `twitter:description`、JSON-LD 的 `WebPage.name` / `WebPage.description` 与 `SoftwareApplication.description` 同步为同一口径。三者均 ≤120 字。`check11.mjs` 复测：JSON-LD 6 节点合法、页面静态无 aierasite.com、运行时元数据按当前域名补全、无横向溢出、0 报错。
