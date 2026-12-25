<script setup lang="ts">
const props = defineProps<{ store: 'apple' | 'google' | 'huawei' }>()

const texts = {
  apple: { name: 'App Store’dan', note: 'İndirin' },
  google: { name: 'Google Play', note: 'İNDİRİN' },
  huawei: { name: 'AppGallery', note: 'ile KEŞFEDİN' },
}
const text = computed(() => texts[props.store])
</script>

<template>
  <NuxtLink class="badge" to="/mobil-uygulama">
    <svg v-if="store === 'apple'" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#fff" d="M12.152 6.896c-.948 0-2.415-1.078-3.960-1.040-2.040.027-3.910 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.090 1.013 1.454 2.208 3.090 3.792 3.039 1.520-.065 2.090-.987 3.935-.987 1.831 0 2.350.987 3.960.948 1.637-.026 2.676-1.480 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.220-4.857-.026-3.040 2.480-4.494 2.597-4.559-1.429-2.090-3.623-2.324-4.390-2.376-2-.156-3.675 1.090-4.610 1.090zM15.530 3.830c.843-1.012 1.400-2.427 1.245-3.830-1.207.052-2.662.805-3.532 1.818-.780.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
    <svg v-else-if="store === 'google'" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285f4" d="M3 1.500v21L13.500 12z" />
      <path fill="#34a853" d="M3 1.500 13.500 12l3.300-3.300z" />
      <path fill="#ea4335" d="M3 22.500 13.500 12l3.300 3.300z" />
      <path fill="#fbbc04" d="M16.800 8.700 13.500 12l3.300 3.300L22.500 12z" />
    </svg>
    <svg v-else viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#c7212f" />
      <path fill="none" stroke="#fff" stroke-width="1.400" stroke-linecap="round" d="M8.500 5a3.500 3.500 0 0 0 7 0" />
      <text x="12" y="17" fill="#fff" font-size="5" font-weight="700" text-anchor="middle">HUAWEI</text>
    </svg>
    <span class="badge__text" :class="{ 'badge__text--note-first': store === 'google' }">
      <b>{{ text.name }}</b>
      <small>{{ text.note }}</small>
    </span>
  </NuxtLink>
</template>

<style scoped>
.badge {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 152px;
  height: 40px;
  padding-inline: 8px;
  border-radius: 4px;
  background: #000;
  color: #fff;
  white-space: nowrap;
}

svg {
  flex: none;
  width: 25px;
  height: 25px;
}

.badge__text {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
}

.badge__text--note-first {
  flex-direction: column-reverse;
}

b {
  font-size: 17px;
  font-weight: 500;
}

small {
  font-size: 9px;
}
</style>
