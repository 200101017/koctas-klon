<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'Kullanım Koşulları'
const description = 'Siteyi kullanırken geçerli olan koşullar.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const sections: InfoSection[] = [
  {
    title: 'Sitenin amacı',
    paragraphs: [
      'Bu site bir üniversite dersi için eğitim amacıyla hazırlanmıştır. Gerçek satış, ödeme veya teslimat yapılmaz; ürün, fiyat ve yorumlar örnektir.',
    ],
  },
  {
    title: 'Üyelik',
    items: [
      'Üyelik bilgilerinizin doğru olmasından ve şifrenizin gizliliğinden siz sorumlusunuz.',
      'Başka bir kişinin bilgileriyle üyelik açılamaz.',
      'Ödeme adımında gerçek kart bilgisi kullanmayın.',
    ],
  },
  {
    title: 'Sipariş ve fiyatlar',
    paragraphs: [
      'Fiyat ve stok bilgisi değişebilir. Sepetinizdeki ürünlerin güncel fiyatı ve stoğu, sepet sayfasını açtığınızda yeniden kontrol edilir.',
    ],
  },
  {
    title: 'Değerlendirmeler',
    paragraphs: [
      'Yorumlar ürünle ilgili olmalı; hakaret, kişisel bilgi veya reklam içermemelidir. Yazdığınız yorumu istediğiniz zaman silebilirsiniz.',
    ],
  },
]
</script>

<template>
  <InfoPage :title="title" intro="Siteyi kullanarak aşağıdaki koşulları kabul etmiş olursunuz." :sections="sections" />
</template>
