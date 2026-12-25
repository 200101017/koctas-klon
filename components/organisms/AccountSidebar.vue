<script setup lang="ts">
import { accountLinks } from '~/config/navigation'

const { auth, logout } = useAuth()
</script>

<template>
  <nav class="sidebar" aria-label="Hesap menüsü">
    <p v-if="auth.user"><small>Merhaba</small>{{ auth.user.firstName }} {{ auth.user.lastName }}</p>
    <NuxtLink v-for="link in accountLinks" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
    <button type="button" @click="logout">Çıkış Yap</button>
  </nav>
</template>

<style scoped>
.sidebar {
  display: grid;
  border: 1px solid var(--color-border);
  border-radius: 6px;
}

p {
  padding: 16px;
  border-bottom: 1px solid var(--color-border);
  font-weight: 700;
  overflow-wrap: anywhere;
}

small {
  display: block;
  font-weight: 400;
}

a,
button {
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border);
}

button {
  border-bottom: 0;
  text-align: left;
}

.router-link-active {
  color: var(--color-primary);
  font-weight: 700;
}

/* Mobilde menü, yer kaplamasın diye yatay kaydırılır */
@media (max-width: 1023px) {
  .sidebar {
    display: flex;
    overflow-x: auto;
  }

  p {
    display: none;
  }

  a,
  button {
    border-bottom: 0;
    white-space: nowrap;
  }
}
</style>
