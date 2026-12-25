<script setup lang="ts">
defineProps<{ label: string }>()
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <button class="tag" type="button" :aria-label="`${label} filtresini kaldır`" @click="emit('remove')">
    {{ label }} <span aria-hidden="true">×</span>
  </button>
</template>

<style scoped>
.tag {
  padding: 5px 12px;
  border: 1px solid var(--color-primary);
  border-radius: 16px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 13px;
}
</style>
