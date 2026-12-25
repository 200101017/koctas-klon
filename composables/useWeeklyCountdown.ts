/** Haftanın bitimine kalan süre. Sunucu ile tarayıcının saati farklı olabileceği için yalnızca tarayıcıda dolar */
export function useWeeklyCountdown() {
  const countdown = ref<Countdown | null>(null)
  let timer: ReturnType<typeof setInterval> | undefined

  function update() {
    const now = new Date()
    countdown.value = toCountdown(endOfWeek(now).getTime() - now.getTime())
  }

  onMounted(() => {
    update()
    timer = setInterval(update, 1000)
  })
  onBeforeUnmount(() => clearInterval(timer))

  return countdown
}
