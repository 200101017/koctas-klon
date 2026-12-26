import type { Product } from './catalog'

/** Bilgilendirme sayfalarındaki bir bölüm */
export interface InfoSection {
  title: string
  paragraphs?: string[]
  items?: string[]
}

/** Kurumsal bölümündeki kısa bir alt sayfa */
export interface CorporatePage {
  slug: string
  title: string
  group: 'hakkimizda' | 'kariyer' | 'medya-merkezi' | 'politikalarimiz'
  /** Kutucuktaki simgenin veya fotoğrafın adı */
  icon?: string
  /** Politikalar listesindeki başlık */
  category?: string
  sections: InfoSection[]
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqGroup {
  title: string
  items: FaqItem[]
}

export interface Store {
  name: string
  city: string
  district: string
  address: string
  /** Haritadaki yer: enlem ve boylam */
  latitude: number
  longitude: number
  /** Küçük mahalle mağazası (Koçtaş Fix) */
  isFix?: boolean
  hours: string
  services: string[]
}

/** Tanıtım sayfalarındaki ikonlu kutu */
export interface Feature {
  icon: string
  title: string
  text: string
}

export type ApplicationType = 'wholesale' | 'b2b' | 'export' | 'seller' | 'supplier' | 'contact'

export interface Application {
  type: ApplicationType
  name: string
  email: string
  phone: string
  message: string
}

/** Başvurunun yanıtı */
export interface ApplicationReceipt {
  reference: string
}

/** Kundu sayfasındaki konu kartı; soruları hazır yanıtlarıyla gelir */
export interface AssistantTopic extends FaqGroup {
  icon: string
  color: string
  background: string
  text: string
  greeting: string
}

export interface ChatMessage {
  from: 'user' | 'assistant'
  text: string
  products?: Product[]
}

export interface Chat {
  id: string
  title: string
  topic: string
  messages: ChatMessage[]
}

/** Çizilmiş yüz resminin renkleri ve ayrıntıları */
export interface AvatarLook {
  background: string
  skin: string
  hair: string
  shirt: string
  hasLongHair?: boolean
  hasBeard?: boolean
  hasGlasses?: boolean
}
