<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'Kişisel Verilerin Korunması'
const description = 'Kişisel verilerinizi nasıl koruduğumuz ve haklarınız.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const sections: InfoSection[] = [
  {
    title: 'Temel yaklaşımımız',
    items: [
      'Yalnızca hizmet için gereken bilgi istenir',
      'Her üye sadece kendi kaydına erişebilir',
      'Şifreler tarafımızca görülemez',
    ],
  },
  {
    title: 'Haklarınız',
    paragraphs: ['6698 sayılı Kanun kapsamında verileriniz hakkında bilgi isteyebilir, yanlış olanların düzeltilmesini ve koşulları oluştuğunda silinmesini talep edebilirsiniz.'],
  },
  {
    title: 'Nasıl başvurursunuz?',
    paragraphs: ['İletişim sayfasındaki kanallardan bize ulaşabilirsiniz. Talebinizi yanıtlayabilmemiz için hesabınıza kayıtlı e-posta adresini belirtmeniz yeterlidir.'],
  },
  {
    title: 'Not',
    paragraphs: ['Bu site bir ders projesidir; metin örnek olarak hazırlanmıştır ve hukuki belge yerine geçmez.'],
  },
]
</script>

<template>
  <InfoPage :title="title" intro="Verilerinizi yalnızca gerektiği kadar alır, size ait olmayan kayıtları kimseye göstermeyiz." :sections="sections" />
</template>
