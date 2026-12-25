<script setup lang="ts">
import { cities } from '~/config/cities'
import type { Address } from '~/types/order'

const props = defineProps<{ address?: Address }>()
const emit = defineEmits<{ saved: [address: Address] }>()
const { save: saveAddress } = useAddresses()
const isOpen = defineModel<boolean>({ required: true })

const cityOptions = [{ value: '', label: 'Seçiniz' }, ...cities.map((city) => ({ value: city, label: city }))]
const empty = { title: '', fullName: '', phone: '', city: '', district: '', line: '' }

const { values, errors, touch, validate } = useFormValidation(props.address ? { ...empty, ...withoutId(props.address) } : empty, {
  title: [required('Adrese bir ad verin')],
  fullName: [minLength(5, 'Ad ve soyadı yazın')],
  phone: [phoneNumber],
  city: [required('İl seçin')],
  district: [required('İlçeyi yazın')],
  line: [minLength(10, 'Adresi en az 10 karakter yazın')],
})

function withoutId({ id, ...rest }: Address) {
  return rest
}

const isPending = ref(false)
const failure = ref('')

async function save() {
  if (!validate() || isPending.value) return
  isPending.value = true
  failure.value = ''
  try {
    const address = { ...values, id: props.address?.id ?? crypto.randomUUID() }
    await saveAddress(address)
    emit('saved', address)
    isOpen.value = false
  } catch {
    failure.value = 'Adres kaydedilemedi, tekrar deneyin.'
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <AppModal v-model="isOpen" :title="address ? 'Adresi Düzenle' : 'Yeni Adres Ekle'">
    <form class="form" novalidate @submit.prevent="save">
      <div class="wide"><FormField v-model="values.title" label="Adres Adı" placeholder="Ev, iş..." :error="errors.title" @blur="touch('title')" /></div>
      <FormField v-model="values.fullName" label="Ad Soyad" autocomplete="name" :error="errors.fullName" @blur="touch('fullName')" />
      <FormField v-model="values.phone" label="Telefon" type="tel" placeholder="05XX XXX XX XX" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
      <FormField v-model="values.city" label="İl" :error="errors.city">
        <BaseSelect v-model="values.city" label="İl" :options="cityOptions" @blur="touch('city')" />
      </FormField>
      <FormField v-model="values.district" label="İlçe" :error="errors.district" @blur="touch('district')" />
      <div class="wide"><FormField v-model="values.line" label="Açık Adres" placeholder="Mahalle, sokak, bina ve daire no" autocomplete="street-address" :error="errors.line" @blur="touch('line')" /></div>
      <BaseButton type="submit" :disabled="isPending"><BaseSpinner v-if="isPending" /> Kaydet</BaseButton>
      <p v-if="failure" class="failure" role="alert">{{ failure }}</p>
    </form>
  </AppModal>
</template>

<style scoped>
.form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.wide,
.button,
.failure {
  grid-column: 1 / -1;
}

.failure {
  color: var(--color-error);
}

@media (max-width: 767px) {
  .form {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
