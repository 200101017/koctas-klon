/** Bilgilendirme sayfalarındaki bir bölüm */
export interface InfoSection {
  title: string
  paragraphs?: string[]
  items?: string[]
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
  hours: string
  services: string[]
}

/** Tanıtım sayfalarındaki ikonlu kutu */
export interface Feature {
  icon: string
  title: string
  text: string
}

export type ApplicationType = 'wholesale' | 'b2b' | 'export' | 'seller' | 'supplier' | 'career'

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
