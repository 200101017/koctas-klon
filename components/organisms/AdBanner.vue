<template>
  <aside class="container ad" aria-label="Reklam">
    <NuxtLink to="/kampanya/kart-indirimi">
      <b>30.000 TL'ye varan kart kampanyası</b>
      <span>Detaylı Bilgi</span>
    </NuxtLink>
    <small>Reklam</small>
  </aside>
</template>

<style scoped>
.ad {
  padding-top: 4px;
}

a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 75px;
  padding: 12px 40px;
  background: linear-gradient(90deg, #0b1445, #1d4ed8);
  color: #fff;
  font-size: 22px;
}

span {
  flex: none;
  padding: 6px 14px;
  border-radius: 4px;
  background: #fff;
  color: #0b1445;
  font-size: 13px;
  font-weight: 500;
}

small {
  display: block;
  padding-block: 8px;
  font-size: 11px;
  text-align: right;
}

@media (max-width: 767px) {
  a {
    padding-inline: 16px;
    font-size: 15px;
  }
}
</style>
