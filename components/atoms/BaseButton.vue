<script setup lang="ts">
withDefaults(defineProps<{ type?: 'button' | 'submit'; variant?: 'primary' | 'outline' | 'success' | 'dark'; disabled?: boolean }>(), {
  type: 'button',
  variant: 'primary',
})
</script>

<template>
  <button :type="type" class="button" :class="`button--${variant}`" :disabled="disabled"><slot /></button>
</template>

<style scoped>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 24px;
  border: 1px solid var(--color-primary);
  border-radius: 4px;
  font-weight: 500;
}

.button--primary {
  background: var(--color-primary);
  color: #fff;
}

.button--outline {
  background: #fff;
  color: var(--color-primary);
}

.button--success {
  border-color: var(--color-success-button);
  background: var(--color-success-button);
  color: #fff;
}

.button--dark {
  border-color: var(--color-text);
  background: var(--color-text);
  color: #fff;
}

.button:disabled {
  border-color: #c9c9c9;
  background: #c9c9c9;
  color: #fff;
  cursor: not-allowed;
}
</style>
