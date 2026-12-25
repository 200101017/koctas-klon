<script setup lang="ts">
const photo = findImage('banner-b3')
const background = photo ? `linear-gradient(rgb(0 0 0 / 78%), rgb(0 0 0 / 78%)), url("${photo}") center / cover` : undefined
</script>

<template>
  <div>
    <AppHeader />
    <main id="icerik" tabindex="-1" class="auth" :style="{ background }">
      <div class="container auth__inner">
        <div class="auth__card"><slot /></div>
        <AuthPromo />
      </div>
    </main>
    <AppFooter />
    <ToastContainer />
  </div>
</template>

<style scoped>
.auth {
  padding-block: 48px;
  background: #262627;
}

.auth__inner {
  display: grid;
  grid-template-columns: minmax(0, 555px) minmax(0, 1fr);
  gap: 50px;
}

.auth__card {
  min-height: 600px;
  padding: 48px clamp(20px, 9%, 100px);
  border-radius: 4px;
  background: #fff;
}

@media (max-width: 1023px) {
  .auth {
    padding-block: 16px;
  }

  .auth__inner {
    grid-template-columns: minmax(0, 555px);
    justify-content: center;
  }

  .auth__card {
    min-height: 0;
    padding-block: 24px;
  }
}
</style>
