<script setup lang="ts">
import type { BlogPost } from '~/types/catalog'

defineProps<{ post: BlogPost }>()
</script>

<template>
  <NuxtLink class="post" :to="`/blog/${post.slug}`">
    <span class="post__art"><BaseImage :image="post.image" :alt="post.title" /></span>
    <b>{{ post.title }}</b>
    <span class="post__cta">Blog'da İncele ↗</span>
  </NuxtLink>
</template>

<style scoped>
.post {
  display: flex;
  flex-direction: column;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
}

.post__art {
  height: 218px;
  overflow: hidden;
  border-radius: 4px;
}

b {
  min-height: 50px;
  margin: 24px 8px;
  font-size: 18px;
}

.post__cta {
  margin: 0 8px 8px;
  color: var(--color-primary);
  font-weight: 500;
}
</style>
