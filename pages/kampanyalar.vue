<script setup lang="ts">
const { getCampaigns } = useCatalog()
const { data: campaigns, error } = await useAsyncData('campaigns', getCampaigns)

const description = 'Devam eden tüm kampanya ve fırsatlar.'
useSeoMeta({ title: 'Kampanyalar', description, ogTitle: 'Kampanyalar', ogDescription: description })
</script>

<template>
  <div class="container campaigns">
    <AppBreadcrumb :items="[{ label: 'Kampanyalar' }]" />
    <h1>Kampanyalar</h1>
    <EmptyState v-if="error" icon="⚠️" title="Kampanyalar yüklenemedi" text="Lütfen biraz sonra tekrar deneyin." />
    <div v-else class="campaigns__grid">
      <CampaignCard v-for="campaign in campaigns" :key="campaign.slug" :campaign="campaign" />
    </div>
  </div>
</template>

<style scoped>
.campaigns {
  padding-bottom: 48px;
}

h1 {
  margin-bottom: 20px;
  font-size: 26px;
}

.campaigns__grid {
  --card-width: 100%;

  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 28px 20px;
}
</style>
