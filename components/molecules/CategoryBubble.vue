<script setup lang="ts">
import type { PopularCategory } from '~/types/catalog'

const props = defineProps<{ category: PopularCategory }>()
const photo = computed(() => findImage(props.category.image.name))
</script>

<template>
  <NuxtLink class="bubble" :to="`/kategori/${category.slug}`">
    <span class="bubble__box">
      <img v-if="photo" :src="photo" alt="" loading="lazy">
      <span v-else class="bubble__circle">{{ category.image.icon }}</span>
    </span>
    <b>{{ category.name }}</b>
  </NuxtLink>
</template>

<style scoped>
.bubble {
  width: 136px;
  text-align: center;
}

.bubble__box {
  display: grid;
  place-items: center;
  height: 104px;
  margin-bottom: 12px;
  background: #fff;
}

img {
  width: 100%;
  height: 104px;
  object-fit: contain;
}

.bubble__circle {
  display: grid;
  place-items: center;
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: #fbe8dc;
  font-size: 44px;
}
</style>
