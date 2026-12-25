<script setup lang="ts">
import { storeList } from '~/config/stores'

const title = 'Mağazalar'
const description = 'Size yakın mağazayı bulun; çalışma saatlerini ve sunulan hizmetleri görün.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const reasons = ['200 TL ve üzeri KARGO BEDAVA!', 'Online Kampanyalar', 'Telefonla Sipariş', 'İnternetten Öde, Mağazadan Teslim Al!', '14 Gün İçinde Kolay İade']

const toOptions = (names: string[]) => [
  { value: '', label: 'Seçiniz' },
  ...[...new Set(names)].map((name) => ({ value: name, label: name })),
]
const city = ref('')
const district = ref('')
const cityStores = computed(() => storeList.filter((store) => store.city === city.value))
const cityOptions = toOptions(storeList.map((store) => store.city))
const districtOptions = computed(() => toOptions(cityStores.value.map((store) => store.district)))
const stores = computed(() => cityStores.value.filter((store) => !district.value || store.district === district.value))
watch(city, () => {
  district.value = ''
})

const ui = useUiStore()
const { location } = useDeliveryLocation()
const hasNoStoreNearby = ref(false)

/** Üst menüde kaydedilen konumu kullanır; henüz yoksa konum penceresini açar */
function applySavedLocation() {
  if (!location.value) {
    ui.isLocationOpen = true
    return
  }
  const savedCity = location.value.city
  hasNoStoreNearby.value = !storeList.some((store) => store.city === savedCity)
  city.value = hasNoStoreNearby.value ? '' : savedCity
}
</script>

<template>
  <div class="container page">
    <AppBreadcrumb :items="[{ label: 'Mağaza Bul' }]" />
    <section class="reasons">
      <h2>Neden Online Alışveriş?</h2>
      <ul><li v-for="reason in reasons" :key="reason">{{ reason }}</li></ul>
    </section>

    <div class="finder">
      <div class="form">
        <h1>Mağaza Bul</h1>
        <p>En yakınınızdaki mağazaları bulmak için il/ilçe seçin veya <button type="button" @click="applySavedLocation">konumunuzu kullanın</button>.</p>
        <label>İl * <BaseSelect v-model="city" label="İl" :options="cityOptions" /></label>
        <label>İlçe <BaseSelect v-model="district" label="İlçe" :options="districtOptions" :disabled="!city" /></label>
        <p v-if="hasNoStoreNearby && !city" role="status">Kayıtlı konumunuzun ilinde mağaza bulunmuyor.</p>
      </div>
      <div v-if="!city" class="radar">
        <span aria-hidden="true">📍</span>
        <p>Mağazaların konumu burada görüntülenecektir.</p>
      </div>
      <ul v-else class="stores">
        <li v-for="store in stores" :key="store.name">
          <h2>{{ store.name }}</h2>
          <p><BaseIcon name="pin" :size="16" /> {{ store.district }} / {{ store.city }}</p>
          <p>Her gün {{ store.hours }}</p>
          <p class="services"><span v-for="service in store.services" :key="service">{{ service }}</span></p>
        </li>
      </ul>
    </div>
    <p class="note">Listelenen mağazalar örnektir.</p>
  </div>
</template>

<style scoped>
.page {
  padding-bottom: 48px;
}

.reasons {
  margin-block: 8px 32px;
  text-align: center;
}

.reasons h2 {
  margin-bottom: 8px;
  color: var(--color-primary);
  font-size: 22px;
}

.reasons ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

.reasons li {
  flex: 1 1 auto;
  margin: 0 -1px -1px 0;
  padding: 6px 12px;
  border: 1px solid #777;
  font-weight: 500;
}

.finder {
  display: grid;
  grid-template-columns: 440px minmax(0, 1fr);
  gap: 60px;
}

.form {
  display: grid;
  align-content: start;
  gap: 16px;
}

h1 {
  font-size: 22px;
}

.form button {
  text-decoration: underline;
}

label {
  display: grid;
  gap: 6px;
  font-size: 13px;
}

.radar {
  display: grid;
  place-content: center;
  justify-items: center;
  min-height: 420px;
  background: repeating-radial-gradient(circle, transparent 0 58px, #e6e6e6 59px 60px, transparent 61px);
  mask-image: radial-gradient(circle, #000 60%, transparent 75%);
}

.radar span {
  display: grid;
  place-items: center;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: #d8dbe0;
  font-size: 44px;
}

.radar p {
  margin-top: 16px;
  padding: 7px 16px;
  border-radius: 6px;
  background: #6e6e6e;
  color: #fff;
}

.stores {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  align-content: start;
  gap: 16px;
}

.stores li {
  display: grid;
  gap: 8px;
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.stores h2 {
  font-size: 16px;
}

.stores p {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.services span {
  padding: 3px 8px;
  border-radius: 3px;
  background: var(--color-surface-strong);
  font-size: 12px;
}

.note {
  margin-top: 24px;
  color: var(--color-muted);
  font-size: 12px;
}

@media (max-width: 1023px) {
  .finder {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
}
</style>
