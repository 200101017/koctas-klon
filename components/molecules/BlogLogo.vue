<script setup lang="ts">
defineProps<{ withHouse?: boolean }>()
</script>

<template>
  <NuxtLink class="blog-logo" to="/blog" aria-label="Yaşayan Evler Blog">
    <BaseLogo v-if="withHouse" variant="house" />
    <svg viewBox="0 0 182 64" aria-hidden="true">
      <text class="yellow" x="0" y="24" font-size="25" textLength="116">YAŞAYAN</text>
      <text class="yellow" x="0" y="57" font-size="35" textLength="116">EVLER</text>
      <text class="blog" x="0" y="0" font-size="25" textLength="54" lengthAdjust="spacingAndGlyphs" transform="translate(124 57) rotate(-6) skewX(-10)">BLOG</text>
    </svg>
  </NuxtLink>
</template>

<style scoped>
.blog-logo {
  display: inline-flex;
  align-items: flex-end;
  gap: 4px;
}

svg {
  display: block;
  height: 64px;
}

.house {
  height: 44px;
}

.house + svg {
  height: 40px;
}

.yellow {
  fill: #f2b13c;
  font-weight: 700;
}

.blog {
  fill: #5a22b5;
  font-family: 'Marker Felt', 'Comic Sans MS', cursive;
  font-weight: 700;
}
</style>
