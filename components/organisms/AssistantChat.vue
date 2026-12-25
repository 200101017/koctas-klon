<script setup lang="ts">
import { faqGroups } from '~/config/faq'
import type { Product } from '~/types/catalog'

interface Message {
  id: number
  from: 'user' | 'assistant'
  text: string
  products?: Product[]
}

const { searchProducts } = useCatalog()
const { addById } = useCart()
const examples = ['Matkap arıyorum', 'Kargo ücreti ne kadar?', 'Siparişimi nasıl iptal ederim?', 'Avize']

const messages = ref<Message[]>([{ id: 0, from: 'assistant', text: 'Merhaba! Aradığınız ürünü yazın veya sipariş, kargo ve üyelik hakkında soru sorun.' }])
const question = ref('')
const isPending = ref(false)
const log = ref<HTMLElement | null>(null)

async function say(message: Omit<Message, 'id'>) {
  messages.value.push({ id: messages.value.length, ...message })
  await nextTick()
  // Uzun yanıtın sonuna değil başına kaydırılır
  const last = log.value?.querySelector<HTMLElement>('.message:last-of-type')
  if (last) log.value?.scrollTo({ top: last.offsetTop, behavior: 'smooth' })
}

/** Yapay zeka modeli değildir: önce hazır yanıtlara, sonra ürün aramasına bakar */
async function reply(text: string): Promise<Omit<Message, 'id'>> {
  const answer = findFaqAnswer(text, faqGroups)
  if (answer) return { from: 'assistant', text: answer }
  // Kelimeler tek tek de aranır: "ahşap için matkap" yazınca matkaplar bulunur
  const words = keywords(text)
  for (const term of [words.join(' '), ...words].filter(Boolean)) {
    const { data } = await searchProducts({ q: term, pageSize: 4 })
    if (data.length) return { from: 'assistant', text: 'Bunlar işinize yarayabilir:', products: data }
  }
  return { from: 'assistant', text: 'Buna uygun bir yanıt bulamadım. Ürünün adını yazmayı deneyin veya Yardım ve Destek sayfasına bakın.' }
}

async function ask(text: string) {
  const trimmed = text.trim()
  if (!trimmed || isPending.value) return
  question.value = ''
  isPending.value = true
  await say({ from: 'user', text: trimmed })
  try {
    await say(await reply(trimmed))
  } catch {
    await say({ from: 'assistant', text: 'Şu an yanıt veremiyorum, biraz sonra tekrar deneyin.' })
  } finally {
    isPending.value = false
  }
}
</script>

<template>
  <div class="chat">
    <div ref="log" class="chat__log" role="log" tabindex="0" aria-label="Asistan sohbeti">
      <div v-for="message in messages" :key="message.id" class="message" :class="`message--${message.from}`">
        <p>{{ message.text }}</p>
        <div v-if="message.products" class="products">
          <ProductCard v-for="product in message.products" :key="product.id" :product="product" buyable @add="addById" />
        </div>
      </div>
      <BaseSpinner v-if="isPending" />
    </div>
    <div class="examples">
      <button v-for="example in examples" :key="example" type="button" @click="ask(example)">{{ example }}</button>
    </div>
    <form @submit.prevent="ask(question)">
      <BaseInput v-model="question" label="Mesajınız" placeholder="Mesajınızı yazın..." maxlength="200" />
      <BaseButton type="submit" :disabled="isPending">Gönder</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.chat {
  display: grid;
  gap: 16px;
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
}

.chat__log {
  display: flex;
  flex-direction: column;
  gap: 14px;
  position: relative;
  height: 520px;
  overflow-y: auto;
}

.message {
  max-width: 100%;
}

.message p {
  display: table;
  padding: 12px 16px;
  border-radius: 14px;
  background: var(--color-surface-strong);
  line-height: 1.5;
}

.message--user {
  align-self: flex-end;
}

.message--user p {
  background: var(--color-primary);
  color: #fff;
}

.products {
  --card-width: 100%;

  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.examples {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.examples button {
  padding: 8px 14px;
  border: 1px solid var(--color-primary);
  border-radius: 18px;
  color: var(--color-primary);
}

form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 10px;
}

form > * {
  height: 44px;
}
</style>
