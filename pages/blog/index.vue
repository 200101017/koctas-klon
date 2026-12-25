<script setup lang="ts">
const { getBlog } = useCatalog()
const { data: posts, error } = await useAsyncData('blog', getBlog)

const title = 'Yaşayan Evler Blog'
const description = 'Dekorasyon, tamirat ve ev düzeni için kolay uygulanan fikirler.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const category = ref('')
const categories = computed(() => [...new Set(posts.value?.map((post) => post.category))])
const visible = computed(() => posts.value?.filter((post) => !category.value || post.category === category.value) ?? [])
</script>

<template>
  <div class="container blog">
    <AppBreadcrumb :items="[{ label: title }]" />
    <h1>{{ title }}</h1>
    <p>{{ description }}</p>
    <EmptyState v-if="error" icon="⚠️" title="Yazılar yüklenemedi" text="Lütfen biraz sonra tekrar deneyin." />
    <template v-else>
      <div class="tabs">
        <button type="button" :aria-pressed="!category" @click="category = ''">Tümü</button>
        <button v-for="name in categories" :key="name" type="button" :aria-pressed="category === name" @click="category = name">{{ name }}</button>
      </div>
      <div class="grid"><BlogCard v-for="post in visible" :key="post.slug" :post="post" /></div>
    </template>
  </div>
</template>

<style scoped>
.blog {
  padding-bottom: 56px;
}

h1 {
  margin-bottom: 6px;
  font-size: 30px;
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-block: 24px;
}

.tabs button {
  padding: 9px 18px;
  border: 1px solid var(--color-primary);
  border-radius: 20px;
  color: var(--color-primary);
}

.tabs [aria-pressed='true'] {
  background: var(--color-primary);
  color: #fff;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}
</style>
