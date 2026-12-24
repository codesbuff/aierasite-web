# AI Era Site

`https://aierasite.com/` 的静态官网仓库。当前首页为「建设中」落地页，Butler by AI Era Site 插件介绍页已先行上线，其余栏目用占位页承接，后续逐步替换。

## 当前状态

- 首页 `/`：多语言建设中落地页，提示 Butler 插件正在审核
- `/wordpress/plugins/butler/`：Butler by AI Era Site 插件介绍页（已可访问）
- 其余目录：统一占位页，避免大量 404
- `404.html`：未知路径兜底页

## 目录结构

```text
.
├── index.html                         # 多语言建设中落地页
├── 404.html                           # 未知路径兜底页
├── assets/                            # 根站样式、脚本、字体
├── wordpress/
│   └── plugins/
│       └── butler/                    # Butler 插件介绍页（index.html + assets）
├── wordpress/plugins/                 # 占位页
├── wordpress/themes/                  # 占位页
├── tools/ opensource/ docs/ about/
├── changelog/ contact/ privacy/ terms/
├── CNAME                              # GitHub Pages 自定义域名 aierasite.com
├── .nojekyll                          # 关闭 Jekyll 处理，按静态文件原样发布
├── robots.txt
└── sitemap.xml
```

## 部署

纯静态站点，无需构建。将仓库根目录交给任意静态托管即可，绑定域名 `aierasite.com`。使用 GitHub Pages 时，`CNAME` 与 `.nojekyll` 已准备好，在仓库设置里开启 Pages 即可。

## 维护约定

- 新页面直接放到对应目录，把占位页替换为正式 `index.html`。
- 站内链接统一使用相对路径，不在代码里写死域名。
- 不在仓库中存放任何 API Key、密钥或后台凭据。

## 许可

本仓库采用专有许可，保留所有权利。未经作者书面许可，禁止复制、修改、分发、商用、部署或用于 AI 训练。完整条款见 [LICENSE](LICENSE)。

单独发布的 WordPress 插件（如 Butler by AI Era Site）沿用其各自的 GPL-2.0-or-later 许可。

© 2026 AI Era Site