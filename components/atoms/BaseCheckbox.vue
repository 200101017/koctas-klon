<script setup lang="ts">
defineProps<{ label: string; count?: number }>()
const isChecked = defineModel<boolean>({ required: true })
</script>

<template>
  <label class="checkbox">
    <input v-model="isChecked" type="checkbox">
    <span>{{ label }}</span>
    <small v-if="count !== undefined">({{ count }})</small>
  </label>
</template>

<style scoped>
.checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-block: 5px;
  cursor: pointer;
}

input {
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--color-primary);
}

small {
  color: var(--color-muted);
}
</style>
