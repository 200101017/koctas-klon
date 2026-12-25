<script setup lang="ts">
const title = 'Bize Ulaşın'
const description = 'Soru, öneri ve şikayetlerinizi bize iletin.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const topics = [
  { label: 'Siparişim nerede?', to: '/hesabim/siparisler' },
  { label: 'İade ve değişim', to: '/kurumsal/iade-kosullari' },
  { label: 'Fatura sorgulama', to: '/fatura-sorgulama' },
  { label: 'Sıkça sorulan sorular', to: '/sss' },
  { label: "Asistan'a sor", to: '/asistan' },
]
const sensitive = ['Sağlık bilgisi', 'Din, mezhep ve siyasi görüş', 'Irk veya etnik köken', 'Ceza kaydı ve biyometrik bilgiler', 'Şifre ve kart numarası']
</script>

<template>
  <InfoPage :title="title">
    <nav aria-label="Hızlı yardım"><NuxtLink v-for="topic in topics" :key="topic.to" :to="topic.to">{{ topic.label }}</NuxtLink></nav>
    <div>
      <p>Mesajınıza lütfen aşağıdaki özel bilgileri yazmayın:</p>
      <ul><li v-for="item in sensitive" :key="item">{{ item }}</li></ul>
      <p>Bilgilerinizin nasıl işlendiğini <NuxtLink class="link" to="/kurumsal/aydinlatma-metni">aydınlatma metninde</NuxtLink> okuyabilirsiniz.</p>
    </div>
    <ApplicationForm type="contact" title="Mesaj gönderin" />
  </InfoPage>
</template>

<style scoped>
nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

nav a {
  padding: 8px 16px;
  border: 1px solid var(--color-primary);
  border-radius: 20px;
  color: var(--color-primary);
  font-size: 13px;
}

ul {
  margin-block: 8px;
  padding-left: 32px;
  font-size: 13px;
  list-style: disc;
}

.link {
  text-decoration: underline;
}
</style>
