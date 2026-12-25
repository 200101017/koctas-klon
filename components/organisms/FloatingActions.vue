<script setup lang="ts">
const isSurpriseVisible = ref(true)
const isScrolled = ref(false)

const onScroll = () => {
  isScrolled.value = window.scrollY > 600
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <div>
    <div v-if="isSurpriseVisible" class="surprise">
      <NuxtLink to="/surpriz-urun"><b>Her Güne 1<br>Sürpriz Ürün!</b> <span aria-hidden="true">🏠</span></NuxtLink>
      <button type="button" aria-label="Kapat" @click="isSurpriseVisible = false"><BaseIcon name="close" :size="12" /></button>
    </div>
    <button v-if="isScrolled" class="to-top" type="button" aria-label="Yukarı çık" @click="scrollToTop">
      <BaseIcon name="arrow-up" />
    </button>
  </div>
</template>

<style scoped>
.surprise {
  position: fixed;
  z-index: 10;
  bottom: 80px;
  left: 16px;
}

.surprise a {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 20px;
  border: 2px solid #fff;
  border-radius: 34px;
  background: #8f1d33;
  box-shadow: 0 2px 8px rgb(0 0 0 / 30%);
  color: #fff;
  font-size: 15px;
  line-height: 1.25;
}

.surprise span {
  font-size: 38px;
  line-height: 1;
}

.surprise button {
  position: absolute;
  top: -10px;
  right: -10px;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border: 2px solid #8f1d33;
  border-radius: 50%;
  background: #fff;
  color: #8f1d33;
}

.to-top {
  position: fixed;
  z-index: 10;
  right: 16px;
  bottom: 20px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--color-primary);
  border-radius: 50%;
  background: #fff;
  color: var(--color-primary);
}

@media (max-width: 767px) {
  .to-top {
    bottom: 80px;
  }
}
</style>
