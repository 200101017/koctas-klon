<script setup lang="ts">
import type { OrderStatus } from '~/types/order'

const props = defineProps<{ status: OrderStatus }>()
const icon = computed(() => (props.status === 'cancelled' ? 'close' : props.status === 'shipped' ? 'truck' : 'check'))
</script>

<template>
  <span class="status" :class="{ 'status--cancelled': status === 'cancelled' }"><BaseIcon :name="icon" :size="16" /> {{ orderStatusLabels[status] }}</span>
</template>

<style scoped>
.status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 130px;
  color: var(--color-success-strong);
  font-weight: 700;
}

.status--cancelled {
  color: var(--color-error);
}
</style>
