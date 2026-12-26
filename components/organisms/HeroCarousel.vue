<script setup lang="ts">
import type { BannerGroup } from '~/types/catalog'

const props = defineProps<{ groups: BannerGroup[] }>()

const groupIndex = ref(0)
const index = ref(0)
const isPaused = ref(false)
const isMotionReduced = ref(false)

const banners = computed(() => props.groups[groupIndex.value]?.banners ?? [])
const current = computed(() => banners.value[index.value])
const currentPhoto = computed(() => current.value && findImage(current.value.image.name))

function selectGroup(next: number) {
  groupIndex.value = next
  index.value = 0
}

function move(step: 1 | -1) {
  const count = banners.value.length
  if (count) index.value = (index.value + step + count) % count
}

let timer: ReturnType<typeof setInterval> | undefined
function startTimer() {
  clearInterval(timer)
  timer = setInterval(() => {
    if (!isPaused.value && !isMotionReduced.value) move(1)
  }, 5000)
}
onMounted(() => {
  // Hareketi azaltmayı seçen kullanıcıda slaytlar kendiliğinden değişmez
  isMotionReduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  startTimer()
})
// Slayt elle seçilince 5 saniye baştan başlar.
watch([index, groupIndex], startTimer, { flush: 'post' })
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section
    class="hero"
    aria-label="Kampanya slaytları"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
    @focusin="isPaused = true"
    @focusout="isPaused = false"
  >
    <HeroPattern />
    <div class="container hero__content">
      <div class="hero__tabs">
        <button
          v-for="(group, i) in groups"
          :key="group.id"
          type="button"
          :class="{ active: i === groupIndex }"
          :aria-pressed="i === groupIndex"
          @click="selectGroup(i)"
        >
          {{ group.label }}
        </button>
      </div>

      <NuxtLink v-if="current" class="slide" :to="current.to">
        <span class="slide__text">
          <span>{{ current.title }}<strong>{{ current.highlight }}</strong></span>
          <span class="slide__button">{{ current.buttonText }}</span>
          <BaseCircleArrow class="slide__arrow" :size="48" />
        </span>
        <span class="slide__art" :style="{ background: current.image.background }">
          <span class="slide__count">{{ index + 1 }} / {{ banners.length }}</span>
          <img v-if="currentPhoto" class="slide__photo" :src="currentPhoto" alt="" fetchpriority="high">
          <span v-else class="slide__icon" aria-hidden="true">{{ current.image.icon }}</span>
          <span class="slide__copy"><b>{{ current.artTitle }}</b><span>{{ current.artSubtitle }}</span></span>
        </span>
      </NuxtLink>

      <div class="thumbs">
        <button class="thumbs__arrow" type="button" aria-label="Önceki slayt" @click="move(-1)"><BaseIcon name="arrow-left" :size="16" /></button>
        <button
          v-for="(banner, i) in banners"
          :key="banner.id"
          type="button"
          class="thumbs__item"
          :class="{ active: i === index }"
          :style="{ background: banner.image.background }"
          :aria-label="banner.artTitle"
          @click="index = i"
        >
          {{ banner.artTitle }}
        </button>
        <button class="thumbs__arrow" type="button" aria-label="Sonraki slayt" @click="move(1)"><BaseIcon name="arrow-right" :size="16" /></button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-block: 20px;
  background: linear-gradient(100deg, #fdeee8, #ece8f8 55%, #f8e6ee);
}

.hero__content {
  position: relative;
}

.hero__tabs {
  display: flex;
  justify-content: safe center;
  gap: 10px;
  margin-bottom: 20px;
  overflow-x: auto;
  scrollbar-width: none;
}

.hero__tabs button {
  flex: none;
  height: 40px;
  padding-inline: 15px;
  border-radius: 4px;
  background: var(--color-primary);
  color: #fff;
  font-weight: 500;
}

.hero__tabs .active {
  background: #fff;
  color: var(--color-primary);
}

.slide {
  display: grid;
  grid-template-columns: 3fr 5fr;
  height: 386px;
  overflow: hidden;
  border-radius: 6px;
  background: #fff;
}

.slide__text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  padding: 48px;
  color: #000;
  font-size: 24px;
}

.slide__text strong {
  display: block;
  margin-top: 6px;
  font-size: 34px;
  line-height: 1.2;
}

.slide__button {
  padding: 16px 40px;
  border-radius: 4px;
  background: var(--color-primary);
  color: #fff;
  font-size: 16px;
  font-weight: 500;
}

.slide__arrow,
.slide__count {
  display: none;
}

.slide__art {
  position: relative;
  display: grid;
  grid-template-columns: 52% 1fr;
  gap: 8px;
  min-width: 0;
  padding: 8px;
  color: #fff;
}

.slide__photo {
  width: 100%;
  height: 370px;
  border-radius: 6px;
  object-fit: cover;
}

.slide__copy {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin: 8px;
  padding: 16px;
  border: 1px solid rgb(255 255 255 / 55%);
  border-radius: 6px;
  text-align: center;
}

.slide__copy > span {
  padding: 6px 16px;
  border: 1px solid #fff;
  border-radius: 20px;
  font-size: 15px;
}

.slide__copy b {
  font-family: Impact, 'Arial Narrow', Roboto, sans-serif;
  font-size: 50px;
  font-weight: 400;
  line-height: 1.08;
  text-shadow: 0 3px 0 rgb(0 0 0 / 25%);
}

.slide__icon {
  align-self: center;
  font-size: 150px;
  line-height: 1;
  text-align: center;
}

.thumbs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  margin-top: 26px;
}

.thumbs__arrow {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
}

.thumbs__item {
  width: 70px;
  height: 50px;
  padding: 3px;
  overflow: hidden;
  border-radius: 6px;
  color: #fff;
  font-family: Impact, 'Arial Narrow', Roboto, sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.1;
}

.thumbs__item.active {
  outline: 2px solid var(--color-primary);
  outline-offset: 1px;
}

@media (max-width: 1023px) {
  .slide__text {
    padding: 32px 24px;
    font-size: 20px;
  }

  .slide__text strong {
    font-size: 26px;
  }

  .slide__button {
    padding: 14px 20px;
    font-size: 14px;
  }

  .slide__copy b {
    font-size: 32px;
  }

  .slide__icon {
    font-size: 90px;
  }

  .thumbs {
    gap: 8px;
  }

  .thumbs__item {
    width: 60px;
    font-size: 10px;
  }
}

@media (max-width: 767px) {
  .hero__tabs {
    justify-content: flex-start;
  }

  .slide {
    display: flex;
    flex-direction: column-reverse;
    height: auto;
  }

  .slide__art {
    height: 180px;
  }

  .slide__photo {
    height: 164px;
  }

  .slide__count {
    position: absolute;
    z-index: 1;
    top: 8px;
    left: 8px;
    display: block;
    padding: 2px 12px;
    border-radius: 12px;
    background: rgb(255 255 255 / 80%);
    color: var(--color-text);
  }

  .slide__copy {
    gap: 8px;
    margin: 0;
    padding: 8px;
  }

  .slide__copy > span {
    padding: 3px 8px;
    font-size: 11px;
  }

  .slide__copy b {
    font-size: 24px;
  }

  .slide__icon {
    font-size: 70px;
  }

  .slide__text {
    flex-direction: row;
    align-items: center;
    padding: 20px;
    font-size: 16px;
  }

  .slide__text strong {
    font-size: 18px;
  }

  .slide__button,
  .thumbs {
    display: none;
  }

  .slide__arrow {
    display: inline-flex;
  }
}
</style>
