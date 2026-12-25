<script setup lang="ts">
import { corporateMenu } from '~/config/corporate'
import type { InfoSection } from '~/types/content'

// Bilgilendirme sayfalarının ortak görünümü: solda kurumsal menü, sağda beyaz kutu
defineProps<{ title: string; intro?: string; sections?: InfoSection[] }>()
const route = useRoute()

const menu = computed(() =>
  corporateMenu.map((item) => ({
    ...item,
    isOpen: route.path === item.to || Boolean(item.children?.some((child) => child.to === route.path)),
  })),
)
</script>

<template>
  <div class="background">
    <div class="container info">
      <nav class="info__nav" aria-label="Kurumsal menü">
        <NuxtLink class="info__title" to="/kurumsal">KURUMSAL</NuxtLink>
        <template v-for="item in menu" :key="item.to">
          <NuxtLink :to="item.to">{{ item.label }} <BaseIcon name="chevron-right" :size="13" /></NuxtLink>
          <template v-if="item.isOpen">
            <NuxtLink v-for="child in item.children" :key="child.to" class="info__child" :to="child.to">{{ child.label }} <BaseIcon name="chevron-right" :size="13" /></NuxtLink>
          </template>
        </template>
      </nav>
      <article>
        <h1>{{ title }}</h1>
        <p v-if="intro" class="info__intro">{{ intro }}</p>
        <section v-for="section in sections" :key="section.title">
          <h2>{{ section.title }}</h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
          <ul v-if="section.items">
            <li v-for="item in section.items" :key="item">{{ item }}</li>
          </ul>
        </section>
        <slot />
      </article>
    </div>
  </div>
</template>

<style scoped>
.background {
  padding-block: 28px 56px;
  background: var(--color-surface);
}

.info {
  display: grid;
  grid-template-columns: 350px minmax(0, 1fr);
  align-items: start;
  gap: 48px;
}

.info__nav {
  background: #fff;
}

.info__nav a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
  border-top: 1px solid #f1f1f1;
  color: var(--color-text-strong);
  font-weight: 500;
}

.info__nav svg {
  display: none;
}

.info__nav .info__title {
  padding-block: 18px;
  border-top: 0;
  font-size: 18px;
  font-weight: 400;
}

.info__nav .info__child {
  padding-left: 30px;
}

.info__nav .router-link-exact-active:not(.info__title) {
  padding-left: 36px;
  color: #3b76e0;
}

.router-link-exact-active svg {
  display: block;
}

article {
  display: grid;
  gap: 24px;
  min-height: 330px;
  padding: 20px 16px 32px;
  align-content: start;
  background: #fff;
  font-size: 15px;
  line-height: 1.6;
}

h1 {
  font-size: 22px;
}

h2 {
  margin-bottom: 8px;
  font-size: 18px;
}

section p + p {
  margin-top: 10px;
}

ul {
  margin-top: 8px;
  padding-left: 20px;
  list-style: disc;
}

@media (max-width: 1023px) {
  .info {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .info__nav {
    display: flex;
    overflow-x: auto;
  }

  .info__nav a,
  .info__nav .info__child,
  .info__nav .router-link-exact-active:not(.info__title) {
    flex: none;
    padding: 14px 16px;
    border-top: 0;
  }

  .info__nav svg,
  .info__title {
    display: none;
  }
}
</style>
