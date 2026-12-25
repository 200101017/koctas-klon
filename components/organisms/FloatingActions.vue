<script setup lang="ts">
const isSurpriseVisible = ref(true)
</script>

<template>
  <div v-if="isSurpriseVisible" class="surprise">
    <NuxtLink to="/surpriz-urun"><b>Her Güne 1<br>Sürpriz Ürün!</b> <span aria-hidden="true">🏠</span></NuxtLink>
    <button type="button" aria-label="Kapat" @click="isSurpriseVisible = false"><BaseIcon name="close" :size="12" /></button>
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
</style>
