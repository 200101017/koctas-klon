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
  return: 'M4 9h11a5 5 0 0 1 0 10H8M8 5L4 9l4 4',
}
</script>

<template>
  <svg
    class="icon"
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
</style>
