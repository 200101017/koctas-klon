<script setup lang="ts">
const socials = [
  { name: 'Facebook', icon: 'facebook-fill', to: 'https://www.facebook.com/Koctas/' },
  { name: 'Twitter', icon: 'twitter-fill', to: 'https://www.twitter.com/Koctas/' },
  { name: 'Instagram', icon: 'instagram', to: 'https://www.instagram.com/koctas/' },
  { name: 'YouTube', icon: 'youtube-fill', to: 'https://www.youtube.com/user/TheKoctastv/' },
  { name: 'LinkedIn', icon: 'linkedin-fill', to: 'https://tr.linkedin.com/company/koctas' },
]
</script>

<template>
  <div class="bottom">
    <div class="container">
      <div class="partners">
        <svg viewBox="0 0 66 26" width="66" height="26" role="img" aria-label="Koç">
          <path fill="none" stroke="#d9432f" stroke-width="2.200" stroke-linecap="round" d="M9 14a2 2 0 1 1 2-2.500c0 3-2.500 5-5 5s-4.500-2-4.500-5S4 6 7.500 6C13 6 13 17 18 17s5-11 10.500-11c3.500 0 6 2.500 6 5.500s-2 5-4.500 5-5-2-5-5a2 2 0 1 1 2 2.500M13 9.500c1.500-2 3-3.500 5-3.500s3.500 1.500 5 3.500" />
          <text x="38" y="21" fill="#1d1d1b" class="koc" font-size="19">Koç</text>
        </svg>
        <svg viewBox="0 0 32 32" width="32" height="32" role="img" aria-label="B&Q">
          <path fill="#f07c1f" d="M0 0h32v32H0z" />
          <text x="16" y="26" fill="#fff3d6" class="koc" font-size="14" text-anchor="middle">B&amp;Q</text>
        </svg>
      </div>
      <div class="payment">
        <BankCardLogos />
        <NuxtLink class="qr" to="/mobil-uygulama">
          <img src="/qr-mobil-uygulama.svg" alt="Mobil uygulama sayfasının QR kodu" width="50" height="50">
          <small>Mobil Uygulama</small>
        </NuxtLink>
        <p class="award"><b>KINCENTRIC&gt;</b><span><strong>Best</strong> Employers</span><small>TURKEY 2023</small></p>
      </div>
      <div class="legal">
        <span>2026 Koçtaş | Tüm Hakları Saklıdır.</span>
        <ul class="socials">
          <li v-for="social in socials" :key="social.name">
            <a :href="social.to" target="_blank" rel="noopener" :aria-label="`${social.name} (yeni sekmede açılır)`"><BaseIcon :name="social.icon" /></a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bottom {
  padding-block: 28px 32px;
  background: var(--color-surface-strong);
}

.partners {
  display: flex;
  align-items: center;
  gap: 26px;
  margin-bottom: 40px;
}

.koc {
  font-family: Impact, 'Arial Narrow', sans-serif;
}

.payment {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  padding-bottom: 28px;
  border-bottom: 1px solid #d9dde3;
}

.qr {
  display: grid;
  justify-items: center;
  gap: 2px;
  margin-left: auto;
}

.qr small {
  color: #c62828;
  font-size: 7px;
  font-weight: 700;
}

.award {
  display: grid;
  padding-top: 5px;
  border-top: 1px solid #c9d3ee;
  color: #1c2b5e;
  line-height: 1.15;
}

.award b {
  font-size: 11px;
  font-weight: 900;
}

.award span {
  font-size: 16px;
}

.award strong {
  color: #6d8ff0;
}

.award small {
  margin-top: 5px;
  font-size: 7px;
  letter-spacing: 0.5px;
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
}
</style>
