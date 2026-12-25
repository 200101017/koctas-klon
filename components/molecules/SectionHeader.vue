<script setup lang="ts">
defineProps<{ title: string; to?: string }>()
</script>

<template>
  <div class="section-header">
    <h2>{{ title }}</h2>
    <NuxtLink v-if="to" :to="to">Tümünü Keşfet <BaseIcon name="chevron-right" :size="14" /></NuxtLink>
  </div>
</template>

<style scoped>
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

h2 {
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
}

a {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  color: var(--color-primary);
}

@media (max-width: 767px) {
  .section-header {
    margin-bottom: 16px;
  }

  h2 {
    font-size: 18px;
  }
}
</style>
