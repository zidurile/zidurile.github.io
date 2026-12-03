#!/usr/bin/env node
// 新建一篇博客文章：npm run new -- "文章标题"
import fs from 'node:fs'
import path from 'node:path'

const title = process.argv.slice(2).join(' ').trim()
if (!title) {
  console.error('用法: npm run new -- "文章标题"')
  console.error('例如: npm run new -- "智警杯复现思路"')
  process.exit(1)
}

const now = new Date()
const pad = (n) => String(n).padStart(2, '0')
const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`

// 文件名：保留中文，去掉 Windows / 网址里不安全的字符
const slug = title
  .replace(/[\\/:*?"<>|]/g, '')
  .replace(/\s+/g, '-')
  .slice(0, 60)

const dir = path.resolve(process.cwd(), 'posts')
fs.mkdirSync(dir, { recursive: true })
const file = path.join(dir, `${slug}.md`)
if (fs.existsSync(file)) {
  console.error(`文件已存在: ${file}`)
  process.exit(1)
}

const template = `---
title: ${title}
date: ${date}
tags: []
summary:
---

# ${title}

正文从这里开始。
`

fs.writeFileSync(file, template, 'utf8')
console.log(`已创建: posts/${slug}.md`)
console.log(`本地预览: npm run docs:dev`)
