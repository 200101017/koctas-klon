<script setup lang="ts">
const id = useId()
const slogan = 'KOÇTAŞ’TA VAR YA!'

/** Yazıların izlediği eğriler; koordinatlar 1983x652 birimlik alana göredir */
const curves = [
  { path: 'M-112 62Q50 122 200 62', color: 'red' },
  { path: 'M264 48Q420 6 585 108', color: 'purple' },
  { path: 'M46 412C120 452 186 540 184 720', color: 'purple' },
  { path: 'M712 420Q650 590 440 668', color: 'purple' },
  { path: 'M934 700Q912 560 934 380', color: 'red' },
  { path: 'M1517 48Q1522 -110 1450 -260', color: 'orange' },
  { path: 'M1938 212C1884 150 1838 70 1822 -130', color: 'orange' },
  { path: 'M1974 240Q2020 330 2010 500', color: 'purple' },
  { path: 'M1392 812Q1535 748 1622 640', color: 'red' },
  { path: 'M1672 598Q1800 526 1990 516', color: 'purple' },
]
const dots = [
  { x: 227, y: 44, color: 'red' },
  { x: 9, y: 391, color: 'red' },
  { x: 1510, y: 76, color: 'red' },
  { x: 1959, y: 219, color: 'purple' },
  { x: 1634, y: 615, color: 'red' },
  { x: 1977, y: 505, color: 'red' },
]
</script>

<template>
  <svg class="pattern" viewBox="0 0 1983 652" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <template v-for="(curve, i) in curves" :key="curve.path">
      <path :id="`${id}-${i}`" :d="curve.path" fill="none" />
      <text :class="curve.color" textLength="292"><textPath textLength="292" :href="`#${id}-${i}`">{{ slogan }}</textPath></text>
    </template>
    <circle v-for="dot in dots" :key="dot.x" :class="dot.color" :cx="dot.x" :cy="dot.y" r="5" />
  </svg>
</template>

<style scoped>
.pattern {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

text {
  font-family: 'Avenir Next', Montserrat, Roboto, sans-serif;
  font-size: 30px;
  font-weight: 700;
}

.red {
  fill: #f4511e;
}

.orange {
  fill: #ff8a00;
}

.purple {
  fill: #4a2799;
}

@media (max-width: 767px) {
  .pattern {
    display: none;
  }
}
</style>
