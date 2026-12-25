<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'Etik İlkeler'
const description = 'Müşterilerimize, çalışanlarımıza ve iş ortaklarımıza karşı sorumluluklarımız.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const sections: InfoSection[] = [
  {
    title: 'Müşterilerimize karşı',
    items: [
      'Fiyat ve stok bilgisini doğru gösteririz',
      'Olumsuz yorumları gizlemeyiz',
      'Ürünün özelliklerini abartmadan anlatırız',
    ],
  },
  {
    title: 'Çalışma arkadaşlarımıza karşı',
    items: [
      'Herkese eşit fırsat sunarız',
      'Güvenli bir çalışma ortamı sağlarız',
      'Ayrımcılığa ve tacize izin vermeyiz',
    ],
  },
  {
    title: 'İş ortaklarımıza karşı',
    paragraphs: ['Tedarikçilerimizi açık ölçütlerle seçer, anlaşmalarımıza uyarız. Kişisel çıkar sağlayan hediye ve teklifleri kabul etmeyiz.'],
  },
  {
    title: 'Bir ihlal gördüğünüzde',
    paragraphs: ['Etik ilkelere aykırı bir durumla karşılaşırsanız İletişim sayfasındaki kanallardan bildirebilirsiniz. Bildirimler gizli tutulur.'],
  },
]
</script>

<template>
  <InfoPage :title="title" intro="İşimizi yaparken uyduğumuz kuralları herkesin görebileceği şekilde paylaşıyoruz." :sections="sections" />
</template>
