<script setup lang="ts">
import type { Campaign } from '~/types/catalog'

defineProps<{ campaign: Campaign }>()
</script>

<template>
  <NuxtLink class="campaign" :to="`/kampanya/${campaign.slug}`">
    <span class="campaign__art">
      <BaseImage :image="campaign.image" :alt="campaign.title" />
      <strong>{{ campaign.artTitle }}</strong>
    </span>
    <b>{{ campaign.title }}</b>
    <span class="campaign__cta">Alışverişe Başla <BaseCircleArrow :size="22" /></span>
  </NuxtLink>
</template>

<style scoped>
.campaign {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: var(--card-width, 285px);
  font-size: 16px;
}

.campaign__art {
  position: relative;
  display: block;
  height: 180px;
  overflow: hidden;
  border-radius: 6px;
}

.campaign__art strong {
  position: absolute;
  inset: auto 0 0;
  padding: 8px 12px;
  background: rgb(0 0 0 / 30%);
  color: #fff;
}

.campaign__cta {
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
}
</style>
