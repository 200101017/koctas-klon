<script setup lang="ts">
const props = defineProps<{ value: number }>()
const width = computed(() => `${(props.value / 5) * 100}%`)
</script>

<template>
  <span class="rating" role="img" :aria-label="`5 üzerinden ${value} puan`">
    ★★★★★<span class="rating__fill" :style="{ width }">★★★★★</span>
  </span>
</template>

<style scoped>
.rating {
  position: relative;
  display: inline-block;
  color: #d9d9d9;
  font-size: 14px;
  letter-spacing: 1px;
  line-height: 1;
  white-space: nowrap;
}

.rating__fill {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  color: var(--color-star);
}
</style>
