<script setup lang="ts">
const props = defineProps<{ price: number; oldPrice?: number }>()

const discount = computed(() =>
  props.oldPrice ? Math.round((1 - props.price / props.oldPrice) * 100) : 0,
)
</script>

<template>
  <div class="price">
    <span v-if="discount" class="price__discount">%{{ discount }}</span>
    <span>
      <del v-if="oldPrice">{{ formatPrice(oldPrice) }}</del>
      <strong>{{ formatPrice(price) }}</strong>
    </span>
  </div>
</template>

<style scoped>
.price {
  display: flex;
  align-items: center;
  gap: 6px;
}

.price__discount {
  padding: 8px 4px;
  border-radius: 2px;
  background: var(--color-success);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

del {
  display: block;
  color: var(--color-muted);
  font-size: 12px;
}

strong {
  font-size: 16px;
  font-weight: 700;
}
</style>
