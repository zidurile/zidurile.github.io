# zidurile 的博客

用 [VitePress](https://vitepress.dev) 搭的静态博客，风格参考博客园那样的「白色底 + 正文 + 右侧栏」阅读版式：

- 首页：按日期分组的随笔列表（标题 / 摘要 / 标签 / 阅读时长）
- 归档页：按年份分组，支持按标签、年份筛选，也能按关键字过滤
- 文章页：右侧自动生成目录、底部有上下篇导航，代码块深色高亮
- 搜索页：纯前端搜索标题、摘要、标签

线上地址：<https://zidurile.github.io>

---

## 一、写一篇新文章（最常用）

### 方式 A：用命令新建（推荐）

```bash
npm run new -- "智警杯 2026 复现思路"
```

会在 `posts/` 下生成 `智警杯-2026-复现思路.md`，frontmatter 已经填好，直接写正文即可。

### 方式 B：手动新建

在 `posts/` 目录里新建一个 `.md` 文件（**放在别的目录不会进列表**），开头写：

```yaml
---
title: 文章标题
date: 2026-12-03
tags: ['电子取证', 'CTF']
summary: 列表页显示的摘要，不写会自动截取正文前 150 字。
---
```

然后照常写 Markdown 正文就行。

> 正文里**不要再写一级标题** `# 标题`，文章标题会自动用 frontmatter 里的 `title` 渲染，写了会重复。
> 二级标题 `##` 会自动进入右侧目录。

> 文件名会变成网址：`posts/abc.md` → `/posts/abc.html`。建议用英文/拼音；中文也可以，只是链接会被编码得比较长。

### 图片怎么放

1. 把图片丢到 `public/` 目录，比如 `public/wireshark.png`
2. 正文里写 `![说明](/wireshark.png)`

如果一篇文章图很多，也可以在 `posts/` 下建一个同名文件夹，用相对路径引用。

## 二、本地预览

```bash
npm install      # 第一次才需要
npm run docs:dev # 打开 http://localhost:5173
```

写文章时保持这个窗口开着，保存文件浏览器会自动刷新。

## 三、发布上线（"怎么上传作品"）

发布 = 把改动推到 GitHub，GitHub Actions 会自动构建并发布到 GitHub Pages。

```bash
git add .
git commit -m "post: 智警杯 2026 复现思路"
git push
```

推完之后：

1. 打开仓库 <https://github.com/zidurile/zidurile.github.io> 的 **Actions** 标签页
2. 会看到一个 `Deploy VitePress to GitHub Pages` 的任务在跑，绿勾表示成功
3. 等 1~2 分钟，刷新 <https://zidurile.github.io> 就能看到新文章

**如果 Actions 红了**：点进去看 `Build` 那一步的日志，最常见的原因是 Markdown 里链接写错了，或者 frontmatter 的 `date` 格式不是 `YYYY-MM-DD`。

## 四、改个人信息

`.vitepress/config.mjs` 里的 `themeConfig`：

| 字段 | 作用 |
| --- | --- |
| `author` | 博客标题、右侧栏、页脚显示的名字 |
| `bio` / `motto` | 副标题和签名 |
| `avatarText` | 头像方块里的字 |
| `github` | 页脚和社交链接 |
| `nav` | 顶部导航 |
| `friends` | 友链 |

配色、字号在 `.vitepress/theme/styles/custom.css` 顶部的 `:root` 变量里改。

## 五、目录结构

```
.
├─ posts/                  ← 文章都放这里（index.md 是归档页，别删）
├─ public/                 ← 图片等静态资源
├─ scripts/new-post.mjs    ← npm run new 的实现
├─ index.md                ← 首页
├─ about.md                ← 关于页
├─ search.md               ← 搜索页
└─ .vitepress/
   ├─ config.mjs           ← 站点配置（标题、导航、作者信息）
   └─ theme/
      ├─ Layout.vue        ← 页面骨架
      ├─ components/       ← 列表、归档、侧边栏、目录等组件
      ├─ composables/      ← 读取文章列表、分组、标签统计
      ├─ data/             ← 构建时扫描 posts/ 目录
      └─ styles/custom.css ← 全部样式
```
