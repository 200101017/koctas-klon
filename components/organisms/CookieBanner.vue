<script setup lang="ts">
const { consent, save } = useCookieConsent()
const route = useRoute()

// Hazır (SSG) sayfalar çerezi okuyamaz; bu yüzden pencere yalnızca tarayıcıda gösterilir
const isMounted = ref(false)
onMounted(() => {
  isMounted.value = true
})
const isVisible = computed(() => isMounted.value && !consent.value && route.path !== '/cerez-tercihleri')

const choose = (accepted: boolean) => save({ analytics: accepted, marketing: accepted })
</script>

<template>
  <aside v-if="isVisible" class="cookies" aria-label="Çerez izni">
    <span aria-hidden="true">🍪</span>
    <p>Giriş ve sepet için zorunlu çerezler kullanırız. Diğerleri için seçim sizin. <NuxtLink to="/kurumsal/cerez-aydinlatma-metni">Ayrıntılar</NuxtLink></p>
    <div>
      <button type="button" @click="choose(true)">Kabul Et</button>
      <button type="button" @click="choose(false)">Reddet</button>
      <NuxtLink to="/cerez-tercihleri">Tercihleri Yönet</NuxtLink>
    </div>
  </aside>
</template>

<style scoped>
.cookies {
  position: fixed;
  z-index: 20;
  right: 24px;
  bottom: 24px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  width: min(440px, calc(100% - 32px));
  padding: 20px;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 6px 28px rgb(0 0 0 / 25%);
}

.cookies > span {
  font-size: 40px;
  line-height: 1;
}

p a {
  text-decoration: underline;
}

div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  grid-column: 1 / -1;
}

button {
  flex: 1;
  padding: 11px;
  border: 1px solid var(--color-primary);
  border-radius: 5px;
  color: var(--color-primary);
  font-weight: 700;
}

button:first-child {
  background: var(--color-primary);
  color: #fff;
}

div a {
  font-weight: 500;
  text-decoration: underline;
}
</style>
