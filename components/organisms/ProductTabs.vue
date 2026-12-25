<script setup lang="ts">
import type { CustomerReview, ProductDetail } from '~/types/catalog'

const props = defineProps<{ product: ProductDetail; reviews: CustomerReview[] }>()
const activeTab = defineModel<string>({ required: true })

const tabs = computed(() => [
  { id: 'info', label: 'Ürün Bilgileri' },
  { id: 'reviews', label: `Değerlendirmeler (${props.product.reviewCount})` },
  { id: 'installments', label: 'Taksit Seçenekleri' },
  { id: 'returns', label: 'İptal ve İade Koşulları' },
])

const infoSections = [
  { id: 'specs', label: 'Ürün Özellikleri' },
  { id: 'description', label: 'Ürün Açıklaması' },
  { id: 'assembly', label: 'Montaj Bilgileri' },
  { id: 'delivery', label: 'Teslimat Bilgileri' },
  { id: 'warranty', label: 'Garanti Bilgisi' },
]
const activeSection = ref('specs')
const warranty = computed(() => props.product.specs.find((spec) => spec.label === 'Garanti Süresi')?.value)
const installments = computed(() => getInstallments(props.product.price))
</script>

<template>
  <section id="urun-bilgileri" class="container tabs">
    <div class="tabs__list" role="tablist">
      <button
        v-for="tab in tabs"
        :id="`tab-${tab.id}`"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="tab.id === activeTab"
        aria-controls="tab-panel"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>
    <div id="tab-panel" class="tabs__panel" role="tabpanel" :aria-labelledby="`tab-${activeTab}`">
      <div v-if="activeTab === 'info'" class="info">
        <nav aria-label="Ürün bilgisi bölümleri">
          <button v-for="section in infoSections" :key="section.id" type="button" :aria-pressed="section.id === activeSection" @click="activeSection = section.id">{{ section.label }}</button>
        </nav>
        <SpecGrid v-if="activeSection === 'specs'" :specs="product.specs" />
        <p v-else-if="activeSection === 'description'">{{ product.description }}</p>
        <p v-else-if="activeSection === 'assembly'">Montaj gerektiren ürünler için <NuxtLink to="/hizmetlerimiz"><u>hizmetlerimize</u></NuxtLink> göz atabilirsiniz.</p>
        <p v-else-if="activeSection === 'delivery'">Siparişiniz tahmini 2-4 iş günü içinde kargoya verilir. Dilerseniz mağazadan ücretsiz teslim alabilirsiniz.</p>
        <p v-else>{{ warranty ? `Garanti süresi: ${warranty}.` : 'Bu ürün için garanti bilgisi bulunmuyor.' }}</p>
      </div>
      <div v-else-if="activeTab === 'reviews'">
        <p class="average"><strong>{{ product.rating }}</strong> <BaseRating :value="product.rating" /> {{ product.reviewCount }} değerlendirme</p>
        <p v-if="reviews.length">En yeni {{ reviews.length }} yorum:</p>
        <p v-else>Bu ürüne henüz yorum yapılmamış.</p>
        <CustomerReviewItem v-for="review in reviews" :key="review.id" :review="review" />
      </div>
      <table v-else-if="activeTab === 'installments'">
        <caption><NuxtLink to="/taksitler"><u>Kartlara göre taksit seçenekleri</u></NuxtLink></caption>
        <thead><tr><th>Taksit</th><th>Aylık</th><th>Toplam</th></tr></thead>
        <tbody>
          <tr v-for="plan in installments" :key="plan.months">
            <td>{{ plan.months }} ay</td><td>{{ formatPrice(plan.monthly) }}</td><td>{{ formatPrice(plan.total) }}</td>
          </tr>
        </tbody>
      </table>
      <p v-else>Ürünü teslim aldıktan sonra 14 gün içinde iade edebilirsiniz. Ayrıntılar için <NuxtLink to="/kurumsal/iade-kosullari"><u>iade koşullarına</u></NuxtLink> bakın.</p>
    </div>
  </section>
</template>

<style scoped>
.tabs {
  margin-block: 48px;
  scroll-margin-top: 90px;
}

.tabs__list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: var(--color-surface);
}

.tabs__list button {
  padding: 14px 8px;
  border: 1px solid var(--color-border);
  font-size: 16px;
}

.tabs__list [aria-selected='true'] {
  background: #3f7fe8;
  color: #fff;
}

.tabs__panel {
  display: grid;
  gap: 16px;
  min-height: 220px;
  align-content: start;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-top: 0;
  line-height: 1.6;
}

.info {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 24px;
}

.info nav {
  display: grid;
  align-content: start;
}

.info nav button {
  padding: 10px 14px;
  border-radius: 20px;
  text-align: left;
}

.info nav [aria-pressed='true'] {
  background: var(--color-surface);
  font-weight: 700;
}

.average {
  margin-bottom: 12px;
}

.average strong {
  font-size: 28px;
}

table {
  border-collapse: collapse;
}

th,
td {
  padding: 10px;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
}

@media (max-width: 767px) {
  .info {
    grid-template-columns: minmax(0, 1fr);
  }

  .tabs__list {
    grid-template-columns: repeat(2, 1fr);
  }

  .tabs__list button {
    font-size: 13px;
  }
}
</style>
