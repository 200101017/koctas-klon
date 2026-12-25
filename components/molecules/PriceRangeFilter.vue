<script setup lang="ts">
const props = defineProps<{ min?: string; max?: string; lowest: number; highest: number }>()
const emit = defineEmits<{ apply: [range: { minPrice: string; maxPrice: string }] }>()

const min = ref(props.min ?? '')
const max = ref(props.max ?? '')
watch(() => [props.min, props.max], () => {
  min.value = props.min ?? ''
  max.value = props.max ?? ''
})

// Boş alan "sınır yok" demektir; sayı olmayan veya eksi değerler yok sayılır
const clean = (text: string) => {
  const value = Number(String(text).replace(',', '.'))
  return text !== '' && Number.isFinite(value) && value >= 0 ? String(value) : ''
}

function apply() {
  let range = [clean(min.value), clean(max.value)]
  if (range[0] && range[1] && Number(range[0]) > Number(range[1])) range = range.reverse()
  emit('apply', { minPrice: range[0] ?? '', maxPrice: range[1] ?? '' })
}
</script>

<template>
  <form class="range" @submit.prevent="apply">
    <span>Minimum <BaseInput v-model="min" label="En düşük fiyat" :placeholder="`${Math.floor(lowest)} ₺`" /></span>
    <span>Maksimum <BaseInput v-model="max" label="En yüksek fiyat" :placeholder="`${Math.ceil(highest)} ₺`" /></span>
    <button type="submit" aria-label="Fiyat aralığını uygula">✓</button>
  </form>
</template>

<style scoped>
.range {
  display: grid;
  grid-template-columns: 1fr 1fr 40px;
  align-items: end;
  gap: 8px;
  font-size: 12px;
}

button {
  height: 40px;
  border-radius: 4px;
  background: var(--color-primary);
  color: #fff;
  font-size: 18px;
}
</style>
