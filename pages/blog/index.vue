<script setup lang="ts">
const { getBlog } = useCatalog()
const { data: posts, error } = await useAsyncData('blog', getBlog)

const title = 'Yaşayan Evler Blog'
const description = 'Dekorasyon, tamirat ve ev düzeni için kolay uygulanan fikirler.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const PAGE_SIZE = 8
const categories = [
  { name: 'Yaşam Alanı', icon: 'search', color: '#d9622f' },
  { name: 'Ev Dekorasyonu', icon: 'home', color: '#5a0fd0' },
  { name: 'Kendin Yap', icon: 'tools', color: '#ecca5a' },
  { name: 'Ürün Rehberi', icon: 'store', color: '#4fb374' },
  { name: 'Sürdürülebilirlik', icon: 'return', color: '#ecca5a' },
]

const route = useRoute()
const category = ref('')
const tab = ref(0)
const limit = ref(PAGE_SIZE)
const term = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''))

const matches = computed(() => {
  const search = term.value.toLocaleLowerCase('tr-TR')
  const list = (posts.value ?? []).filter(
    (post) => (!category.value || post.category === category.value) && `${post.title} ${post.summary}`.toLocaleLowerCase('tr-TR').includes(search),
  )
  // API en yeniden eskiye sıralı gönderir
  return tab.value === 0 ? list : list.toSorted((a, b) => b.views - a.views)
})
watch([category, tab, term], () => {
  limit.value = PAGE_SIZE
})

const toggle = (name: string) => {
  category.value = category.value === name ? '' : name
}
</script>

<template>
  <div class="container blog">
    <h1 class="visually-hidden">{{ title }}</h1>
    <BlogHeader />
    <EmptyState v-if="error" icon="⚠️" title="Yazılar yüklenemedi" text="Lütfen biraz sonra tekrar deneyin." />
    <template v-else-if="posts">
      <BlogCarousel v-if="!term" :posts="posts.slice(0, 4)" />
      <section class="categories">
        <h2>Kategorileri Keşfet</h2>
        <div>
          <button v-for="item in categories" :key="item.name" type="button" :aria-pressed="category === item.name" @click="toggle(item.name)">
            <span :style="{ background: item.color }"><BaseIcon :name="item.icon" :size="58" /></span>{{ item.name }}
          </button>
        </div>
      </section>
      <div class="center"><PillTabs v-model="tab" :tabs="['Yeni Eklenenler', 'Çok Okunanlar']" /></div>
      <p v-if="term" class="center">“{{ term }}” için {{ matches.length }} yazı bulundu</p>
      <EmptyState v-if="!matches.length" icon="🔍" title="Yazı bulunamadı" text="Başka bir kelime veya kategori deneyin." />
      <div class="grid"><BlogTile v-for="post in matches.slice(0, limit)" :key="post.slug" :post="post" /></div>
      <div v-if="matches.length > limit" class="center"><button class="more" type="button" @click="limit += PAGE_SIZE">Daha Fazla Göster</button></div>
    </template>
  </div>
</template>

<style scoped>
.blog {
  padding-bottom: 64px;
}

.categories {
  margin-block: 56px 48px;
  text-align: center;
}

h2 {
  margin-bottom: 24px;
  font-size: 24px;
}

.categories div {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  gap: 20px;
}

.categories button {
  display: grid;
  justify-items: center;
  gap: 14px;
  font-size: 16px;
  font-weight: 700;
}

.categories span {
  display: grid;
  place-items: center;
  width: 132px;
  height: 132px;
  border-radius: 50%;
  color: #fff;
}

.categories [aria-pressed='true'] {
  color: var(--color-primary);
}

.categories [aria-pressed='true'] span {
  box-shadow: 0 0 0 4px #fff, 0 0 0 7px var(--color-primary);
}

.center {
  margin-bottom: 32px;
  text-align: center;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.more {
  padding: 13px 24px;
  border: 1px solid var(--color-border);
  border-radius: 24px;
  font-weight: 700;
}

@media (max-width: 767px) {
  .categories span {
    width: 84px;
    height: 84px;
  }
}
</style>
