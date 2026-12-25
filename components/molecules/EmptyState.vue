<script setup lang="ts">
// icon: bir emoji ya da çizim olarak gösterilen 'bag'
defineProps<{ icon: string; title: string; text?: string }>()
</script>

<template>
  <div class="empty">
    <svg v-if="icon === 'bag'" aria-hidden="true" width="44" height="50" viewBox="0 0 44 50">
      <path d="M4 1h36l-3 13H7z" fill="#c98549" />
      <path d="M2 4l5 7h30l5-7v43a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z" fill="#eab567" />
      <path d="M11 22c1 16 21 16 22 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" />
    </svg>
    <span v-else aria-hidden="true">{{ icon }}</span>
    <h2>{{ title }}</h2>
    <p v-if="text">{{ text }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 64px 16px;
  text-align: center;
}

span {
  font-size: 56px;
  line-height: 1;
}

h2 {
  font-size: 20px;
}
</style>
