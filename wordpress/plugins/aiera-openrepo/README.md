# OpenRepo by AI Era Site — 插件介绍页

`aiera-openrepo` 的静态介绍落地页，官网目录为 `wordpress/plugins/aiera-openrepo/`（本机 `C:\Users\Administrator\Desktop\网站官网\wordpress\plugins\aiera-openrepo\`，测试站 `D:\wwwroot\test.aierasite.com\wordpress\plugins\aiera-openrepo\`，线上路径 `/wordpress/plugins/aiera-openrepo/`）。只读查看插件源码后整理内容，不改动插件本身。

## 文件结构

```
aiera-openrepo/
├─ index.html                 页面结构（SEO/OG 元信息、七个区块）
├─ plugin.json                插件清单（官网首页 / 主插件页动态加载用）
├─ css/styles.css             全部样式（墨黑索引终端 × 荧光青柠）
├─ js/app.js                  无依赖交互脚本
└─ assets/
   ├─ favicon.svg             墨黑底 + 青柠圆环感叹号
   ├─ img/overview.webp       插件封面图（1440×960 WebP）
   └─ fonts/archivo-latin-var.woff2   与 RSSOK 落地页同一份 Archivo 可变字体
```

## plugin.json（插件清单）

键名与官网已有 `wordpress/plugins/aiera-autopost/plugin.json` 保持一致，官网首页或主插件页可直接按同一套加载器读取：

| 字段 | 值 | 说明 |
| --- | --- | --- |
| `id` | `aiera-openrepo` | 插件标识（与插件目录/主插件识别一致） |
| `name` | `OpenRepo by AI Era Site` | 完整名称 |
| `short_name` | `OpenRepo` | 短名称 |
| `tagline` | `开源项目一键获取插件，输入项目仓库地址一键获取相应信息。`（28 字） | 列表卡片标题用 |
| `description` | 站长直白口吻简介（157 字） | 列表卡片描述用 |
| `cover` | `/wordpress/plugins/aiera-openrepo/assets/img/overview.webp` | 封面图站内绝对路径 |
| `link` | `/wordpress/plugins/aiera-openrepo/` | 介绍页站内路径 |
| `requires` | `aierasite` / `Castellan – AI Blog Butler` / `/wordpress/plugins/castellan/` / `min_version: 2.2.0` | 依赖的主插件；不依赖时留空字符串 |

`index.html` 头部用 `<link rel="alternate" type="application/json" href="plugin.json">` 声明清单位置，`og:image` / `twitter:image` 与 JSON-LD `image` 指向同一张封面。

## 设计语言

与 RSSOK! 落地页同一套系列基因：Archivo 可变字体、900 粗体紧排大标题、`RSSOK !` 式的 `OPENREPO !` 字标、青柠 `#C7F135`、平台字带、右侧章节栏、顶部进度条、环形回到顶部、Popover 移动菜单。

这一页换的设计语言：

- **墨黑 `#0C0F0D` 为主场**（首屏、能力 Bento、页脚），亮部段落用冷调瓷白 `#F1F2EE`，没有纸黄/纸张感/渐变。
- **索引终端感**：等宽字、1px 细线、实色块（无渐变），首屏右侧是可直接操作的「收录工作台」演示终端；第五章起已去掉所有装饰性编号小标（kicker、01 / 02、第 X 步 / 共 6 步等），不堆无信息量的小字。
- **辅助色**：iris `#A9B6FF`（取自插件前台光色）与暖橙 `#FF9A5C`，只在数据条、图表、mock 里少量出现。
- 青柠色只留给唯一主按钮与关键状态，避免满屏高亮。

## 页面结构（第五轮改版后）

1. 顶栏：品牌 / 收录流程 / 功能 / 前台效果 / 安装 / 官网 ↗ / 安装步骤。
2. 首屏：分类徽标 `WordPress 开源项目收录插件` + 两行大标题 `开源项目 / 一键获取插件`（高亮「获取」）+ 一句说明（粘 5 个平台仓库地址，自动抓回项目简介、Star、语言、README、配图和 SEO，存草稿）+ `Castellan – AI Blog Butler 的系列独立功能子插件` 链接行 + 收录终端（五平台示例切换、地址校验、六阶段进度与日志、草稿结果）+ 数字滚动数据条（5 个平台 / 6 步全自动 / 24 套前台配色）。主按钮「试一遍收录」旁是「GitHub 下载」按钮（带「准备中」标记，点击弹底部提示）。
3. 平台字带（单行平台大字，实心 / 描边交替；JS 驱动慢走，随滚动加减速与反向，悬停减速、按住可拖）。
4. 收录流程：六步流水线（自动轮播 + 手动固定，步骤只留标题），每步配终端示意窗；结尾「不翻译正文 / 不改写原文 / 不臆造内容」三句底线。
5. 功能：深色 Bento 六卡（编辑器、项目数据、定时刷新、后台、安全、分享），带光标准星与卡片倾斜。
6. 前台效果：**滚动穿越项目长廊**（6 张示例卡随页面滚动横向穿越、计数 01–06 与进度条）→ 前台浏览器 mock + 24 套配色（悬停预览、点击确认，长廊封面同步换色）+ 右侧六条前台能力。
7. 安装：四步安装、**GitHub 下载卡**（仓库和安装包准备中，带下载按钮与 Castellan 介绍页链接）、FAQ（原生 `<details>`）。
8. 青柠收尾 CTA（「GitHub 下载」+「看看主插件 Castellan」）+ 巨型 `OPENREPO!` 字标（随滚动横移，各视口完整显示）+ 深色页脚（相关链接含「GitHub 仓库（准备中）」，运行要求在页脚列明，底部居中版权 `Copyright © 2026 - <当前年份> AI Era Site. All Rights Reserved. AI Era Site 版权所有`）。

## 主插件与下载入口

- **Castellan 主插件入口**：本页凡提到 OpenRepo 是 Castellan – AI Blog Butler 的系列独立功能子插件之处（首屏导语、流程第 5 步、安装区导语、安装第 1 步、FAQ「必须装 Castellan 吗？」、安装区下载卡、收尾按钮、页脚相关链接），均超链接到 `/wordpress/plugins/castellan/`（站内根路径，随当前站点域名解析），外链统一 `target="_blank" rel="noopener"`。
- **GitHub 下载按钮**：首屏、安装区下载卡、收尾 CTA、页脚相关四处均为 `<button type="button" data-download-github>`，共用一个底部轻提示（`#toast`，`role="status" aria-live="polite"`）：「GitHub 仓库正在准备中，正式开放下载后会放在这里。」提示 3.2 秒后自动收起，图标带弹出动效；按钮内含 `.btn-soon`「准备中」小标，点击时轻弹一下。正式开放下载时，把按钮换成 `<a href="GitHub 仓库地址">` 并删掉 `data-download-github` 即可。
- **版权**：`Copyright © 2026 - <span data-year>2026</span> <a href="/">AI Era Site</a>. All Rights Reserved. AI Era Site 版权所有`；起始年固定 2026，结束年由 `js/app.js` 的 `initMeta()` 每次加载写入 `new Date().getFullYear()`；官网链接为根路径 `/`。

## 文案口径

面向用 WordPress 建站的站长，首屏三秒说清是什么、干什么：分类徽标 + 大标题直接点明**开源项目一键获取插件**，一句说明写清「粘仓库地址 → 自动抓回项目资料、README、配图、SEO → 存成草稿」。

第五轮按用户反馈重做文案层级：核心卖点全部前置到首屏，删掉无人在意的说明性小字——版本号 / 运行环境徽标（首屏）、`演示数据` 标签、演示脚注、流程里的第 X 步小标与重复提示、所有章节 kicker 编号、功能卡片编号、数据条里的 `<10 MB` / `44 套封面` / RSSOK 典故、安装区环境要求芯片（保留在页脚）、下载卡小标、配色说明长句、页脚版本号与版权副注；流程列表与功能卡里的具体参数（512 KB、1600px、WebP 95、30 张、60 字、30 字、70 字、0.8–1.2 倍、24 小时、AES-256、1200×630 等）只留在插件文档里，页面只写站长能感知的好处。口吻仍是站长日常说话（「粘个地址」「检查一下就能发」「不替项目编功能」）。

## 交互与动效清单

**导航与节奏**
- 顶部阅读进度条、顶栏滚动后毛玻璃吸顶、右侧章节栏（当前章节青柠点 + `aria-current`）、环形回到顶部。
- 滚动显现（IntersectionObserver，逐项延迟）；移动端 Popover 导航。

**滚动驱动**
- 首屏滚动视差：`--hero-p` 随滚动驱动文案、终端舞台、网格线与数据条分层位移/淡出。
- 平台字带（`#kinetic` / `[data-ticker]`）：墨黑单行，只放 5 个支持平台的大字（GitHub / GitLab / Gitee / GitCode / Bitbucket），Archivo 900、实心与描边交替、每项前青柠方点，两端渐隐；平时 42px/s 慢走；平台名悬停变青柠、方点放大旋转；指针移入整条降到 7px/s；按住可左右拖动跟手、松手带惯性衰减回常速；滚动时按滚动增量联动加速、可反向。
- 项目长廊：外层 `240vh` sticky 舞台，滚动进度 `--corr-p` 同步驱动轨道横移、卡片远近景深（缩放 + 封面字母视差）、`01 / 06` 计数、底部进度条与末尾提示（「看完了，继续往下」）。
- 收尾巨型字标 `--mark-x` 随滚动从右往左轻移，最大宽度按视口计算不裁切（1440/1280/1024/768/390 实测均完整显示）。
- 数据条数字进入视口时从 0 滚到目标值（5 / 6 / 24 / 44）。

**鼠标交互（仅精确指针 + 未开启减弱动效时启用）**
- 自定义光标：小圆点即时跟随、外环延迟跟随、悬停可交互元素放大、深浅底色自动反色；启用时隐藏系统光标，输入框保留文本光标。
- 磁吸按钮：`[data-magnetic]` 主按钮向指针轻微吸附（最大 7px）。
- 3D 倾斜：首屏终端 `[data-tilt][data-tilt-scope="#hero"]`、前台 mock `[data-tilt-scope=".front-stage"]` 用 `--tilt-x / --tilt-y` 跟随鼠标，带阻尼回中。
- 标题高亮块跟随鼠标微移并带小角度旋转。
- Bento 光标准星：`.bento-reticle` 跟随指针，悬停卡片时高亮；卡片 `[data-tilt-card]` 随指针位置倾斜（显现动画结束后交还 transform 控制权）。
- 24 套配色：悬停/聚焦**预览**（改名 + 换色，长廊卡片封面与前台 mock 一起变），移出恢复已选，点击确认写入 `localStorage`；配色变量统一写在 `.section-front` 作用域，再由 `.corridor` 与 `.browser` 继承。

**其它**
- 收录终端演示：五平台示例、URL 校验与抖动提示、六阶段进度/日志/草稿卡；重复提交会中断上一次演示重新开始。
- 六步流水线：进入视口后自动轮播（每步 6.5s，步骤底部细线走进度）；鼠标移入/聚焦暂停，移出继续；真实点击或键盘切换后固定，不再自动跳转。
- 无障碍与降级：`prefers-reduced-motion` 下停用光标、磁吸、倾斜、视差、轮播、字标横移与平台字带 JS（字带静态停在首段），内容全部直接可见；长廊在 ≤960px 或减弱动效下变为原生横向滑动，`01 / 06` 与进度条跟随 `scrollLeft`；`matchMedia('(any-pointer: coarse)')` 命中时不启用自定义光标。

## 约定

- **不写死域名**：所有资源用相对路径；站内链接（官网 `/`、主插件 `/wordpress/plugins/castellan/`、插件列表 `/wordpress/plugins/`、下载与 `plugin.json` 链接）一律用根相对路径；`canonical`、`og:url`、`og:image` 及 JSON-LD（含 Organization 的 `@id` 与 `url`）由 `js/app.js` 的 `initMeta()` 按 `location.origin + location.pathname` 动态生成；`index.html` 静态 JSON-LD 也只用 `/#organization`、`/` 这类根相对引用。换域名只需整体上传，不改文件。
- **SEO 限长**：标题 44 字、描述 101 字、关键词 118 字（均 ≤120 字），关键词用英文逗号分隔。
- **无外部请求**：字体、脚本、样式全部本地，无第三方 CDN、无追踪。
- **无构建步骤**：上传整个 `aiera-openrepo/` 目录即可访问（`/wordpress/plugins/aiera-openrepo/`），任意子路径均可。

## 内容来源（只读核对）

- `readme.txt`、`aiera-openrepo.php`：版本 v0.1.15、WordPress 7.0+ / PHP 8.0+、Castellan ≥ 2.2.0、GPL-2.0-or-later。
- `includes/class-aor-ai.php`：摘要 ≤60 字、SEO 标题 ≤30 汉字、描述 ≤70 汉字、关键词 5–7 个且最多 60 汉字、英文逗号分隔、一次模型调用。
- `includes/class-aor-fetcher.php`：单文档安全上限 512 KB。
- `includes/class-aor-admin.php`：批量操作（发布选中项目仅处理 draft / pending / future、重新抓取、重渲染、停止刷新、错峰刷新、金标）。
- `includes/class-aor-media.php`：正文第一张不小于 480×240 的图设为特色封面并尊重手动设置；跳过 SVG 与徽章域名。
- `includes/class-aor-front.php`：占位色卡 44 套（A–Z 26 + 0–9 10 + 其余字符哈希 8）；外链交给主插件生成 GO 跳转。
- `includes/class-aor-rest.php`：批量导入每批 ≤100 条，带频率限制。
- `includes/aor-palettes-data.php`：24 套日间光色的名称与双色 RGB。
- `views/parts/home.php`、`project.php`：长廊卡片为动态数量、带进度条；详情页大封面 + 元数据 + 语言构成 + 发布说明。

## 本地验证

用本机 Chrome headless（CDP）分轮实测，第二轮最终状态如下：

- **视口与溢出**：1440 / 1280 / 1024 / 768 / 390 全页滚动后 `scrollWidth === innerWidth`，无横向溢出；无控制台报错与警告。
- **鼠标交互**：移动指针后 `.terminal` 的 `--tilt-x/--tilt-y` 生效（实际 transform 非单位矩阵）；标题高亮块产生位移与旋转；磁吸按钮 `--mag-x/--mag-y` 生效；Bento 准星 `is-on/is-pick` 且悬停卡片写入倾斜 transform；前台 mock 随 `.front-stage` 指针倾斜；自定义光标外环跟随并在深浅底色切换 `on-light`。
- **滚动驱动**：`--hero-p` 随滚动更新；平台字带 `is-live` 生效（静止 -43px/s，悬停 -7px/s 且所指平台变青柠，拖动 176px 跟手、松手后惯性约 -168px）；长廊在 `2400px` 高度内 `--corr-p` 从 0.04 走到 0.98，轨道位移 0 → -1339px，计数从 01 依次走到 06，底部进度条同比例，末尾提示切为「看完了，继续往下」。
- **数据与配色**：数字滚动结束后为 5 / 6 / 24 / 44；悬停第 12 个色卡预览为「橙晞浅驼」并同步 `.section-front` 变量、长廊封面与前台 mock 配色，点击后 `aria-pressed` 唯一，移出保持；重新加载默认回到「暮山凝紫」。
- **流程轮播**：进入视口后 6.5s 自动从第 1 步走到第 2 步；真实鼠标点击第 5 步后移开指针等待 7.2s 仍停在第 5 步；自动轮播自身触发的 `.click()` 不会误固定。
- **收尾字标**：五个视口下 `OPENREPO!` 均完整落在视口内（1440 时左右边距 68–79px，390 时 17–21px）。
- **移动端**：390 视口不启用自定义光标；长廊变为横向原生滑动（高度 624px），滑到 60% 时计数显示 04；Popover 菜单打开 358×293、`aria-expanded=true`，点击链接后自动关闭并滚动到目标章节。
- **减弱动效**：`prefers-reduced-motion: reduce` 下不启用自定义光标与平台字带 JS（字带静态停在首段），长廊变静态横向滑动，所有 `[data-reveal]` 直接可见，流程与 FAQ 正常。
- **FAQ**：4 条原生 `<details>`，展开/收起正常。

### 第三轮增补验证（GitHub 下载 / Castellan 链接 / 版权）

- 四个 `[data-download-github]` 按钮（首屏、下载卡、收尾、页脚）均为 `BUTTON` 且可见；真实鼠标点击首屏按钮后 `#toast` 变为 `is-on`（`opacity:1; visibility:visible`），文案为「GitHub 仓库正在准备中，正式开放下载后会放在这里。」，3.2 秒后自动隐藏；其余三个按钮依次点击同样触发。
- 全页 8 处 `aierasite.com/wordpress/plugins/castellan/` 链接全部 `_blank` + `rel="noopener"`；首屏导语、流程第 5 步、安装导语、安装第 1 步、FAQ、下载卡、收尾按钮、页脚均已覆盖。
- 页脚版权文本实测：`Copyright © 2026 - 2026 AI Era Site. All Rights Reserved. AI Era Site 版权所有`，`AI Era Site` 链接到 `https://aierasite.com/`；用 CDP 注入模拟时间到 2031 后重新加载，年份自动显示 `2026 - 2031`，无横向溢出。
- 1440 / 1280 / 1024 / 768 / 390 再次全页滚动无横向溢出、无控制台报错与警告；390 视口下载卡按钮通栏，底部提示位于回顶按钮上方不重叠（提示 692–756px，回顶按钮 774–820px）。

### 第四轮增补验证（导航官网入口 / plugin.json / 封面图）

- **导航官网入口**：桌面端 `.site-menu` 在「安装」与「安装步骤」之间新增 `官网 ↗`，指向 `https://aierasite.com/`（`_blank` + `noopener noreferrer`），左侧 1px 分隔线、青柠文字；1440 / 1280 / 1024 / 961 四个视口均可见且不溢出。≤960px 时菜单内改为整行「访问 AI Era Site 官网」，390 视口展开菜单后可见（336px 宽），文案随断点切换。
- **plugin.json**：键名与 `aiera-autopost/plugin.json` 完全一致（含 `requires` 四个子键）；`/wordpress/plugins/aiera-openrepo/`、`/wordpress/plugins/aiera-openrepo/assets/img/overview.webp`、`/wordpress/plugins/castellan/` 三条站内路径在官网根目录均存在；`tagline` 28 字、`description` 157 字。目录名已统一为插件标识 `aiera-openrepo`，`link` / `cover` 同步指向 `/wordpress/plugins/aiera-openrepo/`。
- **封面与元信息**：`assets/img/overview.webp` 为 1440×960 WebP（第七轮已换成线上页面实拍版，81,142 字节），页面内加载成功；`<link rel="alternate">` 指向 `plugin.json`；`og:image`、`twitter:image` 与 JSON-LD `SoftwareApplication.image` 均为运行时按当前路径补全的绝对地址。
- 1440 与 390 复测无横向溢出、无控制台报错与警告。

### 第五轮增补验证（核心卖点前置 / 去小字）

- **首屏**：`.status-pill` 只剩 `WordPress 开源项目收录插件`；`h1` 两行 `开源项目 / 一键获取插件`（1440 时字号 84.96px、宽 636px 不折行）；`.hero-lede` 直接写粘地址后发生什么；`.hero-sub` 保留 Castellan 关系链接；数据条改为 3 项（5 个平台 / 6 步全自动 / 24 套前台配色），1440–1024 三列、≤960 2+1 列。
- **清理项实测计数为 0**：`.hero-note`、`.demo-note`、`.terminal-tag`、`.pipe-aside`、`.pipe-kicker`、`.kicker`（含 `.section-head` 内）、`.feat-no`、`.fact-no`、`.req-row`、`.download-kicker`、`.palette-kicker`、`.footer-meta`、`.footer-bottom-right`；CSS 中对应死规则一并删除。
- **交互回归**：点击第 5 个流程 tab 后 `#pipe-panel-4` 正常切换；首屏演示运行约 4.7s 后显示「收录完成，已存为草稿」，日志改为站长能看懂的说法（如「[存档] README 原文已经存好」「[媒体] N 张图已下载到媒体库」），不再出现 `_aor_markdown`、WebP 95 等实现细节。
- **多视口**：1440 / 1280 / 1024 / 768 / 390 全页滚动无横向溢出、无控制台报错与警告；`prefers-reduced-motion: reduce` 下标题与导语直接可见。
- **小字复查**：可见正文中 ≤12px 的只剩示意 mock 内部标注（前台浏览器预览、长廊卡片标签、记录卡片示例）与页脚版权行，均属视觉示意或法定版权，不属于说明性小字。
### 第六轮增补验证（SEO 完善）

- **基础标签**：title / og:title / twitter:title 统一为 `WordPress 开源项目一键获取插件｜OpenRepo by AI Era Site`（44 字）；meta description 与 og/twitter 均同步为「贴仓库地址 → 自动抓回简介、Star、语言、README、配图和 SEO → 存草稿」的站长口吻（101 字）；meta keywords 118 字全部英文逗号分隔；robots 为 `index, follow, max-image-preview:large, max-snippet:-1`，新增 `applicable-device: pc,mobile` 与 Archivo 字体 `preload`。
- **链接声明**：`<link rel="alternate" type="application/json" href="plugin.json">`；`canonical` 与 `og:url` 运行时按 `location` 补为绝对地址（不写死域名）。
- **结构化数据**：静态 `#ld-json` 含 Organization、SoftwareApplication（7 条 featureList）、FAQPage（4 问 4 答），供不执行 JS 的爬虫读取；`js/app.js` 的 `initMeta()` 运行时用完整 @graph 覆盖同一份 script，包含 Organization、WebSite、WebPage（about 指向 #software、mainEntity 指向 #faq、primaryImageOfPage 为封面）、SoftwareApplication（url/image/screenshot/featureList）、BreadcrumbList（AI Era Site 首页 → WordPress 插件 → OpenRepo）、FAQPage（直接读取页面 `.faq-item` 生成）。页面只保留 1 个 ld+json script。
- **sitemap**：`sitemap.xml` 新增 `https://aierasite.com/wordpress/plugins/aiera-openrepo/`（lastmod 2026-12-27，monthly，0.8），共 5 条 URL。
- **实测**：本地 9452 静态服务 + Chrome headless 实测，静态与运行时 JSON-LD 均可解析，运行时 6 类节点齐全、FAQ 4 条与页面文案逐字一致、面包屑 3 级、`og:image` 为当前域名下的绝对地址且返回 200 `image/webp`、页面仅 1 个 H1、无重复 JSON-LD、字体加载成功、无横向溢出、无控制台报错与警告。
- 本轮未改动页面可见 UI 与文案，只改 `index.html` 头部元信息与 `js/app.js` 的 `initMeta()`。

### 第七轮增补验证（封面换为线上页面实拍）

- 旧封面是早期版本页面的手绘 mock（三行标题「看到好项目，粘个地址就能发。」+ 「演示数据」小标 + v0.1.15 徽标），与现行页面不一致。
- 现用 Chrome 无头浏览器打开线上 `https://aierasite.com/wordpress/plugins/aiera-openrepo/` 实拍：以 1500×1000（3:2）视口渲染、首屏滚到顶部，隐藏自定义光标圆点，按 0.96 整屏缩放输出 1440×960 WebP（quality 90，81,142 字节）；页面上的顶栏、WordPress 开源项目收录插件徽标、两行主标题、导语、Castellan 链接、两个按钮、收录终端、三栏数据与底部青柠标语带全部完整入画，无裁字。
- 文件已覆盖到 `assets/img/overview.webp`，文件名与 `plugin.json` 的 `cover`、`og:image`、JSON-LD 引用路径不变；线上需重新上传该文件后生效。

### 第八轮增补验证（主插件更名同步，2026-12-31）

- 主插件对外名称由 `Butler by AI Era Site` 改为 `Castellan – AI Blog Butler`，本页及随附文件已全部同步，目录内无旧名残留。
- 用法约定：首次或正式位置写全名 `Castellan – AI Blog Butler`（首屏导语、安装区导语、安装第 1 步正文、静态与运行时 JSON-LD `softwareRequirements`、`plugin.json` 的 `requires.name` 与 `description`）；其余简短位置写短名 `Castellan`（流程第 5 步、安装第 1 步标题、下载卡、FAQ 两处、收尾 CTA、页脚链接与运行要求）。
- meta keywords 更新为 111 字（含 `Castellan`，英文逗号分隔，≤120 字）；title 44 字、description 101 字未变。
- 封面重拍：旧封面首屏里印着旧主插件名，现用更新后的页面按 1500×1000（3:2）渲染、0.96 缩放输出 1440×960 WebP（81,448 字节），封面内导语已显示 `Castellan – AI Blog Butler`。
- 实测：1440 / 1280 / 1024 / 768 / 390 无横向溢出；`.hero-sub` 五个视口均单行；安装步骤标题与收尾 CTA 按钮单行；运行时 JSON-LD 的 `softwareRequirements` 为 `Castellan – AI Blog Butler 2.2.0+`、FAQ 与页面文字一致；无控制台报错与警告。

### 第九轮增补验证（标语带重做为平台字带，2027-01-01）

- 原双行青柠大字标语带（62px 粗黑大字 + 平台英文大写两行反向滚动）与首屏、浅色正文区冲突明显，整体重做为单行「平台字带」（`index.html` `#kinetic.ticker-strip`、`css/styles.css` `.ticker-strip/.ticker-viewport/.tk-plat*`、`js/app.js` `initTicker`）。
- 中间曾试过「平台名 + 9 条卖点小字」的索引条版本，小字抢重心、像硬塞的说明，改为只留 5 个平台大字：GitHub / GitLab / Gitee / GitCode / Bitbucket，Archivo 900、桌面 44px、移动端 26px，实心与描边（`-webkit-text-stroke`）交替，每项前一个青柠方点；底色墨黑 `--ink-2`，上下发丝线，两端渐隐遮罩；桌面高 110px、移动端 68px（原 142px）。卖点信息本来就在首屏导语、数据条和流程里，条带不再重复小字。
- 交互：平时 42px/s 慢走；指针移入整条降到 7px/s；平台名悬停变青柠（描边项描边变青柠）、方点放大 1.55 倍并旋转 45°；按住鼠标可左右拖动（`cursor: grab/grabbing`，`setPointerCapture` 跟手），松手按拖动速度带惯性并衰减回常速；滚动时按滚动增量联动加速、向上滚可反向；`prefers-reduced-motion` 下不启用 JS，静态停在首段。
- 自定义光标：`.ticker-strip` 纳入可交互悬停目标（外环放大），并从浅底反色列表移除（条带已改为深底）。
- 实测（headless Chrome，1440 + 390）：静止位移 -43px/s，悬停 -7px/s 且所指平台计算色为 `rgb(199, 241, 53)`，拖动 176px 跟手且松手后惯性约 -168px；1440 / 390 均 `scrollWidth === innerWidth`；减弱动效下 `is-live` 为 false、位移恒为 0；无控制台报错与警告。
- 封面同步重拍：原封面底部含旧青柠标语带，按 1500×1000 渲染、0.96 缩放重出 1440×960 WebP（quality 90，70,022 字节）覆盖 `assets/img/overview.webp`，现底部为深色平台字带。

### 第十轮增补验证（全页清理啰嗦小字，2027-01-01）

- 原则：只留必要信息（平台名、功能标题与关键参数、安装步骤、问答、页脚版权），删掉解释画面本身、重复标题含义、教人怎么用鼠标的冗长小字。
- 删除：流程第 5 步 mock 里的 `.meta-foot`「只用了仓库简介和 README 节选」；流程末尾 `.pledge-sub`「仓库里没写的就不写。插件只负责整理、转图和提取信息。」（大字『不翻译正文 / 不改写原文 / 不臆造内容』已说完）；长廊头部 `.corridor-desc`「首页中段就是这条横向卡片带……右上角显示现在第几张。」（标题『往下滚，项目一张张过。』+ 01 / 06 已说明）；对应 CSS（`.meta-foot`、`.pledge-sub`、`.corridor-desc` 及响应式覆盖）同步删除，`.corridor-head` 网格从三列收为两列（标题 + 计数）。
- 精简：首屏终端标签「粘贴仓库地址，看看它会怎么处理」→「粘贴仓库地址」；演示结果副文（HTML 与 `initDemo` 两处）「资料、README、N 张图片和 SEO 都处理好了，去后台看一眼再发布」→「资料、README、N 张图片和 SEO 都处理好了」；数据条第 2 项小字「解析地址、抓取资料、排版正文、下载图片、写好摘要和 SEO、存成草稿」→「从解析地址到存成草稿」；第 3 项小字「自带开源项目目录模板，装完选个颜色就能用」→「自带开源项目目录模板」；前台区导语「独立模板，跟主题互不干扰。首页、列表、详情、分类、归档和 24 套配色都做好了，装完选个颜色就能用。」→「独立模板，跟主题互不干扰，装完选个颜色就能用。」；配色面板提示「鼠标划过去先预览，点一下切换，选择会记在浏览器里。」→「划过预览，点击切换」；下载卡说明「还没正式开放。仓库公开后，安装包和后续更新都会挂在这颗按钮上。想先装主插件，可以去 Castellan 介绍页 看看。」→「还没正式开放，仓库公开后安装包和更新都会挂在这颗按钮上。想先装主插件，可以看 Castellan 介绍页。」
- 实测：headless Chrome 1440 全页遍历截图复查（首屏、流程第 5 步与承诺条、长廊头部、配色面板、下载卡、收尾），删除后版面留白正常、无错位；整页回归 `ISSUES []`、`scrollWidth === innerWidth`、减弱动效正常。
- 封面再次重拍（首屏终端标签与数据条小字已变），1440×960 WebP（66,848 字节）覆盖 `assets/img/overview.webp`。

### 第十一轮增补验证（去写死域名，2027-01-01）

- `index.html`：15 处 `https://aierasite.com/...` 全部改为根相对路径——主插件 `/wordpress/plugins/castellan/`（8 处：首屏导语、流程第 5 步、安装导语、安装第 1 步、下载卡、FAQ、收尾按钮、页脚相关列）、页脚相关列 `/` 与 `/wordpress/plugins/`、静态 JSON-LD 的 `"@id": "/#organization"` 与 `"url": "/"`；导航官网入口本来就是 `href="/"`。
- `js/app.js`：`initMeta()` 里 `orgId` 改为 `siteRoot + '#organization'`，Organization 的 `url` 改为 `siteRoot`（`siteRoot = location.origin + '/'`）；其余 `base`、canonical、og:url、og:image、面包屑原本就按 `location` 动态生成。保留的外部标准地址只有 `schema.org` 与 GNU 许可证链接。
- 实测（headless Chrome，`--host-resolver-rules=MAP newdomain.test 127.0.0.1` 用全新域名访问页面）：DOM 内 `aierasite.com` 出现 0 次；33 个站内链接全部落在当前域名下；canonical / og:url = `http://newdomain.test:9458/wordpress/plugins/aiera-openrepo/`；og:image / Twitter image = 当前域名下的 `assets/img/overview.webp`；运行时 JSON-LD 的 Organization、WebSite `@id`/`url` = `http://newdomain.test:9458/#organization`、`http://newdomain.test:9458/`，SoftwareApplication 的 author/publisher 指向同一 `@id`，面包屑三级全为当前域名；FAQ 4 条；无控制台报错。整页回归（test14）`ISSUES []`、各视口无横向溢出、减弱动效正常。源码静态扫描 `index.html`、`js/app.js`、`css/styles.css`、`plugin.json` 均无 `aierasite.com`，也无其他写死的自有域名。

### 第十二轮增补验证（SEO 重写：搜索词与点击率，2027-01-01）

- **title（47 字）**：`WordPress 开源项目插件：粘个 GitHub 地址，自动生成项目文章-OpenRepo`，主词前置，后接站长一眼能懂的动作与结果，品牌后缀；同步写入 `<title>`、`og:title`、`twitter:title`、`js/app.js` 的 `pageTitle`。
- **description（113 字）**：`WordPress 站长做开源项目库：贴 GitHub、GitLab、Gitee 等 5 个平台仓库地址，自动抓简介、Star、语言、README、配图，AI 写好摘要和 SEO 存草稿；自带目录模板、24 套配色和定时刷新。` 同步到 `meta description`、`og:description`、`twitter:description`、静态 JSON-LD `SoftwareApplication.description` 与运行时 `pageDesc`、`WebPage.description`。
- **keywords（120 字，8 项，全部英文逗号分隔）**：`WordPress 开源项目插件,WordPress 采集 GitHub 项目,GitHub 项目自动生成文章,开源项目导航站,WordPress 自动写摘要 SEO,Gitee 项目采集,WordPress 开源软件目录,OpenRepo`（头部词 + 长尾词：采集/自动生成文章/导航站/自动写摘要/软件目录）。
- **结构化数据**：静态与运行时 `SoftwareApplication` 新增 `keywords`（运行时从 `meta[name="keywords"]` 读取，改关键词只需改一处）；`og:image:alt` 同步为「OpenRepo by AI Era Site：WordPress 开源项目插件，粘个 GitHub 地址自动抓资料生成项目文章。」
- **实测**（headless Chrome 1440，`verify-seo.mjs`）：标题 / 描述 / 关键词长度 47 / 113 / 120，og、twitter、JSON-LD（WebPage、SoftwareApplication）与页面 title/description/keywords 完全一致，8 项关键词 7 个英文逗号、0 个全角逗号，JSON-LD 6 类节点齐全且仅 1 个 ld+json 脚本，页面仅 1 个 H1，无旧文案残留，无横向溢出，无控制台报错。
- 本轮只改 SEO 文案与结构化数据，未改动页面可见 UI/排版，未重拍封面（封面内文字未变化）。