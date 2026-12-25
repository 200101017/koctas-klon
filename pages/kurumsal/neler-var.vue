<script setup lang="ts">
const { getCategories } = useCatalog()
const { data: categories, error } = await useAsyncData('categories', getCategories)

const title = 'Koçtaş\'ta Neler Var?'
const description = 'Mobilyadan banyoya, bahçeden el aletlerine tüm kategoriler.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <InfoPage :title="title">
    <EmptyState v-if="error" icon="⚠️" title="Kategoriler yüklenemedi" text="Lütfen biraz sonra tekrar deneyin." />
    <ul v-else>
      <li v-for="category in categories" :key="category.slug">
        <NuxtLink :to="`/kategori/${category.slug}`"><span aria-hidden="true">{{ category.icon }}</span>{{ category.name }}</NuxtLink>
      </li>
    </ul>
  </InfoPage>
</template>

<style scoped>
ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 16px;
}

a {
  display: grid;
  justify-items: center;
  gap: 10px;
  height: 100%;
  padding: 20px 12px;
  background: var(--color-surface);
  text-align: center;
}

span {
  font-size: 36px;
  line-height: 1.2;
}
</style>
