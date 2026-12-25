<template>
  <div>
    <AppHeader />
    <div class="container account">
      <aside><AccountSidebar /></aside>
      <main id="icerik" tabindex="-1"><slot /></main>
    </div>
    <AppFooter />
    <ToastContainer />
  </div>
</template>

<style scoped>
.account {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  padding-block: 24px;
}

@media (min-width: 1024px) {
  .account {
    grid-template-columns: 260px minmax(0, 1fr);
  }
}
</style>
