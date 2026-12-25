<script setup lang="ts">
defineProps<{ value: string; icon: string; title: string; note: string; text: string; group?: string }>()
const selected = defineModel<string>({ required: true })
</script>

<template>
  <label class="delivery" :class="{ 'delivery--active': selected === value }">
    <span class="delivery__icon"><BaseIcon :name="icon" :size="26" /></span>
    <span class="delivery__text"><b>{{ title }}</b> <em>{{ note }}</em><br>{{ text }}</span>
    <input v-model="selected" type="radio" :name="group ?? 'delivery'" :value="value">
  </label>
</template>

<style scoped>
.delivery {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  border: 1px solid var(--color-border);
  border-radius: 3px;
  cursor: pointer;
}

.delivery--active {
  border-color: var(--color-primary);
}

.delivery__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 46px;
  height: 46px;
  background: var(--color-surface-strong);
}

.delivery--active .delivery__icon {
  background: var(--color-primary);
  color: #fff;
}

.delivery__text {
  flex: 1;
  line-height: 1.5;
}

em {
  margin-left: 8px;
  color: var(--color-primary);
  font-size: 12px;
  font-style: normal;
}

input {
  width: 20px;
  height: 20px;
  accent-color: var(--color-primary);
}
</style>
