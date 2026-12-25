<script setup lang="ts">
defineProps<{ label: string; type?: string; placeholder?: string; invalid?: boolean }>()
const value = defineModel<string>({ required: true })
</script>

<template>
  <input v-model="value" class="input" :type="type ?? 'text'" :aria-label="label" :placeholder="placeholder" :aria-invalid="invalid">
</template>

<style scoped>
.input {
  width: 100%;
  min-width: 0;
  height: 40px;
  padding: 0 10px;
  border: 1px solid var(--color-border);
  border-radius: 3px;
  background: #fff;
}
.input:disabled {
  background: var(--color-surface-strong);
  color: var(--color-muted);
}

.input[aria-invalid='true'] {
  border-color: var(--color-error);
}
</style>
