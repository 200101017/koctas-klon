<script setup lang="ts">
import type { Address } from '~/types/order'

/** selectable değilse (hesap sayfası) seçim düğmesi gösterilmez */
defineProps<{ address: Address; selected?: boolean; selectable?: boolean }>()
const emit = defineEmits<{ select: []; edit: []; remove: [] }>()
</script>

<template>
  <article class="address" :class="{ 'address--selected': selected }">
    <label v-if="selectable">
      <input type="radio" name="address" :checked="selected" @change="emit('select')">
      <b>{{ address.title }}</b>
    </label>
    <b v-else>{{ address.title }}</b>
    <p>{{ address.fullName }} · {{ address.phone }}</p>
    <p>{{ address.line }}<br>{{ address.district }} / {{ address.city }}</p>
    <div>
      <button type="button" @click="emit('edit')">Düzenle</button>
      <button type="button" @click="emit('remove')">Sil</button>
    </div>
  </article>
</template>

<style scoped>
.address {
  display: grid;
  align-content: start;
  gap: 8px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  overflow-wrap: anywhere;
}

.address--selected {
  border-color: var(--color-primary);
}

label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

input {
  width: 18px;
  height: 18px;
  accent-color: var(--color-primary);
}

div {
  display: flex;
  gap: 16px;
  color: var(--color-primary);
}
</style>
