<script setup lang="ts">
const props = defineProps<{ label: string }>()

const colors: Record<string, string> = {
  'Yıldızı Bol': '#5b21b6',
  'Çok Favorilenen': '#5b21b6',
  'İndirimli Ürün': '#35a853',
}
const background = computed(() => colors[props.label] ?? '#f4743b')
</script>

<template>
  <span class="badge" :style="{ background }">{{ label }}</span>
</template>

<style scoped>
.badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  padding: 2px;
  border: 2px solid #fff;
  border-radius: 50%;
  box-shadow: 0 1px 4px rgb(0 0 0 / 25%);
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  line-height: 1.1;
  text-align: center;
}
</style>
