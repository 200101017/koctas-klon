<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'site' | 'house' | 'live' | 'live-house' }>(), { variant: 'site' })
const gradientId = useId()
</script>

<template>
  <svg v-if="variant === 'house'" class="house" viewBox="0 0 90 104" role="img" aria-label="Koçtaş">
    <path fill="#e8590c" d="M45 0 90 42v62H0V42z" />
    <text x="19" y="98" textLength="86" lengthAdjust="spacingAndGlyphs" transform="rotate(-44 19 98)">koçtaş</text>
  </svg>
  <svg v-else-if="variant === 'live'" class="live" viewBox="0 0 98 30" role="img" aria-label="Koçtaş Live">
    <text x="0" y="24" textLength="50" lengthAdjust="spacingAndGlyphs">koçtaş</text>
    <text class="live__name" x="53" y="24" textLength="33" lengthAdjust="spacingAndGlyphs">live</text>
    <path d="M85 9a4 4 0 0 1 4 4M85 5a8 8 0 0 1 8 8M85 1a12 12 0 0 1 12 12" />
  </svg>
  <svg v-else-if="variant === 'live-house'" class="live live--house" viewBox="-28 0 126 32" role="img" aria-label="Koçtaş Live">
    <path class="live__house" d="M-15 5-3 14v15h-24V14z" /><path class="live__door" d="M-21 22v-5l6-5 6 5v5h-3a3 3 0 0 0-6 0z" />
    <text x="0" y="28" textLength="50" lengthAdjust="spacingAndGlyphs">koçtaş</text>
    <text class="live__name" x="53" y="28" textLength="33" lengthAdjust="spacingAndGlyphs">live</text>
    <path d="M85 11a4 4 0 0 1 4 4M85 7a8 8 0 0 1 8 8M85 3a12 12 0 0 1 12 12" />
  </svg>
  <span v-else class="logo">
    <svg viewBox="0 0 52 54" aria-hidden="true">
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stop-color="#ffb000" />
          <stop offset="0.5" stop-color="#f6821f" />
          <stop offset="1" stop-color="#d93a26" />
        </linearGradient>
      </defs>
      <path :fill="`url(#${gradientId})`" d="M26 0 52 20v34H0V20z" />
      <path fill="#fff" d="M14 40V29l12-9.500L38 29v11h-5a7 7 0 1 0-14 0z" />
    </svg>
    <span class="logo__name">koctas.com.tr</span>
    <span class="logo__year" aria-hidden="true">3<i />YIL</span>
  </span>
</template>

<style scoped>
.house {
  display: block;
  width: 40px;
  height: 46px;
}

.house text {
  fill: #fff;
  font-family: Impact, 'Arial Narrow', Roboto, sans-serif;
  font-size: 27px;
}

.live {
  display: block;
  height: 28px;
}

.live text {
  fill: #f05a1a;
  font-family: Impact, 'Arial Narrow', Roboto, sans-serif;
  font-size: 24px;
}

.live .live__name {
  fill: #1d1d1b;
}

.live path {
  fill: none;
  stroke: #e23b1f;
  stroke-width: 2;
}

.live .live__house {
  fill: #f0701f;
  stroke: none;
}

.live .live__door {
  fill: #fff;
  stroke: none;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #1d1d1b;
  font-size: 18px;
  font-weight: 900;
  white-space: nowrap;
}

.logo > svg {
  width: 20px;
  height: 21px;
  margin-top: -3px;
}

.logo__year {
  display: inline-flex;
  align-items: center;
  margin-left: 2px;
  padding-left: 6px;
  border-left: 1px solid #777;
  color: #e8501f;
  font-size: 15px;
  font-weight: 700;
  line-height: 1;
}

.logo__year i {
  width: 11px;
  height: 11px;
  margin-inline: 1px;
  border: 2px solid currentColor;
  border-radius: 50%;
}
</style>
