<script setup lang="ts">
import type { ProductVariant } from '~/types/catalog'

defineProps<{ variants: ProductVariant[] }>()
const options = defineModel<Record<string, string>>({ required: true })
</script>

<template>
  <div class="picker">
    <fieldset v-for="variant in variants" :key="variant.name">
      <legend>{{ variant.name }}: {{ options[variant.name] }}</legend>
      <button
        v-for="option in variant.options"
        :key="option"
        type="button"
        class="option"
        :class="{ 'option--active': options[variant.name] === option }"
        :aria-pressed="options[variant.name] === option"
        @click="options = { ...options, [variant.name]: option }"
      >
        {{ option }}
      </button>
    </fieldset>
  </div>
</template>

<style scoped>
.picker {
  display: grid;
  gap: 14px;
}

fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  border: 0;
}

legend {
  margin-bottom: 8px;
  font-weight: 700;
}

.option {
  padding: 10px 16px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.option--active {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
</style>
