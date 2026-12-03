import fs from 'node:fs'
import path from 'node:path'

const POSTS_DIR = path.resolve(process.cwd(), 'posts')

/** 极简 frontmatter 解析：支持 key: value 与 key: [a, b] */
function parseFrontmatter(raw) {
  raw = raw.replace(/^\uFEFF/, '')
  const m = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*\r?\n?/.exec(raw)
  if (!m) return { data: {}, body: raw }
  const data = {}
  for (const line of m[1].split(/\r?\n/)) {
    const hit = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line.trim())
    if (!hit) continue
    const key = hit[1]
    let value = hit[2].trim()
    if (/^\[.*\]$/.test(value)) {
      data[key] = value
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean)
    } else {
      data[key] = value.replace(/^['"]|['"]$/g, '')
    }
  }
  return { data, body: raw.slice(m[0].length) }
}

/** 把 markdown 压成纯文本，用来生成摘要 */
function plainText(md) {
  return md
    .replace(/^---[\s\S]*?---/, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, ' ')
    .replace(/[*_`>|~#]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function normalizeDate(value, fallback) {
  const text = String(value || '').trim()
  const m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(text)
  if (m) {
    return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`
  }
  const d = fallback || new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function estimateMinutes(text) {
  const cjk = (text.match(/[\u4e00-\u9fa5]/g) || []).length
  const words = (text.match(/[A-Za-z0-9_]+/g) || []).length
  return Math.max(1, Math.round((cjk + words * 1.8) / 400))
}

function readPosts() {
  if (!fs.existsSync(POSTS_DIR)) return []
  const posts = []
  for (const file of fs.readdirSync(POSTS_DIR)) {
    if (!file.endsWith('.md')) continue
    if (file === 'index.md') continue
    const full = path.join(POSTS_DIR, file)
    const raw = fs.readFileSync(full, 'utf8')
    const stat = fs.statSync(full)
    const { data, body } = parseFrontmatter(raw)
    const text = plainText(body)
    const firstHeading = (body.match(/^\s{0,3}#\s+(.+)$/m) || [])[1]
    const slug = file.replace(/\.md$/, '')
    posts.push({
      slug,
      url: `/posts/${encodeURI(slug)}.html`,
      title: (data.title || firstHeading || slug).trim(),
      date: normalizeDate(data.date, stat.mtime),
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
      summary: (data.summary || data.description || text.slice(0, 150)).trim(),
      minutes: estimateMinutes(text),
      words: (text.match(/[\u4e00-\u9fa5]/g) || []).length + (text.match(/[A-Za-z0-9_]+/g) || []).length
    })
  }
  posts.sort((a, b) => (a.date === b.date ? b.slug.localeCompare(a.slug) : b.date.localeCompare(a.date)))
  return posts
}

export default {
  watch: ['posts/*.md'],
  load() {
    return { posts: readPosts() }
  }
}
