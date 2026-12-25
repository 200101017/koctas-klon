<script setup lang="ts">
const { getProducts, getProduct } = useCatalog()
const { addById } = useCart()

const DAY = 24 * 60 * 60 * 1000
// Türkiye saatiyle gece yarısında yeni ürüne geçilir
const TURKEY_OFFSET = 3 * 60 * 60 * 1000

/** Her gün, indirimli ürünlerden sıradaki seçilir; herkes aynı ürünü görür */
const { data: product, error } = await useAsyncData('surprise', async () => {
  const { data } = await getProducts({ discounted: 'true', inStock: 'true', pageSize: 60 })
  const today = Math.floor((Date.now() + TURKEY_OFFSET) / DAY)
  const chosen = data[today % data.length]
  return chosen ? await getProduct(chosen.id) : null
})

const title = "Her Güne Bir Sürpriz"
const description = 'Her gün değişen indirimli ürünü kaçırmayın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

// Süre yalnızca tarayıcıda işler; sunucuda hesaplanırsa iki taraf farklı saniye gösterir
const remaining = ref('')
let timer: ReturnType<typeof setInterval> | undefined
function tick() {
  const seconds = Math.floor((DAY - ((Date.now() + TURKEY_OFFSET) % DAY)) / 1000)
  remaining.value = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map((part) => String(part).padStart(2, '0')).join(':')
}
onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="container surprise">
    <AppBreadcrumb :items="[{ label: title }]" />
    <h1>{{ title }} 🏠</h1>
    <EmptyState v-if="error || !product" icon="⚠️" title="Sürpriz ürün yüklenemedi" text="Lütfen biraz sonra tekrar deneyin." />
    <div v-else class="deal">
      <span class="deal__image"><BaseImage :image="product.image" :alt="product.name" priority /></span>
      <div>
        <p class="deal__time">Yeni sürprize kalan süre <b>{{ remaining || '--:--:--' }}</b></p>
        <h2>{{ product.brand }} {{ product.name }}</h2>
        <p>{{ product.description }}</p>
        <ProductPrice :price="product.price" :old-price="product.oldPrice" />
        <BaseButton @click="addById(product.id)">Sepete Ekle</BaseButton>
        <NuxtLink :to="`/urun/${product.id}`">Ürünü incele</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.surprise {
  padding-bottom: 56px;
}

h1 {
  margin-bottom: 20px;
  font-size: 30px;
}

.deal {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  padding: 24px;
  border: 2px solid #8f1d33;
  border-radius: 8px;
}

.deal__image {
  height: 420px;
}

.deal > div {
  display: grid;
  align-content: center;
  gap: 18px;
  line-height: 1.6;
}

.deal__time {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 6px;
  background: #8f1d33;
  color: #fff;
}

.deal__time b {
  font-size: 20px;
  font-variant-numeric: tabular-nums;
}

h2 {
  font-size: 24px;
}

a {
  color: var(--color-primary);
  text-align: center;
  text-decoration: underline;
}

@media (max-width: 767px) {
  .deal {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    padding: 16px;
  }

  .deal__image {
    height: 260px;
  }
}
</style>
