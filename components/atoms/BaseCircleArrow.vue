<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 36 })
</script>

<template>
  <span class="circle" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
  </span>
</template>

<style scoped>
.circle {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--color-primary);
}

path {
  fill: none;
  stroke: #fff;
  stroke-width: 1.6;
}
</style>
