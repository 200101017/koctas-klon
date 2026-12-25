<script setup lang="ts">
import { accountLinks } from '~/config/navigation'

const { auth, logout } = useAuth()
</script>

<template>
  <div class="account">
    <NuxtLink v-if="auth.user" class="account__link" to="/hesabim/siparisler" aria-label="Hesabım">
      <BaseIcon name="user" :size="26" /><span><b>{{ auth.user.firstName || 'Merhaba' }}</b>Hesabım</span>
    </NuxtLink>
    <NuxtLink v-else class="account__link" to="/giris" aria-label="Giriş yap veya üye ol">
      <BaseIcon name="user" :size="26" /><span><b>Giriş Yap</b>veya Üye Ol</span>
    </NuxtLink>

    <div class="account__menu">
      <template v-if="!auth.user">
        <NuxtLink class="account__strong" to="/giris">Giriş Yap</NuxtLink>
        <NuxtLink class="account__strong" to="/kayit">Üye Ol</NuxtLink>
      </template>
      <NuxtLink v-for="link in accountLinks" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
      <button v-if="auth.user" type="button" @click="logout">Çıkış Yap</button>
    </div>
  </div>
</template>

<style scoped>
.account {
  position: relative;
}

.account__link {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  white-space: nowrap;
}

.account__link span {
  max-width: 110px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.account__link b {
  display: block;
  overflow: hidden;
  font-size: 12px;
  font-weight: 500;
  text-overflow: ellipsis;
}

/* Üst boşluk, fare bağlantıdan menüye geçerken menünün kapanmasını önler */
.account__menu {
  position: absolute;
  z-index: 30;
  top: 100%;
  right: 0;
  display: none;
  width: 230px;
  padding-top: 10px;
}

.account:hover .account__menu,
.account:focus-within .account__menu {
  display: grid;
}

.account__menu > * {
  padding: 10px 16px;
  border-inline: 1px solid var(--color-border);
  background: #fff;
  text-align: left;
}

.account__menu > :first-child {
  border-top: 1px solid var(--color-border);
}

.account__menu > :last-child {
  border-bottom: 1px solid var(--color-border);
}

.account__menu > :hover {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.account__strong {
  font-weight: 700;
}

@media (max-width: 1023px) {
  .account__link span,
  .account:hover .account__menu,
  .account:focus-within .account__menu {
    display: none;
  }
}
</style>
