<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ product: Product }>()
const emit = defineEmits<{ open: [id: string] }>()
</script>

<template>
  <button class="clip" type="button" :aria-label="`${product.name} ürününü incele`" @click="emit('open', product.id)">
    <BaseImage :image="product.image" alt="" />
    <span class="clip__shade">
      <svg class="clip__expand" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 1H1v5M1 1l5 5M10 1h5v5M15 1l-5 5M6 15H1v-5M1 15l5-5M10 15h5v-5M15 15l-5-5" /></svg>
      <svg class="clip__play" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" /><path d="m20 17 11 7-11 7z" /></svg>
      <b>{{ product.name }}</b>
      <span class="clip__thumb"><BaseImage :image="product.image" alt="" /></span>
    </span>
  </button>
</template>

<style scoped>
.clip {
  position: relative;
  width: 182px;
  height: 323px;
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 3px 8px rgb(0 0 0 / 15%);
}

.clip__shade {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  gap: 10px;
  padding: 20px;
  background: linear-gradient(rgb(0 0 0 / 10%) 50%, rgb(0 0 0 / 75%));
  color: #fff;
  text-align: left;
}

.clip b {
  font-size: 14px;
  font-weight: 500;
}

.clip__expand {
  position: absolute;
  top: 12px;
  right: 10px;
  width: 15px;
  fill: none;
  stroke: #fff;
}

.clip__play {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 47px;
  translate: -50% -50%;
  fill: #fff;
}

.clip__play circle {
  fill: rgb(120 100 90 / 45%);
  stroke: #fff;
}

.clip:hover .clip__play circle {
  fill: var(--color-primary);
}

.clip__thumb {
  width: 32px;
  height: 32px;
  overflow: hidden;
  border-radius: 3px;
}
</style>
