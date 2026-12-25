<template>
  <div>
    <AppHeader />
    <main id="icerik" tabindex="-1"><slot /></main>
    <AppFooter />
    <FloatingActions />
    <ToastContainer />
    <MiniCart />
    <QuickViewModal />
  </div>
</template>
