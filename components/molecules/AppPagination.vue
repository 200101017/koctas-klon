<script setup lang="ts">
const props = defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ change: [page: number] }>()

/** İlk, son ve bulunulan sayfanın komşuları; aradaki boşluk null */
const pages = computed(() => {
  const result: (number | null)[] = []
  for (let page = 1; page <= props.totalPages; page++) {
    const isVisible = page === 1 || page === props.totalPages || Math.abs(page - props.page) <= 1
    if (isVisible) result.push(page)
    else if (result.at(-1) !== null) result.push(null)
  }
  return result
})
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalar">
    <button type="button" aria-label="Önceki sayfa" :disabled="page <= 1" @click="emit('change', page - 1)"><BaseIcon name="chevron-left" :size="14" /></button>
    <template v-for="(item, index) in pages" :key="index">
      <span v-if="item === null">…</span>
      <button v-else type="button" :class="{ active: item === page }" :aria-current="item === page ? 'page' : undefined" @click="emit('change', item)">{{ item }}</button>
    </template>
    <button type="button" aria-label="Sonraki sayfa" :disabled="page >= totalPages" @click="emit('change', page + 1)"><BaseIcon name="chevron-right" :size="14" /></button>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding-block: 32px;
}

button {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

button:disabled {
  opacity: 0.4;
  cursor: default;
}

.active {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: #fff;
}
</style>
