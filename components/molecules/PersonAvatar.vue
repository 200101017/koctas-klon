<script setup lang="ts">
import type { AvatarLook } from '~/types/content'

defineProps<{ look: AvatarLook }>()
</script>

<template>
  <svg class="avatar" viewBox="0 0 90 90" aria-hidden="true">
    <rect width="90" height="90" :fill="look.background" />
    <path v-if="look.hasLongHair" :fill="look.hair" d="M24 40a21 23 0 0 1 42 0v26c0 7-42 7-42 0z" />
    <path :fill="look.shirt" d="M10 90c0-17 14-24 35-24s35 7 35 24z" />
    <path :fill="look.skin" d="M37 56h16v11a8 6 0 0 1-16 0z" />
    <ellipse :fill="look.skin" cx="45" cy="41" rx="15.500" ry="19" />
    <path v-if="look.hasBeard" :fill="look.hair" d="M29.500 42c0 13 6 20 15.500 20s15.500-7 15.500-20c-2 7-6 9-9 8-4-1.500-9-1.500-13 0-3 1-7-1-9-8z" />
    <path :fill="look.hair" d="M28 40c-3-15 5-23 17-23s20 8 17 23c-2-7-5-11-9-13-6 4-14 4-19 2-3 3-5 6-6 11z" />
    <g fill="#33302e"><circle cx="39" cy="41" r="1.700" /><circle cx="51" cy="41" r="1.700" /></g>
    <path fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" d="M40 51.500q5 4 10 0" />
    <g v-if="look.hasGlasses" fill="none" stroke="#2b2b2b" stroke-width="1.600"><rect x="32.500" y="37" width="11" height="8" rx="2.500" /><rect x="46.500" y="37" width="11" height="8" rx="2.500" /><path d="M43.500 40h3" /></g>
  </svg>
</template>

<style scoped>
.avatar {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
}
</style>
