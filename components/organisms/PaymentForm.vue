<script setup lang="ts">
const props = defineProps<{ total: number }>()
const emit = defineEmits<{
  pay: [payment: { lastDigits: string; installments: number }]
  /** Form gönderilemediyse ilk eksik; form doğruysa boş metin */
  problem: [message: string]
}>()
const form = useTemplateRef('form')

const { values, errors, touch, validate } = useFormValidation(
  { holder: '', number: '', expiry: '', cvv: '' },
  {
    holder: [minLength(5, 'Kart üzerindeki adı yazın')],
    number: [cardNumber],
    expiry: [cardExpiry],
    cvv: [cardCvv],
  },
)

// Yazarken biçimlendirme: 4242 4242 ... ve AA/YY
watch(() => values.number, (value) => {
  values.number = digitsOnly(value).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
})
watch(() => values.expiry, (value) => {
  values.expiry = digitsOnly(value).slice(0, 4).replace(/^(\d{2})(?=\d)/, '$1/')
})
watch(() => values.cvv, (value) => {
  values.cvv = digitsOnly(value).slice(0, 3)
})

const installments = ref(1)
const plans = computed(() => [{ months: 1, monthly: props.total, total: props.total }, ...getInstallments(props.total)])

const hasAccepted = ref(false)
const consentError = ref('')

// Kullanıcı bir şeyi düzeltince düğmenin altındaki uyarı kalkar
watch([values, hasAccepted], () => {
  consentError.value = ''
  emit('problem', '')
})

async function submit() {
  consentError.value = hasAccepted.value ? '' : 'Devam etmek için sözleşmeyi onaylayın'
  const isValid = validate()
  emit('problem', errors.value.holder ?? errors.value.number ?? errors.value.expiry ?? errors.value.cvv ?? consentError.value)
  if (!isValid || !hasAccepted.value) {
    // Eksik alan ekranın dışında kalabilir; kullanıcı oraya götürülür
    await nextTick()
    form.value?.querySelector<HTMLElement>('[aria-invalid="true"], .payment__consent input')?.focus()
    return
  }
  emit('pay', { lastDigits: digitsOnly(values.number).slice(-4), installments: installments.value })
}
defineExpose({ submit })
</script>

<template>
  <form ref="form" class="payment" novalidate @submit.prevent="submit">
    <p class="payment__note">
      <b>Bu bir ödeme simülasyonudur.</b> Gerçek kart bilgisi girmeyin; para çekilmez.
      Deneme kartı: 4242 4242 4242 4242, ileri bir tarih ve herhangi üç haneli CVV.
    </p>
    <FormField v-model="values.holder" label="Kart Üzerindeki İsim" autocomplete="off" :error="errors.holder" @blur="touch('holder')" />
    <FormField v-model="values.number" label="Kart Numarası" inputmode="numeric" autocomplete="off" placeholder="0000 0000 0000 0000" :error="errors.number" @blur="touch('number')" />
    <div class="payment__pair">
      <FormField v-model="values.expiry" label="Son Kullanma Tarihi" inputmode="numeric" autocomplete="off" placeholder="AA/YY" :error="errors.expiry" @blur="touch('expiry')" />
      <FormField v-model="values.cvv" label="CVV" inputmode="numeric" autocomplete="off" placeholder="000" :error="errors.cvv" @blur="touch('cvv')" />
    </div>

    <fieldset>
      <legend>Taksit Seçenekleri</legend>
      <label v-for="plan in plans" :key="plan.months">
        <input v-model="installments" type="radio" name="installments" :value="plan.months">
        <span>{{ plan.months === 1 ? 'Tek Çekim' : `${plan.months} Taksit x ${formatPrice(plan.monthly)}` }}</span>
        <b>{{ formatPrice(plan.total) }}</b>
      </label>
    </fieldset>

    <BaseCheckbox v-model="hasAccepted" class="payment__consent" :class="{ 'has-error': consentError }" label="Ön bilgilendirme formunu ve mesafeli satış sözleşmesini onaylıyorum." />
    <small v-if="consentError" role="alert">{{ consentError }}</small>
    <button type="submit" hidden>Öde</button>
  </form>
</template>

<style scoped>
.payment {
  display: grid;
  gap: 16px;
}

.payment__note {
  padding: 12px;
  border-left: 4px solid var(--color-primary);
  background: var(--color-primary-soft);
}

.payment__pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.has-error {
  outline: 1px solid var(--color-error);
  outline-offset: 4px;
}

fieldset {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  border: 0;
}

legend {
  margin-bottom: 8px;
  font-weight: 700;
}

label:has([type='radio']) {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  cursor: pointer;
}

label b {
  margin-left: auto;
}

[type='radio'] {
  accent-color: var(--color-primary);
}

small {
  color: var(--color-error);
}
</style>
