<script setup lang="ts">
const title = 'Yanı Başında'
const description = 'Okulların duvarlarını birlikte yenilediğimiz gönüllülük programı.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const tabs = ['Harita', 'Yanı Başında Nedir?', 'Okullar', 'İletişim']
const tab = ref(0)

// Örnek okullar; konumlar boylam ve enlemdir
const schools = [
  { city: 'İstanbul', lon: 29, lat: 41.1 },
  { city: 'Bursa', lon: 29.1, lat: 40.2 },
  { city: 'İzmir', lon: 27.3, lat: 38.4 },
  { city: 'Eskişehir', lon: 30.5, lat: 39.7 },
  { city: 'Ankara', lon: 32.8, lat: 39.9 },
  { city: 'Samsun', lon: 36.2, lat: 41.1 },
  { city: 'Mersin', lon: 34.5, lat: 37 },
  { city: 'Trabzon', lon: 39.6, lat: 40.8 },
  { city: 'Diyarbakır', lon: 40.2, lat: 37.9 },
]
// Ülkenin yaklaşık sınırı (boylam, enlem)
const border: [number, number][] = [[26, 40.7], [26.3, 41.7], [27.5, 42.1], [28.1, 41.6], [29.1, 41.2], [31.3, 41.2], [32.3, 41.8], [33.4, 42], [35.1, 42], [36, 41.7], [36.5, 41.3], [37.8, 41], [39.7, 41], [41.5, 41.5], [42.6, 41.6], [43.5, 41.1], [43.7, 40.1], [44.8, 39.7], [44.4, 38.4], [44.2, 37.9], [44.8, 37.2], [42.4, 37.1], [40.7, 37.1], [38.8, 36.7], [37, 36.7], [36.6, 36.2], [36.1, 35.8], [35.8, 36.3], [36.2, 36.9], [35.3, 36.6], [34, 36.3], [32.8, 36], [32, 36.5], [30.6, 36.8], [30.4, 36.2], [29.2, 36.3], [28, 36.7], [27.4, 37], [27.2, 37.9], [26.3, 38.3], [26.9, 38.6], [26.7, 39.3], [26.1, 39.5], [26.3, 40.2], [27.8, 40.4], [29, 40.5], [29.3, 40.8], [28.9, 41], [27.5, 40.9]]
const toX = (lon: number) => Math.round((lon - 25) * 39)
const toY = (lat: number) => Math.round((42.5 - lat) * 50)
const outline = border.map(([lon, lat]) => `${toX(lon)},${toY(lat)}`).join(' ')

const stats = [
  { icon: 'store', text: `${schools.length} Okul` },
  { icon: 'tools', text: '1.800 Litre Boya' },
  { icon: 'pin', text: '6 Bölge' },
  { icon: 'user', text: '2.400 Öğrenci' },
]
</script>

<template>
  <div class="background">
    <div class="container">
      <h1 class="visually-hidden">{{ title }}</h1>
      <div class="tabs">
        <button v-for="(label, index) in tabs" :key="label" type="button" :aria-pressed="tab === index" @click="tab = index">
          <template v-if="index">{{ label }}</template>
          <BaseIcon v-else name="home" :size="40" /><span v-if="!index" class="visually-hidden">{{ label }}</span>
        </button>
      </div>
      <div class="box">
        <template v-if="tab === 0">
          <svg viewBox="0 0 800 350" role="img" aria-label="Programa katılan şehirlerin haritası">
            <polygon :points="outline" />
            <g v-for="school in schools" :key="school.city">
              <circle :cx="toX(school.lon)" :cy="toY(school.lat)" r="9" />
              <text :x="toX(school.lon)" :y="toY(school.lat) + 24">{{ school.city }}</text>
            </g>
          </svg>
          <ul class="stats"><li v-for="stat in stats" :key="stat.text">{{ stat.text }} <BaseIcon :name="stat.icon" /></li></ul>
        </template>
        <template v-if="tab < 2">
          <p>Yanı Başında, okulların yıpranan duvarlarını gönüllülerle birlikte boyadığımız bir programdır. Amacımız çocukların daha aydınlık ve bakımlı sınıflarda ders görmesidir.</p>
          <p>Boya, fırça ve koruyucu malzemeleri biz sağlarız; işin planını okul yönetimiyle birlikte yaparız.</p>
          <small>Bu sayfadaki okul ve sayı bilgileri örnektir.</small>
        </template>
        <ul v-else-if="tab === 2" class="schools"><li v-for="school in schools" :key="school.city"><BaseIcon name="pin" /> {{ school.city }} Örnek İlkokulu</li></ul>
        <p v-else>Okulunuzu önermek için <NuxtLink to="/destek">Bize Ulaşın</NuxtLink> sayfasındaki formu doldurabilirsiniz.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.background {
  padding-block: 16px 48px;
  background: var(--color-surface);
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-around;
  min-height: 72px;
  margin-bottom: 20px;
  background: #fff;
}

.tabs button {
  padding: 14px;
  border-bottom: 3px solid transparent;
  color: var(--color-primary);
  font-size: 20px;
  font-weight: 700;
}

.tabs [aria-pressed='true'] {
  border-color: var(--color-primary);
}

.box {
  display: grid;
  gap: 16px;
  min-height: 360px;
  align-content: start;
  padding: 32px 40px;
  background: #fff;
  font-size: 16px;
  line-height: 1.6;
}

.box > svg {
  width: 100%;
  background: #e3e3e3;
}

polygon {
  fill: #444;
}

circle {
  fill: var(--color-primary);
  stroke: #fff;
  stroke-width: 2;
}

text {
  fill: #fff;
  stroke: #444;
  stroke-width: 3;
  paint-order: stroke;
  font-size: 12px;
  text-anchor: middle;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 20px;
  margin-block: 24px;
}

.stats li {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 18px;
  border: 2px solid var(--color-primary);
  box-shadow: 0 4px 8px rgb(0 0 0 / 20%);
  color: var(--color-primary);
  font-weight: 700;
}

.schools li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-block: 12px;
  border-bottom: 1px solid var(--color-border);
}

.box a {
  text-decoration: underline;
}
</style>
