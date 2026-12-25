<script setup lang="ts">
import type { GameName } from '~/composables/useDailyGames'

const { getProducts, getProduct } = useCatalog()
const { addById } = useCart()

const DAY = 24 * 60 * 60 * 1000
// Türkiye saatiyle gece yarısında yeni ürüne geçilir
const TURKEY_OFFSET = 3 * 60 * 60 * 1000

const { data: offers } = await useAsyncData('surprise-offers', () => getProducts({ discounted: 'true', inStock: 'true', pageSize: 12 }))

/** Her gün, indirimli ürünlerden sıradaki seçilir; herkes aynı ürünü görür */
const { data: product, error } = await useAsyncData('surprise', async () => {
  const { data } = await getProducts({ discounted: 'true', inStock: 'true', pageSize: 60 })
  const today = Math.floor((Date.now() + TURKEY_OFFSET) / DAY)
  const chosen = data[today % data.length]
  return chosen ? await getProduct(chosen.id) : null
})

const title = "Oyna Kazan"
const description = 'Her gün yeni bir sürpriz ürün ve kupon kazandıran kısa oyunlar.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const games: { name: GameName; title: string; art: string; wide?: boolean }[] = [
  { name: 'paint', title: 'Boya Kazan', art: '🖌️', wide: true },
  { name: 'nail', title: 'Çivile Kazan', art: '🔨' },
  { name: 'match', title: 'Eşleştir Kazan', art: '🪴' },
  { name: 'spin', title: 'Çevir Kazan', art: '🎡', wide: true },
]
const current = ref(games[0])
const isPlaying = ref(false)
function play(game: (typeof games)[number]) {
  current.value = game
  isPlaying.value = true
}

// Süre yalnızca tarayıcıda işler; sunucuda hesaplanırsa iki taraf farklı saniye gösterir
const remaining = ref('')
let timer: ReturnType<typeof setInterval> | undefined
function tick() {
  const seconds = Math.floor((DAY - ((Date.now() + TURKEY_OFFSET) % DAY)) / 1000)
  remaining.value = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map((part) => String(part).padStart(2, '0')).join(':')
}
onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="background">
    <h1>Oyunları her gün 1 kez <mark>Oyna-Kazan</mark><br>Kupon kodlarını <mark>kap!</mark></h1>
    <div class="container panel">
      <EmptyState v-if="error || !product" icon="⚠️" title="Sürpriz ürün yüklenemedi" text="Lütfen biraz sonra tekrar deneyin." />
      <section v-else class="deal">
        <span class="deal__image"><BaseImage :image="product.image" :alt="product.name" priority /></span>
        <div>
          <strong>Her Güne 1 Sürpriz! 🎄</strong>
          <p class="deal__time">Yeni sürprize kalan süre <b>{{ remaining || '--:--:--' }}</b></p>
          <h2><NuxtLink :to="`/urun/${product.id}`">{{ product.brand }} {{ product.name }}</NuxtLink></h2>
          <div class="deal__buy"><ProductPrice :price="product.price" :old-price="product.oldPrice" /><BaseButton @click="addById(product.id)">Sepete Ekle</BaseButton></div>
        </div>
      </section>
      <div class="games">
        <button v-for="game in games" :key="game.name" type="button" :class="[game.name, { wide: game.wide }]" @click="play(game)">
          <span aria-hidden="true">{{ game.art }}</span><b>{{ game.title }}</b><i>Hemen Oyna</i>
        </button>
      </div>
      <div v-if="offers" class="offers"><ProductSlider title="Kupon Kodun İçin Özel Seçtik 🧡" to="/kampanya/outlet" :products="offers.data" /></div>
    </div>
    <GameModal v-if="current && isPlaying" :key="current.name" v-model="isPlaying" :game="current.name" :title="current.title" />
  </div>
</template>

<style scoped>
.background {
  padding: 32px 16px 56px;
  background: linear-gradient(160deg, #5a2bc4, #8f4fd0 55%, #e58fd0);
}

h1 {
  margin-bottom: 32px;
  color: #fff;
  font-size: 30px;
  line-height: 2;
  text-align: center;
}

mark {
  padding: 6px 12px;
  border-radius: 6px;
  background: var(--color-primary);
  color: #fff;
}

.panel {
  display: grid;
  gap: 28px;
  padding: 40px;
  border: 1px solid rgb(255 255 255 / 40%);
  border-radius: 36px;
  background: rgb(255 255 255 / 22%);
}

.panel > * {
  min-width: 0;
}

.games {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 28px;
}

.games button {
  position: relative;
  display: grid;
  grid-column: span 2;
  align-content: center;
  justify-items: center;
  gap: 18px;
  height: 400px;
  overflow: hidden;
  border-radius: 8px;
  color: #fff;
}

.games .wide {
  grid-column: span 3;
}

.games b {
  font-size: 42px;
}

.games i {
  padding: 11px 22px;
  border-radius: 22px;
  background: #fff;
  color: var(--color-primary);
  font-style: normal;
  font-weight: 700;
}

.games span {
  position: absolute;
  right: 12px;
  bottom: -10px;
  font-size: 130px;
  line-height: 1;
}

.paint {
  background: linear-gradient(115deg, #f3f0ed 24%, #f0672a 24%);
}

.nail {
  background: linear-gradient(135deg, #e56a24, #f7a23f);
}

.match {
  background: linear-gradient(135deg, #1b5fae, #58b0dc);
}

.spin {
  background: linear-gradient(135deg, #5a22c8, #9a4ee0);
}

.offers {
  padding-block: 16px;
  border-radius: 8px;
  background: #fff;
}

.deal {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 40px;
  padding: 28px;
  border-top: 14px solid #1f6b34;
  border-radius: 8px;
  background: radial-gradient(#b01f35, #7d1024);
  color: #fff;
}

.deal__image {
  height: 340px;
  overflow: hidden;
  border-radius: 8px;
}

.deal > div {
  display: grid;
  align-content: center;
  gap: 20px;
}

.deal strong {
  font-size: 34px;
}

.deal__time {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.deal__time b {
  padding: 6px 14px;
  border-radius: 6px;
  background: rgb(0 0 0 / 30%);
  font-size: 22px;
  font-variant-numeric: tabular-nums;
}

h2 {
  font-size: 22px;
}

.deal__buy {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  border-radius: 6px;
  background: #fff;
  color: var(--color-text);
}

@media (max-width: 1023px) {
  .panel {
    padding: 20px 14px;
    border-radius: 20px;
  }

  .deal,
  .games {
    grid-template-columns: minmax(0, 1fr);
  }

  .games button,
  .games .wide {
    grid-column: auto;
    height: 240px;
  }
}
</style>
