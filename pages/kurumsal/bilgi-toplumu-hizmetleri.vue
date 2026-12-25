<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'Bilgi Toplumu Hizmetleri'
const description = 'Şirket bilgileri ve ilgili belgeler.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

// Gerçek şirket kaydı değildir
const company = [
  { label: 'Ticaret unvanı', value: 'Örnek Yapı Market A.Ş.' },
  { label: 'Merkez', value: 'İstanbul (örnek)' },
  { label: 'Sicil numarası', value: '000000 (örnek)' },
  { label: 'E-posta', value: 'bilgi@example.com' },
]
const sections: InfoSection[] = [
  {
    title: 'Yayımlanan belgeler',
    items: [
      'Şirket sözleşmesi',
      'Genel kurul duyuruları',
      'Yıllık faaliyet raporları',
    ],
  },
  {
    title: 'Belgeler hakkında',
    paragraphs: ['Bu proje eğitim amaçlı olduğu için indirilebilir gerçek bir belge bulunmaz.'],
  },
]
</script>

<template>
  <InfoPage :title="title" intro="Şirket bilgilerinin yayımlandığı sayfadır. Aşağıdaki değerlerin hepsi örnektir." :sections="sections">
    <dl>
      <div v-for="row in company" :key="row.label"><dt>{{ row.label }}</dt><dd>{{ row.value }}</dd></div>
    </dl>
  </InfoPage>
</template>

<style scoped>
dl {
  margin: 0;
  border: 1px solid var(--color-border);
}

dl div {
  display: grid;
  grid-template-columns: minmax(120px, 220px) 1fr;
  gap: 16px;
  padding: 12px 16px;
}

dl div:nth-child(odd) {
  background: var(--color-surface);
}

dt {
  font-weight: 700;
}

dd {
  margin: 0;
}
</style>
