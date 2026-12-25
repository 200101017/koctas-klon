<script setup lang="ts">
useSeoMeta({ title: 'Koçtaş Üyeliğim', robots: 'noindex' })

const { auth, logout } = useAuth()
const benefits = [
  { icon: 'card', text: 'Üyelere özel kuponlar', to: '/hesabim/kuponlarim' },
  { icon: 'truck', text: 'Sipariş takibi ve iptal', to: '/hesabim/siparisler' },
  { icon: 'home', text: 'Favori listeleri', to: '/hesabim/favoriler' },
]
</script>

<template>
  <section v-if="auth.user">
    <h1 class="account-title">Koçtaş Üyeliğim</h1>
    <p>{{ auth.user.email }} adresiyle üyesiniz.</p>
    <ul>
      <li v-for="benefit in benefits" :key="benefit.to"><NuxtLink :to="benefit.to"><BaseIcon :name="benefit.icon" :size="34" /> {{ benefit.text }}</NuxtLink></li>
    </ul>
    <p>Üyeliğinizi sonlandırmak isterseniz <NuxtLink class="link" to="/destek">Bize Ulaşın</NuxtLink> sayfasından yazabilirsiniz.</p>
    <BaseButton variant="outline" @click="logout">Çıkış Yap</BaseButton>
  </section>
</template>

<style scoped>
section {
  display: grid;
  justify-items: start;
  gap: 20px;
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  width: 100%;
}

li a {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: 24px 12px;
  background: var(--color-primary-soft);
  font-weight: 500;
  text-align: center;
}

svg {
  color: var(--color-primary);
}

.link {
  text-decoration: underline;
}
</style>
