<script setup lang="ts">
import type { Address } from '~/types/order'

/** Adres listesi: ödeme adımında seçilebilir, hesap sayfasında yalnızca düzenlenir */
defineProps<{ selectable?: boolean }>()
const selectedId = defineModel<string>('selectedId')

const { addresses, load, remove } = useAddresses()
const { showToast } = useToast()
const { status, error, refresh } = useAsyncData('addresses', load, { lazy: true })

const isModalOpen = ref(false)
const editedAddress = ref<Address>()

function openModal(address?: Address) {
  editedAddress.value = address
  isModalOpen.value = true
}

async function removeAddress(address: Address) {
  if (!confirm(`"${address.title}" adresi silinsin mi?`)) return
  try {
    await remove(address.id)
  } catch {
    showToast('Adres silinemedi, tekrar deneyin')
  }
}
</script>

<template>
  <div class="book">
    <EmptyState v-if="error" icon="⚠️" title="Adresler yüklenemedi" text="Bağlantınızı kontrol edin.">
      <BaseButton @click="refresh()">Tekrar Dene</BaseButton>
    </EmptyState>
    <div v-else-if="status !== 'success'" class="book__list" aria-busy="true">
      <BaseSkeleton v-for="n in 2" :key="n" class="book__skeleton" />
    </div>
    <EmptyState v-else-if="!addresses.items.length" icon="📍" title="Kayıtlı adresiniz yok" text="Siparişlerinizin gönderileceği adresi ekleyin.">
      <BaseButton @click="openModal()">Yeni Adres Ekle</BaseButton>
    </EmptyState>
    <template v-else>
      <div class="book__list">
        <AddressCard
          v-for="address in addresses.items"
          :key="address.id"
          :address="address"
          :selectable="selectable"
          :selected="address.id === selectedId"
          @select="selectedId = address.id"
          @edit="openModal(address)"
          @remove="removeAddress(address)"
        />
      </div>
      <BaseButton variant="outline" @click="openModal()">+ Yeni Adres Ekle</BaseButton>
    </template>
    <AddressModal v-if="isModalOpen" v-model="isModalOpen" :address="editedAddress" @saved="selectedId = $event.id" />
  </div>
</template>

<style scoped>
.book {
  display: grid;
  gap: 16px;
}

.book__list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

.book__skeleton {
  height: 160px;
}
</style>
