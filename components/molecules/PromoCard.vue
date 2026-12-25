<script setup lang="ts">
import type { Promo } from '~/types/catalog'

defineProps<{ promo: Promo }>()
</script>

<template>
  <NuxtLink class="promo" :to="promo.to">
    <span class="promo__head">
      <b>{{ promo.title }}</b>
      <BaseCircleArrow />
    </span>
    <span class="promo__art">
      <BaseImage :image="promo.image" :alt="promo.artTitle" />
      <span class="promo__title">{{ promo.artTitle }}</span>
    </span>
  </NuxtLink>
</template>

<style scoped>
.promo {
  display: block;
  padding: 5px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
}

.promo__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 84px;
  padding: 0 10px 16px;
  font-size: 16px;
  line-height: 1.25;
}

.promo__art {
  position: relative;
  display: block;
  aspect-ratio: 1;
}

.promo__title {
  position: absolute;
  inset: 0 0 auto;
  padding: 24px 40px 40px 20px;
  background: linear-gradient(rgb(0 0 0 / 55%), transparent);
  color: #fff;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
  text-shadow: 0 2px 6px rgb(0 0 0 / 50%);
}

@media (max-width: 767px) {
  .promo__head {
    font-size: 14px;
  }

  .promo__title {
    padding: 12px 12px 28px;
    font-size: 16px;
  }
}
</style>
