import { describe, expect, it } from 'vitest'
import { faqGroups } from '../config/faq'
import { findFaqAnswer, keywords } from '../utils/assistantReply'

describe('asistan yanıtları', () => {
  it('soruya uygun hazır yanıtı bulur', () => {
    expect(findFaqAnswer('Kargo ücreti ne kadar?', faqGroups)).toContain('Kargo Bedava')
    expect(findFaqAnswer('Siparişimi nasıl iptal ederim?', faqGroups)).toContain('iptal edebilirsiniz')
  })

  it('ürün aramasını hazır yanıtla karıştırmaz', () => {
    expect(findFaqAnswer('Matkap arıyorum', faqGroups)).toBeUndefined()
    expect(keywords('Matkap arıyorum')).toEqual(['matkap'])
  })
})
