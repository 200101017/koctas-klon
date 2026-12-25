<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()
const { register } = useAuth()

const { values, errors, touch, validate } = useFormValidation(
  { firstName: '', lastName: '', email: '', phone: '', password: '' },
  {
    firstName: [required('Adınızı yazın')],
    lastName: [required('Soyadınızı yazın')],
    email: [emailAddress],
    phone: [phoneNumber],
    password: [newPassword],
  },
)
const hasReadNotice = ref(false)
const acceptsMarketing = ref(false)
const noticeError = ref('')
const isPending = ref(false)
const failure = ref('')

async function submit() {
  noticeError.value = hasReadNotice.value ? '' : 'Devam etmek için aydınlatma metnini onaylayın'
  if (!validate() || !hasReadNotice.value || isPending.value) return
  isPending.value = true
  failure.value = ''
  try {
    await register({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      phone: digitsOnly(values.phone),
      password: values.password,
      acceptsMarketing: acceptsMarketing.value,
    })
    useUiStore().isWelcomeOpen = true
    emit('success')
  } catch (error) {
    failure.value = authErrorMessage(error)
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <form class="register" novalidate @submit.prevent="submit">
    <FormField v-model="values.firstName" label="Ad*" placeholder="Ad" maxlength="50" autocomplete="given-name" :error="errors.firstName" @blur="touch('firstName')" />
    <FormField v-model="values.lastName" label="Soyad*" placeholder="Soyad" maxlength="50" autocomplete="family-name" :error="errors.lastName" @blur="touch('lastName')" />
    <FormField v-model="values.email" label="E-posta*" type="email" placeholder="E-posta" autocomplete="email" :error="errors.email" @blur="touch('email')" />
    <FormField v-model="values.phone" label="Cep Telefonu*" type="tel" placeholder="05XX XXX XX XX" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
    <FormField v-model="values.password" label="Şifre*" type="password" placeholder="En az 8 karakter" autocomplete="new-password" :error="errors.password" @blur="touch('password')" />
    <div>
      <BaseCheckbox v-model="hasReadNotice" label="Aydınlatma metnini okudum ve onaylıyorum." />
      <NuxtLink to="/kurumsal/aydinlatma-metni" target="_blank">Aydınlatma metnini aç</NuxtLink>
      <small v-if="noticeError" role="alert">{{ noticeError }}</small>
    </div>
    <BaseCheckbox v-model="acceptsMarketing" label="Kampanya ve indirimlerden e-posta ve SMS ile haberdar olmak istiyorum." />
    <p v-if="failure" class="register__error" role="alert">{{ failure }}</p>
    <BaseButton type="submit" variant="dark" :disabled="isPending"><BaseSpinner v-if="isPending" /> Üye Ol</BaseButton>
  </form>
</template>

<style scoped>
.register {
  display: grid;
  gap: 18px;
}

a {
  margin-left: 24px;
  text-decoration: underline;
}

small {
  display: block;
}

small,
.register__error {
  color: var(--color-error);
}
</style>
