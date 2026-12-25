<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'İade ve Değişim Koşulları'
const description = 'İade süresi, iade edilemeyen ürünler ve iade adımları.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const sections: InfoSection[] = [
  {
    title: 'İade koşulları',
    items: [
      'Ürün kullanılmamış ve yeniden satılabilir durumda olmalıdır.',
      'Kutusu, etiketi, aksesuarları ve faturası eksiksiz gönderilmelidir.',
      'Hasarlı gelen ürünü teslim alırken kargo görevlisine tutanak tutturmanız işlemi hızlandırır.',
    ],
  },
  {
    title: 'İade edilemeyen ürünler',
    items: [
      'Ölçüye göre kesilen veya size özel hazırlanan ürünler',
      'Renk makinesinde karıştırılmış boyalar',
      'Ambalajı açılmış, sağlık ve hijyen açısından iadesi uygun olmayan ürünler',
    ],
  },
  {
    title: 'Siparişi iptal etme',
    paragraphs: [
      'Hazırlanma aşamasındaki siparişinizi Hesabım > Siparişlerim > Sipariş Detayı ekranından iptal edebilirsiniz. Kargoya verilen siparişlerde iade adımları izlenir.',
    ],
  },
  {
    title: 'Geri ödeme ve değişim',
    paragraphs: [
      'İade edilen ürün incelendikten sonra tutar, ödeme yaptığınız yönteme geri aktarılır. Değişim için ürünü iade edip yeni bir sipariş oluşturmanız gerekir.',
    ],
  },
]
</script>

<template>
  <InfoPage :title="title" intro="Satın aldığınız üründen memnun kalmazsanız teslim tarihinden itibaren 14 gün içinde iade edebilirsiniz." :sections="sections" />
</template>
