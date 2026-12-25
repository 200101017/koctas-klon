<script setup lang="ts">
useSeoMeta({ title: 'Favori Listelerim', robots: 'noindex' })

const favorites = useFavoritesStore()
const { getProducts } = useCatalog()

const { data, status, error, refresh } = useAsyncData('favorite-products', async () => {
  if (!favorites.productIds.length) return []
  return (await getProducts({ ids: favorites.productIds.join(','), pageSize: 60 })).data
}, { lazy: true })
// Favoriden çıkarılan ürün, liste yeniden çekilmeden kaybolur
const products = computed(() => data.value?.filter((product) => favorites.has(product.id)) ?? [])
</script>

<template>
  <section>
    <h1 class="account-title">Favori Listelerim</h1>
    <EmptyState v-if="error" icon="⚠️" title="Favoriler yüklenemedi" text="Lütfen biraz sonra tekrar deneyin.">
      <BaseButton @click="refresh()">Tekrar Dene</BaseButton>
    </EmptyState>
    <div v-else-if="status !== 'success'" class="grid" aria-busy="true">
      <BaseSkeleton v-for="n in 4" :key="n" class="skeleton" />
    </div>
    <EmptyState v-else-if="!products.length" icon="🧡" title="Favori ürününüz yok" text="Beğendiğiniz ürünlerde kalp simgesine dokunun.">
      <BaseButton @click="navigateTo('/')">Ürünlere Göz At</BaseButton>
    </EmptyState>
    <div v-else class="grid">
      <div v-for="product in products" :key="product.id" class="favorite">
        <ProductCard :product="product" />
        <button type="button" :aria-label="`${product.name} ürününü favorilerden çıkar`" @click="favorites.toggle(product.id)"><BaseIcon name="trash" :size="18" /></button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid {
  --card-width: 100%;
  --card-media-height: 218px;

  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 12px;
}

.skeleton {
  height: 390px;
}

.favorite {
  position: relative;
}

.favorite > button {
  position: absolute;
  z-index: 2;
  top: 6px;
  right: 6px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: #fff;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
}
</style>
