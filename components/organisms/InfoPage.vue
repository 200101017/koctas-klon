<script setup lang="ts">
import { infoLinks } from '~/config/navigation'
import type { InfoSection } from '~/types/content'

// Bilgilendirme sayfalarının ortak görünümü: solda sayfa listesi, sağda metin
defineProps<{ title: string; intro?: string; sections?: InfoSection[] }>()
</script>

<template>
  <div class="container">
    <AppBreadcrumb :items="[{ label: title }]" />
    <div class="info">
      <nav class="info__nav" aria-label="Bilgi sayfaları">
        <NuxtLink v-for="link in infoLinks" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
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
.info {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  align-items: start;
  gap: 32px;
  padding-bottom: 56px;
}

.info__nav {
  display: grid;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.info__nav a {
  padding: 13px 16px;
  border-bottom: 1px solid var(--color-border);
}

.info__nav a:last-child {
  border-bottom: 0;
}

.info__nav .router-link-active {
  color: var(--color-primary);
  font-weight: 700;
}

article {
  display: grid;
  gap: 24px;
  font-size: 15px;
  line-height: 1.6;
}

h1 {
  font-size: 26px;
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
    gap: 20px;
  }

  .info__nav {
    display: flex;
    overflow-x: auto;
  }

  .info__nav a {
    flex: none;
    border-bottom: 0;
  }
}
</style>
