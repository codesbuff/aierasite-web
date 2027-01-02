# AI Era Site

`https://aierasite.com/` 的静态官网。首页和分类页都从各分类的 json 清单读取作品信息，新增作品只需要加文件夹和 json，不用改 HTML。

## 目录结构

```text
.
├── index.html                      # 首页：AI 工作台演示 + 作品展示筛选 + 「AI 时代网站观」交互装置区 + 分类统计
├── 404.html                        # 未知路径兜底页
├── assets/                         # 全站样式、脚本、字体
│   ├── css/site.css
│   ├── i18n/content.json           # 作品介绍的多语言译文（tagline / description）
│   ├── js/i18n.js                  # 7 语言字典 + 语言切换器 + 静态文案/Meta 替换
│   ├── js/ui.js                    # 顶栏、进度条、滚动显现、移动菜单
│   ├── js/catalog.js               # 读取各分类 json 清单的数据层（含多语言覆盖）
│   ├── js/home.js                  # 首页交互
│   └── js/category.js              # 分类页 / 专区页渲染
├── wordpress/
│   ├── index.html                  # WordPress 专区（插件 + 主题）
│   ├── plugins/                    # WordPress 插件分类页 + 各插件介绍页（目录结构不动）
│   │   ├── index.html              # 插件分类页（读取 plugins.json）
│   │   ├── plugins.json            # 插件文件夹清单
│   │   └── <插件>/                 # index.html + plugin.json + 资源
│   └── themes/                     # WordPress 主题分类页
│       ├── index.html
│       └── themes.json
├── tools/                          # 小工具分类页
│   ├── index.html
│   └── tools.json
├── software/                       # 网站程序与软件分类页
│   ├── index.html
│   └── software.json
├── CNAME / .nojekyll / robots.txt / sitemap.xml / LICENSE
```

## 首页结构与交互

- **首屏 AI 工作台（`#bench`）**：5 个真实任务自动轮播（写初稿、审评论、收录开源、RSS 自更新、收藏夹归档），点击任务标签进入手动模式并保留当前状态；下方蓝色跑马灯随页面滚动加速、悬停减速。
- **作品展示与筛选（`#products`）**：数据来自 `Catalog.loadAll()` 的插件清单，自动读取 `plugin.json`（名称、封面、简介、依赖关系），支持「全部 / 独立可用 / 需要主插件」弹性分段筛选与 FLIP 换位动画、卡片 3D 轻倾斜；Hero 快捷胶囊、全站作品计数、首页分类磁贴数量同步自动更新。
- **我们认为 AI 时代的网站应该是什么样子（`#vision`）**：围绕运维智能化、管理便捷化、无需复杂配置、无需到处找插件、不被垃圾评论打扰、减少重复劳动与节省时间，包含 5 组可直接上手玩的装置：
  1. **以前 vs 现在曲线对比台（`#cmp`）**：弹簧物理阻尼手柄，鼠标/触屏拖拽、点轨道、键盘方向键与「看以前 / 看现在」均可操作，曲线与裁切路径实时同步（物理弹簧机制改编自 LeiBox MIT 许可的 `image-compare`，见下文许可）。
  2. **不用研究复杂配置（`#plugCard`）**：点击或左右拖动「AI 模块」插头与网站插座吸合/拔下，5 项能力指示灯逐个点亮，手动参数列表无缝折叠收起。
  3. **不用到处去找插件（`#stackCard`）**：点击单颗能力或按钮，把散落的 10 个功能插件在 FLIP 动画下真实收纳进一套工具箱或拆开。
  4. **不被垃圾评论打扰（`#spamCard`）**：点击清理，垃圾评论沿螺旋轨迹飞入旋涡粒子画布被吸走，留下的读者评论展开 AI 拟好的回复；支持撤销、一键重演和「专注」压暗模式，快速连点防竞态。
  5. **减少重复劳动，节省时间（`#timeCard`）**：拖动每周杂活耗时滑块，实时计算 AI 接手后耗时、每周省出时间与可多写的原创文章数，同步更新平滑曲线图。
  6. **宣言扫色（`#manifesto`）**：进入视口后红线划过「复杂配置 · 找插件 · 清垃圾 · 重复劳动」（折行时也精准贴合每一行文字），「AI 处理杂事」点亮、蓝胶囊「创作」弹出；点击可重播。
- **性能与无障碍**：所有动画只作用于 `transform` / `opacity` / `clip-path` / SVG 属性；离屏时自动暂停非必要 rAF 循环；开启系统「减弱动态效果」（`prefers-reduced-motion: reduce`）时全部功能立即可用、无过渡位移。全站零 CSS 渐变、纯实色深空配色，不使用纸感/纸黄色。

## 新增作品（不用改 HTML）

### WordPress 插件

1. 新建 `wordpress/plugins/<slug>/`，放入介绍页 `index.html`、资源文件，以及 `plugin.json`：

   ```json
   {
     "id": "插件唯一 id",
     "name": "Castellan – AI Blog Butler",
     "short_name": "Castellan",
     "tagline": "一句话卖点",
     "description": "两三句介绍",
     "cover": "/wordpress/plugins/<slug>/assets/img/cover.webp",
     "link": "/wordpress/plugins/<slug>/",
     "requires": null
   }
   ```

   依赖主插件时，`requires` 写成 `{ "id": "aierasite", "name": "Castellan – AI Blog Butler", "link": "/wordpress/plugins/castellan/", "min_version": "2.2.0" }`。
   可选 `"order": 1`（数字越小越靠前）；默认独立可用的排在前面。

2. 在 `wordpress/plugins/plugins.json` 的 `plugins` 数组里加一行 `<slug>`（或执行 `node wordpress/plugins/castellan/tools/sync-plugins.mjs` 自动重写清单）。

保存后，首页、`/wordpress/plugins/` 分类页、`/wordpress/` 专区的数量都会自动更新。

### WordPress 主题 / 小工具 / 网站程序与软件

- 主题：`wordpress/themes/<slug>/theme.json`，并把 `<slug>` 加进 `wordpress/themes/themes.json` 的 `themes` 数组。
- 小工具：`tools/<slug>/tool.json`，并把 `<slug>` 加进 `tools/tools.json` 的 `tools` 数组。
- 网站程序与软件：`software/<slug>/app.json`，并把 `<slug>` 加进 `software/software.json` 的 `software` 数组。

条目 json 字段与 `plugin.json` 相同（`id`、`name`、`short_name`、`tagline`、`description`、`cover`、`link`）。`cover` 和 `link` 写站内绝对路径（以 `/` 开头）或相对条目文件夹的路径都可以。如果服务器开着目录列表，页面也会自动扫到新文件夹；清单 json 仍是主要入口。

## 多语言

站点支持 7 种语言：简体中文（默认）、繁體中文、English、日本語、한국어、Deutsch、Français。

- 切换方式：顶栏地球按钮；或在任意页面 URL 后加 `?lang=zh-TW` / `?lang=en` / `?lang=ja` / `?lang=ko` / `?lang=de` / `?lang=fr`。选择结果存在浏览器 `localStorage`（键 `aierasite-lang`），首次访问按浏览器语言自动匹配，匹配不到时用简体中文。
- 界面文案、`<title>`、meta 描述/关键词、OG 文案都在 `assets/js/i18n.js` 的字典里，新增界面文案时 7 种语言保持相同的 key。
- 作品介绍（`tagline`、`description`）的多语言译文放在 `assets/i18n/content.json`，按语言 → 分类（`plugins` / `themes` / `tools` / `software`）→ 作品 `id` 组织：

  ```json
  {
    "en": {
      "plugins": {
        "<作品 id>": { "tagline": "…", "description": "…" }
      }
    }
  }
  ```

  新增作品没有译文时自动回退显示条目 json 里的原文，不需要改插件目录或 `plugin.json`。不写某语言的 `tagline` 时该字段也回退原文。
- SEO 文案控制在 120 字以内，关键词统一用英文逗号分隔。

## 本地预览

```powershell
python -m http.server 8099 --directory D:\wwwroot\test.aierasite.com
```

浏览器打开 `http://127.0.0.1:8099/`。纯静态站点，无需构建。

## 约定

- 站内路径一律用相对路径或 `/` 开头的站内路径，不写死域名。
- 不在仓库中存放任何 API Key、密钥或后台凭据。
- `/wordpress/plugins/` 下各插件介绍页（`<插件>/` 目录）保持只读，首页只读取它们的 `plugin.json`。

## 许可

本仓库采用专有许可，保留所有权利。未经作者书面许可，禁止复制、修改、分发、商用、部署或用于 AI 训练。完整条款见 [LICENSE](LICENSE)。

单独发布的 WordPress 插件（如 Castellan – AI Blog Butler）沿用其各自的 GPL-2.0-or-later 许可。

首页对比台（`#cmp`）的弹簧拖拽物理机制改编自 LeiBox 仓库中以 MIT 许可开源的 `image-compare` 组件（原作者 Lorenzo Cabra，源自 Bencho），MIT 许可原文保留在 `assets/licenses/LeiBox-image-compare-MIT.txt`。

© 2026 AI Era Site