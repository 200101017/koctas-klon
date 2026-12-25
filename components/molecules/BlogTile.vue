<script setup lang="ts">
import type { BlogSummary } from '~/types/catalog'

defineProps<{ post: BlogSummary }>()
</script>

<template>
  <NuxtLink class="tile" :to="`/blog/${post.slug}`">
    <BaseImage :image="post.image" :alt="post.title" />
    <span class="tile__category">{{ post.category }}</span>
    <span class="tile__text">
      <b>{{ post.title }}</b>
      <small><BaseIcon name="calendar" :size="12" /> {{ formatDate(post.date) }}</small>
      <small><BaseIcon name="clock" :size="12" /> {{ post.readingMinutes }} dakika uzunluğunda</small>
    </span>
  </NuxtLink>
</template>

<style scoped>
.tile {
  position: relative;
  display: block;
  height: 285px;
  overflow: hidden;
  border-radius: 14px;
  color: #fff;
}

.tile__category {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 12px;
  border-radius: 14px;
  background: #fff;
  color: var(--color-text-strong);
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
}

.tile__text {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 6px;
  padding: 18px;
  background: linear-gradient(transparent 35%, rgb(0 0 0 / 82%));
}

.tile__category {
  z-index: 1;
}

b {
  font-size: 17px;
  line-height: 1.3;
}

small {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
}
</style>
