<script setup lang="ts">
const slug = String(useRoute().params.slug)
const { getArticle, getBlog } = useCatalog()

const { data: article, error } = await useAsyncData(`blog-${slug}`, () => getArticle(slug))
if (!article.value) throw pageError(error.value, 'Yazı bulunamadı')

const { data: posts } = await useAsyncData('blog', getBlog)
const tab = ref(0)
const others = computed(() => {
  const list = posts.value?.filter((post) => post.slug !== slug) ?? []
  return (tab.value === 0 ? list : list.toSorted((a, b) => b.views - a.views)).slice(0, 4)
})

const { title, summary: description } = article.value
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'article' })
</script>

<template>
  <div v-if="article" class="container post">
    <AppBreadcrumb :items="[{ label: 'Blog', to: '/blog' }, { label: article.category }, { label: article.title }]" />
    <BlogHeader />
    <div class="cover">
      <BaseImage :image="article.image" :alt="article.title" priority />
      <div>
        <span>{{ article.category }}</span>
        <h1>{{ article.title }}</h1>
        <p>
          <BaseIcon name="user" :size="16" /> Koçtaş
          <BaseIcon name="calendar" :size="16" /> {{ formatDate(article.date) }}
          <BaseIcon name="clock" :size="16" /> {{ article.readingMinutes }} dakika uzunluğunda
        </p>
      </div>
    </div>
    <div class="columns">
      <article>
        <p>{{ article.summary }}</p>
        <section v-for="(section, index) in article.sections" :id="`bolum-${index + 1}`" :key="section.title">
          <h2>{{ section.title }}</h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </section>
      </article>
      <aside>
        <nav aria-label="İçindekiler">
          <b><BaseIcon name="menu" :size="16" /> İçindekiler</b>
          <a v-for="(section, index) in article.sections" :key="section.title" :href="`#bolum-${index + 1}`">{{ section.title }}</a>
        </nav>
        <PillTabs v-model="tab" :tabs="['Yeni Eklenenler', 'Çok Okunanlar']" />
        <NuxtLink v-for="post in others" :key="post.slug" class="other" :to="`/blog/${post.slug}`">
          <span><BaseImage :image="post.image" alt="" /></span>
          <span><b>{{ post.title }}</b><small>{{ formatDate(post.date) }}</small></span>
        </NuxtLink>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.post {
  padding-bottom: 64px;
}

.cover {
  position: relative;
  height: 480px;
  overflow: hidden;
  border-radius: 18px;
  color: #fff;
}

.cover > div {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  gap: 14px;
  padding: 48px;
  background: linear-gradient(transparent 35%, rgb(0 0 0 / 80%));
}

.cover div > span {
  padding: 6px 14px;
  border-radius: 14px;
  background: var(--color-primary);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
}

h1 {
  font-size: 40px;
  line-height: 1.15;
}

.cover p {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  align-items: start;
  gap: 48px;
  margin-top: 44px;
}

article {
  font-size: 17px;
  line-height: 1.9;
}

h2 {
  margin-block: 40px 14px;
  font-size: 26px;
}

aside {
  position: sticky;
  top: 16px;
  display: grid;
  gap: 18px;
}

aside nav {
  display: grid;
  gap: 4px;
  padding: 20px;
  border-radius: 12px;
  background: var(--color-surface);
}

nav b {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

nav a {
  padding: 8px 12px;
  border-left: 3px solid transparent;
  font-size: 14px;
}

nav a:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

aside :deep(.pills button) {
  flex: 1;
  padding: 10px 8px;
  font-size: 12px;
}

.other {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: 14px;
}

.other > span:first-child {
  height: 72px;
  overflow: hidden;
  border-radius: 8px;
}

.other b {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
}

small {
  color: var(--color-muted);
}

@media (max-width: 1023px) {
  .columns {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 767px) {
  .cover {
    height: 320px;
  }

  .cover > div {
    padding: 20px;
  }

  h1 {
    font-size: 26px;
  }
}
</style>
