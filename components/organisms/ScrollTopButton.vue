<script setup lang="ts">
const isScrolled = ref(false)

const onScroll = () => {
  isScrolled.value = window.scrollY > 200
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <button v-if="isScrolled" class="to-top" type="button" aria-label="Yukarı çık" @click="scrollToTop">
    <BaseIcon name="arrow-up" />
  </button>
</template>

<style scoped>
.to-top {
  position: fixed;
  z-index: 10;
  right: 24px;
  bottom: 20px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 2px solid var(--color-primary);
  border-radius: 50%;
  background: #fff;
  color: var(--color-primary);
}

@media (max-width: 767px) {
  .to-top {
    right: 16px;
    bottom: 80px;
  }
}
</style>
