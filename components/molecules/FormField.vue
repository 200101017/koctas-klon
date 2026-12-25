<script setup lang="ts">
defineOptions({ inheritAttrs: false })
defineProps<{ label: string; error?: string }>()
const emit = defineEmits<{ blur: [] }>()
const value = defineModel<string>({ required: true })
</script>

<template>
  <label class="field">
    <span>{{ label }}</span>
    <!-- Metin kutusu dışında bir eleman gerekiyorsa (ör. liste) slot kullanılır -->
    <slot>
      <BaseInput v-model="value" :label="label" :invalid="Boolean(error)" v-bind="$attrs" @blur="emit('blur')" />
    </slot>
    <small v-if="error" role="alert">{{ error }}</small>
  </label>
</template>

<style scoped>
.field {
  display: grid;
  align-content: start;
  gap: 6px;
  font-weight: 500;
}

small {
  color: var(--color-error);
  font-weight: 400;
}
</style>
