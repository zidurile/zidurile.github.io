<script setup>
import { computed, ref, watch } from 'vue'
import { usePosts, allTags, formatDate } from '../composables/posts.js'

const posts = usePosts()
const activeTag = ref('')
const activeYear = ref('')
const keyword = ref('')

function readQuery() {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  activeTag.value = params.get('tag') || ''
  activeYear.value = params.get('year') || ''
}

readQuery()
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', readQuery)
}

const tags = computed(() => allTags(posts))
const years = computed(() => [...new Set(posts.map((p) => p.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a)))

watch([activeTag, activeYear, keyword], () => {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams()
  if (activeTag.value) params.set('tag', activeTag.value)
  if (activeYear.value) params.set('year', activeYear.value)
  const qs = params.toString()
  history.replaceState(null, '', qs ? `/posts/?${qs}` : '/posts/')
})

const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return posts.filter((post) => {
    if (activeTag.value && !(post.tags || []).includes(activeTag.value)) return false
    if (activeYear.value && !post.date.startsWith(activeYear.value)) return false
    if (kw) {
      const haystack = `${post.title} ${post.summary} ${(post.tags || []).join(' ')}`.toLowerCase()
      if (!haystack.includes(kw)) return false
    }
    return true
  })
})

const grouped = computed(() => {
  const map = new Map()
  for (const post of filtered.value) {
    const year = post.date.slice(0, 4)
    if (!map.has(year)) map.set(year, [])
    map.get(year).push(post)
  }
  return [...map.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([year, items]) => ({ year, posts: items }))
})

function reset() {
  activeTag.value = ''
  activeYear.value = ''
  keyword.value = ''
}
</script>

<template>
  <section class="archive">
    <div class="section-head">
      <h1 class="section-head__title">文章归档</h1>
      <span class="section-head__count">{{ filtered.length }} / {{ posts.length }} 篇</span>
    </div>

    <div class="archive__toolbar">
      <input v-model="keyword" class="archive__input" type="search" placeholder="在标题、摘要、标签中筛选…" />
      <button v-if="activeTag || activeYear || keyword" class="archive__reset" type="button" @click="reset">
        清除筛选
      </button>
    </div>

    <div class="archive__filters">
      <div class="archive__filter-row">
        <span class="archive__filter-label">标签</span>
        <a
          v-for="tag in tags"
          :key="tag.name"
          class="chip chip--filter"
          :class="{ 'is-active': activeTag === tag.name }"
          href="#"
          @click.prevent="activeTag = activeTag === tag.name ? '' : tag.name"
        >{{ tag.name }} {{ tag.count }}</a>
      </div>
      <div class="archive__filter-row">
        <span class="archive__filter-label">年份</span>
        <a
          v-for="year in years"
          :key="year"
          class="chip chip--filter"
          :class="{ 'is-active': activeYear === year }"
          href="#"
          @click.prevent="activeYear = activeYear === year ? '' : year"
        >{{ year }}</a>
      </div>
    </div>

    <div v-for="group in grouped" :key="group.year" class="archive__year">
      <h2 class="archive__year-title">{{ group.year }}<span>（{{ group.posts.length }} 篇）</span></h2>
      <ul class="archive__list">
        <li v-for="post in group.posts" :key="post.slug" class="archive__item">
          <a class="archive__link" :href="post.url">
            <span class="archive__date">{{ formatDate(post.date, 'short') }}</span>
            <span class="archive__title">{{ post.title }}</span>
            <span class="archive__tags">
              <span v-for="tag in post.tags" :key="tag" class="chip chip--sm">{{ tag }}</span>
            </span>
          </a>
        </li>
      </ul>
    </div>

    <p v-if="!filtered.length" class="empty-state">没有符合条件的文章。</p>
  </section>
</template>
