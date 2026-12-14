# 我的小屋

个人博客源码。线上地址：**https://y15beta.github.io/**

2019 年开的仓库，2026 年底才真正动工。手写 Jekyll，不用主题、不引构建工具，推上去 GitHub Pages 自动编译。

## 技术栈

- **Jekyll 3.9**（GitHub Pages 内置版本），legacy 构建，无需 Actions / Gemfile
- 布局、样式、组件全部手写，没有 `node_modules`
- 交互特效零依赖：粒子、飘雪、错峰浮现、像素猫光标全部是原生 JS + Canvas

## 目录

```
_config.yml          站点配置、动效开关
_layouts/            default / sidebar / home / post / page / timeline
_includes/           head / header / footer / sidebar / widgets
_data/
  timeline.yml       时间线数据（改这个就能加记录）
  stats.yml          首页统计与旧文年份分布
_posts/              文章，文件名 = YYYY-MM-DD-英文短名.md
assets/
  css/style.css      全站样式
  bg/                背景图库（6 张无缝图案，刷新随机）
index.html           首页
timeline.html        时间线 /timeline/
archive.html         全部博文 /archive/
about.md             关于 /about/
404.html
```

## 本地预览

需要 Ruby 3.x：

```bash
gem install jekyll
jekyll serve      # http://127.0.0.1:4000
```

## 写一篇新文章

在 `_posts/` 新建 `YYYY-MM-DD-slug.md`：

```markdown
---
title: 标题
date: 2026-12-20 21:00:00 +0800
tags: [随笔, 前端]
description: 一句话摘要，会出现在搜索结果和首页卡片里
---

第一段作为首页摘要。想手动截断，在这里插 <!--more-->。
```

⚠️ `date` 如果比当前时间晚，Jekyll 默认当作定时发布而**不显示**。

## 动效开关

`_config.yml`：

```yaml
widgets:
  click_pop: true     # 点击飘字
  particles: true     # 马卡龙粒子
  live2d: true        # Live2D 看板娘
ui:
  reveal: true        # 进场错峰浮现
  snow: true          # 背景飘雪
  cursor: true        # 像素猫光标
  bg_random: true     # 背景随机（?bg=waves 可固定某张）
```

## 素材与版权

- 看板娘使用 Live2D Inc. 的示例模型 **shizuku**，依据 Live2D 免费素材许可条款用于个人非商业展示；加载模型的页面页脚已附著作权声明。
- 背景图案、像素猫光标、粒子与飘雪效果均为本项目自绘 / 自写。
- 文章内容版权归作者所有，转载请先联系并注明出处，不得用于商业用途。

## 关于时间线

`/timeline/` 里的 2019–2025 记录来自博客园旧文（[cnblogs.com/Y15BeTa](https://www.cnblogs.com/Y15BeTa/)），按年份挑选代表性篇目，点击可展开摘要并跳转原文。

## 授权

这个仓库分两部分授权：

| 范围 | 授权 |
|---|---|
| 代码：`_layouts/`、`_includes/`、`assets/`、`_config.yml` | [MIT](./LICENSE) —— 随便用、改、商用，保留版权声明即可 |
| 内容：`_posts/`、`about.md`、`_data/timeline.yml`、页面文案 | **保留所有权利**，转载请联系作者并注明出处，不得商业使用 |
| 第三方素材：Live2D 示例模型 `shizuku` | 归 Live2D Inc.，按[免费素材许可](https://www.live2d.com/eula/live2d-free-material-license-agreement_cn.html)使用 |

简单说：**代码欢迎参考，文章请不要搬走商用。**
