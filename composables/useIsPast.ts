import type { Ref } from 'vue'

/** Eleman ekranın üstünden çıkıp görünmez olunca true olur */
export function useIsPast(element: Readonly<Ref<HTMLElement | null>>) {
  const isPast = ref(false)
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    if (!element.value) return
    observer = new IntersectionObserver(([entry]) => {
      isPast.value = Boolean(entry && !entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(element.value)
  })
  onBeforeUnmount(() => observer?.disconnect())

  return isPast
}
