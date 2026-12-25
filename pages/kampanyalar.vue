<script setup lang="ts">
const { getCampaigns } = useCatalog()
const { data: campaigns, error } = await useAsyncData('campaigns', getCampaigns)

const description = 'Devam eden tüm kampanya ve fırsatlar.'
useSeoMeta({ title: 'Kampanyalar', description, ogTitle: 'Kampanyalar', ogDescription: description })
</script>

<template>
  <div class="container campaigns">
    <AppBreadcrumb :items="[{ label: 'Kampanyalar' }]" />
    <h1>Kampanyalar <small v-if="campaigns">Toplamda {{ campaigns.length }} Kampanya</small></h1>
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
  font-size: 24px;
}

small {
  margin-left: 20px;
  font-size: 14px;
  font-weight: 400;
}

.campaigns__grid {
  --card-width: 100%;

  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 56px 36px;
}
</style>
