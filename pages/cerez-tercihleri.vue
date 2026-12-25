<script setup lang="ts">
const title = "Çerez Tercihleri"
const description = 'Hangi çerezlerin kullanılacağını seçin.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const { showToast } = useToast()

// Tercih bir yıl boyunca tarayıcıda saklanır
const saved = useCookie<{ analytics: boolean; marketing: boolean }>('cerez-tercihi', {
  default: () => ({ analytics: false, marketing: false }),
  maxAge: 60 * 60 * 24 * 365,
  sameSite: 'lax',
})
const analytics = ref(saved.value.analytics)
const marketing = ref(saved.value.marketing)

function save(all?: boolean) {
  if (all !== undefined) analytics.value = marketing.value = all
  saved.value = { analytics: analytics.value, marketing: marketing.value }
  showToast('Çerez tercihiniz kaydedildi')
}
</script>

<template>
  <InfoPage :title="title" intro="Zorunlu çerezler dışındakiler siz izin vermeden kullanılmaz. Bu sitede şu an analiz veya reklam çerezi yoktur; seçiminiz yalnızca kaydedilir.">
    <div class="option">
      <b>Zorunlu çerezler <small>Her zaman açık</small></b>
      <p>Giriş ve sepet gibi temel işlevler için gereklidir.</p>
    </div>
    <div class="option">
      <BaseCheckbox v-model="analytics" label="Analiz çerezleri" />
      <p>Hangi sayfaların kullanıldığını anlamaya yarar.</p>
    </div>
    <div class="option">
      <BaseCheckbox v-model="marketing" label="Pazarlama çerezleri" />
      <p>İlginize göre kampanya göstermeye yarar.</p>
    </div>
    <div class="buttons">
      <BaseButton variant="outline" @click="save(false)">Tümünü Reddet</BaseButton>
      <BaseButton variant="outline" @click="save()">Seçimi Kaydet</BaseButton>
      <BaseButton @click="save(true)">Tümünü Kabul Et</BaseButton>
    </div>
  </InfoPage>
</template>

<style scoped>
.option {
  padding: 18px 20px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

small {
  margin-left: 8px;
  color: var(--color-success-strong);
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
