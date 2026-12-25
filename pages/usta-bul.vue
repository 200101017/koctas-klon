<script setup lang="ts">
import { craftsmen } from '~/config/craftsmen'

const title = "Usta Bul"
const description = 'Boya, tesisat, elektrik ve montaj işleriniz için usta arayın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const toOptions = (all: string, values: string[]) => [
  { value: '', label: all },
  ...[...new Set(values)].sort((a, b) => a.localeCompare(b, 'tr')).map((value) => ({ value, label: value })),
]
const jobOptions = toOptions('Tüm işler', craftsmen.map((item) => item.job))
const cityOptions = toOptions('Tüm iller', craftsmen.map((item) => item.city))
const job = ref('')
const city = ref('')
const results = computed(() => craftsmen.filter((item) => (!job.value || item.job === job.value) && (!city.value || item.city === city.value)))
</script>

<template>
  <InfoPage :title="title" intro="Yapılacak işi ve ilinizi seçin. Aşağıdaki ekipler ve puanları örnektir.">
    <div class="filters">
      <label>İş <BaseSelect v-model="job" label="İş" :options="jobOptions" /></label>
      <label>İl <BaseSelect v-model="city" label="İl" :options="cityOptions" /></label>
    </div>
    <EmptyState v-if="!results.length" icon="🔍" title="Bu seçime uygun ekip yok" text="Başka bir il veya iş deneyin." />
    <ul v-else>
      <li v-for="item in results" :key="item.name">
        <BaseIcon name="tools" :size="30" />
        <h2>{{ item.name }}</h2>
        <p>{{ item.job }} · {{ item.city }}</p>
        <p class="rating"><BaseRating :value="item.rating" /> {{ item.rating }} ({{ item.jobCount }} iş)</p>
      </li>
    </ul>
  </InfoPage>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.filters label {
  display: flex;
  align-items: center;
  gap: 10px;
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 16px;
}

li {
  display: grid;
  gap: 8px;
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
}

svg {
  color: var(--color-primary);
}

h2 {
  font-size: 17px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 6px;
}
</style>
