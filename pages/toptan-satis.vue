<script setup lang="ts">
const title = 'Toptan Satış'
const description = 'Çok adetli alımlarınız için teklif alın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const slides = ['Toptan alımlarınız için\nsatış ekibimizden\nhemen teklif alın!', 'Toptan Kart ile\nadet arttıkça\nfiyat düşsün!']
const index = ref(0)
const move = () => {
  index.value = (index.value + 1) % slides.length
}
</script>

<template>
  <div class="background">
    <div class="container">
      <div class="banner">
        <div>
          <p>{{ slides[index] }}</p>
          <strong><BaseIcon name="headset" :size="44" /> 0850 000 00 00</strong>
        </div>
        <span class="card" aria-hidden="true"><b>Toptan</b><i>koçtaş</i>0000 0000 0000 0000</span>
        <button type="button" aria-label="Önceki" @click="move"><BaseIcon name="chevron-left" :size="16" /></button>
        <button class="next" type="button" aria-label="Sonraki" @click="move"><BaseIcon name="chevron-right" :size="16" /></button>
      </div>
      <h1>Toptan Müşterilerimize Özel Satış Temsilcimiz</h1>
      <p class="notice">Bu hat yalnızca toptan satış içindir.<br>Diğer konular için <NuxtLink to="/destek">Bize Ulaşın</NuxtLink> sayfasını kullanın.</p>
      <div class="person">
        <b>Toptan Satış Ekibi</b>
        <span>0850 000 00 00</span>
        <span>toptan@example.com</span>
        <small>Örnek iletişim bilgileri</small>
      </div>
    </div>
    <section class="about">
      <h2>Toptan Kart: Çok Alana Uygun Fiyat</h2>
      <p>İnşaat, tadilat ve işletme alımlarınızı tek yerden yapın. Miktar arttıkça birim fiyat düşer, teslimat şantiyenizin programına göre planlanır.</p>
      <h3>Neler kazanırsınız?</h3>
      <ul>
        <li>Adede göre değişen fiyat teklifleri</li>
        <li>Yapı malzemesinden mobilyaya geniş ürün seçimi</li>
        <li>Baştan sona aynı ekiple çalışma</li>
      </ul>
      <h3>Nasıl toptan müşteri olurum?</h3>
      <p>Aşağıdaki formu doldurun; ihtiyaç listenizi konuşalım ve teklifinizi hazırlayalım.</p>
      <ApplicationForm type="wholesale" title="Toptan satış teklifi isteyin" />
    </section>
  </div>
</template>

<style scoped>
.background {
  padding-block: 24px 48px;
  background: var(--color-surface);
}

/* Sarı zemin, siyah-sarı şerit çerçeve */
.banner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  min-height: 450px;
  padding: 32px 110px 32px 68px;
  border: 24px solid;
  border-image: repeating-linear-gradient(-45deg, #1d1d1b 0 28px, #fbe32d 28px 56px) 24;
  background: #fbe32d;
  color: #333;
}

.banner p {
  font-size: 36px;
  line-height: 1.3;
  white-space: pre-line;
}

.banner strong {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 20px;
  font-size: 48px;
}

.card {
  display: grid;
  align-content: space-between;
  width: 320px;
  height: 200px;
  padding: 20px;
  border-radius: 14px;
  background: linear-gradient(135deg, #555, #222);
  box-shadow: 0 12px 24px rgb(0 0 0 / 30%);
  color: #ddd;
  letter-spacing: 2px;
  transform: rotate(-6deg);
}

.card b {
  justify-self: end;
}

.card i {
  justify-self: start;
  padding: 6px 10px;
  background: var(--color-primary);
  color: #fff;
  font-weight: 700;
}

.banner button {
  position: absolute;
  left: -8px;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #fff;
}

.banner .next {
  right: -8px;
  left: auto;
}

h1 {
  margin-block: 40px 14px;
  font-size: 26px;
  text-align: center;
}

.notice {
  padding: 12px;
  background: #f3d6d8;
  text-align: center;
}

.notice a {
  text-decoration: underline;
}

.person {
  display: grid;
  justify-items: center;
  gap: 4px;
  margin: 16px 10px 32px;
  padding: 14px;
  background: #fff;
  box-shadow: 0 1px 8px rgb(0 0 0 / 15%);
  font-size: 19px;
}

.person span {
  color: #3b76e0;
}

small {
  color: var(--color-muted);
}

.about {
  padding: 40px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 12%);
  font-size: 15px;
  line-height: 1.6;
}

h2 {
  margin-bottom: 10px;
  font-size: 26px;
}

h3 {
  margin-block: 20px 8px;
}

.about ul {
  padding-left: 32px;
  list-style: disc;
}

.about > :last-child {
  margin-top: 28px;
}

@media (max-width: 1023px) {
  .banner {
    flex-direction: column;
    justify-content: center;
    padding: 24px;
  }

  .banner p {
    font-size: 24px;
  }

  .banner strong {
    font-size: 26px;
  }

  .card {
    width: 220px;
    height: 140px;
    font-size: 11px;
  }

  .about {
    padding: 20px;
  }
}
</style>
