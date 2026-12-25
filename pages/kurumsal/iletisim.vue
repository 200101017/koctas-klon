<script setup lang="ts">
const title = 'İletişim'
const description = 'Adres, telefon ve iletişim formu.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

// Adres ve telefon örnektir
const lines = ['Örnek Mahallesi, Yapı Caddesi No: 1', '34000 İstanbul', 'Telefon: 0850 000 00 00', 'E-posta: destek@example.com']
</script>

<template>
  <InfoPage title="İLETİŞİM">
    <div class="office">
      <div>
        <h2>GENEL MÜDÜRLÜK</h2>
        <p v-for="line in lines" :key="line">{{ line }}</p>
        <p class="links"><NuxtLink to="/magazalar">Tüm mağazalarımız için tıklayınız</NuxtLink><NuxtLink to="/kurumsal/bilgi-toplumu-hizmetleri">Bilgi Toplumu Hizmetleri</NuxtLink></p>
        <BaseButton variant="dark" @click="navigateTo('/destek')">Bize Ulaşın</BaseButton>
      </div>
      <!-- Gerçek harita yerine çizim: dış servise istek gitmez -->
      <div class="map" role="img" aria-label="Örnek konum çizimi"><BaseIcon name="pin-fill" :size="48" /></div>
    </div>
    <details>
      <summary>Müşteri ve Telefonla Sipariş Hattı</summary>
      <p>Her gün 09.00 – 21.00 arasında 0850 000 00 00 numarasından ulaşabilirsiniz (örnek numara).</p>
    </details>
    <details>
      <summary>Gizlilik Sözleşmesi</summary>
      <p>Bilgilerinizi nasıl koruduğumuzu <NuxtLink to="/kurumsal/gizlilik-politikasi">Gizlilik Politikası</NuxtLink> sayfasında okuyabilirsiniz.</p>
    </details>
  </InfoPage>
</template>

<style scoped>
.office {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 24px;
}

h2 {
  margin-bottom: 14px;
  font-size: 13px;
}

.office p {
  font-size: 13px;
}

.links {
  display: grid;
  gap: 8px;
  margin-block: 24px;
  font-weight: 500;
}

.map {
  display: grid;
  place-items: center;
  min-height: 350px;
  background:
    linear-gradient(32deg, transparent 48%, #fff 48% 52%, transparent 52%),
    linear-gradient(-58deg, transparent 30%, #fff 30% 33%, transparent 33% 70%, #fff 70% 72%, transparent 72%),
    #dfe7ee;
  color: #d93025;
}

details {
  background: #ededed;
}

details + details {
  margin-top: -14px;
}

summary {
  padding: 14px;
  font-weight: 500;
  cursor: pointer;
}

details p {
  padding: 0 14px 14px;
}

details a {
  text-decoration: underline;
}

@media (max-width: 767px) {
  .office {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
