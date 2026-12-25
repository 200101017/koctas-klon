<script setup lang="ts">
import { mainLinks, topBarLinks } from '~/config/navigation'

const ui = useUiStore()
const auth = useAuthStore()
const catalog = useCatalogStore()
const dialog = ref<HTMLDialogElement | null>(null)

// <dialog> odağı menüde tutar, Esc ile kapanır
watch(() => ui.isMobileMenuOpen, (isOpen) => {
  if (isOpen) dialog.value?.showModal()
  else dialog.value?.close()
}, { flush: 'post' })
useAsyncData('categories', catalog.loadCategories, { server: false, lazy: true })
</script>

<template>
  <dialog ref="dialog" class="menu" aria-label="Mobil menü" @close="ui.isMobileMenuOpen = false" @click.self="ui.isMobileMenuOpen = false">
    <nav v-if="ui.isMobileMenuOpen" class="drawer" aria-label="Mobil menü">
      <div class="drawer__head">
        <BaseLogo />
        <button type="button" aria-label="Menüyü kapat" @click="ui.closeMenus()"><BaseIcon name="close" /></button>
      </div>
      <NuxtLink :to="auth.user ? '/hesabim/siparisler' : '/giris'" class="drawer__login">
        <BaseIcon name="user" /> {{ auth.user ? `Merhaba ${auth.user.firstName}, Hesabım` : 'Giriş Yap veya Üye Ol' }}
      </NuxtLink>
      <h3>Kategoriler</h3>
      <NuxtLink v-for="category in catalog.categories" :key="category.slug" :to="`/kategori/${category.slug}`">
        {{ category.icon }} {{ category.name }}
      </NuxtLink>
      <h3>Öne Çıkanlar</h3>
      <NuxtLink v-for="link in mainLinks" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
      <NuxtLink to="/canli-yayin">Koçtaş Live</NuxtLink>
      <NuxtLink to="/asistan">Asistan'a Sor</NuxtLink>
      <h3>Diğer</h3>
      <NuxtLink v-for="link in topBarLinks" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
      <NuxtLink to="/destek">Yardım ve Destek</NuxtLink>
    </nav>
  </dialog>
</template>

<style scoped>
.menu {
  width: min(320px, 88%);
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  color: inherit;
}

.menu::backdrop {
  background: rgb(0 0 0 / 50%);
}

.drawer {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  overflow-y: auto;
  background: #fff;
}

.drawer__head {
  display: flex;
  justify-content: space-between;
  padding: 16px;
}

.drawer > a {
  padding: 11px 16px;
  border-bottom: 1px solid #f3f3f3;
}

.drawer > .drawer__login {
  display: flex;
  gap: 8px;
  background: var(--color-primary);
  color: #fff;
  font-weight: 500;
}

h3 {
  padding: 16px 16px 8px;
  font-size: 13px;
  color: var(--color-muted);
}
</style>
