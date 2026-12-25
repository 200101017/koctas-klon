<script setup lang="ts">
const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)

function update() {
  const element = track.value
  if (!element) return
  atStart.value = element.scrollLeft < 4
  atEnd.value = element.scrollLeft + element.clientWidth > element.scrollWidth - 4
}

function move(direction: 1 | -1) {
  const element = track.value
  element?.scrollBy({ left: direction * element.clientWidth * 0.8, behavior: 'smooth' })
}

onMounted(update)
</script>

<template>
  <div class="slider">
    <button v-show="!atStart || !atEnd" class="slider__arrow slider__arrow--left" type="button" aria-label="Önceki" :disabled="atStart" @click="move(-1)">
      <BaseIcon name="chevron-left" :size="14" />
    </button>
    <div ref="track" class="slider__track" @scroll.passive="update"><slot /></div>
    <button v-show="!atStart || !atEnd" class="slider__arrow slider__arrow--right" type="button" aria-label="Sonraki" :disabled="atEnd" @click="move(1)">
      <BaseIcon name="chevron-right" :size="14" />
    </button>
  </div>
</template>

<style scoped>
.slider {
  position: relative;
}

.slider__track {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}

.slider__track > :slotted(*) {
  flex: none;
  scroll-snap-align: start;
}

.slider__arrow {
  position: absolute;
  z-index: 1;
  top: 50%;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid #cfcfcf;
  border-radius: 50%;
  background: #fff;
  transform: translateY(-50%);
}

.slider__arrow:disabled {
  opacity: 0.4;
  cursor: default;
}

.slider__arrow--left {
  left: -14px;
}

.slider__arrow--right {
  right: -14px;
}

@media (max-width: 767px) {
  .slider__arrow {
    display: none;
  }
}
</style>
