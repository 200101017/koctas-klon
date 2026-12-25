<script setup lang="ts">
import { cities } from '~/config/cities'

const ui = useUiStore()
const { showToast } = useToast()
const { location, save: saveLocation } = useDeliveryLocation()

const cityOptions = [{ value: '', label: 'İl Seçin' }, ...cities.map((city) => ({ value: city, label: city }))]
const { values, errors, touch, validate } = useFormValidation({ city: '', district: '', neighborhood: '' }, {
  city: [required('İl seçin')],
  district: [required('İlçeyi yazın')],
})

watch(() => ui.isLocationOpen, (isOpen) => {
  if (isOpen && location.value) Object.assign(values, location.value)
})

function save() {
  if (!validate()) return
  saveLocation({ ...values })
  ui.isLocationOpen = false
  showToast('Konumunuz kaydedildi')
}
</script>

<template>
  <AppModal v-model="ui.isLocationOpen" title="Konumunuzu Belirleyin" variant="notice">
    <form novalidate @submit.prevent="save">
      <p>Konumunuza uygun teslimat seçeneklerini ve kampanyaları görebilmeniz için konum bilginize ihtiyacımız var.</p>
      <FormField v-model="values.city" label="İl" :error="errors.city">
        <BaseSelect v-model="values.city" label="İl" :options="cityOptions" @blur="touch('city')" />
      </FormField>
      <FormField v-model="values.district" label="İlçe" placeholder="İlçe" :error="errors.district" @blur="touch('district')" />
      <FormField v-model="values.neighborhood" label="Mahalle (isteğe bağlı)" placeholder="Mahalle" />
      <button class="save" type="submit">Kaydet</button>
    </form>
  </AppModal>
</template>

<style scoped>
form {
  display: grid;
  gap: 14px;
  padding: 24px 40px 32px;
}

p {
  font-size: 13px;
}

.save {
  min-height: 42px;
  border-radius: 3px;
  background: var(--color-text);
  color: #fff;
  font-weight: 700;
}
</style>
