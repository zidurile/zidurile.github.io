<script setup>
import { computed } from 'vue'
import { formatDate, postsByDate, usePosts } from '../composables/posts.js'

const posts = usePosts()
const groups = computed(() => postsByDate(posts).slice(0, 12))
</script>

<template>
  <section class="post-list">
    <div class="section-head">
      <h2 class="section-head__title">最新随笔</h2>
      <a class="section-head__more" href="/posts/">查看全部 {{ posts.length }} 篇 →</a>
    </div>

    <div v-for="group in groups" :key="group.key" class="date-group">
      <div class="date-group__label"><span>{{ group.label }}</span></div>

      <article v-for="post in group.posts" :key="post.slug" class="post">
        <h3 class="post__title">
          <a :href="post.url">{{ post.title }}</a>
        </h3>
        <p class="post__summary">{{ post.summary }}</p>
        <div class="post__meta">
          <span class="post__meta-item">posted @ {{ formatDate(post.date) }} {{ '·' }} {{ post.minutes }} 分钟</span>
          <a class="post__readmore" :href="post.url">阅读全文 →</a>
          <span class="post__tags">
            <a
              v-for="tag in post.tags"
              :key="tag"
              class="chip chip--sm"
              :href="`/posts/?tag=${encodeURIComponent(tag)}`"
            >{{ tag }}</a>
          </span>
        </div>
      </article>
    </div>

    <p v-if="!posts.length" class="empty-state">
      还没有文章。在 <code>posts/</code> 目录里新建一个 <code>.md</code> 文件就会出现在这里。
    </p>
  </section>
</template>
