<script setup lang="ts">
import type { BlogPost } from '~/types/catalog'

defineProps<{ posts: BlogPost[] }>()
</script>

<template>
  <section class="container blog">
    <SectionHeader title="Yaşayan Evler Blog" to="/blog" />
    <div class="blog__grid"><BlogCard v-for="post in posts" :key="post.slug" :post="post" /></div>
  </section>
</template>

<style scoped>
.blog {
  margin-block: 48px;
}

.blog__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

@media (max-width: 767px) {
  .blog__grid {
    grid-template-columns: 1fr;
  }
}
</style>
