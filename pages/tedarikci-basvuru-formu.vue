<script setup lang="ts">
import { cities } from '~/config/cities'
import type { Rule } from '~/utils/validators'

const title = 'Tedarikçi Başvuru Formu'
const description = 'Ürünlerinizi mağazalarımızda satmak için başvurun.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const { getCategories, sendApplication } = useCatalog()
const { data: categories } = await useAsyncData('categories', getCategories)

const toOptions = (names: string[]) => names.map((name) => ({ value: name, label: name }))
const groupOptions = computed(() => [{ value: '', label: 'Ürün Grubu Seçin' }, ...toOptions(categories.value?.map((category) => category.name) ?? [])])
const cityOptions = [{ value: '', label: 'Seçiniz' }, ...toOptions(cities)]
const website: Rule = (value) => (!value.trim() || /^https?:\/\/\S+\.\S+$/.test(value.trim()) ? undefined : 'Adres https:// ile başlamalı')

const { values, errors, touch, validate } = useFormValidation(
  { firstName: '', lastName: '', company: '', taxNumber: '', phone: '', email: '', group: '', inStore: 'Evet', online: 'Evet', city: '', district: '', website: '', shop1: '', shop2: '', shop3: '', message: '' },
  {
    firstName: [required('Adınızı yazın')],
    lastName: [required('Soyadınızı yazın')],
    company: [required('Firma adını yazın')],
    taxNumber: [(value) => (/^\d{10}$/.test(value.trim()) ? undefined : 'Vergi numarası 10 haneli olmalı')],
    phone: [phoneNumber],
    email: [emailAddress],
    group: [required('Ürün grubunu seçin')],
    city: [required('İl seçin')],
    district: [required('İlçeyi yazın')],
    website: [website],
    shop1: [website],
    shop2: [website],
    shop3: [website],
  },
)
const accepted = ref(false)
const showConsentError = ref(false)
const fileName = ref('')
const isPending = ref(false)
const failed = ref(false)
const reference = ref('')

// Dosyanın yalnızca adı gösterilir, içeriği hiçbir yere gönderilmez
function chooseFile(event: Event) {
  if (event.target instanceof HTMLInputElement) fileName.value = event.target.files?.[0]?.name ?? ''
}

async function submit() {
  const isValid = validate()
  showConsentError.value = !accepted.value
  if (!isValid || !accepted.value || isPending.value) return
  isPending.value = true
  failed.value = false
  try {
    const message = `${values.company}, ${values.group}, ${values.district} / ${values.city}. Mağaza: ${values.inStore}, internet: ${values.online}. ${values.message}`
    reference.value = (await sendApplication({ type: 'supplier', name: `${values.firstName} ${values.lastName}`, email: values.email, phone: values.phone, message })).reference
  } catch {
    failed.value = true
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <div class="background">
    <div class="box">
      <h1>Yeni Tedarikçi Başvuru</h1>
      <div v-if="reference" role="status">
        <p><b>Başvurunuz alındı.</b> Başvuru numaranız: {{ reference }}</p>
        <p>Bu site örnek olduğu için bilgileriniz saklanmaz ve kimseye iletilmez.</p>
      </div>
      <form v-else novalidate @submit.prevent="submit">
        <FormField v-model="values.firstName" label="Ad*" placeholder="İsim giriniz" autocomplete="given-name" :error="errors.firstName" @blur="touch('firstName')" />
        <FormField v-model="values.lastName" label="Soyad*" placeholder="Soyisim giriniz" autocomplete="family-name" :error="errors.lastName" @blur="touch('lastName')" />
        <FormField v-model="values.company" label="Firma İsmi*" placeholder="Firma ismini giriniz" autocomplete="organization" :error="errors.company" @blur="touch('company')" />
        <FormField v-model="values.taxNumber" label="Firma Vergi No*" placeholder="Firma vergi numarasını giriniz" inputmode="numeric" maxlength="10" :error="errors.taxNumber" @blur="touch('taxNumber')" />
        <FormField v-model="values.phone" label="Cep Telefonu*" type="tel" placeholder="05XX XXX XX XX" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
        <FormField v-model="values.email" label="E-Posta*" type="email" placeholder="E-Posta adresi giriniz" autocomplete="email" :error="errors.email" @blur="touch('email')" />
        <div class="wide">
          <FormField v-model="values.group" label="Ürün Grubu*" :error="errors.group">
            <BaseSelect v-model="values.group" label="Ürün Grubu" :options="groupOptions" @blur="touch('group')" />
          </FormField>
        </div>
        <fieldset>
          <legend>Mağazanızda Satış Yapmak İstiyorum*</legend>
          <label v-for="answer in ['Evet', 'Hayır']" :key="answer"><input v-model="values.inStore" type="radio" name="inStore" :value="answer"> {{ answer }}</label>
        </fieldset>
        <fieldset>
          <legend>Online Pazar Yerinizde Satış Yapmak İstiyorum*</legend>
          <label v-for="answer in ['Evet', 'Hayır']" :key="answer"><input v-model="values.online" type="radio" name="online" :value="answer"> {{ answer }}</label>
        </fieldset>
        <FormField v-model="values.city" label="Firma İl*" :error="errors.city">
          <BaseSelect v-model="values.city" label="Firma İl" :options="cityOptions" @blur="touch('city')" />
        </FormField>
        <FormField v-model="values.district" label="Firma İlçe*" placeholder="İlçe giriniz" :error="errors.district" @blur="touch('district')" />
        <div class="wide"><FormField v-model="values.website" label="Web Sitesi" placeholder="İnternet sitenizi giriniz" :error="errors.website" @blur="touch('website')" /></div>
        <div class="wide shops">
          <FormField v-model="values.shop1" label="Pazaryeri" placeholder="https://" :error="errors.shop1" @blur="touch('shop1')" />
          <FormField v-model="values.shop2" label="Pazaryeri" placeholder="https://" :error="errors.shop2" @blur="touch('shop2')" />
          <FormField v-model="values.shop3" label="Pazaryeri" placeholder="https://" :error="errors.shop3" @blur="touch('shop3')" />
        </div>
        <div class="wide"><FormField v-model="values.message" label="Açıklama"><BaseTextarea v-model="values.message" label="Açıklama" maxlength="600" /></FormField></div>
        <label class="wide file"><BaseIcon name="arrow-up" :size="26" /> Dosya ekleyebilirsiniz <input class="visually-hidden" type="file" @change="chooseFile"></label>
        <p class="wide file-name">{{ fileName ? `${fileName} (örnek site: dosya gönderilmez)` : 'Herhangi bir dosya seçilmedi' }}</p>
        <div class="wide">
          <BaseCheckbox v-model="accepted" label="Bilgilerimin başvurumu değerlendirmek için kullanılmasını kabul ediyorum." />
          <NuxtLink to="/kurumsal/aydinlatma-metni">Aydınlatma Metni</NuxtLink>
          <p v-if="showConsentError && !accepted" class="error" role="alert">Devam etmek için onay verin.</p>
        </div>
        <p v-if="failed" class="wide error" role="alert">Form gönderilemedi, tekrar deneyin.</p>
        <BaseButton type="submit" variant="dark" :disabled="isPending"><BaseSpinner v-if="isPending" /> Gönder</BaseButton>
      </form>
    </div>
  </div>
</template>

<style scoped>
.background {
  padding: 24px 16px 48px;
  background: var(--color-surface);
}

.box {
  max-width: 750px;
  margin-inline: auto;
  padding: 32px 30px 56px;
  background: #fff;
}

h1 {
  margin-bottom: 20px;
  font-size: 22px;
}

form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 10px;
}

.wide {
  grid-column: 1 / -1;
}

fieldset {
  display: flex;
  gap: 40px;
  margin: 0;
  padding: 0;
  border: 0;
}

legend {
  margin-bottom: 8px;
  font-weight: 500;
}

[type='radio'] {
  accent-color: var(--color-primary);
}

.shops {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.file {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 40px;
  cursor: pointer;
}

.file:focus-within {
  outline: 2px solid var(--color-primary);
}

.file-name {
  padding: 10px 16px;
  background: #ededed;
}

a {
  text-decoration: underline;
}

.error {
  color: var(--color-error);
}

@media (max-width: 767px) {
  form,
  .shops {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
