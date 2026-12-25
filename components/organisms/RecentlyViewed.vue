<script setup lang="ts">
const props = defineProps<{ currentId: string }>()
const recentlyViewed = useRecentlyViewedStore()
const { getProducts } = useCatalog()

const ids = computed(() => recentlyViewed.productIds.filter((id) => id !== props.currentId))

// Liste tarayıcıda saklandığı için sunucuda çekilmez
const { data: products } = useAsyncData(
  `recently-viewed-${props.currentId}`,
  async () => {
    if (!ids.value.length) return []
    const { data } = await getProducts({ ids: ids.value.join(',') })
    return data.toSorted((a, b) => ids.value.indexOf(a.id) - ids.value.indexOf(b.id))
  },
  { server: false, lazy: true, watch: [ids] },
)
</script>

<template>
  <ProductSlider v-if="products?.length" title="Yakın Zamanda İncelediklerin 🔍😍" to="/arama" :products="products" />
</template>
