<script setup lang="ts">
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav aria-label="Sayfa yolu">
    <ol class="breadcrumb">
      <li><NuxtLink to="/" aria-label="Ana sayfa"><BaseIcon name="home" :size="16" /></NuxtLink></li>
      <li v-for="item in items" :key="item.label">
        <BaseIcon name="chevron-right" :size="12" />
        <NuxtLink v-if="item.to" :to="item.to">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  padding-block: 18px;
  font-size: 13px;
}

li {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>
