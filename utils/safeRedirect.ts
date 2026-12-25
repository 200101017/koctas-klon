/** Girişten sonra yalnızca site içindeki bir adrese gidilir: "//baska-site.com" kabul edilmez */
export function safeRedirect(path: unknown, fallback = '/hesabim/siparisler'): string {
  return typeof path === 'string' && /^\/(?![/\\])/.test(path) ? path : fallback
}
