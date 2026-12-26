<script setup lang="ts">
import { storeList } from '~/config/stores'
import type { Store } from '~/types/content'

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
const selected = ref<Store>()
const openInfo = ref('')
watch(city, () => {
  district.value = ''
})
watch(stores, () => {
  selected.value = undefined
  openInfo.value = ''
})

/** Her seferinde yeni nesne verilir; aynı mağazaya tekrar basınca da harita ona döner */
function show(store: Store) {
  selected.value = { ...store }
}

const directionsTo = (store: Store) => `https://www.google.com/maps/dir/?api=1&destination=${store.latitude},${store.longitude}`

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
        <label>İlçe * <BaseSelect v-model="district" label="İlçe" :options="districtOptions" :disabled="!city" /></label>
        <p v-if="hasNoStoreNearby && !city" role="status">Kayıtlı konumunuzun ilinde mağaza bulunmuyor.</p>
        <section v-if="city" aria-live="polite">
          <h2 class="count">Toplam {{ stores.length }} Mağaza</h2>
          <ul class="stores">
            <li v-for="store in stores" :key="store.name" :class="{ 'is-selected': store.name === selected?.name }">
              <h3>{{ store.name }}</h3>
              <p>{{ store.address }}<br>{{ store.district }} / {{ store.city }}</p>
              <div class="stores__links">
                <a :href="directionsTo(store)" target="_blank" rel="noopener">Yol Tarifi</a>
                <button type="button" @click="show(store)">Haritada Göster</button>
                <button type="button" :aria-expanded="openInfo === store.name" @click="openInfo = openInfo === store.name ? '' : store.name">Mağaza Bilgileri</button>
              </div>
              <p v-if="openInfo === store.name" class="stores__info">Her gün {{ store.hours }}<br>Hizmetler: {{ store.services.join(', ') }}</p>
              <BaseIcon class="stores__arrow" name="chevron-right" :size="16" />
            </li>
          </ul>
        </section>
      </div>
      <div v-if="!city" class="radar">
        <StoreMap :stores="storeList" still />
        <p>Mağazaların konumu burada görüntülenecektir...</p>
      </div>
      <StoreMap v-else class="finder__map" :stores="stores" :selected="selected" @select="show" />
    </div>
    <p class="note">Listelenen mağazalar ve adresler örnektir.</p>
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
  grid-template-columns: 442px minmax(0, 1fr);
  align-items: start;
  gap: 98px;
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
  height: 492px;
  background: repeating-radial-gradient(circle, transparent 0 58px, #e6e6e6 59px 60px, transparent 61px);
  mask-image: radial-gradient(circle, #000 60%, transparent 75%);
}

.radar p {
  margin-top: 16px;
  padding: 7px 16px;
  border-radius: 16px;
  background: #6e6e6e;
  color: #fff;
}

.count {
  padding-block: 12px;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-muted);
  font-size: 14px;
  font-weight: 500;
}

.stores li {
  position: relative;
  display: grid;
  gap: 10px;
  padding: 16px 48px 16px 15px;
  border-bottom: 1px solid var(--color-border);
}

.stores .is-selected {
  background: var(--color-primary-soft);
}

.stores h3 {
  font-size: 15px;
}

.stores__links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;
  font-size: 12px;
}

.stores__links > * {
  text-decoration: underline;
}

.stores__arrow {
  position: absolute;
  top: 50%;
  right: 22px;
  translate: 0 -50%;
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

  .finder__map {
    height: 380px;
  }
}
</style>
