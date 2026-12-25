<script setup lang="ts">
defineProps<{ label: string; invalid?: boolean }>()
const value = defineModel<string>({ required: true })
</script>

<template>
  <textarea v-model="value" rows="5" :aria-label="label" :aria-invalid="invalid" />
</template>

<style scoped>
textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid var(--color-border);
  border-radius: 3px;
  color: inherit;
  font: inherit;
  resize: vertical;
}

textarea[aria-invalid='true'] {
  border-color: var(--color-error);
}
</style>
