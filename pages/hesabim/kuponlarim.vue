<script setup lang="ts">
useSeoMeta({ title: 'İndirim Kuponlarım', robots: 'noindex' })

const checkout = useCheckoutStore()
const { showToast } = useToast()

const tabs = ['Aktif Kuponlarım', 'Aktif Olacak Kuponlarım', 'Geçmiş Kuponlarım']
const activeTab = ref(0)
// Örnek kuponların süresi yoktur; bu yüzden hepsi ilk sekmededir
const list = computed(() => (activeTab.value === 0 ? Object.entries(coupons).map(([code, coupon]) => ({ code, ...coupon })) : []))

function use(code: string) {
  checkout.couponCode = code
  showToast('Kupon sepetinize uygulandı')
}
</script>

<template>
  <section>
    <h1 class="visually-hidden">İndirim Kuponlarım</h1>
    <div class="tabs">
      <button v-for="(tab, index) in tabs" :key="tab" type="button" :aria-pressed="activeTab === index" @click="activeTab = index">{{ tab }}</button>
    </div>
    <NuxtLink class="app" to="/mobil-uygulama">
      <span>📱</span>
      <p>Mobil uygulamayı indir<b>uygulamaya özel fırsatları kaçırma!</b></p>
    </NuxtLink>
    <ul v-if="list.length">
      <li v-for="coupon in list" :key="coupon.code">
        <strong>%{{ coupon.rate * 100 }}</strong>
        <div>
          <b>{{ coupon.title }}</b>
          <p>En çok {{ formatPrice(coupon.max) }} indirim · Kod: {{ coupon.code }}</p>
        </div>
        <BaseButton variant="outline" :disabled="checkout.couponCode === coupon.code" @click="use(coupon.code)">{{ checkout.couponCode === coupon.code ? 'Uygulandı' : 'Kullan' }}</BaseButton>
      </li>
    </ul>
    <EmptyState v-else icon="🎟️" title="Kupon Bulunamadı" />
  </section>
</template>

<style scoped>
/* Sekmeler beyaz panelin kenarlarına yaslanır */
.tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: -20px -20px 10px;
}

.tabs button {
  min-height: 48px;
  padding: 8px;
  background: #dcdcdc;
  font-size: 15px;
  font-weight: 500;
}

.tabs [aria-pressed='true'] {
  background: #fff;
}

.app {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  min-height: 110px;
  margin-inline: -10px;
  padding: 16px;
  background: linear-gradient(90deg, #e8652a, #f28a45);
  color: #fff;
  font-size: 19px;
}

.app span {
  font-size: 52px;
  line-height: 1;
}

.app b {
  display: block;
}

ul {
  display: grid;
  gap: 12px;
  padding-block: 24px;
}

li {
  display: grid;
  grid-template-columns: 80px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border: 1px dashed var(--color-primary);
}

strong {
  color: var(--color-primary);
  font-size: 28px;
}

@media (max-width: 767px) {
  .tabs button {
    font-size: 13px;
  }

  li {
    grid-template-columns: 56px minmax(0, 1fr);
  }

  li > button {
    grid-column: 1 / -1;
  }
}
</style>
