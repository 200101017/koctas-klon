<script setup lang="ts">
const steps = [
  { label: 'Sepetim', icon: 'cart-fill' },
  { label: 'Teslimat', icon: 'pin-fill' },
  { label: 'Ödeme', icon: 'card-fill' },
]
const route = useRoute()
const activeStep = computed(() => {
  if (route.path === '/sepet') return 0
  return route.path === '/odeme/teslimat' || route.path === '/odeme/kargo' ? 1 : 2
})
</script>

<template>
  <div class="checkout">
    <header>
      <div class="container inner">
        <NuxtLink to="/" aria-label="Ana sayfa"><BaseLogo /></NuxtLink>
        <ol>
          <li v-for="(step, index) in steps" :key="step.label" :class="{ done: index <= activeStep }" :aria-current="index === activeStep ? 'step' : undefined">
            <span><BaseIcon :name="step.icon" /></span>{{ step.label }}
          </li>
        </ol>
        <AccountMenu icon-right />
      </div>
    </header>
    <main id="icerik" tabindex="-1"><slot /></main>
    <footer><FooterBottom /></footer>
    <ToastContainer />
  </div>
</template>

<style scoped>
.checkout {
  min-height: 100vh;
  background: var(--color-surface);
}

main {
  min-height: 60vh;
}

header {
  background: #fff;
}

.inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px 40px;
  padding-block: 16px;
}

ol {
  display: flex;
  flex: 1;
  justify-content: space-between;
  max-width: 560px;
}

li {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 6px;
}

li span {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 4px;
  background: var(--color-surface-strong);
  color: #6b6b6b;
}

li:not(:first-child)::before {
  position: absolute;
  top: 16px;
  right: calc(100% + 60px);
  width: 62px;
  height: 2px;
  background: repeating-linear-gradient(90deg, #c9c9c9 0 2px, transparent 2px 8px);
  content: '';
}

.done span {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

@media (max-width: 767px) {
  .inner {
    flex-wrap: wrap;
  }

  ol {
    order: 1;
    flex-basis: 100%;
  }

  li:not(:first-child)::before {
    right: calc(100% + 8px);
    width: 50px;
  }
}
</style>
