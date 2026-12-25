<script setup lang="ts">
import { accountLinks } from '~/config/navigation'

const { auth, logout } = useAuth()
const completion = computed(() => (auth.user ? profileCompletion(auth.user) : 0))
</script>

<template>
  <div class="sidebar">
    <div v-if="auth.user" class="me">
      <span class="me__ring" :style="{ '--percent': `${completion}%` }">
        <span><BaseIcon name="home" :size="26" /></span>
        <small>{{ completion }}%</small>
      </span>
      <div>
        <p>{{ auth.user.firstName }} {{ auth.user.lastName }}</p>
        <NuxtLink v-if="completion < 100" to="/hesabim/profil">Profilini tamamla</NuxtLink>
        <button type="button" @click="logout">Çıkış Yap</button>
      </div>
    </div>
    <nav aria-label="Hesap menüsü">
      <NuxtLink v-for="link in accountLinks" :key="link.to" :to="link.to">
        {{ link.label }} <BaseIcon class="arrow" name="chevron-right" :size="14" />
      </NuxtLink>
    </nav>
  </div>
</template>

<style scoped>
.sidebar {
  background: #fff;
}

.me {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
}

/* Turuncu halka, doldurulan bilgilerin oranını gösterir */
.me__ring {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: conic-gradient(var(--color-primary) var(--percent), #f9dcc4 0);
}

.me__ring > span {
  display: grid;
  place-items: center;
  width: 74px;
  height: 74px;
  border: 4px solid #fff;
  border-radius: 50%;
  background: #f9dcc4;
  color: var(--color-primary);
}

.me__ring small {
  position: absolute;
  bottom: -2px;
  padding: 2px 6px;
  background: #3b76e0;
  color: #fff;
  font-size: 11px;
}

.me p {
  font-size: 17px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.me a {
  display: block;
  margin-block: 2px;
  color: #3b76e0;
}

.me button {
  color: var(--color-error);
}

nav a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
  border-top: 1px solid #f1f1f1;
  color: var(--color-text-strong);
  font-weight: 500;
}

.arrow {
  display: none;
}

nav .router-link-active {
  padding-inline: 30px;
  color: #3b76e0;
}

.router-link-active .arrow {
  display: block;
}

/* Mobilde menü, yer kaplamasın diye yatay kaydırılır */
@media (max-width: 1023px) {
  nav {
    display: flex;
    overflow-x: auto;
    border-top: 1px solid #f1f1f1;
    scrollbar-width: none;
  }

  nav a,
  nav .router-link-active {
    padding: 14px 16px;
    border-top: 0;
    white-space: nowrap;
  }

  .router-link-active .arrow {
    display: none;
  }
}
</style>
