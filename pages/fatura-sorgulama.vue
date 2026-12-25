<script setup lang="ts">
const title = "Fatura Sorgulama"
const description = 'Sipariş numaranızla siparişinizin fatura özetini görüntüleyin.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const { orders, load } = useOrders()
const auth = useAuthStore()

const { values, errors, touch, validate } = useFormValidation({ orderId: '' }, { orderId: [required('Sipariş numaranızı yazın')] })
const isPending = ref(false)
const message = ref('')
const foundId = ref('')
const order = computed(() => orders.items.find((item) => item.id === foundId.value))

/** Yalnızca kullanıcının kendi siparişleri aranır */
async function search() {
  if (!validate() || isPending.value) return
  if (!auth.user) {
    auth.isLoginOpen = true
    return
  }
  isPending.value = true
  message.value = ''
  foundId.value = values.orderId.trim().toLocaleUpperCase('en-US')
  try {
    await load()
    if (!order.value) message.value = 'Hesabınızda bu numaraya ait bir sipariş yok.'
  } catch {
    message.value = 'Sorgulama yapılamadı, tekrar deneyin.'
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <InfoPage :title="title" intro="Sipariş numarası KC ile başlar; Hesabım > Siparişlerim sayfasında bulabilirsiniz.">
    <form novalidate @submit.prevent="search">
      <FormField v-model="values.orderId" label="Sipariş numarası" placeholder="KC..." maxlength="30" :error="errors.orderId" @blur="touch('orderId')" />
      <BaseButton type="submit" :disabled="isPending"><BaseSpinner v-if="isPending" /> Sorgula</BaseButton>
    </form>
    <p v-if="message" role="alert">{{ message }}</p>
    <div v-if="order" class="invoice">
      <h2>Fatura özeti</h2>
      <p>Sipariş: <b>{{ order.id }}</b> · {{ formatDate(order.createdAt) }}</p>
      <p v-for="item in order.items" :key="item.key">{{ item.quantity }} x {{ item.brand }} {{ item.name }} <b>{{ formatPrice(item.price * item.quantity) }}</b></p>
      <OrderTotals :summary="order.summary" />
      <small>Bu özet örnektir, resmî fatura değildir.</small>
    </div>
    <LoginModal @success="search" />
  </InfoPage>
</template>

<style scoped>
form {
  display: grid;
  gap: 16px;
  max-width: 420px;
}

.invoice {
  display: grid;
  gap: 12px;
  max-width: 560px;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
}

.invoice > p {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
}

h2 {
  font-size: 20px;
}
</style>
