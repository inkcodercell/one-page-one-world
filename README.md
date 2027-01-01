# 一页一世界 · One Page, One World

> 57 个单文件网页作品，五座星域，一张可以走进去的星图。

《一页一世界》是加菲（鱼鱼搞AI）的开源网页博物馆：把和 AI 一起做过的单文件网页作品集中展出，也把“每天做一页”的练习留成一条看得见的时间线。

这个项目本身也是作品的一部分：**零框架、零依赖、无后端**，使用原生 HTML、CSS 和 JavaScript，所有页面都能离线打开。

**在线参观：** [https://inkcodercell.github.io/one-page-one-world/](https://inkcodercell.github.io/one-page-one-world/)  
**GitHub 仓库：** [https://github.com/inkcodercell/one-page-one-world](https://github.com/inkcodercell/one-page-one-world)

![一页一世界首页预览](docs/screenshots/01-hero.jpg)

## 特色

- **五座星域**：按气质把 57 个世界分成日更星轨、游戏星域、光影星云、烟火街区、旧日群岛
- **传送门预览**：点击任意世界，在页内 `iframe` 直接运行原作品，不用跳转
- **全屏试玩**：预览区可一键全屏，也可以在新窗口打开或下载 HTML
- **探索进度**：打开过的世界会记在本机浏览器的 `localStorage` 中，刷新后仍然保留
- **搜索与筛选**：支持按标题、简介、技术标签、创作工具搜索，按星域筛选，按日期 / 体量 / 标题排序
- **十六天星轨**：从 2026-12-17 到 2027-01-01，连续 16 天、17 个每日一页，沿时间线横向浏览
- **离线可用**：不请求任何外部 CDN、字体或接口，断网也能完整浏览

![作品传送门预览](docs/screenshots/02-room.jpg)

## 快速开始

**在线预览：** 直接打开 [https://inkcodercell.github.io/one-page-one-world/](https://inkcodercell.github.io/one-page-one-world/)，电脑和手机都能访问。

**本地离线：** 直接双击 `index.html`，推荐使用最新版 Microsoft Edge 或 Chromium 系浏览器。

不需要：

- `npm install`
- 本地服务器
- 构建工具
- 网络连接

> 若浏览器对 `file://` 内嵌预览有限制，请在作品详情里点击“新窗口”打开，或使用任意静态文件服务器预览整个目录。

## 目录结构

```text
一页一世界/
├── index.html              # 唯一入口，CSS / JS / 作品数据全部内联
├── assets/
│   └── covers/             # 57 张真实首屏封面（960×600）
├── worlds/
│   ├── daily/              # 每日一页（17）
│   ├── games/              # 网页游戏（10）
│   ├── visuals/            # 独立视觉（4）
│   ├── street/             # 商业页面与实验视觉（9，含 AETHER）
│   └── origins/            # 往期作品（16）及依赖资源
├── data/
│   └── worlds.json         # 作品清单的可读镜像（页面内嵌同一份数据）
├── docs/
│   └── screenshots/        # README 预览图
├── .github/ISSUE_TEMPLATE/ # Issue 模板
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## 数据口径

- 共 **57** 个世界：日更星轨 17、游戏星域 10、光影星云 5、烟火街区 9、旧日群岛 16
- 每日一页覆盖 2026-12-17 至 2027-01-01，连续 16 天；其中 12 月 19 日额外保留《星夜圣诞树》，所以共 17 个
- 源码体量约 **11.6 MB**，由 57 个作品 HTML 的实际字节数相加得出
- 所有封面均由本机 Microsoft Edge 无头模式实际渲染截取，不是示意图
- 技术标签来自对原作品源码的静态扫描，不等同于熟练度评价

## 新增一个世界

目前页面不依赖构建工具，数据直接内联在 `index.html` 底部 `<script id="worldData" type="application/json">` 中。

1. 把单文件 HTML 放进 `worlds/` 对应星域目录
2. 把封面图放进 `assets/covers/`
3. 在 `data/worlds.json` 和 `index.html` 的 `worldData` 中各加一条记录（字段保持一致）：
   `id`、`galaxy`、`title`、`date`、`cover`、`path`、`bytes`、`maker`、`tech`、`desc`、`design`、`featured`、`hero`、`no`

## 后续计划

- [x] 推送到 GitHub 并开启 GitHub Pages
- [ ] 把新完成的每日一页继续加入星轨
- [ ] 增加“按创作工具 / 技术栈”的二级筛选
- [ ] 增加世界详情页的可分享链接（hash 路由）

## 作者

加菲 / 鱼鱼搞AI · 普通大学生，用 AI 做网页、写开源、记录踩坑。

- GitHub：[@inkcodercell](https://github.com/inkcodercell)

## 开源协议

[MIT](LICENSE) © 2027 加菲 / 鱼鱼搞AI
