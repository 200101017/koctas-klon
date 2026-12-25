<script setup lang="ts">
import type { ImageSource } from '~/types/catalog'
import type { Feature } from '~/types/content'

// Tanıtım sayfalarının ortak görünümü: kapak, özellikler, adımlar ve sayfaya özel bölüm
defineProps<{ title: string; headline: string; text: string; image: ImageSource; features: Feature[]; steps?: string[] }>()
</script>

<template>
  <div class="container landing">
    <AppBreadcrumb :items="[{ label: title }]" />
    <div class="cover">
      <div>
        <h1>{{ title }}</h1>
        <strong>{{ headline }}</strong>
        <p>{{ text }}</p>
      </div>
      <span class="cover__image"><BaseImage :image="image" :alt="headline" priority /></span>
    </div>
    <ul class="features">
      <li v-for="feature in features" :key="feature.title">
        <BaseIcon :name="feature.icon" :size="36" />
        <h2>{{ feature.title }}</h2>
        <p>{{ feature.text }}</p>
      </li>
    </ul>
    <section v-if="steps">
      <h2 class="steps__title">Nasıl çalışır?</h2>
      <ol class="steps"><li v-for="(step, index) in steps" :key="step"><b>{{ index + 1 }}</b>{{ step }}</li></ol>
    </section>
    <slot />
  </div>
</template>

<style scoped>
.landing {
  display: grid;
  gap: 40px;
  padding-bottom: 56px;
}

.landing > :first-child {
  margin-bottom: -32px;
}

.cover {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 320px;
  overflow: hidden;
  border-radius: 6px;
  background: var(--color-primary);
  color: #fff;
}

.cover > div {
  display: grid;
  align-content: center;
  gap: 14px;
  padding: 40px;
}

h1 {
  font-size: 18px;
  font-weight: 500;
}

.cover strong {
  font-size: 36px;
  line-height: 1.15;
}

.cover p {
  font-size: 17px;
  line-height: 1.5;
}

.cover__image {
  position: relative;
  min-height: 220px;
}

.cover__image > * {
  position: absolute;
  inset: 0;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 20px;
}

.features li {
  padding: 28px 24px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
}

.features svg {
  color: var(--color-primary);
}

.features h2 {
  margin-block: 14px 6px;
  font-size: 18px;
}

.features p {
  line-height: 1.5;
}

.steps__title {
  margin-bottom: 16px;
  font-size: 22px;
}

.steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.steps li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px;
  border-radius: 6px;
  background: var(--color-surface);
}

.steps b {
  display: grid;
  flex: none;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
}

@media (max-width: 767px) {
  .cover {
    grid-template-columns: minmax(0, 1fr);
  }

  .cover > div {
    padding: 28px 20px;
  }

  .cover strong {
    font-size: 26px;
  }
}
</style>
