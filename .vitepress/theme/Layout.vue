<script setup>
import { computed } from 'vue'
import { Content, useData } from 'vitepress'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import BlogAside from './components/BlogAside.vue'
import PostOutline from './components/PostOutline.vue'
import PostNav from './components/PostNav.vue'
import { currentPost, formatDate, usePosts } from './composables/posts.js'

const { frontmatter, theme, page, site } = useData()
const posts = usePosts()

const relative = computed(() => page.value.relativePath || '')
const isArticle = computed(
  () => relative.value.startsWith('posts/') && relative.value !== 'posts/index.md'
)
const isHome = computed(() => frontmatter.value.home === true || relative.value === 'index.md')
const isNotFound = computed(() => page.value.isNotFound)

const article = computed(() => currentPost(posts, relative.value))
const title = computed(() => frontmatter.value.title || article.value?.title || site.value.title)
const date = computed(() => article.value?.date || frontmatter.value.date || '')
const tags = computed(() => frontmatter.value.tags || article.value?.tags || [])
const minutes = computed(() => article.value?.minutes || 1)
</script>

<template>
  <div class="site-shell">
    <SiteHeader />

    <main class="site-main">
      <div class="container">
        <section v-if="isHome" class="blog-hero">
          <h1 class="blog-hero__title">
            {{ theme.author }}<span class="blog-hero__tilde">的</span>博客
          </h1>
          <p class="blog-hero__bio">{{ theme.bio }}</p>
          <p class="blog-hero__motto">{{ theme.motto }}</p>
        </section>

        <div v-if="isNotFound" class="layout-grid layout-grid--single">
          <div class="column-main">
            <div class="empty-state">
              <p class="empty-state__code">404</p>
              <p>没有找到这个页面。可能是文章还没写，或者链接打错了。</p>
              <p><a href="/">回到首页</a></p>
            </div>
          </div>
        </div>

        <div v-else class="layout-grid">
          <div class="column-main">
            <article v-if="isArticle" class="article">
              <h1 class="article__title">{{ title }}</h1>
              <div class="article__meta">
                <span class="article__meta-item">📅 {{ formatDate(date) }}</span>
                <span class="article__meta-item">⏱ 约 {{ minutes }} 分钟</span>
                <span v-for="tag in tags" :key="tag" class="article__meta-item">
                  <a class="chip" :href="`/posts/?tag=${encodeURIComponent(tag)}`">{{ tag }}</a>
                </span>
              </div>

              <Content class="article-body" />

              <div v-if="tags.length" class="article__tags">
                <span class="article__tags-label">标签：</span>
                <a v-for="tag in tags" :key="tag" class="chip" :href="`/posts/?tag=${encodeURIComponent(tag)}`">
                  {{ tag }}
                </a>
              </div>

              <PostNav />
            </article>

            <div v-else class="page">
              <Content :class="frontmatter.listing ? 'page-body' : 'article-body'" />
            </div>
          </div>

          <aside class="column-aside">
            <PostOutline v-if="isArticle" />
            <BlogAside />
          </aside>
        </div>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
