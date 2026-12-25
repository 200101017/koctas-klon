<script setup lang="ts">
const slug = String(useRoute().params.slug)
const { getArticle, getBlog } = useCatalog()

const { data: article, error } = await useAsyncData(`blog-${slug}`, () => getArticle(slug))
if (!article.value) throw pageError(error.value, 'Yazı bulunamadı')

const { data: posts } = await useAsyncData('blog', getBlog)
const others = computed(() => posts.value?.filter((post) => post.slug !== slug).slice(0, 3) ?? [])

const { title, summary: description } = article.value
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'article' })
</script>

<template>
  <div v-if="article" class="container">
    <AppBreadcrumb :items="[{ label: 'Yaşayan Evler Blog', to: '/blog' }, { label: article.title }]" />
    <article>
      <span class="cover"><BaseImage :image="article.image" :alt="article.title" priority /></span>
      <small>{{ article.category }} · {{ formatDate(article.date) }} · {{ article.readingMinutes }} dk okuma</small>
      <h1>{{ article.title }}</h1>
      <p class="summary">{{ article.summary }}</p>
      <section v-for="section in article.sections" :key="section.title">
        <h2>{{ section.title }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </section>
    </article>
    <BlogSection v-if="others.length" :posts="others" />
  </div>
</template>

<style scoped>
article {
  display: grid;
  gap: 20px;
  max-width: 820px;
  margin-inline: auto;
  font-size: 17px;
  line-height: 1.7;
}

.cover {
  height: 400px;
  overflow: hidden;
  border-radius: 6px;
}

small {
  color: var(--color-muted);
}

h1 {
  font-size: 34px;
  line-height: 1.2;
}

.summary {
  font-weight: 500;
}

h2 {
  margin-bottom: 6px;
  font-size: 22px;
}

@media (max-width: 767px) {
  .cover {
    height: 220px;
  }

  h1 {
    font-size: 26px;
  }
}
</style>
