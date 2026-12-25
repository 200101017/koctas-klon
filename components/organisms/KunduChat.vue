<script setup lang="ts">
import { faqGroups } from '~/config/faq'
import { kunduTopics } from '~/config/kundu'
import type { AssistantTopic, Chat, ChatMessage } from '~/types/content'

const props = defineProps<{ chat: Chat; topic: AssistantTopic }>()
const { addMessage } = useKunduChats()
const { searchProducts } = useCatalog()
const { addById } = useCart()

const face = findImage('kundu')
const question = ref('')
const isPending = ref(false)
const log = ref<HTMLElement | null>(null)

async function say(message: ChatMessage) {
  addMessage(props.chat.id, message)
  await nextTick()
  // Uzun yanıtın sonuna değil başına kaydırılır
  const last = log.value?.querySelector<HTMLElement>('.message:last-of-type')
  if (last) log.value?.scrollTo({ top: last.offsetTop - 12, behavior: 'smooth' })
}

/** Yapay zeka modeli değildir: önce hazır yanıtlara, sonra ürün aramasına bakar */
async function reply(text: string): Promise<ChatMessage> {
  const answer = findFaqAnswer(text, [props.topic, ...kunduTopics, ...faqGroups])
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
    <div ref="log" class="chat__log" role="log" tabindex="0" aria-label="Kundu sohbeti">
      <div v-for="(message, index) in chat.messages" :key="index" class="message" :class="`message--${message.from}`">
        <img v-if="message.from === 'assistant'" :src="face" alt="">
        <div>
          <p>{{ message.text }}</p>
          <div v-if="message.products" class="products">
            <ProductCard v-for="product in message.products" :key="product.id" :product="product" buyable @add="addById" />
          </div>
        </div>
      </div>
      <BaseSpinner v-if="isPending" />
    </div>
    <div class="examples">
      <button v-for="item in topic.items" :key="item.question" type="button" @click="ask(item.question)">{{ item.question }}</button>
    </div>
    <form @submit.prevent="ask(question)">
      <BaseInput v-model="question" label="Mesajınız" placeholder="Kundu'ya sorun..." maxlength="200" />
      <button type="submit" aria-label="Gönder" :disabled="isPending"><BaseIcon name="arrow-up" /></button>
    </form>
  </div>
</template>

<style scoped>
.chat {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  max-width: 860px;
  min-height: 0;
  margin-inline: auto;
  padding: 0 24px 24px;
}

.chat__log {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 18px;
  min-height: 0;
  overflow-y: auto;
}

.message {
  display: flex;
  gap: 10px;
}

.message > div {
  min-width: 0;
}

.message--assistant > div {
  flex: 1;
}

.message--user {
  justify-content: flex-end;
}

.message img {
  width: 34px;
  height: 34px;
}

.message p {
  display: table;
  padding: 12px 16px;
  border-radius: 14px;
  background: #f1f5f9;
  line-height: 1.5;
}

.message--user p {
  background: #ee4d1b;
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
  border: 1px solid #dfe5ec;
  border-radius: 18px;
  text-align: left;
}

form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 46px;
  gap: 10px;
}

form > * {
  height: 46px;
}

form button {
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #ee4d1b;
  color: #fff;
}

form button:disabled {
  opacity: 0.5;
}
</style>
