<script setup lang="ts">
import type { CartItem } from '~/types/cart'

const props = defineProps<{ item: Pick<CartItem, 'productId' | 'brand' | 'name' | 'image'> }>()
const isOpen = defineModel<boolean>({ required: true })
const { save } = useReviews()
const { showToast } = useToast()

const { values, errors, touch, validate } = useFormValidation({ text: '' }, { text: [minLength(10, 'En az 10 karakter yazın')] })
const rating = ref(5)
const isPending = ref(false)

async function submit() {
  if (!validate() || isPending.value) return
  isPending.value = true
  try {
    await save(props.item, rating.value, values.text.trim())
    isOpen.value = false
    showToast('Değerlendirmeniz yayınlandı')
  } catch {
    showToast('Değerlendirme kaydedilemedi, tekrar deneyin')
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <AppModal v-model="isOpen" title="Ürünü Değerlendir">
    <form class="review" novalidate @submit.prevent="submit">
      <p><b>{{ item.brand }}</b> {{ item.name }}</p>
      <BaseRatingInput v-model="rating" />
      <FormField v-model="values.text" label="Yorumunuz" :error="errors.text">
        <BaseTextarea v-model="values.text" label="Yorumunuz" maxlength="1000" :invalid="Boolean(errors.text)" @blur="touch('text')" />
      </FormField>
      <small>Yorumunuz, adınız ve soyadınızın ilk harfiyle ürün sayfasında görünür.</small>
      <BaseButton type="submit" :disabled="isPending"><BaseSpinner v-if="isPending" /> Gönder</BaseButton>
    </form>
  </AppModal>
</template>

<style scoped>
.review {
  display: grid;
  gap: 16px;
}
</style>
