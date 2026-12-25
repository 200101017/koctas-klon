<script setup lang="ts">
import { mainLinks, topBarLinks } from '~/config/navigation'

const ui = useUiStore()
const route = useRoute()
const { cart } = useCart()
const { getSuggestions } = useCatalog()

const searchTerm = ref('')
const debouncedTerm = useDebounce(searchTerm)
const { data: suggestions } = useAsyncData(
  'search-suggestions',
  async () => (debouncedTerm.value.trim().length >= 2 ? await getSuggestions(debouncedTerm.value.trim()) : null),
  { server: false, lazy: true, watch: [debouncedTerm] },
)

// Sayfa değişince açık menüleri kapat
watch(() => route.fullPath, () => ui.closeMenus())
// Filtre seçmek yalnızca sorguyu değiştirir; panel o sırada açık kalmalı
watch(() => route.path, () => {
  ui.isFilterOpen = false
})

function search(term: string) {
  if (term) navigateTo({ path: '/arama', query: { q: term } })
}
</script>

<template>
  <header class="header">
    <div class="top">
      <div class="container top__inner">
        <NuxtLink class="top__offer" to="/kampanya/taksit-firsati">
          <span>5.000 TL VE ÜZERİNE</span>
          <b>PEŞİN FİYATINA 7 TAKSİT!</b>
        </NuxtLink>
        <nav class="top__links" aria-label="Üst menü">
          <NuxtLink v-for="link in topBarLinks" :key="link.to" :to="link.to">
            <BaseIcon v-if="link.icon" :name="link.icon" :size="18" /> {{ link.label }}
          </NuxtLink>
          <NuxtLink class="top__help" to="/destek"><BaseIcon name="headset" :size="16" /> Yardım ve Destek</NuxtLink>
        </nav>
      </div>
    </div>

    <div class="container main">
      <button class="main__menu" type="button" aria-label="Menüyü aç" @click="ui.isMobileMenuOpen = true">
        <BaseIcon name="menu" :size="26" />
      </button>
      <NuxtLink class="main__logo" to="/" aria-label="Koçtaş ana sayfa"><BaseLogo /></NuxtLink>
      <SearchBar v-model="searchTerm" class="main__search" :suggestions="suggestions" @search="search" />
      <div class="main__actions">
        <NuxtLink to="/magazalar" aria-label="Konum seç">
          <BaseIcon name="pin" :size="26" /><span><b>Konum</b>Konum Seç</span>
        </NuxtLink>
        <AccountMenu />
        <NuxtLink to="/sepet" aria-label="Sepetim" class="main__cart">
          <BaseIcon name="cart" :size="26" /><i>{{ cart.count }}</i><span><b>Sepetim</b></span>
        </NuxtLink>
      </div>
    </div>

    <nav class="container nav" aria-label="Ana menü">
      <button type="button" :aria-expanded="ui.isMegaMenuOpen" @click="ui.isMegaMenuOpen = !ui.isMegaMenuOpen">
        Tüm Kategoriler <BaseIcon name="chevron-down" :size="16" />
      </button>
      <NuxtLink v-for="link in mainLinks" :key="link.to" :to="link.to" :style="{ color: link.color }">{{ link.label }}</NuxtLink>
      <NuxtLink class="nav__live" to="/canli-yayin">koçtaş<b>live</b></NuxtLink>
      <NuxtLink class="nav__assistant" to="/asistan">🤖 ASİSTAN'A SOR</NuxtLink>
    </nav>

    <MegaMenu />
    <MobileMenu />
  </header>
</template>

<style scoped>
.header {
  position: relative;
  border-bottom: 1px solid var(--color-border);
}

.top {
  background: var(--color-surface);
}

.top__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 50px;
}

.top__offer {
  color: var(--color-primary);
  line-height: 1.2;
  text-align: center;
}

.top__offer span {
  display: table;
  margin-inline: auto;
  padding: 1px 8px;
  border-radius: 10px;
  background: var(--color-primary);
  color: #fff;
  font-size: 11px;
}

.top__offer b {
  font-size: 14px;
}

.top__links {
  display: flex;
  align-items: center;
  font-size: 12px;
}

.top__links a {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-right: 1px solid var(--color-border);
}

.top__links .top__help {
  margin-left: 10px;
  border: 1px solid var(--color-primary);
  border-radius: 30px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-weight: 500;
}

.main {
  display: flex;
  align-items: center;
  gap: 22px;
  height: 74px;
}

.main__menu {
  display: none;
}

.main__search {
  max-width: 650px;
}

.main__actions {
  display: flex;
  gap: 28px;
  margin-left: auto;
}

.main__actions > a {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  white-space: nowrap;
}

.main__actions > a b {
  display: block;
  font-size: 12px;
  font-weight: 500;
}

.main__cart i {
  position: absolute;
  top: -8px;
  left: 14px;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  background: var(--color-primary);
  color: #fff;
  font-style: normal;
  line-height: 18px;
  text-align: center;
}

.nav {
  display: flex;
  align-items: center;
  gap: 22px;
  height: 40px;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
}

.nav button {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav__live {
  color: var(--color-primary);
  font-size: 18px;
  font-weight: 700;
}

.nav__live b {
  color: var(--color-text-strong);
}

.nav__assistant {
  padding: 4px 12px;
  border-radius: 16px;
  background: #fdebe0;
  color: var(--color-primary);
}

@media (max-width: 1199px) {
  .nav {
    overflow-x: auto;
    scrollbar-width: none;
  }

  .top__links a:not(.top__help) {
    padding-inline: 6px;
  }
}

@media (max-width: 1023px) {
  .top__links,
  .nav,
  .main__actions > a span {
    display: none;
  }

  .top__inner {
    justify-content: center;
  }

  .main {
    flex-wrap: wrap;
    gap: 12px;
    height: auto;
    padding-block: 12px;
  }

  .main__menu {
    display: block;
  }

  .main__actions {
    gap: 16px;
  }

  .main__search {
    order: 1;
    max-width: none;
  }
}
</style>
