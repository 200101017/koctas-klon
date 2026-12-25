import type { FaqGroup } from '~/types/content'

// Aramada anlam taşımayan kelimeler
const ignored = new Set(['bir', 'ben', 'bana', 'için', 'ile', 'var', 'mı', 'mi', 'mu', 'mü', 'nasıl', 'neden', 'nedir', 'hangi', 'istiyorum', 'arıyorum', 'lazım', 'öner', 'önerir', 'misin', 'yapabilir', 'miyim', 'kadar'])

export const keywords = (text: string): string[] =>
  text
    .toLocaleLowerCase('tr-TR')
    .split(/[^\p{L}\d]+/u)
    .filter((word) => word.length > 2 && !ignored.has(word))

/** Sorudaki kelimelerle en çok eşleşen hazır yanıtı bulur; eşleşme zayıfsa undefined döner */
export function findFaqAnswer(question: string, groups: FaqGroup[]): string | undefined {
  // Türkçe ekler farklı olabildiği için kelimelerin ilk beş harfi karşılaştırılır
  const stems = keywords(question).map((word) => word.slice(0, 5))
  let best = { score: 0, answer: '' }
  for (const item of groups.flatMap((group) => group.items)) {
    const words = keywords(item.question)
    const score = stems.filter((stem) => words.some((word) => word.startsWith(stem))).length
    if (score > best.score) best = { score, answer: item.answer }
  }
  return best.score >= Math.min(2, stems.length) && best.score > 0 ? best.answer : undefined
}
