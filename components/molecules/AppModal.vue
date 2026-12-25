<script setup lang="ts">
withDefaults(defineProps<{ title: string; variant?: 'center' | 'side' | 'wide' | 'notice'; hideTitle?: boolean }>(), { variant: 'center' })
const isOpen = defineModel<boolean>({ required: true })
const dialog = ref<HTMLDialogElement | null>(null)

// <dialog> odağı içeride tutar ve Esc ile kapanır
function toggle() {
  if (isOpen.value) dialog.value?.showModal()
  else dialog.value?.close()
}
watch(isOpen, toggle, { flush: 'post' })
onMounted(() => {
  if (isOpen.value) toggle()
})
</script>

<template>
  <dialog ref="dialog" class="modal" :class="`modal--${variant}`" :aria-label="title" @close="isOpen = false" @click.self="isOpen = false">
    <div v-if="isOpen" class="modal__box">
      <header>
        <h2 :class="{ 'visually-hidden': hideTitle }">{{ title }}</h2>
        <button class="modal__close" type="button" aria-label="Kapat" @click="isOpen = false"><BaseIcon name="close" /></button>
      </header>
      <slot />
    </div>
  </dialog>
</template>

<style scoped>
.modal {
  width: min(560px, calc(100vw - 32px));
  padding: 0;
  border: 0;
  border-radius: 6px;
  color: inherit;
}

.modal::backdrop {
  background: rgb(0 0 0 / 50%);
}

.modal--wide {
  width: min(860px, calc(100vw - 32px));
}

.modal--notice {
  width: min(380px, calc(100vw - 32px));
  border-radius: 0;
}

.modal--notice .modal__box {
  padding: 0;
}

.modal--notice header {
  margin: 0;
  padding: 14px;
  background: #f1f1f1;
}

.modal__close {
  display: grid;
  flex: none;
  place-items: center;
  width: 34px;
  height: 34px;
  margin-left: auto;
  background: var(--color-text);
  color: #fff;
}

.modal--side {
  width: min(400px, 100vw);
  height: 100dvh;
  max-height: none;
  margin: 0 0 0 auto;
  border-radius: 0;
}

.modal__box {
  min-height: 100%;
  padding: 20px;
}

header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

h2 {
  font-size: 18px;
}
</style>
