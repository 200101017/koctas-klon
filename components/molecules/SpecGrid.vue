<script setup lang="ts">
import type { ProductSpec } from '~/types/catalog'

defineProps<{ specs: ProductSpec[] }>()
</script>

<template>
  <dl class="specs">
    <div v-for="spec in specs" :key="spec.label">
      <dt>{{ spec.label }}</dt>
      <dd>{{ spec.value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.specs {
  display: grid;
  align-content: start;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 8px;
  margin: 0;
}

.specs > div {
  padding: 10px;
  border-radius: 3px;
  background: var(--color-surface-strong);
  font-size: 13px;
}

dt {
  font-weight: 700;
}

dd {
  margin: 4px 0 0;
}
</style>
