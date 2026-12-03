---
title: 第一篇：这个博客是怎么用的
date: 2026-12-03
tags: ['随笔', '写作']
summary: 博客已经搭好了，这里简单说说它是怎么组织的，以及以后怎么把新文章发上来。
---

博客已经搭好了。这篇当作模板，顺便把样式里的各种元素都摆一遍，以后写文章直接照着改就行。

## 文章放在哪里

所有文章都是 `posts/` 目录下的一个 Markdown 文件。文件名会成为网址，所以建议用英文或拼音，别带空格。中文名也能用，只是链接会被转义得比较长。

文件开头那段 `---` 中间的内容叫 frontmatter，用来告诉博客这篇是什么：

```yaml
---
title: 文章标题
date: 2026-12-03
tags: ['电子取证', 'CTF']
summary: 列表页显示的摘要，不写就自动截取正文前 150 字。
---
```

## 发新文章的完整流程

```bash
# 1. 新建文章（会自动生成带 frontmatter 的文件）
npm run new -- "智警杯复现思路"

# 2. 本地预览，边写边看
npm run docs:dev

# 3. 写完了，推上去，GitHub Actions 会自动构建发布
git add .
git commit -m "post: 智警杯复现思路"
git push
```

推上去之后一两分钟，打开 <https://zidurile.github.io> 就能看到新文章。

## 常用语法速查

### 代码块

```python
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a
```

### 表格

| 工具 | 用途 | 备注 |
| --- | --- | --- |
| 火眼 | PC / 镜像取证 | 支持 E01 |
| 雷电 | 手机 App 分析 | 支持多开 |
| CyberChef | 编码转换 | 在线即可 |

### 提示块

::: tip 小技巧
在 `posts/` 里新建的 `.md` 文件会自动出现在首页和归档页，不需要手动登记。
:::

::: warning 注意
图片放在 `public/` 目录下，引用时写 `/图片名.png`，不要写绝对路径。
:::

### 引用

> 写下来的东西才算真正学过。

## 想改外观

配色在 `.vitepress/theme/styles/custom.css` 顶部的 `:root` 变量里，改几个颜色值就能换风格；博客标题、简介、GitHub 地址在 `.vitepress/config.mjs` 的 `themeConfig` 里。
