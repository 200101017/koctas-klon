<script setup lang="ts">
import type { ImageSource } from '~/types/catalog'

const props = defineProps<{ images: ImageSource[]; alt: string; badge?: string }>()
const isZoomed = ref(false)
const activeIndex = ref(0)

// Ek fotoğrafı olmayan sıralarda ana görselin farklı bir görünümü kullanılır
const views = ['', 'close-up', 'framed']
const slides = computed(() =>
  props.images.map((image, index) => {
    if (findImage(image.name)) return { image, view: '' }
    const main = props.images[0]
    const source = main && findImage(main.name) ? main : image
    return { image: { ...source, background: image.background }, view: views[index] ?? '' }
  }),
)
const activeSlide = computed(() => slides.value[activeIndex.value])

function show(index: number) {
  const count = slides.value.length
  activeIndex.value = (index + count) % count
  isZoomed.value = false
}
</script>

<template>
  <div>
    <div class="gallery">
      <BaseBadge v-if="badge" class="gallery__badge" :label="badge" />
      <button type="button" :aria-label="isZoomed ? 'Görseli küçült' : 'Görseli büyüt'" :aria-pressed="isZoomed" @click="isZoomed = !isZoomed">
        <span class="gallery__image" :class="{ 'gallery__image--zoomed': isZoomed }"><span v-if="activeSlide" class="view" :class="activeSlide.view" :style="{ background: activeSlide.image.background }"><BaseImage :image="activeSlide.image" :alt="alt" priority /></span></span>
        <span class="gallery__zoom"><BaseIcon name="search" :size="18" /></span>
      </button>
      <template v-if="slides.length > 1">
        <button type="button" class="gallery__arrow gallery__arrow--prev" aria-label="Önceki görsel" @click="show(activeIndex - 1)"><BaseIcon name="chevron-left" :size="16" /></button>
        <button type="button" class="gallery__arrow gallery__arrow--next" aria-label="Sonraki görsel" @click="show(activeIndex + 1)"><BaseIcon name="chevron-right" :size="16" /></button>
      </template>
    </div>
    <div v-if="slides.length > 1" class="thumbs">
      <button v-for="(slide, index) in slides" :key="index" type="button" :class="{ active: index === activeIndex }" :aria-label="`${index + 1}. görseli göster`" :aria-current="index === activeIndex" @click="show(index)">
        <span class="view" :class="slide.view" :style="{ background: slide.image.background }"><BaseImage :image="slide.image" alt="" /></span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.gallery {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.gallery__badge {
  position: absolute;
  z-index: 1;
  top: 12px;
  left: 12px;
}

.gallery > button:not(.gallery__arrow),
.gallery__image {
  display: block;
  width: 100%;
  height: 100%;
}

.gallery__image {
  transition: transform 0.2s;
}

.gallery__image--zoomed {
  transform: scale(1.7);
}

.gallery__zoom {
  position: absolute;
  bottom: 12px;
  left: 12px;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: #fff;
}
.view {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.close-up > * {
  transform: scale(1.6);
}

.framed {
  padding: 14%;
}

.gallery__arrow {
  position: absolute;
  top: calc(50% - 18px);
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: #fff;
}

.gallery__arrow--prev {
  left: 10px;
}

.gallery__arrow--next {
  right: 10px;
}

.thumbs {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.thumbs button {
  width: 72px;
  height: 72px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.thumbs .active {
  border-color: var(--color-primary);
}
</style>
