<script setup lang="ts">
import { footerGroups, otherCategories } from '~/config/navigation'

const apps = ["App Store'dan İndirin", "Google Play'den İndirin", 'AppGallery ile Keşfedin']
const cards = ['VISA', 'Mastercard', 'troy', 'World', 'Paraf', 'axess', 'bonus', 'maximum', 'QNB', 'advantage', 'bankkart']
const socials = [
  { name: 'Facebook', short: 'f' },
  { name: 'X', short: 'X' },
  { name: 'Instagram', short: 'ig' },
  { name: 'YouTube', short: '▶' },
  { name: 'LinkedIn', short: 'in' },
]
</script>

<template>
  <footer>
    <div class="links">
      <div class="container">
        <div class="columns">
          <FooterColumn v-for="group in footerGroups" :key="group.title" :group="group" />
        </div>
        <div class="apps">
          <h2>Mobil Uygulamalar</h2>
          <NuxtLink v-for="app in apps" :key="app" to="/mobil-uygulama">{{ app }}</NuxtLink>
        </div>
        <h2 class="other__title">Diğer Kategoriler</h2>
        <ul class="other">
          <li v-for="link in otherCategories" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li>
        </ul>
      </div>
    </div>
    <div class="bottom">
      <div class="container">
        <ul class="cards" aria-label="Geçerli kartlar">
          <li v-for="card in cards" :key="card">{{ card }}</li>
        </ul>
        <div class="legal">
          <span>2026 Koçtaş | Tüm Hakları Saklıdır.</span>
          <ul class="socials">
            <li v-for="social in socials" :key="social.name" role="img" :aria-label="social.name">{{ social.short }}</li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.links {
  padding-block: 32px;
  background: var(--color-surface);
}

.links .container {
  position: relative;
}

.columns {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 24px;
}

h2 {
  font-size: 16px;
  font-weight: 500;
}

.apps {
  position: absolute;
  top: 204px;
  right: 16px;
  display: grid;
  gap: 10px;
  width: calc((100% - 32px - 120px) / 6);
}

.apps a {
  padding: 10px;
  border-radius: 5px;
  background: #000;
  color: #fff;
  font-size: 12px;
  text-align: center;
}

.other__title {
  margin-block: 40px 12px;
}

.other {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px 16px;
}

.bottom {
  padding-block: 32px;
  background: var(--color-surface-strong);
}

.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 32px;
  border-bottom: 1px solid #d9dde3;
}

.cards li {
  display: grid;
  place-items: center;
  width: 80px;
  height: 46px;
  background: #fff;
  font-size: 13px;
  font-weight: 700;
}

.legal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 24px;
  color: var(--color-muted);
}

.socials {
  display: flex;
  gap: 24px;
}

.socials li {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #8b9098;
  color: #fff;
  font-weight: 700;
}

@media (max-width: 1023px) {
  .columns {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .apps {
    position: static;
    width: auto;
    margin-top: 24px;
  }

  .other {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
