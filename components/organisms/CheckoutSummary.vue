<script setup lang="ts">
withDefaults(defineProps<{ buttonText: string; disabled?: boolean; error?: string; allowCoupon?: boolean }>(), { allowCoupon: false })
const emit = defineEmits<{ proceed: [] }>()

const { summary } = useCart()
const checkout = useCheckoutStore()
const isCouponOpen = ref(false)
const code = ref('')
const couponError = ref('')

function applyCoupon() {
  const value = code.value.trim().toLocaleUpperCase('en-US')
  if (!isValidCoupon(value)) {
    couponError.value = 'Bu kod geçerli değil'
    return
  }
  checkout.couponCode = value
  couponError.value = ''
  isCouponOpen.value = false
}
</script>

<template>
  <aside class="summary">
    <h2>Sipariş Özeti</h2>
    <OrderTotals :summary="summary" />

    <template v-if="allowCoupon">
      <p v-if="checkout.couponCode" class="coupon">
        <span><b>{{ checkout.couponCode }}</b> uygulandı</span>
        <button type="button" @click="checkout.couponCode = ''">Kaldır</button>
      </p>
      <form v-else-if="isCouponOpen" @submit.prevent="applyCoupon">
        <FormField v-model="code" label="Promosyon kodu" :error="couponError" />
        <BaseButton type="submit" variant="outline">Uygula</BaseButton>
      </form>
      <button v-else class="summary__coupon" type="button" @click="isCouponOpen = true">+ &nbsp; Promosyon Kodu Giriniz</button>
    </template>

    <BaseButton variant="success" :disabled="disabled" @click="emit('proceed')">{{ buttonText }}</BaseButton>
    <p v-if="error" class="summary__error" role="alert">{{ error }}</p>
  </aside>
</template>

<style scoped>
.summary {
  position: sticky;
  top: 16px;
  display: grid;
  gap: 16px;
  padding: 16px;
  background: #fff;
}

h2 {
  font-size: 18px;
}

form {
  display: grid;
  gap: 8px;
}

.summary__coupon {
  min-height: 44px;
  border: 1px solid var(--color-muted);
  border-radius: 3px;
}

.summary__error {
  color: var(--color-error);
  font-weight: 500;
  text-align: center;
}

.coupon {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  background: #e9f6ea;
}

.coupon button {
  text-decoration: underline;
}
</style>
