<script setup lang="ts">
const props = defineProps<{ max: number }>()
const quantity = defineModel<number>({ required: true })
const change = (step: number) => {
  quantity.value = Math.max(1, Math.min(quantity.value + step, props.max))
}
</script>

<template>
  <div class="quantity" role="group" aria-label="Adet">
    <button type="button" aria-label="Azalt" :disabled="quantity <= 1" @click="change(-1)">−</button>
    <output>{{ quantity }}</output>
    <button type="button" aria-label="Artır" :disabled="quantity >= max" @click="change(1)">+</button>
  </div>
</template>

<style scoped>
.quantity {
  display: grid;
  grid-template-columns: repeat(3, 38px);
  height: 46px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  text-align: center;
}

output {
  align-self: center;
}

button {
  font-size: 20px;
}

button:disabled {
  opacity: 0.35;
  cursor: default;
}
</style>
