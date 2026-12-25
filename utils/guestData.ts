/** Tarayıcıda saklanan liste. Bozuk veya eksikse boş döner */
export function readList<T>(key: string): T[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(value) ? (value as T[]) : []
  } catch {
    return []
  }
}

export const writeList = (key: string, value: unknown[]) => localStorage.setItem(key, JSON.stringify(value))

/** Misafir sepeti hesaba geçince tarayıcıdaki kopya silinir; yoksa sonraki girişte iki kez eklenir */
export function clearGuestData() {
  localStorage.removeItem('cart')
  localStorage.removeItem('favorites')
}
