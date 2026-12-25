<script setup lang="ts">
const props = defineProps<{ title: string; startClosed?: boolean }>()
const isOpen = ref(!props.startClosed)
</script>

<template>
  <section class="group">
    <button type="button" :aria-expanded="isOpen" @click="isOpen = !isOpen">
      {{ title }} <span aria-hidden="true">{{ isOpen ? '−' : '+' }}</span>
    </button>
    <div v-show="isOpen" class="group__body"><slot /></div>
  </section>
</template>

<style scoped>
.group {
  padding: 5px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

button {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 12px 10px;
  background: var(--color-surface-strong);
  font-weight: 700;
}

.group__body {
  max-height: 300px;
  padding: 10px;
  overflow-y: auto;
}
</style>
