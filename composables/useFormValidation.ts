import type { Rule } from '~/utils/validators'

/**
 * Form değerlerini ve hatalarını tutar.
 * Hata, alandan çıkınca veya form gönderilince görünür; düzeltilince hemen kaybolur.
 */
export function useFormValidation<T extends Record<string, string>>(initial: T, rules: Partial<Record<keyof T, Rule[]>>) {
  const values = reactive({ ...initial }) as T
  const touched = reactive(new Set<string>())

  const allErrors = computed(() => {
    const result: Partial<Record<keyof T, string>> = {}
    for (const field of Object.keys(initial) as (keyof T)[]) {
      for (const rule of rules[field] ?? []) {
        const message = rule(values[field])
        if (message) {
          result[field] = message
          break
        }
      }
    }
    return result
  })

  const errors = computed(() => {
    const visible = Object.entries(allErrors.value).filter(([field]) => touched.has(field))
    return Object.fromEntries(visible) as Partial<Record<keyof T, string>>
  })

  const touch = (field: keyof T) => touched.add(String(field))

  /** Tüm hataları görünür yapar ve formun geçerli olup olmadığını döndürür */
  function validate(): boolean {
    for (const field of Object.keys(initial)) touched.add(field)
    return Object.keys(allErrors.value).length === 0
  }

  return { values, errors, touch, validate }
}
