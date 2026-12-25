<script setup lang="ts">
import { accountLinks } from '~/config/navigation'

const route = useRoute()
const crumbs = computed(() => {
  const link = accountLinks.find((item) => route.path.startsWith(item.to))
  return [{ label: 'Hesabım', to: '/hesabim/siparisler' }, ...(link ? [{ label: link.crumb ?? link.label }] : [])]
})
</script>

<template>
  <div>
    <AppHeader />
    <div class="background">
      <div class="container">
        <AppBreadcrumb :items="crumbs" />
        <div class="account">
          <aside><AccountSidebar /></aside>
          <main id="icerik" tabindex="-1"><slot /></main>
        </div>
      </div>
    </div>
    <AppFooter />
    <CookieBanner />
    <ToastContainer />
  </div>
</template>

<style scoped>
.background {
  padding-block: 16px 48px;
  background: var(--color-surface);
}

.account {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 16px;
}

main {
  min-height: 330px;
  padding: 20px;
  background: #fff;
}

@media (min-width: 1024px) {
  .account {
    grid-template-columns: 350px minmax(0, 1fr);
    gap: 48px;
  }
}
</style>
