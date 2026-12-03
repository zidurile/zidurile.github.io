<script setup>
import { computed, ref } from 'vue'
import { useData, useRoute } from 'vitepress'

const { theme } = useData()
const route = useRoute()
const keyword = ref('')

const nav = computed(() => theme.value.nav || [])

function normalize(path) {
  return String(path || '/').replace(/index\.html$/, '')
}

function isActive(link) {
  const current = normalize(route.path)
  if (link === '/') return current === '/'
  if (link === '/posts/') return current === '/posts/'
  return current === normalize(link)
}

function submit() {
  const q = keyword.value.trim()
  if (!q) return
  window.location.href = `/search.html?q=${encodeURIComponent(q)}`
}
</script>

<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="/">
        <span class="brand__mark">{{ theme.avatarText || 'Z' }}</span>
        <span class="brand__name">{{ theme.author }}</span>
        <span class="brand__dot">.</span>
        <span class="brand__suffix">blog</span>
      </a>

      <nav class="site-nav">
        <a
          v-for="item in nav"
          :key="item.link"
          :href="item.link"
          class="site-nav__link"
          :class="{ 'is-active': isActive(item.link) }"
        >{{ item.text }}</a>
      </nav>

      <form class="site-search" role="search" @submit.prevent="submit">
        <svg class="site-search__icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8" />
          <path d="M16.5 16.5 L21 21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
        <input v-model="keyword" class="site-search__input" type="search" placeholder="搜索文章…" />
      </form>
    </div>
  </header>
</template>
