<script setup lang="ts">
import type { ImageSource } from '~/types/catalog'

// priority: sayfa açılınca ilk görünen büyük görsel; diğerleri ekrana yaklaşınca yüklenir
const props = defineProps<{ image: ImageSource; alt: string; priority?: boolean }>()
const src = computed(() => findImage(props.image.name))
</script>

<template>
  <span class="image" :style="{ background: image.background }">
    <img v-if="src" :src="src" :alt="alt" :loading="priority ? 'eager' : 'lazy'" :fetchpriority="priority ? 'high' : undefined">
    <span v-else class="image__icon" role="img" :aria-label="alt">{{ image.icon }}</span>
  </span>
</template>

<style scoped>
.image {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  container-type: size;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image__icon {
  font-size: 50cqmin;
  line-height: 1;
}
</style>
