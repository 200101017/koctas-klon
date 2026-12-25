<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ title: string; to: string; products: Product[] }>()
const ui = useUiStore()
const { addById } = useCart()
const countdown = useWeeklyCountdown()
</script>

<template>
  <section class="container">
    <div class="deals">
      <header>
        <h2>{{ title }}</h2>
        <div class="countdown" role="timer" aria-label="Fırsatların bitmesine kalan süre">
          <template v-if="countdown">
            <span><b>{{ countdown.days }}</b>Gün</span><i>:</i>
            <span><b>{{ countdown.hours }}</b>Saat</span><i>:</i>
            <span><b>{{ countdown.minutes }}</b>Dakika</span><i>:</i>
            <span><b>{{ countdown.seconds }}</b>Saniye</span>
          </template>
        </div>
        <NuxtLink :to="to">Tümünü Keşfet <BaseIcon name="chevron-right" :size="14" /></NuxtLink>
      </header>
      <ScrollSlider>
        <ProductCard v-for="product in products" :key="product.id" :product="product" quick-view buyable @quick-view="ui.quickViewId = $event" @add="addById" />
      </ScrollSlider>
    </div>
  </section>
</template>

<style scoped>
section {
  margin-top: 44px;
}

.deals {
  padding: 20px;
  border-radius: 8px;
  background: #cf3434;
}

header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  min-height: 48px;
  margin-bottom: 14px;
  color: #fff;
}

h2 {
  font-size: 26px;
}

.countdown {
  display: flex;
  gap: 8px;
  min-width: 190px;
}

.countdown span {
  display: grid;
  min-width: 34px;
  font-size: 11px;
  text-align: center;
}

.countdown b {
  font-size: 21px;
  letter-spacing: 2px;
  line-height: 1.2;
}

.countdown i {
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
}

a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  justify-self: end;
}

.deals :deep(.card) {
  --card-width: 185px;
}

@media (max-width: 767px) {
  .deals {
    padding: 12px;
  }

  header {
    grid-template-columns: 1fr auto;
  }

  h2 {
    font-size: 18px;
  }

  .countdown {
    grid-row: 2;
  }

  .deals :deep(.card) {
    --card-width: 158px;
  }
}
</style>
