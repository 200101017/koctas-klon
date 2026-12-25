import type { ProductVariant } from '~/types/catalog'

/** Her seçenek grubunun ilk değeri: { Renk: 'Beyaz', Beden: '1 L' } */
export const defaultOptions = (variants: ProductVariant[]): Record<string, string> =>
  Object.fromEntries(variants.map((variant) => [variant.name, variant.options[0] ?? '']))
