<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import { neighbours, usePosts } from '../composables/posts.js'

const { page } = useData()
const posts = usePosts()
const links = computed(() => neighbours(posts, page.value.relativePath))
</script>

<template>
  <nav v-if="links.newer || links.older" class="post-nav">
    <a v-if="links.newer" class="post-nav__item post-nav__item--prev" :href="links.newer.url">
      <span class="post-nav__label">← 上一篇</span>
      <span class="post-nav__title">{{ links.newer.title }}</span>
    </a>

    <a v-if="links.older" class="post-nav__item post-nav__item--next" :href="links.older.url">
      <span class="post-nav__label">下一篇 →</span>
      <span class="post-nav__title">{{ links.older.title }}</span>
    </a>
  </nav>

  <p class="article__back">
    <a href="/posts/">← 返回归档</a>
  </p>
</template>
