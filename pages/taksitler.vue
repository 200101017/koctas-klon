<script setup lang="ts">
const title = 'Taksit Seçenekleri'
const description = 'Kart programlarına göre örnek taksit sayıları ve koşullar.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

// Ödeme adımındaki seçeneklerle aynı kalsın diye sayılar getInstallments'tan gelir
const months = getInstallments(1).map((plan) => plan.months).join(', ')
const cards = ['World', 'Axess', 'Bonus', 'Maximum', 'Paraf', 'CardFinans', 'Advantage', 'Bankkart']
const notes = [
  'Taksit sayısı ürün grubuna göre yasal sınırlar içinde değişebilir.',
  'Aylık tutar ve vade farkı, ödemeyi onaylamadan önce gösterilir.',
  'Taksit yapabilmek için kartınızın taksit özelliği açık olmalıdır.',
  'Tablodaki oranlar ve kart listesi örnektir; gerçek banka kampanyası değildir.',
]
const example = 5000
</script>

<template>
  <div class="background">
    <div class="container box">
      <h1>{{ title }}</h1>
      <p>Ödeme adımında tek çekim veya <b>{{ months }}</b> taksit seçebilirsiniz.</p>
      <h2>Kartlara göre taksit</h2>
      <table>
        <thead><tr><th>Kart programı</th><th>Taksit</th></tr></thead>
        <tbody><tr v-for="card in cards" :key="card"><td><b>{{ card }}</b></td><td>{{ months }} Taksit</td></tr></tbody>
      </table>
      <h2>{{ formatPrice(example) }} için örnek hesap</h2>
      <table>
        <thead><tr><th>Taksit</th><th>Aylık</th><th>Toplam</th></tr></thead>
        <tbody>
          <tr v-for="plan in getInstallments(example)" :key="plan.months"><td>{{ plan.months }} ay</td><td>{{ formatPrice(plan.monthly) }}</td><td>{{ formatPrice(plan.total) }}</td></tr>
        </tbody>
      </table>
      <h2>Ek Bilgilendirmeler</h2>
      <ul><li v-for="note in notes" :key="note">{{ note }}</li></ul>
    </div>
  </div>
</template>

<style scoped>
.background {
  padding-block: 16px 48px;
  background: var(--color-surface);
}

.box {
  padding: 40px;
  background: #fff;
  line-height: 1.6;
}

h1 {
  margin-bottom: 8px;
  font-size: 22px;
}

h2 {
  margin-block: 28px 12px;
  font-size: 18px;
}

table {
  width: min(100%, 560px);
  border: 1px solid var(--color-border);
  border-collapse: collapse;
}

th,
td {
  padding: 12px 14px;
  border: 1px solid var(--color-border);
  text-align: left;
}

tbody tr:nth-child(odd) {
  background: #f4f4f4;
}

ul {
  padding-left: 24px;
  list-style: disc;
}

@media (max-width: 767px) {
  .box {
    padding: 20px 16px;
  }
}
</style>
