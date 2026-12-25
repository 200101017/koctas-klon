<script setup lang="ts">
const cards = ['VISA', 'Mastercard', 'troy', 'World', 'Paraf', 'axess', 'bonus', 'maximum', 'QNB', 'advantage', 'bankkart']
const socials = [
  { name: 'Facebook', short: 'f', to: 'https://www.facebook.com/Koctas/' },
  { name: 'X', short: 'X', to: 'https://www.twitter.com/Koctas/' },
  { name: 'Instagram', short: 'ig', to: 'https://www.instagram.com/koctas/' },
  { name: 'YouTube', short: '▶', to: 'https://www.youtube.com/user/TheKoctastv/' },
  { name: 'LinkedIn', short: 'in', to: 'https://tr.linkedin.com/company/koctas' },
]
</script>

<template>
  <div class="bottom">
    <div class="container">
      <ul class="cards" aria-label="Geçerli kartlar">
        <li v-for="card in cards" :key="card">{{ card }}</li>
      </ul>
      <div class="legal">
        <span>2026 Koçtaş | Tüm Hakları Saklıdır.</span>
        <ul class="socials">
          <li v-for="social in socials" :key="social.name">
            <a :href="social.to" target="_blank" rel="noopener" :aria-label="`${social.name} (yeni sekmede açılır)`">{{ social.short }}</a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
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

.socials a {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #8b9098;
  color: #fff;
  font-weight: 700;
}
</style>
