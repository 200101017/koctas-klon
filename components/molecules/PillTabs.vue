<script setup lang="ts">
defineProps<{ tabs: string[] }>()
const active = defineModel<number>({ required: true })
</script>

<template>
  <div class="pills">
    <button v-for="(tab, index) in tabs" :key="tab" type="button" :aria-pressed="index === active" @click="active = index">{{ tab }}</button>
  </div>
</template>

<style scoped>
.pills {
  display: inline-flex;
  padding: 5px;
  border-radius: 28px;
  background: #eceef2;
}

button {
  padding: 13px 30px;
  border-radius: 24px;
  font-weight: 700;
}

[aria-pressed='true'] {
  background: #fff;
  box-shadow: 0 1px 6px rgb(0 0 0 / 12%);
  color: var(--color-primary);
}
</style>
