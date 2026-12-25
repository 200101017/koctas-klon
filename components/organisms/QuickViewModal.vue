<script setup lang="ts">
const ui = useUiStore()

const isOpen = computed({
  get: () => ui.quickViewId !== null,
  set: (value) => {
    if (!value) ui.quickViewId = null
  },
})
</script>

<template>
  <AppModal v-model="isOpen" title="Hızlı Bakış" variant="wide">
    <QuickView v-if="ui.quickViewId" :key="ui.quickViewId" :product-id="ui.quickViewId" @close="isOpen = false" />
  </AppModal>
</template>
