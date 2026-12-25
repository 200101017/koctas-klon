<script setup lang="ts">
import type { Campaign } from '~/types/catalog'

defineProps<{ campaigns: Campaign[] }>()
</script>

<template>
  <section class="container section">
    <SectionHeader title="Öne Çıkan Kampanyalar" to="/kampanyalar" />
    <ScrollSlider>
      <CampaignCard v-for="campaign in campaigns" :key="campaign.slug" :campaign="campaign" />
    </ScrollSlider>
  </section>
</template>

<style scoped>
.section {
  margin-bottom: 56px;
}
</style>
