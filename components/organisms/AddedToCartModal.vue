<script setup lang="ts">
import { getSeller } from '~/config/sellers'

const ui = useUiStore()
const { addById } = useCart()
const { getProducts } = useCatalog()

const isOpen = computed({
  get: () => Boolean(ui.addedProduct),
  set: (value) => {
    if (!value) ui.addedProduct = null
  },
})

// Fırsatlar, pencere ilk açıldığında bir kez çekilir
const { data: offers, execute } = useAsyncData('added-offers', async () => (await getProducts({ discounted: 'true', inStock: 'true', pageSize: 10 })).data, {
  server: false,
  immediate: false,
})
watch(isOpen, (value) => {
  if (value && !offers.value) execute()
})

function goToCart() {
  isOpen.value = false
  navigateTo('/sepet')
}
</script>

<template>
  <AppModal v-model="isOpen" variant="wide" title="Ürün sepetinize eklendi" hide-title>
    <div v-if="ui.addedProduct" class="added">
      <span class="added__image"><BaseImage :image="ui.addedProduct.image" :alt="ui.addedProduct.name" /></span>
      <div class="added__info">
        <p class="added__ok" role="status"><BaseIcon name="check" :size="16" /> Ürün başarıyla sepetinize eklendi!</p>
        <p class="added__name">{{ ui.addedProduct.brand }} {{ ui.addedProduct.name }}</p>
        <p>Satıcı: <span>{{ getSeller(ui.addedProduct.brand).name }}</span></p>
      </div>
      <div class="added__buttons">
        <BaseButton @click="goToCart">Sepete Git</BaseButton>
        <button type="button" @click="isOpen = false">Alışverişe Devam Et</button>
      </div>
    </div>
    <section v-if="offers?.length" class="offers">
      <h3>Fırsat Ürünleri 😎</h3>
      <ScrollSlider>
        <ProductCard v-for="product in offers" :key="product.id" :product="product" buyable @add="addById" />
      </ScrollSlider>
    </section>
  </AppModal>
</template>

<style scoped>
.added {
  display: grid;
  grid-template-columns: 80px minmax(0, 1fr) 210px;
  gap: 24px;
  padding: 0 8px 24px;
  border-bottom: 1px solid var(--color-border);
}

.added__image {
  height: 80px;
}

.added__info {
  display: grid;
  align-content: start;
  gap: 10px;
}

.added__info span {
  color: var(--color-primary);
}

.added__ok {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--color-success);
}

.added__name {
  font-size: 16px;
}

.added__buttons {
  display: grid;
  align-content: start;
  gap: 8px;
}

.added__buttons > button:last-child {
  min-height: 44px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-weight: 500;
}

.offers {
  padding: 28px 8px 8px;
}

h3 {
  margin-bottom: 16px;
  font-size: 22px;
}

@media (max-width: 767px) {
  .added {
    grid-template-columns: 64px minmax(0, 1fr);
  }

  .added__buttons {
    grid-column: 1 / -1;
  }
}
</style>
