<script setup lang="ts">
const { getHome } = useCatalog()
const { data: home, status, error } = await useAsyncData('home', getHome)

const description = 'Mobilya, bahçe, banyo, mutfak ve yapı market ürünleri tek adreste.'
useSeoMeta({ title: 'Koçtaş', description, ogTitle: 'Koçtaş', ogDescription: description })
</script>

<template>
  <div>
    <h1 class="visually-hidden">Koçtaş</h1>
    <AdBanner />
    <template v-if="home">
      <HeroCarousel :groups="home.bannerGroups" />
      <DealSlider title="Mega Haftasonum Fırsatları 🧡" to="/kampanya/firsat-urunleri" :products="home.deals" />
      <PromoGrid :promos="home.topPromos" />
      <template v-for="showcase in home.showcases" :key="showcase.id">
        <ProductSlider :title="showcase.title" :to="showcase.to" :products="showcase.products" />
        <PromoGrid v-if="showcase.promos.length" :promos="showcase.promos" />
      </template>
      <ReviewSection :reviews="home.reviews" />
      <CampaignSection :campaigns="home.campaigns" />
      <PopularCategories :categories="home.popularCategories" />
      <BlogSection :posts="home.blogPosts" />
    </template>
    <p v-else-if="error" class="container">Ana sayfa yüklenemedi. Lütfen tekrar deneyin.</p>
    <p v-else-if="status === 'pending'" class="container">Yükleniyor...</p>
    <ServiceHighlights />
    <AboutText />
  </div>
</template>
