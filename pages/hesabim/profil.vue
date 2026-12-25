<script setup lang="ts">
useSeoMeta({ title: 'Üyelik Bilgilerim', robots: 'noindex' })

const auth = useAuthStore()
</script>

<template>
  <ProfileForm v-if="auth.user" :user="auth.user" />
</template>
