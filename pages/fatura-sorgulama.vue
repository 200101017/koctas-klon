<script setup lang="ts">
const title = "Fatura Sorgulama"
const description = 'Sipariş numaranızla siparişinizin fatura özetini görüntüleyin.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const { orders, load } = useOrders()
const auth = useAuthStore()

const { values, errors, touch, validate } = useFormValidation({ orderId: '', phone: '' }, { orderId: [required('Numarayı yazın')], phone: [phoneNumber] })
const types = ['Sipariş No', 'Fatura No', 'Bilgi Fişi No']
const type = ref('Sipariş No')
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
  message.value = foundId.value = ''
  if (type.value !== 'Sipariş No') {
    message.value = 'Bu numarayla kayıt bulunamadı. Örnek sitede yalnızca sipariş numarasıyla sorgulama yapılır.'
    return
  }
  isPending.value = true
  try {
    await load()
    const id = values.orderId.trim().toLocaleUpperCase('en-US')
    const isMatch = orders.items.some((item) => item.id === id && digitsOnly(item.address.phone) === digitsOnly(values.phone))
    if (isMatch) foundId.value = id
    else message.value = 'Hesabınızda bu numara ve telefonla eşleşen bir sipariş yok.'
  } catch {
    message.value = 'Sorgulama yapılamadı, tekrar deneyin.'
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <div class="background">
    <div class="container">
      <AppBreadcrumb :items="[{ label: 'E-Arşiv' }]" />
      <div class="box">
        <h1>E-Arşiv Fatura Sorgulama</h1>
        <p>Bilgileri doldurarak fatura özetinizi görüntüleyebilirsiniz.</p>
        <form novalidate @submit.prevent="search">
          <div class="types">
            <label v-for="item in types" :key="item"><input v-model="type" type="radio" name="type" :value="item"> {{ item }} ile Sorgula</label>
          </div>
          <p>Sipariş numarası KC ile başlar; Siparişlerim sayfasında bulabilirsiniz.</p>
          <div class="fields">
            <FormField v-model="values.orderId" :label="type" maxlength="30" :error="errors.orderId" @blur="touch('orderId')" />
            <FormField v-model="values.phone" label="Telefon Numarası" type="tel" placeholder="05XX XXX XX XX" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
          </div>
          <p>Telefon, siparişin teslimat adresindeki numara olmalıdır.</p>
          <BaseButton type="submit" variant="success" :disabled="isPending"><BaseSpinner v-if="isPending" /> Sorgula</BaseButton>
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
      </div>
    </div>
  </div>
</template>

<style scoped>
.background {
  padding-bottom: 48px;
  background: var(--color-surface);
}

.box {
  display: grid;
  justify-items: center;
  gap: 24px;
  padding: 24px 20px 36px;
  background: #fff;
  text-align: center;
}

h1 {
  font-size: 28px;
}

form {
  display: grid;
  justify-items: center;
  gap: 20px;
  width: min(100%, 960px);
}

.types {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 40px;
  width: 100%;
}

[type='radio'] {
  accent-color: var(--color-primary);
}

.fields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  width: min(100%, 610px);
}

form > button {
  width: min(100%, 360px);
}

.invoice {
  display: grid;
  width: 100%;
  text-align: left;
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
