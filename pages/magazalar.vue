<script setup lang="ts">
import { storeList } from '~/config/stores'

const title = 'Mağazalar'
const description = 'Size yakın mağazayı bulun; çalışma saatlerini ve sunulan hizmetleri görün.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const city = ref('')
const cityOptions = [
  { value: '', label: 'Tüm iller' },
  ...[...new Set(storeList.map((store) => store.city))].map((name) => ({ value: name, label: name })),
]
const stores = computed(() => storeList.filter((store) => !city.value || store.city === city.value))
</script>

<template>
  <InfoPage :title="title" intro="Aşağıdaki mağazalar örnektir.">
    <label class="filter">İl <BaseSelect v-model="city" label="İl" :options="cityOptions" /></label>
    <ul class="stores">
      <li v-for="store in stores" :key="store.name">
        <h2>{{ store.name }}</h2>
        <p><BaseIcon name="pin" :size="16" /> {{ store.district }} / {{ store.city }}</p>
        <p>Her gün {{ store.hours }}</p>
        <p class="services"><span v-for="service in store.services" :key="service">{{ service }}</span></p>
      </li>
    </ul>
  </InfoPage>
</template>

<style scoped>
.filter {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stores {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

li {
  display: grid;
  gap: 8px;
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

h2 {
  font-size: 16px;
}

p {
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
</style>
