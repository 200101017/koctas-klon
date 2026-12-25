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
    <button class="login__google" type="button" aria-label="Google ile giriş yap" :disabled="isPending" @click="run(loginWithGoogle)">
      <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
        <path fill="#ea4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z" />
        <path fill="#4285f4" d="M46.980 24.550c0-1.570-.150-3.090-.380-4.550H24v9.020h12.940c-.580 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z" />
        <path fill="#fbbc05" d="M10.530 28.590a14.500 14.500 0 0 1 0-9.180l-7.980-6.190a24 24 0 0 0 0 21.560z" />
        <path fill="#34a853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z" />
      </svg>
    </button>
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
