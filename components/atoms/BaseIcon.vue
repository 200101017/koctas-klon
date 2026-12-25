<script setup lang="ts">
const props = withDefaults(defineProps<{ name: string; size?: number }>(), { size: 20 })

const paths: Record<string, string> = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
  pin: 'M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.500 7 12 7 12zM12 6.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
  user: 'M12 3a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9zM4 21c0-4 3-6 8-6s8 2 8 6z',
  cart: 'M2 3h3l3 12h10l3-9H6M9 18.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM17 18.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5L5 19',
  'chevron-down': 'M5 9l7 7 7-7',
  'chevron-left': 'M15 5l-7 7 7 7',
  'chevron-right': 'M9 5l7 7-7 7',
  'arrow-left': 'M20 12H4M10 6l-6 6 6 6',
  'arrow-right': 'M4 12h16M14 6l6 6-6 6',
  'arrow-up': 'M12 20V4M6 10l6-6 6 6',
  card: 'M3 5h18v14H3zM3 10h18M6 15h4',
  tools: 'M4 4l6 6M14 14l6 6M20 4L4 20M16 3l5 5M3 16l5 5',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
  check: 'M4 12l5 5L20 6',
  home: 'M3 11l9-8 9 8M5 10v11h14V10',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  store: 'M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6',
  truck: 'M2 6h12v11H2zM14 10h4l4 4v3h-8M6 17.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM18 17.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H4zM17 13h3v6h-3zM18 19c0 2-2 3-5 3',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5',
  file: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  edit: 'M11 4H4v16h16v-7M18 3l3 3-9 9H9v-3z',
  wand: 'M4 20L15 9l2 2L6 22zM18 2v4M16 4h4M8 3v4M6 5h4M20 13v4M18 15h4',
  compass: 'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM11 7L5 21M13 7l6 14M6 14c4 3 8 3 12 0',
  leaf: 'M12 21v-9M12 12C12 7 8 4 3 4c0 5 3 8 9 8zM12 14c0-4 3-6 9-6 0 4-3 7-9 6z',
  plus: 'M12 5v14M5 12h14',
  instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01',
  // İçi dolu çizilen simgeler
  'facebook-fill': 'M13.500 22v-9h3l.500-3.500h-3.500V7.300c0-1 .300-1.700 1.700-1.700H17V2.400c-.300 0-1.300-.100-2.500-.100-2.600 0-4.400 1.600-4.400 4.500v2.700H7V13h3.100v9z',
  'twitter-fill': 'M23.950 4.570a10 10 0 0 1-2.820.770 4.960 4.960 0 0 0 2.160-2.720c-.950.550-2 .960-3.130 1.180a4.920 4.920 0 0 0-8.380 4.480C7.690 8.090 4.070 6.130 1.640 3.160a4.820 4.820 0 0 0-.670 2.480c0 1.710.870 3.210 2.190 4.090a4.900 4.900 0 0 1-2.230-.610v.060a4.920 4.920 0 0 0 3.950 4.830 5 5 0 0 1-2.210.080 4.940 4.940 0 0 0 4.600 3.420 9.870 9.870 0 0 1-6.100 2.100c-.390 0-.780-.020-1.170-.070a14 14 0 0 0 7.560 2.210c9.050 0 14-7.500 14-13.980 0-.210 0-.420-.020-.630a9.940 9.940 0 0 0 2.460-2.550z',
  'youtube-fill': 'M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.400a2.500 2.500 0 0 0-1.800 1.800C2 8.800 2 12 2 12s0 3.200.400 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.400a2.500 2.500 0 0 0 1.800-1.800c.400-1.600.400-4.800.400-4.800s0-3.200-.400-4.800zM10 15V9l5.200 3z',
  'linkedin-fill': 'M4 9h4v11H4zM6 3.500a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600zM10 9h3.800v1.500c.600-1 1.900-2 3.800-2 4 0 4.700 2.600 4.700 6V20h-4v-4.900c0-1.200 0-2.700-1.600-2.700s-1.900 1.300-1.900 2.600v5H10z',
  'cart-fill': 'M1 3h4l1 3h16l-3 9H8.500L5 5H1zM9 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM17 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  'pin-fill': 'M12 22s7-7 7-13a7 7 0 1 0-14 0c0 6 7 13 7 13zM12 6.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z',
  'card-fill': 'M3 4h18a1 1 0 0 1 1 1v3H2V5a1 1 0 0 1 1-1zM2 11h20v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z',
  'user-fill': 'M12 3a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9zM3 20c0-4 3-6 9-6s9 2 9 6z',
  return: 'M4 9h11a5 5 0 0 1 0 10H8M8 5L4 9l4 4',
}
</script>

<template>
  <svg
    class="icon"
    :class="{ 'icon--fill': props.name.endsWith('-fill') }"
    viewBox="0 0 24 24"
    :width="props.size"
    :height="props.size"
    aria-hidden="true"
  >
    <path :d="paths[props.name]" />
  </svg>
</template>

<style scoped>
.icon {
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.icon--fill {
  fill: currentColor;
  fill-rule: evenodd;
  stroke: none;
}
</style>
