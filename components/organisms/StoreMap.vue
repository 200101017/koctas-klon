<script setup lang="ts">
import type { Store } from '~/types/content'

// still: düğmesi ve hareketi olmayan küçük önizleme
const props = defineProps<{ stores: Store[]; selected?: Store; still?: boolean }>()
const emit = defineEmits<{ select: [store: Store] }>()

const MIN_ZOOM = 5
const MAX_ZOOM = 17
const view = ref(fitMap(props.stores))
watch(() => props.stores, (stores) => {
  view.value = fitMap(stores)
})
watch(() => props.selected, (store) => {
  view.value = store ? fitMap([store], 0, 0, 15) : fitMap(props.stores)
})

/** Görünümün ortasına göre yerleştirir; böylece haritanın genişliğini bilmek gerekmez */
const place = (x: number, y: number) => ({
  left: `calc(50% + ${Math.round(x - view.value.x)}px)`,
  top: `calc(50% + ${Math.round(y - view.value.y)}px)`,
})

const tiles = computed(() => {
  const { x, y, zoom } = view.value
  const reach = props.still ? 80 : 480
  const count = 2 ** zoom
  const list = []
  for (let column = Math.floor((x - reach) / TILE_SIZE); column <= (x + reach) / TILE_SIZE; column++) {
    for (let row = Math.floor((y - reach) / TILE_SIZE); row <= (y + reach) / TILE_SIZE; row++) {
      if (row < 0 || row >= count || column < 0 || column >= count) continue
      list.push({
        src: `https://tile.openstreetmap.org/${zoom}/${column}/${row}.png`,
        style: place(column * TILE_SIZE, row * TILE_SIZE),
      })
    }
  }
  return list
})

const pins = computed(() => props.stores.map((store) => {
  const { x, y } = toPixel(store, view.value.zoom)
  return { store, style: place(x, y) }
}))

function zoomBy(step: number) {
  const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, view.value.zoom + step))
  const scale = 2 ** (zoom - view.value.zoom)
  view.value = { x: view.value.x * scale, y: view.value.y * scale, zoom }
}

const isDragging = ref(false)
let last = { x: 0, y: 0 }
function startDrag(event: PointerEvent) {
  if (props.still || !(event.currentTarget instanceof HTMLElement)) return
  isDragging.value = true
  last = { x: event.clientX, y: event.clientY }
  event.currentTarget.setPointerCapture(event.pointerId)
}
function drag(event: PointerEvent) {
  if (!isDragging.value) return
  view.value = { ...view.value, x: view.value.x + last.x - event.clientX, y: view.value.y + last.y - event.clientY }
  last = { x: event.clientX, y: event.clientY }
}
</script>

<template>
  <div class="map" :class="{ 'map--still': still }" role="group" aria-label="Mağaza haritası">
    <div class="map__tiles" :class="{ 'is-dragging': isDragging }" @pointerdown="startDrag" @pointermove="drag" @pointerup="isDragging = false" @pointercancel="isDragging = false">
      <img v-for="tile in tiles" :key="tile.src" :src="tile.src" :style="tile.style" alt="" draggable="false">
    </div>
    <template v-if="!still">
      <button v-for="pin in pins" :key="pin.store.name" class="pin" type="button" :style="pin.style" :class="{ 'is-selected': pin.store.name === selected?.name }" :aria-label="pin.store.name" :title="pin.store.name" @click="emit('select', pin.store)">
        <svg viewBox="0 0 30 40" aria-hidden="true">
          <path fill="#ec6a1f" d="M15 0a14 14 0 0 1 14 14c0 10-14 26-14 26S1 24 1 14A14 14 0 0 1 15 0z" />
          <text v-if="pin.store.isFix" x="15" y="18" text-anchor="middle" transform="rotate(-8 15 14)">Fix</text>
          <path v-else fill="#fff" d="m15 6 7 6v9H8v-9z" />
        </svg>
      </button>
      <div class="map__zoom">
        <button type="button" aria-label="Yakınlaştır" :disabled="view.zoom >= MAX_ZOOM" @click="zoomBy(1)"><BaseIcon name="plus" /></button>
        <button type="button" aria-label="Uzaklaştır" :disabled="view.zoom <= MIN_ZOOM" @click="zoomBy(-1)"><span aria-hidden="true">−</span></button>
      </div>
      <a class="map__source" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap katkıcıları</a>
    </template>
  </div>
</template>

<style scoped>
.map {
  position: relative;
  height: 492px;
  overflow: hidden;
  background: #e8ece9;
}

.map--still {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  filter: grayscale(1);
}

.map__tiles {
  position: absolute;
  inset: 0;
  cursor: grab;
  touch-action: none;
}

.map__tiles.is-dragging {
  cursor: grabbing;
}

.map--still .map__tiles {
  cursor: default;
  touch-action: auto;
}

.map__tiles img {
  position: absolute;
  max-width: none;
  width: 256px;
  height: 256px;
  user-select: none;
}

.pin {
  position: absolute;
  width: 30px;
  height: 40px;
  transform: translate(-50%, -100%);
  filter: drop-shadow(2px 3px 2px rgb(0 0 0 / 35%));
}

.pin.is-selected {
  z-index: 1;
  width: 39px;
  height: 52px;
}

.pin text {
  fill: #fff;
  font-size: 13px;
  font-weight: 900;
}

.map__zoom {
  position: absolute;
  top: 30px;
  right: 10px;
  z-index: 2;
  display: grid;
  background: #fff;
  box-shadow: 0 1px 4px rgb(0 0 0 / 30%);
}

.map__zoom button {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  color: #666;
  font-size: 28px;
  line-height: 1;
}

.map__zoom button + button {
  border-top: 1px solid var(--color-border);
}

.map__zoom button:disabled {
  opacity: 0.4;
}

.map__source {
  position: absolute;
  right: 0;
  bottom: 0;
  padding: 2px 6px;
  background: rgb(255 255 255 / 80%);
  font-size: 11px;
}
</style>
