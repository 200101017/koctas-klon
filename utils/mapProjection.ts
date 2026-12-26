export interface MapPoint {
  latitude: number
  longitude: number
}

/** Harita karelerinin kenarı (piksel) */
export const TILE_SIZE = 256

/** Enlem ve boylamı, verilen yakınlıktaki dünya haritasının pikseline çevirir (Web Mercator) */
export function toPixel({ latitude, longitude }: MapPoint, zoom: number) {
  const size = TILE_SIZE * 2 ** zoom
  const sine = Math.sin((latitude * Math.PI) / 180)
  return {
    x: ((longitude + 180) / 360) * size,
    y: (0.5 - Math.log((1 + sine) / (1 - sine)) / (4 * Math.PI)) * size,
  }
}

/** Tüm noktaların sığdığı en yakın görünümü bulur */
export function fitMap(points: MapPoint[], width = 360, height = 320, maxZoom = 13) {
  const [first] = points
  if (!first) return { x: 0, y: 0, zoom: 0 }
  for (let zoom = maxZoom; zoom >= 0; zoom--) {
    const pixels = points.map((point) => toPixel(point, zoom))
    const xs = pixels.map((pixel) => pixel.x)
    const ys = pixels.map((pixel) => pixel.y)
    const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
    if (zoom === 0 || (right - left <= width && bottom - top <= height)) {
      return { x: (left + right) / 2, y: (top + bottom) / 2, zoom }
    }
  }
  return { ...toPixel(first, 0), zoom: 0 }
}
