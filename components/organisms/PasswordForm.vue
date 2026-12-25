<script setup lang="ts">
const { changePassword } = useAuth()
const { showToast } = useToast()

const { values, errors, touch, validate } = useFormValidation(
  { current: '', next: '' },
  { current: [required('Mevcut şifrenizi yazın')], next: [newPassword] },
)
const emit = defineEmits<{ changed: [] }>()
const isPending = ref(false)
const failure = ref('')

async function submit() {
  if (!validate() || isPending.value) return
  isPending.value = true
  failure.value = ''
  try {
    await changePassword(values.current, values.next)
    showToast('Şifreniz değiştirildi')
    emit('changed')
  } catch (error) {
    const isWrong = error instanceof Error && 'code' in error && ['auth/invalid-credential', 'auth/wrong-password'].includes(String(error.code))
    failure.value = isWrong ? 'Mevcut şifre hatalı.' : authErrorMessage(error)
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <form class="account-form" novalidate @submit.prevent="submit">
    <FormField v-model="values.current" label="Mevcut Şifre*" type="password" autocomplete="current-password" :error="errors.current" @blur="touch('current')" />
    <FormField v-model="values.next" label="Yeni Şifre*" type="password" autocomplete="new-password" :error="errors.next" @blur="touch('next')" />
    <p v-if="failure" role="alert">{{ failure }}</p>
    <BaseButton type="submit" variant="outline" :disabled="isPending"><BaseSpinner v-if="isPending" /> Şifreyi Değiştir</BaseButton>
  </form>
</template>

<style scoped>
p {
  color: var(--color-error);
}
</style>
