<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Yükleniyor' })
</script>

<template>
  <span class="spinner" role="status" :aria-label="label" />
</template>

<style scoped>
.spinner {
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}
</style>
