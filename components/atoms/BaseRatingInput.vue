<script setup lang="ts">
const rating = defineModel<number>({ required: true })
</script>

<template>
  <span class="stars" role="radiogroup" aria-label="Puanınız">
    <label v-for="star in 5" :key="star" :class="{ filled: star <= rating }">
      <input v-model="rating" type="radio" name="rating" :value="star" :aria-label="`${star} yıldız`">★
    </label>
  </span>
</template>

<style scoped>
.stars {
  display: inline-flex;
  gap: 4px;
  font-size: 32px;
  line-height: 1;
}

label {
  position: relative;
  color: #d9d9d9;
  cursor: pointer;
}

.filled {
  color: var(--color-star);
}

input {
  position: absolute;
  opacity: 0;
}

label:has(:focus-visible) {
  outline: 2px solid var(--color-primary);
}
</style>
