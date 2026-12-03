<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import { allTags, formatDate, postsByYear, usePosts } from '../composables/posts.js'

const { theme } = useData()
const posts = usePosts()

const tags = computed(() => allTags(posts).slice(0, 18))
const years = computed(() => postsByYear(posts).map((group) => ({
  year: group.year,
  count: group.posts.length
})))
const latest = computed(() => posts.slice(0, 6))
const total = computed(() => posts.length)
</script>

<template>
  <div class="aside-stack">
    <section class="card card--profile">
      <div class="card__head">公告</div>
      <div class="card__body">
        <div class="profile">
          <div class="profile__avatar">{{ theme.avatarText || 'Z' }}</div>
          <div class="profile__meta">
            <p class="profile__name">{{ theme.author }}</p>
            <p class="profile__bio">{{ theme.bio }}</p>
          </div>
        </div>
        <p class="profile__motto">{{ theme.motto }}</p>
        <p class="profile__stats">
          已有 <strong>{{ total }}</strong> 篇文章
        </p>
      </div>
    </section>

    <section v-if="latest.length" class="card">
      <div class="card__head">最新随笔</div>
      <ul class="card__list">
        <li v-for="post in latest" :key="post.slug">
          <a :href="post.url">{{ post.title }}</a>
          <span class="card__list-date">{{ formatDate(post.date, 'short') }}</span>
        </li>
      </ul>
    </section>

    <section v-if="tags.length" class="card">
      <div class="card__head">我的标签</div>
      <div class="card__body">
        <div class="tag-cloud">
          <a
            v-for="tag in tags"
            :key="tag.name"
            class="tag-cloud__item"
            :href="`/posts/?tag=${encodeURIComponent(tag.name)}`"
          >{{ tag.name }}<span class="tag-cloud__count">{{ tag.count }}</span></a>
        </div>
      </div>
    </section>

    <section v-if="years.length" class="card">
      <div class="card__head">随笔档案</div>
      <ul class="card__list card__list--archive">
        <li v-for="item in years" :key="item.year">
          <a :href="`/posts/?year=${item.year}`">{{ item.year }}年</a>
          <span class="card__list-date">{{ item.count }} 篇</span>
        </li>
      </ul>
    </section>

    <section v-if="theme.friends && theme.friends.length" class="card">
      <div class="card__head">友链</div>
      <div class="card__body">
        <ul class="friend-links">
          <li v-for="friend in theme.friends" :key="friend.link">
            <a :href="friend.link" target="_blank" rel="noreferrer">{{ friend.text }}</a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
