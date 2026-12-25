<script setup lang="ts">
import type { BlogSummary } from '~/types/catalog'

const props = defineProps<{ posts: BlogSummary[] }>()
const index = ref(0)
const post = computed(() => props.posts[index.value])

const move = (step: 1 | -1) => {
  index.value = (index.value + step + props.posts.length) % props.posts.length
}
</script>

<template>
  <section v-if="post" class="carousel" aria-label="Öne çıkan yazılar">
    <BaseImage :key="post.slug" :image="post.image" :alt="post.title" priority />
    <div class="carousel__text">
      <span class="carousel__category">{{ post.category }}</span>
      <h2>{{ post.title }}</h2>
      <p><BaseIcon name="calendar" :size="16" /> {{ formatDate(post.date) }} <BaseIcon name="clock" :size="16" /> {{ post.readingMinutes }} dakika uzunluğunda</p>
      <NuxtLink :to="`/blog/${post.slug}`">Okumaya Devam Et <BaseIcon name="arrow-right" :size="16" /></NuxtLink>
    </div>
    <button class="carousel__arrow" type="button" aria-label="Önceki yazı" @click="move(-1)"><BaseIcon name="chevron-left" :size="18" /></button>
    <button class="carousel__arrow carousel__arrow--right" type="button" aria-label="Sonraki yazı" @click="move(1)"><BaseIcon name="chevron-right" :size="18" /></button>
    <div class="carousel__dots">
      <button v-for="(item, i) in posts" :key="item.slug" type="button" :class="{ active: i === index }" :aria-label="item.title" @click="index = i" />
    </div>
  </section>
</template>

<style scoped>
.carousel {
  position: relative;
  height: 500px;
  overflow: hidden;
  border-radius: 18px;
  box-shadow: 0 14px 30px rgb(0 0 0 / 15%);
  color: #fff;
}

.carousel__text {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  gap: 14px;
  padding: 0 80px 64px;
  background: linear-gradient(transparent 30%, rgb(0 0 0 / 80%));
}

.carousel__category {
  padding: 6px 14px;
  border-radius: 14px;
  background: var(--color-primary);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
}

h2 {
  font-size: 40px;
  line-height: 1.15;
}

p,
a {
  display: flex;
  align-items: center;
  gap: 8px;
}

a {
  padding: 13px 24px;
  border-radius: 24px;
  background: var(--color-primary);
  font-weight: 700;
}

.carousel__arrow {
  position: absolute;
  top: calc(50% - 24px);
  left: 20px;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #fff;
  color: var(--color-text);
}

.carousel__arrow--right {
  right: 20px;
  left: auto;
}

.carousel__dots {
  position: absolute;
  bottom: 24px;
  left: 50%;
  display: flex;
  gap: 8px;
  transform: translateX(-50%);
}

.carousel__dots button {
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background: rgb(255 255 255 / 55%);
}

.carousel__dots .active {
  width: 28px;
  background: #fff;
}

@media (max-width: 767px) {
  .carousel {
    height: 380px;
  }

  .carousel__text {
    padding: 0 20px 56px;
  }

  .carousel__arrow {
    top: 90px;
  }

  h2 {
    font-size: 24px;
  }
}
</style>
