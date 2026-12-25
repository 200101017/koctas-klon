<script setup lang="ts">
import type { User } from '~/types/user'

const props = defineProps<{ user: User }>()
const { updateProfile } = useAuth()
const { showToast } = useToast()

const { values, errors, touch, validate } = useFormValidation(
  { firstName: props.user.firstName, lastName: props.user.lastName, phone: props.user.phone },
  { firstName: [required('Adınızı yazın')], lastName: [required('Soyadınızı yazın')], phone: [phoneNumber] },
)
const acceptsMarketing = ref(props.user.acceptsMarketing)
const isPending = ref(false)

async function submit() {
  if (!validate() || isPending.value) return
  isPending.value = true
  try {
    await updateProfile({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      phone: digitsOnly(values.phone),
      email: props.user.email,
      acceptsMarketing: acceptsMarketing.value,
    })
    showToast('Bilgileriniz güncellendi')
  } catch {
    showToast('Bilgiler kaydedilemedi, tekrar deneyin')
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <form class="account-form" novalidate @submit.prevent="submit">
    <FormField v-model="values.firstName" label="Ad*" maxlength="50" autocomplete="given-name" :error="errors.firstName" @blur="touch('firstName')" />
    <FormField v-model="values.lastName" label="Soyad*" maxlength="50" autocomplete="family-name" :error="errors.lastName" @blur="touch('lastName')" />
    <FormField :model-value="user.email" label="E-posta" disabled />
    <FormField v-model="values.phone" label="Cep Telefonu*" type="tel" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
    <BaseCheckbox v-model="acceptsMarketing" label="Kampanyalardan haberdar olmak istiyorum." />
    <BaseButton type="submit" :disabled="isPending"><BaseSpinner v-if="isPending" /> Güncelle</BaseButton>
  </form>
</template>
