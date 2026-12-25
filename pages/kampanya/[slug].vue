<script setup lang="ts">
const slug = String(useRoute().params.slug)
const { getCampaign } = useCatalog()

const { data: campaign, error: campaignError } = await useAsyncData(`campaign-${slug}`, () => getCampaign(slug))
if (!campaign.value) throw pageError(campaignError.value, 'Kampanya bulunamadı')

const { ready, list, status, error, filters, updateFilters, clearFilters } = useProducts(() => campaign.value?.filter ?? {})
await ready

const { title } = campaign.value
const description = `${title} kampanyasındaki ürünler.`
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <div v-if="campaign" class="container">
    <AppBreadcrumb :items="[{ label: 'Kampanyalar', to: '/kampanyalar' }, { label: campaign.title }]" />
    <div class="cover">
      <BaseImage :image="campaign.image" :alt="campaign.title" />
      <strong>{{ campaign.artTitle }}</strong>
    </div>
    <ProductListing
      :title="campaign.title"
      :list="list"
      :is-loading="status === 'pending'"
      :has-error="Boolean(error)"
      :filters="filters"
      :default-sort="campaign.filter.sort"
      @update="updateFilters"
      @clear="clearFilters"
    />
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  height: 200px;
  margin-bottom: 24px;
  overflow: hidden;
  border-radius: 6px;
}

strong {
  position: absolute;
  top: 50%;
  left: 40px;
  color: #fff;
  font-size: 34px;
  text-shadow: 0 2px 6px rgb(0 0 0 / 40%);
  transform: translateY(-50%);
}

@media (max-width: 767px) {
  .cover {
    height: 130px;
  }

  strong {
    left: 16px;
    font-size: 20px;
  }
}
</style>
