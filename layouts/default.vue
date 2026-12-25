<template>
  <div>
    <AppHeader />
    <main id="icerik" tabindex="-1"><slot /></main>
    <AppFooter />
    <FloatingActions />
    <CookieBanner />
    <ToastContainer />
  </div>
</template>
