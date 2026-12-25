<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Üye Ol', robots: 'noindex' })
const route = useRoute()
</script>

<template>
  <div>
    <h1 class="visually-hidden">Üye Ol</h1>
    <AuthTabs :query="route.query" />
    <RegisterForm @success="navigateTo(safeRedirect(route.query.devam))" />
  </div>
</template>
