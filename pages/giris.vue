<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
const description = 'Koçtaş hesabınıza giriş yapın, siparişlerinizi ve favorilerinizi görün.'
useSeoMeta({ title: 'Giriş Yap', description, ogTitle: 'Giriş Yap', ogDescription: description, robots: 'noindex' })
const route = useRoute()
</script>

<template>
  <div>
    <h1 class="visually-hidden">Giriş Yap</h1>
    <AuthTabs :query="route.query" />
    <LoginForm @success="navigateTo(safeRedirect(route.query.devam))" />
  </div>
</template>
