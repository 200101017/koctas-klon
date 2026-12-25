// assets/images içindeki tüm fotoğraflar, dosya adıyla (uzantısız) bulunur
const files = import.meta.glob<string>('~/assets/images/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const urls = new Map(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()?.replace(/\.\w+$/, '') ?? path, url]),
)

/** Fotoğraf yoksa undefined döner ve yer tutucu ikon gösterilir */
export function findImage(name: string): string | undefined {
  return urls.get(name)
}
