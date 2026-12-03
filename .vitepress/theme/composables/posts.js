import { data } from '../data/posts.data.mjs'

export function usePosts() {
  return data.posts || []
}

export function postsByDate(posts) {
  const groups = []
  for (const post of posts) {
    const [y, m, d] = post.date.split('-')
    const label = `${Number(y)}年${Number(m)}月${Number(d)}日`
    const last = groups[groups.length - 1]
    if (last && last.label === label) {
      last.posts.push(post)
    } else {
      groups.push({ label, key: post.date, posts: [post] })
    }
  }
  return groups
}

export function postsByYear(posts) {
  const map = new Map()
  for (const post of posts) {
    const year = post.date.slice(0, 4)
    if (!map.has(year)) map.set(year, [])
    map.get(year).push(post)
  }
  return [...map.entries()].map(([year, items]) => ({ year, posts: items }))
}

export function allTags(posts) {
  const map = new Map()
  for (const post of posts) {
    for (const tag of post.tags || []) map.set(tag, (map.get(tag) || 0) + 1)
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

export function slugFromRelative(relativePath) {
  const rel = String(relativePath || '')
  if (!rel.startsWith('posts/') || rel === 'posts/index.md') return ''
  return rel.slice('posts/'.length).replace(/\.md$/, '')
}

export function currentPost(posts, relativePath) {
  const slug = slugFromRelative(relativePath)
  if (!slug) return null
  return posts.find((post) => post.slug === slug) || null
}

export function neighbours(posts, relativePath) {
  const slug = slugFromRelative(relativePath)
  const index = posts.findIndex((post) => post.slug === slug)
  return {
    newer: index > 0 ? posts[index - 1] : null,
    older: index >= 0 && index < posts.length - 1 ? posts[index + 1] : null
  }
}

export function formatDate(date, style = 'long') {
  const pad = (n) => String(n).padStart(2, '0')
  let text
  if (date instanceof Date) {
    text = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
  } else {
    text = String(date || '')
    const matched = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(text)
    if (matched) text = `${matched[1]}-${pad(matched[2])}-${pad(matched[3])}`
  }
  const [y, m, d] = text.split('-')
  if (!y || !m || !d) return text
  if (style === 'short') return `${Number(m)}-${Number(d)}`
  if (style === 'compact') return `${y}-${m}-${d}`
  return `${y}年${Number(m)}月${Number(d)}日`
}
