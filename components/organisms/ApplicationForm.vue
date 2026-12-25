<script setup lang="ts">
import type { ApplicationType } from '~/types/content'

const props = defineProps<{ type: ApplicationType; title: string }>()
const { sendApplication } = useCatalog()

const { values, errors, touch, validate } = useFormValidation(
  { name: '', email: '', phone: '', message: '' },
  {
    name: [required('Adınızı yazın')],
    email: [emailAddress],
    phone: [phoneNumber],
    message: [minLength(10, 'En az 10 karakter yazın')],
  },
)
const isPending = ref(false)
const failed = ref(false)
const reference = ref('')

async function submit() {
  if (!validate() || isPending.value) return
  isPending.value = true
  failed.value = false
  try {
    reference.value = (await sendApplication({ type: props.type, ...values })).reference
  } catch {
    failed.value = true
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <section class="apply">
    <h2>{{ title }}</h2>
    <div v-if="reference" class="apply__done" role="status">
      <BaseIcon name="check" :size="32" />
      <p><b>Formunuz alındı.</b> Başvuru numaranız: {{ reference }}</p>
      <p>Bu site örnek olduğu için bilgileriniz saklanmaz ve kimseye iletilmez.</p>
    </div>
    <form v-else novalidate @submit.prevent="submit">
      <FormField v-model="values.name" label="Ad Soyad / Firma*" maxlength="100" autocomplete="name" :error="errors.name" @blur="touch('name')" />
      <FormField v-model="values.email" label="E-posta*" type="email" autocomplete="email" :error="errors.email" @blur="touch('email')" />
      <FormField v-model="values.phone" label="Telefon*" type="tel" placeholder="05XX XXX XX XX" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
      <FormField v-model="values.message" label="Mesajınız*" :error="errors.message">
        <BaseTextarea v-model="values.message" label="Mesajınız" maxlength="1000" :invalid="Boolean(errors.message)" @blur="touch('message')" />
      </FormField>
      <p v-if="failed" class="apply__error" role="alert">Form gönderilemedi, tekrar deneyin.</p>
      <BaseButton type="submit" :disabled="isPending"><BaseSpinner v-if="isPending" /> Gönder</BaseButton>
    </form>
  </section>
</template>

<style scoped>
.apply {
  padding: 32px;
  border-radius: 6px;
  background: var(--color-surface);
}

h2 {
  margin-bottom: 20px;
  font-size: 22px;
}

form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 18px;
}

.apply__error,
form > :nth-child(4) {
  grid-column: 1 / -1;
}

form > button {
  justify-self: start;
  min-width: 180px;
}

.apply__error {
  color: var(--color-error);
}

.apply__done {
  display: grid;
  gap: 8px;
}

.apply__done svg {
  color: var(--color-success);
}
</style>
