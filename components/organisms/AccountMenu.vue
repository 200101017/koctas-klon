<script setup lang="ts">
import { accountMenuLinks } from '~/config/navigation'

defineProps<{ iconRight?: boolean }>()

const { auth, logout } = useAuth()
const couponCount = Object.keys(coupons).length
</script>

<template>
  <HeaderDropdown :width="200">
    <template #trigger>
      <NuxtLink v-if="auth.user" class="trigger" :class="{ 'trigger--right': iconRight }" to="/hesabim/siparisler" aria-label="Hesabım">
        <BaseIcon :name="iconRight ? 'user-fill' : 'user'" :size="26" /><span><b>Hesabım</b>{{ auth.user.firstName }} {{ auth.user.lastName }}</span>
      </NuxtLink>
      <NuxtLink v-else class="trigger" :class="{ 'trigger--right': iconRight }" to="/giris" aria-label="Giriş yap veya üye ol">
        <BaseIcon name="user" :size="26" /><span><b>Giriş Yap</b>veya Üye Ol</span>
      </NuxtLink>
    </template>

    <div v-if="auth.user" class="hello">
      <p>{{ auth.user.firstName }} {{ auth.user.lastName }}, Hoşgeldin</p>
      <button type="button" @click="logout">Çıkış Yap</button>
    </div>
    <template v-else>
      <NuxtLink class="link" to="/giris">Giriş Yap</NuxtLink>
      <NuxtLink class="link" to="/kayit">Üye Ol</NuxtLink>
    </template>
    <NuxtLink v-for="link in accountMenuLinks" :key="link.to" class="link" :to="link.to">
      {{ link.label }}
      <i v-if="auth.user && link.to === '/hesabim/kuponlarim'" class="count">{{ couponCount }}</i>
      <i v-if="auth.user && link.to === '/hesabim/profil' && profileCompletion(auth.user) < 100" class="dot" title="Eksik bilgi var" />
    </NuxtLink>
  </HeaderDropdown>
</template>

<style scoped>
.trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  white-space: nowrap;
}

.trigger--right {
  flex-direction: row-reverse;
  text-align: right;
}

.trigger span {
  max-width: 90px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trigger b {
  display: block;
  font-size: 12px;
  font-weight: 500;
}

.hello {
  padding: 16px 20px 20px;
}

.hello p {
  margin-bottom: 6px;
  color: var(--color-text-strong);
  font-size: 17px;
  font-weight: 500;
  overflow-wrap: anywhere;
}

.hello button {
  color: var(--color-error);
}

.link {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 10px 20px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-strong);
  font-size: 13px;
  font-weight: 500;
}

.link:hover {
  color: var(--color-primary);
}

.count {
  min-width: 18px;
  height: 18px;
  margin-left: auto;
  border-radius: 9px;
  background: var(--color-primary);
  color: #fff;
  font-size: 11px;
  font-style: normal;
  line-height: 18px;
  text-align: center;
}

.dot {
  align-self: flex-start;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-error);
}

@media (max-width: 1023px) {
  .trigger span {
    display: none;
  }
}
</style>
