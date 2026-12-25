<script setup lang="ts">
defineProps<{ label: string; options: { value: string; label: string }[] }>()
const value = defineModel<string>({ required: true })
</script>

<template>
  <select v-model="value" class="select" :aria-label="label">
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
</template>

<style scoped>
.select {
  height: 40px;
  padding: 0 10px;
  border: 1px solid var(--color-border);
  border-radius: 3px;
  background: #fff;
  color: inherit;
  font: inherit;
}
</style>
