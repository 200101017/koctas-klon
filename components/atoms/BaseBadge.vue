<script setup lang="ts">
const props = defineProps<{ label: string }>()
const arcId = useId()

interface BadgeStyle {
  lines: string[]
  fill: string
  ring: string
  /** Daireden taşan yazının okunması için harflerin çevresine çizilen renk */
  outline: string
  text?: string
  fontSize?: number
  hasStars?: boolean
}

const styles: Record<string, BadgeStyle> = {
  'Yıldızı Bol': { lines: ['Yıldızı', 'Bol'], fill: '#4c1d95', ring: '#e3d3ff', outline: '#4c1d95', fontSize: 16, hasStars: true },
  'Çok Favorilenen': { lines: ['Çok', 'Favorilenen'], fill: '#5b1fa8', ring: '#e7a3e0', outline: '#5b1fa8', fontSize: 12.5 },
  'İndirimli Ürün': { lines: ['İndirimli', 'Ürün'], fill: '#4caf6a', ring: '#c4ebcf', outline: '#2456b8', fontSize: 14 },
  'Peşin Fiyatına 7 Taksit': {
    lines: ['Peşin Fiyatına', '7’ye Varan', 'Taksit Fırsatı'],
    fill: '#ff9c86',
    ring: '#ffd9cf',
    outline: '#fff',
    text: '#d6157f',
    fontSize: 11,
  },
}
const style = computed<BadgeStyle>(() => styles[props.label] ?? { lines: [], fill: '#f4743b', ring: '#fff', outline: '#f4743b' })
const lineHeight = computed(() => (style.value.fontSize ?? 10) * 1.08)
const firstLine = computed(() => 36 - ((style.value.lines.length - 1) * lineHeight.value) / 2)
</script>

<template>
  <svg v-if="label === 'Koçtaş Öneriyor'" class="badge" viewBox="0 0 64 64" role="img" :aria-label="label">
    <circle cx="32" cy="32" r="31" fill="#f47b20" />
    <path :id="`${arcId}-ust`" d="M10.500 32a21.500 21.500 0 0 1 43 0" fill="none" />
    <path :id="`${arcId}-alt`" d="M4 32a28 28 0 0 0 56 0" fill="none" />
    <text fill="#fff" font-size="10"><textPath :href="`#${arcId}-ust`" startOffset="50%" text-anchor="middle">KOÇTAŞ</textPath></text>
    <text fill="#fff" font-size="10"><textPath :href="`#${arcId}-alt`" startOffset="50%" text-anchor="middle">ÖNERİYOR</textPath></text>
    <path d="m20 33 9 9 17-20" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round" />
    <path d="m20 33 9 9 17-20" fill="none" stroke="#3fae49" stroke-width="7" />
  </svg>
  <svg v-else-if="style.lines.length" class="badge" viewBox="0 0 64 64" role="img" :aria-label="label">
    <circle cx="32" cy="32" r="31" :fill="style.ring" />
    <circle cx="32" cy="32" r="28" :fill="style.fill" />
    <text
      v-for="(line, i) in style.lines"
      :key="line"
      x="32"
      :y="firstLine + i * lineHeight"
      text-anchor="middle"
      :font-size="style.fontSize"
      :fill="style.text ?? '#fff'"
      :stroke="style.outline"
    >
      {{ line }}
    </text>
    <g v-if="style.hasStars" fill="#ffd23f" stroke="#4c1d95" font-size="17">
      <text x="15" y="16" text-anchor="middle">★</text>
      <text x="32" y="11" text-anchor="middle">★</text>
      <text x="49" y="16" text-anchor="middle">★</text>
    </g>
  </svg>
  <span v-else class="badge badge--plain">{{ label }}</span>
</template>

<style scoped>
.badge {
  display: block;
  width: 64px;
  height: 64px;
  overflow: visible;
}

text {
  font-weight: 700;
  stroke-width: 3px;
  stroke-linejoin: round;
  paint-order: stroke;
}

.badge--plain {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: 2px solid #fff;
  border-radius: 50%;
  background: #f4743b;
  box-shadow: 0 1px 4px rgb(0 0 0 / 25%);
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  line-height: 1.1;
  text-align: center;
}
</style>
