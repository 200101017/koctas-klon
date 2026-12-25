<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'Gizlilik Politikası'
const description = 'Hangi bilgilerin neden saklandığı ve nasıl korunduğu.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const sections: InfoSection[] = [
  {
    title: 'Saklanan bilgiler',
    items: [
      'Üyelik: ad, soyad, e-posta, telefon ve iletişim tercihiniz',
      'Alışveriş: sepet, favoriler, adresler ve siparişler',
      'Değerlendirmeler: puanınız, yorumunuz, adınız ve soyadınızın baş harfi',
    ],
  },
  {
    title: 'Üye olmadan gezerken',
    paragraphs: [
      'Sepetiniz, favorileriniz ve son baktığınız ürünler yalnızca kendi tarayıcınızda tutulur. Giriş yaptığınızda sepet ve favoriler hesabınıza aktarılır.',
    ],
  },
  {
    title: 'Kart bilgileri',
    paragraphs: [
      'Kart numarası, son kullanma tarihi ve güvenlik kodu kaydedilmez. Siparişte yalnızca kartın son dört hanesi görünür.',
    ],
  },
  {
    title: 'Bilgilerinizin korunması',
    paragraphs: [
      'Üyelik ve sipariş kayıtları Firebase üzerinde tutulur. Erişim kuralları gereği profilinizi, adreslerinizi ve siparişlerinizi yalnızca siz görebilirsiniz. Değerlendirmeler herkese açıktır.',
    ],
  },
  {
    title: 'Bilgilerinizi yönetme',
    paragraphs: [
      'Hesabım bölümünden üyelik bilgilerinizi değiştirebilir, adreslerinizi düzenleyip silebilir ve değerlendirmelerinizi kaldırabilirsiniz.',
    ],
  },
]
</script>

<template>
  <InfoPage :title="title" intro="Bu sayfa, siteyi kullanırken hangi bilgilerinizin saklandığını ve bunları nasıl yönetebileceğinizi anlatır." :sections="sections" />
</template>
