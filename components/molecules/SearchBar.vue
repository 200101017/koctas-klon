<script setup lang="ts">
import type { SearchSuggestions } from '~/types/catalog'

defineProps<{ suggestions?: SearchSuggestions | null }>()
const emit = defineEmits<{ search: [term: string] }>()
const term = defineModel<string>({ required: true })
const isOpen = ref(false)

function submit() {
  isOpen.value = false
  emit('search', term.value.trim())
}

/** Odak arama kutusunun tamamen dışına çıkınca önerileri kapat */
function onFocusOut(event: FocusEvent) {
  const form = event.currentTarget
  if (form instanceof HTMLElement && event.relatedTarget instanceof Node && form.contains(event.relatedTarget)) return
  isOpen.value = false
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="submit" @focusin="isOpen = true" @focusout="onFocusOut" @keydown.esc="isOpen = false">
    <input v-model="term" type="search" name="q" autocomplete="off" aria-label="Ürün ara" placeholder="Ürün, kategori veya marka ara..." @input="isOpen = true">
    <button type="submit" aria-label="Ara"><BaseIcon name="search" /></button>

    <div v-if="isOpen && suggestions" class="search__panel" @click="isOpen = false">
      <template v-if="suggestions.categories.length">
        <b>Kategoriler</b>
        <NuxtLink v-for="item in suggestions.categories" :key="item.slug" :to="`/kategori/${item.slug}`">{{ item.name }}</NuxtLink>
      </template>
      <template v-if="suggestions.brands.length">
        <b>Markalar</b>
        <NuxtLink v-for="item in suggestions.brands" :key="item.slug" :to="`/marka/${item.slug}`">{{ item.name }}</NuxtLink>
      </template>
      <template v-if="suggestions.products.length">
        <b>Ürünler</b>
        <NuxtLink v-for="item in suggestions.products" :key="item.id" :to="`/urun/${item.id}`">{{ item.brand }} {{ item.name }}</NuxtLink>
      </template>
      <p v-if="!suggestions.categories.length && !suggestions.brands.length && !suggestions.products.length">Öneri bulunamadı.</p>
    </div>
  </form>
</template>

<style scoped>
.search {
  position: relative;
  display: flex;
  width: 100%;
  height: 46px;
  border: 1px solid var(--color-primary);
  border-radius: 3px;
  background: #fff;
}

input {
  flex: 1;
  min-width: 0;
  padding: 0 10px;
  border: 0;
  outline: 0;
  background: none;
}

.search:focus-within {
  box-shadow: 0 0 0 2px rgb(251 101 20 / 20%);
}

button {
  width: 44px;
  display: grid;
  place-items: center;
  color: var(--color-primary);
}

.search__panel {
  position: absolute;
  z-index: 30;
  top: calc(100% + 4px);
  right: 0;
  left: 0;
  max-height: 420px;
  padding: 12px;
  overflow-y: auto;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: #fff;
  box-shadow: 0 8px 20px rgb(0 0 0 / 15%);
}

.search__panel b {
  display: block;
  padding: 8px;
  color: var(--color-muted);
  font-size: 12px;
}

.search__panel a {
  display: block;
  padding: 8px;
}

.search__panel a:hover {
  background: var(--color-primary-soft);
}
</style>
