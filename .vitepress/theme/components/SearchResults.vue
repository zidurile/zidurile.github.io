<script setup>
import { computed, onMounted, ref } from 'vue'
import { formatDate, usePosts } from '../composables/posts.js'

const posts = usePosts()
const keyword = ref('')

onMounted(() => {
  const q = new URLSearchParams(window.location.search).get('q') || ''
  keyword.value = q
})

const results = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  if (!kw) return []
  return posts.filter((post) => {
    const haystack = `${post.title} ${post.summary} ${(post.tags || []).join(' ')} ${post.slug}`.toLowerCase()
    return kw.split(/\s+/).every((word) => haystack.includes(word))
  })
})
</script>

<template>
  <section class="search-page">
    <div class="section-head">
      <h1 class="section-head__title">搜索</h1>
    </div>

    <input
      v-model="keyword"
      class="archive__input archive__input--lg"
      type="search"
      placeholder="输入关键词，例如：取证 / CTF / 内网"
      autofocus
    />

    <p v-if="keyword && !results.length" class="empty-state">没有找到包含「{{ keyword }}」的文章。</p>
    <p v-else-if="keyword" class="search-page__count">找到 {{ results.length }} 篇文章</p>

    <ul v-if="results.length" class="archive__list">
      <li v-for="post in results" :key="post.slug" class="archive__item">
        <a class="archive__link" :href="post.url">
          <span class="archive__date">{{ formatDate(post.date, 'short') }}</span>
          <span class="archive__title">{{ post.title }}</span>
          <span class="archive__tags">
            <span v-for="tag in post.tags" :key="tag" class="chip chip--sm">{{ tag }}</span>
          </span>
        </a>
      </li>
    </ul>
  </section>
</template>
