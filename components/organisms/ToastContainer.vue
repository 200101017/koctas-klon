<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="toasts" role="status" aria-live="polite">
    <p v-for="toast in ui.toasts" :key="toast.id">{{ toast.message }}</p>
  </div>
</template>

<style scoped>
.toasts {
  position: fixed;
  z-index: 60;
  top: 84px;
  right: 16px;
  display: grid;
  gap: 8px;
}

p {
  padding: 14px 20px;
  border-left: 4px solid var(--color-success);
  border-radius: 4px;
  background: #fff;
  box-shadow: 0 4px 16px rgb(0 0 0 / 20%);
  font-weight: 500;
}
</style>
