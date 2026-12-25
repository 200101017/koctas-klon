<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'Hakkımızda'
const description = 'Ev, bahçe ve yapı market ürünlerini tek adreste buluşturan mağazamızı tanıyın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const sections: InfoSection[] = [
  {
    title: 'Ne yapıyoruz?',
    paragraphs: [
      'Mobilyadan banyoya, bahçeden aydınlatmaya, boyadan el aletlerine kadar pek çok ürünü bir araya getiriyoruz. Ürünleri fiyatına, markasına ve puanına göre karşılaştırıp size uygun olanı seçebilirsiniz.',
    ],
  },
  {
    title: 'Nasıl çalışıyoruz?',
    items: [
      'Fiyatı, stok durumunu ve kargo ücretini ödeme adımından önce açıkça gösteririz.',
      'Kargo veya mağazadan teslim seçeneklerini birlikte sunarız.',
      'Ürün değerlendirmelerini olumlu olumsuz ayırmadan yayınlarız.',
    ],
  },
  {
    title: 'Önceliğimiz',
    paragraphs: [
      'Evle ilgili işler çoğu zaman bir listeyle başlar. Amacımız o listeyi tek seferde, kafanız karışmadan tamamlamanıza yardımcı olmak.',
    ],
  },
]
</script>

<template>
  <InfoPage :title="title" intro="Evini yenileyen, onaran veya baştan kuran herkesin aradığını kolayca bulabileceği bir alışveriş deneyimi sunuyoruz." :sections="sections" />
</template>
