<script setup lang="ts">
import type { ImageSource } from '~/types/catalog'

defineProps<{ image: ImageSource; label: string }>()
</script>

<template>
  <div class="page-banner">
    <BaseImage :image="image" :alt="label" priority />
    <strong>{{ label }}</strong>
  </div>
</template>

<style scoped>
.page-banner {
  position: relative;
  height: 188px;
  overflow: hidden;
}

/* Sola bakan ok biçimindeki turuncu etiket */
strong {
  position: absolute;
  top: 30px;
  right: 0;
  padding: 16px 32px 16px 56px;
  background: var(--color-primary);
  clip-path: polygon(28px 0, 100% 0, 100% 100%, 28px 100%, 0 50%);
  color: #fff;
  font-size: 32px;
}

@media (max-width: 767px) {
  .page-banner {
    height: 130px;
  }

  strong {
    font-size: 20px;
  }
}
</style>
