<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const items = ref([])
const activeId = ref('')
let observer = null

onMounted(() => {
  const root = document.querySelector('.article-body')
  if (!root) return
  const headings = [...root.querySelectorAll('h2, h3')].filter((h) => h.id)
  items.value = headings.map((h) => ({
    id: h.id,
    text: h.textContent.replace(/^#\s*/, '').trim(),
    level: Number(h.tagName.slice(1))
  }))
  if (!items.value.length) return

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) activeId.value = visible[0].target.id
    },
    { rootMargin: '-72px 0px -70% 0px', threshold: [0, 1] }
  )
  headings.forEach((h) => observer.observe(h))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <nav v-if="items.length" class="card outline">
    <div class="card__head">目录</div>
    <div class="card__body">
      <ul class="outline__list">
        <li
          v-for="item in items"
          :key="item.id"
          :class="['outline__item', `outline__item--h${item.level}`, { 'is-active': activeId === item.id }]"
        >
          <a :href="`#${item.id}`">{{ item.text }}</a>
        </li>
      </ul>
    </div>
  </nav>
</template>
