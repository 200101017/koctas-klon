<script setup lang="ts">
import type { GameName } from '~/composables/useDailyGames'

const props = defineProps<{ game: GameName; title: string }>()
const isOpen = defineModel<boolean>({ required: true })

const { prizes, isPlayed, finish } = useDailyGames()
const checkout = useCheckoutStore()
const { showToast } = useToast()
const code = prizes[props.game]
const hadPlayed = isPlayed(props.game)
const isWon = ref(hadPlayed)

const hints: Record<GameName, string> = {
  paint: 'Bütün tuğlalara dokunup duvarı boyayın.',
  nail: 'Çivi tahtaya girene kadar vurun.',
  match: 'Aynı resimleri bulup eşleştirin.',
  spin: 'Çarkı çevirin.',
}

function win() {
  isWon.value = true
  finish(props.game)
}

// Boya: dokunulan tuğlalar
const BRICKS = 20
const painted = ref<number[]>([])
function paint(brick: number) {
  if (painted.value.includes(brick)) return
  painted.value.push(brick)
  if (painted.value.length === BRICKS) win()
}

// Çivi: beş vuruşta girer
const HITS = 5
const hits = ref(0)
function hit() {
  hits.value += 1
  if (hits.value === HITS) win()
}

// Eşleştirme: üç çift kart
const cards = ['🪴', '🛋️', '💡', '🪴', '🛋️', '💡'].map((face) => ({ face, order: Math.random() })).toSorted((a, b) => a.order - b.order)
const open = ref<number[]>([])
const found = ref<string[]>([])
let timer: ReturnType<typeof setTimeout> | undefined
function flip(index: number) {
  const face = cards[index]?.face
  if (!face || open.value.length === 2 || open.value.includes(index) || found.value.includes(face)) return
  open.value.push(index)
  const first = open.value[0]
  if (open.value.length < 2 || first === undefined) return
  if (cards[first]?.face === face) {
    found.value.push(face)
    open.value = []
    if (found.value.length * 2 === cards.length) win()
  } else {
    timer = setTimeout(() => {
      open.value = []
    }, 800)
  }
}

// Çark: iki saniye döner
const isSpinning = ref(false)
function spin() {
  if (isSpinning.value) return
  isSpinning.value = true
  timer = setTimeout(win, 2000)
}
onBeforeUnmount(() => clearTimeout(timer))

function useCoupon() {
  checkout.couponCode = code
  showToast('Kupon sepetinize uygulandı')
  isOpen.value = false
}
</script>

<template>
  <AppModal v-model="isOpen" :title="title">
    <div v-if="isWon" class="prize" role="status">
      <span aria-hidden="true">🎉</span>
      <p>{{ hadPlayed ? 'Bu oyunu bugün oynadınız. Kazandığınız kupon:' : 'Tebrikler! Kazandığınız kupon:' }}</p>
      <strong>{{ code }}</strong>
      <p>{{ coupons[code]?.title }}</p>
      <BaseButton @click="useCoupon">Sepetime Uygula</BaseButton>
    </div>
    <div v-else class="game">
      <p>{{ hints[game] }}</p>
      <div v-if="game === 'paint'" class="wall">
        <button v-for="brick in BRICKS" :key="brick" type="button" :class="{ painted: painted.includes(brick) }" :aria-label="`Tuğla ${brick}`" @click="paint(brick)" @pointerenter="paint(brick)" />
      </div>
      <button v-else-if="game === 'nail'" class="nail" type="button" aria-label="Çiviye vur" @click="hit">
        <span class="nail__hammer" :style="{ transform: `translateY(${hits * 14}px)` }">🔨</span>
        <i :style="{ height: `${90 - hits * 16}px` }" />
        <b />
      </button>
      <div v-else-if="game === 'match'" class="cards">
        <button v-for="(card, index) in cards" :key="index" type="button" :aria-label="`Kart ${index + 1}`" @click="flip(index)">
          {{ open.includes(index) || found.includes(card.face) ? card.face : '🏠' }}
        </button>
      </div>
      <template v-else>
        <div class="wheel" :class="{ spinning: isSpinning }" aria-hidden="true" />
        <BaseButton :disabled="isSpinning" @click="spin">Çevir</BaseButton>
      </template>
    </div>
  </AppModal>
</template>

<style scoped>
.prize,
.game {
  display: grid;
  justify-items: center;
  gap: 18px;
  min-height: 300px;
  align-content: center;
  text-align: center;
}

.prize span {
  font-size: 56px;
  line-height: 1;
}

strong {
  padding: 12px 28px;
  border: 2px dashed var(--color-primary);
  color: var(--color-primary);
  font-size: 24px;
}

.wall {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px;
  width: 100%;
}

.wall button {
  height: 44px;
  background: #ddd;
}

.wall .painted {
  background: var(--color-primary);
}

.nail {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  width: 260px;
  height: 230px;
}

.nail__hammer {
  position: absolute;
  top: 0;
  font-size: 72px;
  line-height: 1;
  transition: transform 0.1s;
}

.nail i {
  width: 10px;
  border-top: 6px solid #666;
  background: #999;
}

.nail b {
  width: 100%;
  height: 40px;
  background: #b9824d;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, 90px);
  gap: 12px;
}

.cards button {
  height: 90px;
  border-radius: 10px;
  background: #ffe1cc;
  font-size: 40px;
}

.wheel {
  width: 200px;
  height: 200px;
  border: 8px solid #ecca5a;
  border-radius: 50%;
  background: conic-gradient(#fb6514 0 25%, #fff 0 50%, #fb6514 0 75%, #fff 0);
}

.spinning {
  transform: rotate(1890deg);
  transition: transform 2s ease-out;
}
</style>
