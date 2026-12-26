<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
const description = 'Şifrenizi e-posta adresinize gelen bağlantıyla yenileyin.'
useSeoMeta({ title: 'Şifre Sıfırlama', description, ogTitle: 'Şifre Sıfırlama', ogDescription: description, robots: 'noindex' })

const { sendResetEmail } = useAuth()
const { values, errors, touch, validate } = useFormValidation({ email: '' }, { email: [emailAddress] })
const isPending = ref(false)
const isSent = ref(false)
const failure = ref('')

async function submit() {
  if (!validate() || isPending.value) return
  isPending.value = true
  failure.value = ''
  try {
    await sendResetEmail(values.email.trim())
    isSent.value = true
  } catch (error) {
    failure.value = authErrorMessage(error)
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <div class="reset">
    <h1>Şifremi Unuttum</h1>
    <!-- Hesabın var olup olmadığı bilerek söylenmez -->
    <p v-if="isSent" role="status">{{ values.email }} adresine ait bir üyelik varsa, şifre yenileme bağlantısı gönderildi. Gereksiz (spam) klasörüne de bakın.</p>
    <form v-else class="reset" novalidate @submit.prevent="submit">
      <p>E-posta adresinizi yazın, şifrenizi yenileyebileceğiniz bir bağlantı gönderelim.</p>
      <FormField v-model="values.email" label="E-posta*" type="email" placeholder="E-posta" autocomplete="email" :error="errors.email" @blur="touch('email')" />
      <p v-if="failure" class="error" role="alert">{{ failure }}</p>
      <BaseButton type="submit" variant="dark" :disabled="isPending"><BaseSpinner v-if="isPending" /> Bağlantı Gönder</BaseButton>
    </form>
    <NuxtLink to="/giris"><u>Girişe dön</u></NuxtLink>
  </div>
</template>

<style scoped>
.reset {
  display: grid;
  gap: 18px;
}

h1 {
  font-size: 22px;
}

.error {
  color: var(--color-error);
}
</style>
