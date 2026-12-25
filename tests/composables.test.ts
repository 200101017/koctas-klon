import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import { useDebounce } from '~/composables/useDebounce'
import { useFormValidation } from '~/composables/useFormValidation'
import { required } from '~/utils/validators'

afterEach(() => vi.useRealTimers())

describe('useFormValidation', () => {
  it('hatayı alandan çıkınca gösterir, düzeltilince kaldırır', () => {
    const form = useFormValidation({ name: '' }, { name: [required('Zorunlu')] })
    expect(form.errors.value.name).toBeUndefined()
    form.touch('name')
    expect(form.errors.value.name).toBe('Zorunlu')
    form.values.name = 'Ayşe'
    expect(form.errors.value.name).toBeUndefined()
    expect(form.validate()).toBe(true)
  })
})

describe('useDebounce', () => {
  it('yazma durunca bir kez güncellenir', async () => {
    vi.useFakeTimers()
    const source = ref('')
    const debounced = useDebounce(source, 300)
    source.value = 'ma'
    await nextTick()
    vi.advanceTimersByTime(200)
    source.value = 'masa'
    await nextTick()
    vi.advanceTimersByTime(299)
    expect(debounced.value).toBe('')
    vi.advanceTimersByTime(1)
    expect(debounced.value).toBe('masa')
  })
})
