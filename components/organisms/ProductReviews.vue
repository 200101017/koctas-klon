<script setup lang="ts">
import type { CustomerReview, ProductDetail } from '~/types/catalog'

const props = defineProps<{ product: ProductDetail; reviews: CustomerReview[] }>()
const emit = defineEmits<{ saved: [] }>()
const auth = useAuthStore()
const { load: loadOrders } = useOrders()
const { load: loadReviews } = useReviews()

const isModalOpen = ref(false)
const isChecking = ref(false)
const notice = ref('')

/** Yalnızca ürünü teslim alan üye yorum yazabilir */
async function openForm() {
  notice.value = ''
  if (!auth.user) {
    auth.isLoginOpen = true
    return
  }
  isChecking.value = true
  try {
    const [orders] = await Promise.all([loadOrders(), loadReviews()])
    const statuses = orders
      .filter((order) => order.status !== 'cancelled' && order.items.some((item) => item.productId === props.product.id))
      .map((order) => currentOrderStatus(order))
    if (statuses.includes('delivered')) isModalOpen.value = true
    else if (statuses.length) notice.value = 'Ürün teslim edilince değerlendirebilirsiniz.'
    else notice.value = 'Değerlendirmek için bu ürünü satın almanız gerekir.'
  } catch {
    notice.value = 'Siparişlerinize ulaşılamadı, tekrar deneyin.'
  } finally {
    isChecking.value = false
  }
}
</script>

<template>
  <div>
    <div class="head">
      <p><strong>{{ product.rating }}</strong> <BaseRating :value="product.rating" /> {{ product.reviewCount }} değerlendirme</p>
      <BaseButton variant="outline" :disabled="isChecking" @click="openForm">Ürünü Değerlendir</BaseButton>
    </div>
    <p v-if="notice" class="notice" role="alert">{{ notice }}</p>
    <p v-if="reviews.length">En yeni {{ reviews.length }} yorum:</p>
    <p v-else>Bu ürüne henüz yorum yapılmamış.</p>
    <CustomerReviewItem v-for="review in reviews" :key="review.id" :review="review" />
    <ReviewModal v-if="isModalOpen" v-model="isModalOpen" :item="{ productId: product.id, brand: product.brand, name: product.name, image: product.image }" @saved="emit('saved')" />
  </div>
</template>

<style scoped>
.head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

strong {
  font-size: 28px;
}

.notice {
  margin-bottom: 12px;
  color: var(--color-error);
  font-weight: 500;
}
</style>
