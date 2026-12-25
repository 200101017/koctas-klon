<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'Müşteri Aydınlatma Metni'
const description = 'Alışveriş sırasında hangi bilgilerin neden istendiğini öğrenin.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const sections: InfoSection[] = [
  {
    title: 'Hangi bilgileri istiyoruz?',
    items: [
      'Üyelik için ad, soyad, e-posta ve telefon',
      'Teslimat için adres bilgileri',
      'Sipariş geçmişi, favoriler ve ürün değerlendirmeleri',
    ],
  },
  {
    title: 'Bu bilgiler ne işe yarar?',
    paragraphs: ['Hesabınızı oluşturmak, siparişinizi hazırlamak ve sorularınıza yanıt vermek için kullanılır. Kampanya mesajları yalnızca izin verirseniz gönderilir.'],
  },
  {
    title: 'Kart bilgileriniz',
    paragraphs: ['Ödeme adımı simülasyondur. Kart numarasının tamamı saklanmaz; sipariş kaydında yalnızca son dört hane görünür.'],
  },
  {
    title: 'Tercihlerinizi değiştirme',
    paragraphs: ['Üyelik bilgilerinizi ve mesaj izninizi Hesabım sayfasından istediğiniz zaman güncelleyebilirsiniz.'],
  },
  {
    title: 'Not',
    paragraphs: ['Bu site bir ders projesidir; metin örnek olarak hazırlanmıştır ve hukuki belge yerine geçmez.'],
  },
]
</script>

<template>
  <InfoPage :title="title" intro="Üye olurken veya sipariş verirken paylaştığınız bilgilerin ne için kullanıldığını burada özetledik." :sections="sections" />
</template>
