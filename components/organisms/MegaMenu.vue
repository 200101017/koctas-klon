<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()
// Menü açılana kadar görünmez; tarayıcıda yüklenince statik sayfaların build'i API'ye bağlı kalmaz
useAsyncData('categories', catalog.loadCategories, { server: false, lazy: true })

const activeSlug = ref('mobilya')
const active = computed(() => catalog.findCategory(activeSlug.value))
</script>

<template>
  <div v-show="ui.isMegaMenuOpen" class="mega">
    <div class="container mega__inner">
      <ul class="mega__list">
        <li v-for="category in catalog.categories" :key="category.slug">
          <NuxtLink
            :to="`/kategori/${category.slug}`"
            :class="{ active: category.slug === activeSlug }"
            @mouseenter="activeSlug = category.slug"
            @focus="activeSlug = category.slug"
          >
            {{ category.icon }} {{ category.name }} <BaseIcon name="chevron-right" :size="14" />
          </NuxtLink>
        </li>
      </ul>
      <div v-if="active">
        <h3>{{ active.name }}</h3>
        <ul class="mega__children">
          <li v-for="child in active.children" :key="child.slug">
            <NuxtLink :to="`/kategori/${child.slug}`">{{ child.name }}</NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mega {
  position: absolute;
  z-index: 20;
  top: 100%;
  right: 0;
  left: 0;
  border-top: 1px solid var(--color-border);
  background: #fff;
  box-shadow: 0 8px 20px rgb(0 0 0 / 12%);
}

.mega__inner {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 32px;
  padding-block: 16px 24px;
}

.mega__list {
  border-right: 1px solid var(--color-border);
}

.mega__list a {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  font-weight: 500;
}

.mega__list .icon {
  margin-left: auto;
}

.active {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

h3 {
  margin-block: 8px 16px;
  font-size: 18px;
}

.mega__children {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.mega__children a:hover {
  color: var(--color-primary);
}
</style>
