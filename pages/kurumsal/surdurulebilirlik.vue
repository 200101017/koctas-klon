<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'Sürdürülebilirlik'
const description = 'Evde tasarruf, daha az atık ve uzun ömürlü ürünler için yaklaşımımız.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const sections: InfoSection[] = [
  {
    title: 'Evde tasarruf',
    paragraphs: ['Doğru yalıtım, LED aydınlatma ve su tasarruflu bataryalar faturaları düşürür. Bu ürünleri kategori sayfalarında kolayca bulabilirsiniz.'],
  },
  {
    title: 'Daha az atık',
    items: [
      'Siparişleri mümkün olduğunca tek pakette birleştirmek',
      'Geri dönüştürülebilir ambalajı tercih etmek',
      'Onarılabilir ürünler için yedek parça bulundurmak',
    ],
  },
  {
    title: 'Siz neler yapabilirsiniz?',
    items: [
      'Boya almadan önce alanı ölçüp doğru miktarı hesaplayın',
      'Eski pilleri ve ampulleri toplama noktalarına bırakın',
      'Kullanmadığınız aletleri komşularınızla paylaşın',
    ],
  },
]
</script>

<template>
  <InfoPage :title="title" intro="Daha uzun ömürlü ürünler ve daha az atık, hem bütçenize hem çevreye iyi gelir." :sections="sections" />
</template>
