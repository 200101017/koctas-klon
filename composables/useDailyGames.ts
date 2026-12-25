export type GameName = 'paint' | 'nail' | 'match' | 'spin'

/** Her oyunun ödülü olan kupon kodu (utils/orderSummary.ts içindeki örnek kuponlar) */
const prizes: Record<GameName, string> = { paint: 'EVIM5', nail: 'HOSGELDIN10', match: 'EVIM5', spin: 'HOSGELDIN10' }

/** Hangi oyunun bugün oynandığını çerezde tutar; her oyun günde bir kez oynanır */
export function useDailyGames() {
  const played = useCookie<Partial<Record<GameName, string>>>('oynanan-oyunlar', { default: () => ({}), maxAge: 60 * 60 * 24 * 2, sameSite: 'lax' })
  const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' })

  const isPlayed = (game: GameName) => played.value[game] === today()
  const finish = (game: GameName) => {
    played.value = { ...played.value, [game]: today() }
  }

  return { prizes, isPlayed, finish }
}
