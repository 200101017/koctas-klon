<script setup lang="ts">
const STREAM_IDS = ['1104', '1103', '1107']
const CLIP_IDS = ['2051', '1407', '2081', '1507', '2016', '1404', '1403']

const { getProducts } = useCatalog()
const { data: products, error } = await useAsyncData('live-products', async () =>
  (await getProducts({ ids: [...STREAM_IDS, ...CLIP_IDS].join(','), pageSize: 20 })).data,
)
const pick = (ids: string[]) => ids.flatMap((id) => products.value?.find((product) => product.id === id) ?? [])
const streamProducts = computed(() => pick(STREAM_IDS))
const clips = computed(() => pick(CLIP_IDS))

const title = 'Koçtaş Live'
const description = 'Koçtaş Live yayınları ve yayında tanıtılan ürünler.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const ui = useUiStore()
const { showToast } = useToast()
const tab = ref<'products' | 'comments'>('products')

// Yorumlar kaydedilmez; sayfadan çıkınca silinir
const comments = ref<string[]>([])
const comment = ref('')
function addComment() {
  const text = comment.value.trim()
  if (!text) return
  comments.value.push(text)
  comment.value = ''
}

async function share() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    showToast('Yayın bağlantısı kopyalandı')
  } catch {
    showToast('Bağlantı kopyalanamadı')
  }
}
</script>

<template>
  <div class="live-page">
    <svg class="rings" viewBox="0 0 1000 1000" aria-hidden="true"><circle cx="500" cy="500" r="495" /><circle cx="500" cy="500" r="410" /><circle cx="500" cy="500" r="330" /></svg>
    <div class="container live__content">
      <h1><BaseLogo class="live__logo" variant="live-house" /></h1>
      <span class="live__badge">● Canlı</span>

      <div class="stage">
        <div>
          <a href="#yayinlar" aria-label="Geçmiş yayınlara göz at"><LiveCover /></a>
          <div class="stage__caption">
            <h2>Koçtaş Live 24 Aralık Isıtıcılar Canlı Yayını</h2>
            <button type="button" @click="share">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 2l4 4-4 4M14 6H8a5 5 0 0 0-5 5M1 10v4h12v-2" /></svg> Paylaş
            </button>
          </div>
        </div>

        <section>
          <div class="tabs">
            <button type="button" :aria-pressed="tab === 'products'" @click="tab = 'products'">Ürünler</button>
            <button type="button" :aria-pressed="tab === 'comments'" @click="tab = 'comments'">Yorum</button>
          </div>
          <div class="panel">
            <template v-if="tab === 'products'">
              <p v-if="error" role="alert">Ürünler yüklenemedi. Sayfayı yenileyin.</p>
              <NuxtLink v-for="product in streamProducts" :key="product.id" class="item" :to="`/urun/${product.id}`">
                <span class="item__image"><BaseImage :image="product.image" alt="" /></span>
                <span class="item__text">
                  <b>{{ product.name }}</b>
                  <span><del v-if="product.oldPrice">{{ formatPrice(product.oldPrice) }}</del><strong>{{ formatPrice(product.price) }}</strong></span>
                </span>
                <span class="item__arrow"><BaseIcon name="arrow-right" :size="16" /></span>
              </NuxtLink>
            </template>
            <template v-else>
              <ul class="comments">
                <li v-if="!comments.length">Henüz yorum yok. İlk yorumu siz yazın.</li>
                <li v-for="(text, index) in comments" :key="index"><b>Siz</b> {{ text }}</li>
              </ul>
              <form @submit.prevent="addComment">
                <BaseInput v-model="comment" label="Yorumunuz" placeholder="Yorum yaz..." maxlength="200" />
                <button type="submit" class="item__arrow" aria-label="Yorumu gönder"><BaseIcon name="arrow-right" :size="16" /></button>
              </form>
            </template>
          </div>
        </section>
      </div>

      <section v-if="clips.length" id="yayinlar" class="clips">
        <h2>İyi ki Almışım Dedirten Ürünler</h2>
        <ScrollSlider>
          <LiveClip v-for="product in clips" :key="product.id" :product="product" @open="ui.quickViewId = $event" />
        </ScrollSlider>
      </section>
    </div>
  </div>
</template>

<style scoped>
.live-page {
  position: relative;
  overflow: hidden;
  background: linear-gradient(#fff, #fdeee3 55%, #fbe0d3);
}

.rings {
  position: absolute;
  top: 0;
  left: 50%;
  width: 1000px;
  translate: -50% 0;
  fill: none;
  stroke: #f3b27a;
  stroke-width: 1.500;
  opacity: 0.6;
}

.live__content {
  position: relative;
  padding-block: 48px 40px;
}

h1,
.live__badge {
  display: block;
  width: fit-content;
  margin-inline: auto;
}

.live__logo {
  height: 36px;
}

.live__badge {
  margin-block: 18px 30px;
  padding: 5px 11px;
  border-radius: 3px;
  background: #ec6a2c;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.stage {
  display: grid;
  grid-template-columns: minmax(0, 700px) minmax(0, 310px);
  gap: 13px;
}

.stage__caption {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-block: 18px;
}

.stage__caption h2 {
  font-size: 14px;
  font-weight: 500;
}

.stage__caption button {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--color-muted);
}

.stage__caption svg {
  width: 15px;
  fill: none;
  stroke: currentcolor;
}

.stage > section {
  display: flex;
  flex-direction: column;
  height: 500px;
}

.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.tabs button {
  width: 104px;
  height: 36px;
  border: 1px solid #df7426;
  border-radius: 18px;
  color: #df7426;
}

.tabs [aria-pressed='true'] {
  background: #df7426;
  color: #fff;
}

.panel {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 24px;
  min-height: 0;
  padding: 12px 10px;
  overflow-y: auto;
  border: 1px solid #f3dccb;
  border-radius: 12px;
  background: rgb(255 255 255 / 60%);
}

.item {
  display: flex;
  gap: 12px;
}

.item__image {
  flex: none;
  width: 68px;
  height: 88px;
  overflow: hidden;
  border-radius: 8px;
  background: #fff;
}

.item__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
}

.item b {
  font-weight: 500;
}

.item del,
.item strong {
  display: block;
}

.item del {
  color: var(--color-muted);
  font-size: 12px;
}

.item strong {
  color: #df5f1c;
  font-size: 15px;
  font-weight: 500;
}

.item__arrow {
  display: grid;
  flex: none;
  place-items: center;
  align-self: flex-end;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #df7426;
  color: #fff;
}

.comments {
  display: grid;
  flex: 1;
  align-content: start;
  gap: 10px;
  overflow-wrap: anywhere;
}

form {
  display: flex;
  align-items: center;
  gap: 8px;
}

.clips {
  margin-top: 56px;
  scroll-margin-top: 24px;
}

.clips h2 {
  margin-bottom: 14px;
  font-size: 20px;
}

@media (max-width: 1023px) {
  .stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .stage > section {
    height: auto;
    min-height: 260px;
  }
}
</style>
