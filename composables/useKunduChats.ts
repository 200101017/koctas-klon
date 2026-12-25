import { kunduTopics } from '~/config/kundu'
import type { AssistantTopic, Chat, ChatMessage } from '~/types/content'

const STORAGE_KEY = 'kundu-sohbetleri'
const MAX_CHATS = 20

/** Kundu ile yapılan sohbetler; yalnızca bu tarayıcıda saklanır */
export function useKunduChats() {
  const chats = useState<Chat[]>('kundu-chats', () => [])
  const activeId = useState<string | null>('kundu-active', () => null)
  const activeChat = computed(() => chats.value.find((chat) => chat.id === activeId.value))
  const activeTopic = computed(() => kunduTopics.find((topic) => topic.title === activeChat.value?.topic))

  function store() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(chats.value))
    } catch {
      // Tarayıcı depolamaya izin vermiyorsa sohbet sayfa açıkken çalışmaya devam eder
    }
  }

  /** Sayfa açılınca bir kez çağrılır; sonradan çağrılırsa henüz kaydedilmemiş sohbet kaybolur */
  function load() {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
      if (Array.isArray(saved)) chats.value = saved as Chat[]
    } catch {
      chats.value = []
    }
  }

  function start(topic: AssistantTopic) {
    const chat: Chat = { id: crypto.randomUUID(), title: topic.title, topic: topic.title, messages: [{ from: 'assistant', text: topic.greeting }] }
    chats.value = [chat, ...chats.value].slice(0, MAX_CHATS)
    activeId.value = chat.id
  }

  /** Yanıt beklenirken başka sohbete geçilebilir; bu yüzden mesaj sohbetin id'siyle eklenir */
  function addMessage(chatId: string, message: ChatMessage) {
    const chat = chats.value.find((item) => item.id === chatId)
    if (!chat) return
    // Sohbet, listede ilk sorunun adıyla görünür
    if (message.from === 'user' && !chat.messages.some((item) => item.from === 'user')) chat.title = message.text
    chat.messages.push(message)
    store()
  }

  return { chats, activeId, activeChat, activeTopic, load, start, addMessage }
}
