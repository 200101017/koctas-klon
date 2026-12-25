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
