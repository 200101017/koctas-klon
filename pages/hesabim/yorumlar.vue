<script setup lang="ts">
import type { CartItem } from '~/types/cart'

useSeoMeta({ title: 'Ürün Değerlendirmelerim', robots: 'noindex' })

const { orders, load: loadOrders } = useOrders()
const { withStatus } = useOrderStatus()
const { reviews, load: loadReviews, remove } = useReviews()
const { showToast } = useToast()
const { status, error, refresh } = useAsyncData('my-reviews', async () => {
  await Promise.all([loadOrders(), loadReviews()])
  return true
}, { lazy: true })

/** Teslim edilmiş ama henüz yorum yazılmamış ürünler */
const waiting = computed(() => {
  const items = orders.items.filter((order) => withStatus(order).status === 'delivered').flatMap((order) => order.items)
  const unique = new Map(items.map((item) => [item.productId, item]))
  return [...unique.values()].filter((item) => !reviews.find(item.productId))
})

const reviewedItem = ref<CartItem>()
const isModalOpen = ref(false)
function openModal(item: CartItem) {
  reviewedItem.value = item
  isModalOpen.value = true
}

async function removeReview(id: string) {
  if (!confirm('Yorumunuz silinsin mi?')) return
  try {
    await remove(id)
  } catch {
    showToast('Yorum silinemedi, tekrar deneyin')
  }
}
</script>

<template>
  <section>
    <h1 class="account-title">Ürün Değerlendirmelerim</h1>
    <EmptyState v-if="error" icon="⚠️" title="Değerlendirmeler yüklenemedi" text="Bağlantınızı kontrol edin.">
      <BaseButton @click="refresh()">Tekrar Dene</BaseButton>
    </EmptyState>
    <BaseSkeleton v-else-if="status !== 'success'" class="skeleton" />
    <EmptyState v-else-if="!waiting.length && !reviews.items.length" icon="⭐" title="Değerlendirilecek ürün yok" text="Ürünleriniz teslim edilince burada listelenir." />
    <div v-else class="account-list">
      <template v-if="waiting.length">
        <h2>Değerlendirme Bekleyenler</h2>
        <article v-for="item in waiting" :key="item.productId">
          <span class="image"><BaseImage :image="item.image" :alt="item.name" /></span>
          <p><b>{{ item.brand }}</b> {{ item.name }}</p>
          <BaseButton variant="outline" @click="openModal(item)">Değerlendir</BaseButton>
        </article>
      </template>
      <template v-if="reviews.items.length">
        <h2>Yazdıklarım</h2>
        <article v-for="review in reviews.items" :key="review.id">
          <span class="image"><BaseImage :image="review.productImage" :alt="review.productName" /></span>
          <div>
            <NuxtLink :to="`/urun/${review.productId}`"><b>{{ review.productName }}</b></NuxtLink>
            <p><BaseRating :value="review.rating" /> {{ formatDate(review.date) }}</p>
            <p>{{ review.text }}</p>
          </div>
          <button type="button" @click="removeReview(review.id)">Sil</button>
        </article>
      </template>
    </div>
    <ReviewModal v-if="isModalOpen && reviewedItem" v-model="isModalOpen" :item="reviewedItem" />
  </section>
</template>

<style scoped>
.skeleton {
  height: 300px;
}

h2 {
  font-size: 16px;
}

article {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  overflow-wrap: anywhere;
}

.image {
  height: 64px;
}

article > button:not(.button) {
  color: var(--color-primary);
}
</style>
