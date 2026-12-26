<template>
  <div class="cover">
    <svg class="cover__art" viewBox="0 0 700 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="#fff" opacity="0.09"><path d="M350 225 0 40V0h60zM350 225 200 0h90zM350 225 420 0h110zM350 225 700 30v90zM350 225l350 40v90zM350 225l230 225h-110zM350 225l20 225H250zM350 225 130 450H20zM350 225 0 340v-90z" /></g>
      <path fill="none" stroke="#ffe9a6" stroke-width="3" d="M17 0v450M683 0v450" />
      <g transform="rotate(14 105 137)"><rect x="60" y="102" width="88" height="68" rx="14" fill="#ee6c3c" /><g fill="#fff"><rect x="68" y="110" width="12" height="12" rx="3" /><rect x="68" y="130" width="12" height="12" rx="3" /><rect x="68" y="150" width="12" height="12" rx="3" /><rect x="128" y="110" width="12" height="12" rx="3" /><rect x="128" y="130" width="12" height="12" rx="3" /><rect x="128" y="150" width="12" height="12" rx="3" /></g><circle cx="104" cy="136" r="17" fill="#f7a27f" /><path fill="#fff" d="m99 127 14 9-14 9z" /></g>
      <g transform="rotate(-8 590 40)"><rect x="534" y="8" width="88" height="72" rx="16" fill="#f0763f" /><path fill="#f59a6c" d="m622 34 34-18v56l-34-16z" /><circle cx="556" cy="2" r="18" fill="#e55f2b" /><circle cx="598" cy="-2" r="22" fill="#e55f2b" /><circle cx="576" cy="44" r="20" fill="#f9b394" /><path fill="#fff" d="m570 33 17 11-17 11z" /></g>
      <g fill="#e5532a"><path d="m0 372 78-20-8 22 26 6-34 20 4 18-66 18z" /><path d="m700 168-56 4 18 14-8 24 46 20z" /><path d="m560 450 40-28 28 28z" /></g>
      <g class="cover__percent"><text x="14" y="402" transform="rotate(-14 30 390)">%</text><text x="666" y="206" transform="rotate(18 676 196)">%</text></g>
    </svg>
    <div class="cover__text">
      <span class="cover__logo"><BaseLogo variant="live-house" /></span>
      <strong>İLHAM AL</strong>
      <span class="cover__pill">GEÇMİŞ YAYINLARA GÖZ AT</span>
      <span class="cover__button">ŞİMDİ KEŞFET!</span>
    </div>
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  aspect-ratio: 700 / 450;
  overflow: hidden;
  border-radius: 12px;
  background: radial-gradient(circle, #fbb03b, #f18a21 60%, #ee7a1c);
  container-type: inline-size;
}

.cover__art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.cover__percent {
  fill: #ffd9b8;
  font-size: 34px;
  font-weight: 900;
}

.cover__text {
  position: absolute;
  inset: 0;
  display: grid;
  align-content: center;
  justify-items: center;
  color: #fff;
  font-weight: 900;
  line-height: 1;
}

.cover__logo {
  padding: 2.6cqw 2.4cqw 2cqw;
  border-radius: 1.4cqw;
  background: #fff;
}

.cover__logo :deep(svg) {
  width: 27.500cqw;
  height: auto;
}

strong {
  margin-block: 3.600cqw 1.600cqw;
  font-size: 10.500cqw;
  text-shadow: 0 3px 0 #c9501a;
}

.cover__pill {
  z-index: 1;
  padding: 2.800cqw 4.200cqw;
  border-radius: 6cqw;
  background: #fff;
  color: #ea5b23;
  font-size: 5.900cqw;
  white-space: nowrap;
}

.cover__button {
  padding: 3cqw 4.500cqw;
  border-radius: 0 0 2.400cqw 2.400cqw;
  background: #e14522;
  font-size: 6cqw;
}
</style>
