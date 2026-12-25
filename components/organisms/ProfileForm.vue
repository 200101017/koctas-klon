<script setup lang="ts">
import type { Gender, User } from '~/types/user'

const props = defineProps<{ user: User }>()
const { updateProfile } = useAuth()
const { showToast } = useToast()
const catalog = useCatalogStore()

const [birthYear = '', birthMonth = '', birthDay = ''] = props.user.birthDate?.split('-') ?? []
const { values, errors, touch, validate } = useFormValidation(
  { firstName: props.user.firstName, lastName: props.user.lastName, phone: props.user.phone, day: birthDay, month: birthMonth, year: birthYear },
  { firstName: [required('Adınızı yazın')], lastName: [required('Soyadınızı yazın')], phone: [phoneNumber] },
)
const favoriteCategory = ref(props.user.favoriteCategory ?? '')
const gender = ref<Gender | undefined>(props.user.gender)
const birthError = ref('')
const isPending = ref(false)

const completion = computed(() => profileCompletion(props.user))

// Liste yüklenemezse alan boş kalır; formun gerisi çalışmaya devam eder
onMounted(() => catalog.loadCategories().catch(() => {}))
const categoryOptions = computed(() => [
  { value: '', label: 'Kategori Seçiniz' },
  ...catalog.categories.map(({ slug, name }) => ({ value: slug, label: name })),
])

const twoDigits = (value: number) => String(value).padStart(2, '0')
const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
const thisYear = new Date().getFullYear()
const dayOptions = [{ value: '', label: 'Gün' }, ...Array.from({ length: 31 }, (_, index) => ({ value: twoDigits(index + 1), label: String(index + 1) }))]
const monthOptions = [{ value: '', label: 'Ay' }, ...months.map((label, index) => ({ value: twoDigits(index + 1), label }))]
const yearOptions = [{ value: '', label: 'Yıl' }, ...Array.from({ length: 90 }, (_, index) => ({ value: String(thisYear - 18 - index), label: String(thisYear - 18 - index) }))]

/** Üç alan da boşsa doğum tarihi yazılmamıştır; 31 Şubat gibi tarihler geçersizdir */
function readBirthDate(): { value?: string; error?: string } {
  const { day, month, year } = values
  if (!day && !month && !year) return {}
  const isReal = day && month && year && new Date(Number(year), Number(month) - 1, Number(day)).getDate() === Number(day)
  return isReal ? { value: `${year}-${month}-${day}` } : { error: 'Geçerli bir tarih seçin' }
}

async function submit() {
  const birthDate = readBirthDate()
  birthError.value = birthDate.error ?? ''
  if (!validate() || birthDate.error || isPending.value) return
  isPending.value = true
  try {
    await updateProfile({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      phone: digitsOnly(values.phone),
      email: props.user.email,
      acceptsMarketing: props.user.acceptsMarketing,
      birthDate: birthDate.value,
      gender: gender.value,
      favoriteCategory: favoriteCategory.value || undefined,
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
  <div>
    <div v-if="completion < 100" class="progress">
      <p id="profil-orani">Profilini tamamla ({{ completion }} %)</p>
      <div role="progressbar" aria-labelledby="profil-orani" :aria-valuenow="completion" aria-valuemin="0" aria-valuemax="100"><span :style="{ width: `${completion}%` }" /></div>
    </div>

    <h1 class="account-title">Üyelik Bilgilerim</h1>
    <form class="form" novalidate @submit.prevent="submit">
      <FormField v-model="values.firstName" label="Ad*" maxlength="50" autocomplete="given-name" :error="errors.firstName" @blur="touch('firstName')" />
      <FormField v-model="values.lastName" label="Soyad*" maxlength="50" autocomplete="family-name" :error="errors.lastName" @blur="touch('lastName')" />
      <FormField v-model="values.phone" label="Cep Telefonu*" type="tel" placeholder="05XX XXX XX XX" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
      <FormField :model-value="user.email" label="E-posta*" disabled />
      <fieldset>
        <legend>Doğum Tarihi</legend>
        <div class="date">
          <BaseSelect v-model="values.day" label="Gün" :options="dayOptions" />
          <BaseSelect v-model="values.month" label="Ay" :options="monthOptions" />
          <BaseSelect v-model="values.year" label="Yıl" :options="yearOptions" />
        </div>
        <small v-if="birthError" role="alert">{{ birthError }}</small>
      </fieldset>
      <FormField v-model="favoriteCategory" label="Favori Kategoriler">
        <BaseSelect v-model="favoriteCategory" label="Favori Kategoriler" :options="categoryOptions" />
      </FormField>
      <p class="note">Doğum gününüze özel sürprizler için tarihinizi ekleyin.</p>
      <fieldset class="gender">
        <legend>Cinsiyet</legend>
        <label><input v-model="gender" type="radio" name="gender" value="female"> Kadın</label>
        <label><input v-model="gender" type="radio" name="gender" value="male"> Erkek</label>
      </fieldset>
      <BaseButton class="save" type="submit" variant="dark" :disabled="isPending"><BaseSpinner v-if="isPending" /> Bilgileri Güncelle</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.progress {
  margin-bottom: 32px;
}

.progress p {
  margin-bottom: 10px;
  font-size: 17px;
}

.progress div {
  height: 4px;
  background: #f9dcc4;
}

.progress span {
  display: block;
  height: 100%;
  background: var(--color-primary);
}

.form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 10px;
}

fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

legend {
  margin-bottom: 6px;
  padding: 0;
  font-weight: 500;
}

.date {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

small {
  color: var(--color-error);
}

.note,
.gender {
  grid-column: 1 / -1;
  font-size: 13px;
}

.gender label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 140px;
  font-size: 14px;
}

.gender input {
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--color-primary);
}

.save {
  justify-self: start;
  min-width: 180px;
}

@media (max-width: 767px) {
  .form {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
