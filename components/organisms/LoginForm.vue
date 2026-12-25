<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()
const { login, loginWithGoogle } = useAuth()

const { values, errors, touch, validate } = useFormValidation(
  { email: '', password: '' },
  { email: [emailAddress], password: [required('Şifrenizi yazın')] },
)
const remember = ref(true)
const isPending = ref(false)
const failure = ref('')

async function run(action: () => Promise<void>) {
  if (isPending.value) return
  isPending.value = true
  failure.value = ''
  try {
    await action()
    emit('success')
  } catch (error) {
    failure.value = authErrorMessage(error)
  } finally {
    isPending.value = false
  }
}

function submit() {
  if (validate()) run(() => login(values.email.trim(), values.password, remember.value))
}
</script>

<template>
  <form class="login" novalidate @submit.prevent="submit">
    <FormField v-model="values.email" label="E-posta*" type="email" placeholder="E-posta" autocomplete="email" :error="errors.email" @blur="touch('email')" />
    <FormField v-model="values.password" label="Şifre" type="password" placeholder="Şifre" autocomplete="current-password" :error="errors.password" @blur="touch('password')" />
    <div class="login__row">
      <BaseCheckbox v-model="remember" label="Beni Hatırla" />
      <NuxtLink to="/sifre-sifirlama">Şifremi unuttum</NuxtLink>
    </div>
    <p v-if="failure" class="login__error" role="alert">{{ failure }}</p>
    <BaseButton type="submit" variant="dark" :disabled="isPending"><BaseSpinner v-if="isPending" /> Giriş Yap</BaseButton>
    <p class="login__or">VEYA</p>
    <button class="login__google" type="button" aria-label="Google ile giriş yap" :disabled="isPending" @click="run(loginWithGoogle)">G</button>
  </form>
</template>

<style scoped>
.login {
  display: grid;
  gap: 18px;
}

.login__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.login__row a {
  text-decoration: underline;
}

.login__error {
  color: var(--color-error);
}

.login__or {
  display: flex;
  align-items: center;
  gap: 24px;
  font-weight: 500;
}

.login__or::before,
.login__or::after {
  flex: 1;
  border-top: 1px solid #ccc;
  content: '';
}

.login__google {
  justify-self: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--color-muted);
  border-radius: 50%;
  color: var(--color-info);
  font-size: 20px;
  font-weight: 700;
}
</style>
