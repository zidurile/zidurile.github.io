<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'

const { theme } = useData()
const year = new Date().getFullYear()
const since = computed(() => theme.value.footer?.since || year)
const range = computed(() => (since.value === year ? `${year}` : `${since.value}-${year}`))
const icp = computed(() => theme.value.footer?.icp || '')
</script>

<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <p class="site-footer__line">
        <a href="/">{{ theme.author }}</a>
        <span class="site-footer__sep">·</span>
        <a href="/posts/">归档</a>
        <span class="site-footer__sep">·</span>
        <a :href="theme.github" target="_blank" rel="noreferrer">GitHub</a>
        <span class="site-footer__sep">·</span>
        <a href="/search.html">搜索</a>
      </p>
      <p class="site-footer__copy">© {{ range }} {{ theme.author }} · 用 Markdown 写作，基于 VitePress 构建</p>
      <p v-if="icp" class="site-footer__icp">
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer">{{ icp }}</a>
      </p>
    </div>
  </footer>
</template>
