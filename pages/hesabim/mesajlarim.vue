<script setup lang="ts">
useSeoMeta({ title: 'Koçtaş Mesajlarım', robots: 'noindex' })

const { auth, updateProfile } = useAuth()
const { showToast } = useToast()
const isPending = ref(false)

async function setMarketing(acceptsMarketing: boolean) {
  if (!auth.user || isPending.value) return
  isPending.value = true
  const { id: _id, ...profile } = auth.user
  try {
    await updateProfile({ ...profile, acceptsMarketing })
    showToast('Tercihiniz kaydedildi')
  } catch {
    showToast('Tercih kaydedilemedi, tekrar deneyin')
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <section v-if="auth.user">
    <h1 class="account-title">Koçtaş Mesajlarım</h1>
    <BaseCheckbox :model-value="auth.user.acceptsMarketing" label="Kampanya ve indirim mesajları almak istiyorum." @update:model-value="setMarketing(Boolean($event))" />
    <EmptyState icon="✉️" title="Mesajınız yok" text="Size gönderilen mesajlar burada görünür." />
  </section>
</template>
