<script setup lang="ts">
import { pagesOf } from '~/config/corporate'
import type { CorporatePage } from '~/types/content'

// Bölümün alt sayfalarına giden kutucuklar; simge adı bir fotoğrafsa fotoğraf gösterilir
const props = defineProps<{ group: CorporatePage['group']; filled?: boolean; columns?: number }>()
const pages = computed(() => pagesOf(props.group))
</script>

<template>
  <ul class="tiles" :style="{ '--columns': columns ?? 4 }">
    <li v-for="page in pages" :key="page.slug">
      <NuxtLink :to="`/kurumsal/${page.slug}`">
        <span :class="{ filled }">
          <BaseImage v-if="page.icon && findImage(page.icon)" :image="{ name: page.icon, icon: '', background: 'none' }" :alt="page.title" />
          <BaseIcon v-else :name="page.icon ?? 'home'" :size="42" />
        </span>
        {{ page.title }}
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.tiles {
  display: grid;
  grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
  gap: 20px;
}

a {
  display: block;
  font-size: 13px;
  text-align: center;
}

a > span {
  display: grid;
  place-items: center;
  height: 76px;
  margin-bottom: 10px;
  overflow: hidden;
  background: var(--color-surface);
  color: var(--color-primary);
}

a > .filled {
  background: var(--color-primary);
  color: #fff;
}

@media (max-width: 767px) {
  .tiles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
