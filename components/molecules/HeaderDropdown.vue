<script setup lang="ts">
defineProps<{ width: number }>()
</script>

<template>
  <div class="dropdown">
    <slot name="trigger" />
    <div class="dropdown__area">
      <div class="dropdown__panel" :style="{ width: `${width}px` }"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.dropdown {
  position: relative;
}

/* Üst boşluk, fare bağlantıdan panele geçerken panelin kapanmasını önler */
.dropdown__area {
  position: absolute;
  z-index: 30;
  top: 100%;
  right: 0;
  display: none;
  padding-top: 18px;
}

.dropdown:hover .dropdown__area,
.dropdown:has(:focus-visible) .dropdown__area {
  display: block;
}

/* Geniş gölge, panelin altında kalan sayfayı karartır */
.dropdown__panel {
  background: #fff;
  box-shadow: 0 0 0 200vmax rgb(0 0 0 / 40%);
  clip-path: inset(0 -200vmax -200vmax);
}

@media (max-width: 1023px) {
  .dropdown:hover .dropdown__area,
  .dropdown:has(:focus-visible) .dropdown__area {
    display: none;
  }
}
</style>
