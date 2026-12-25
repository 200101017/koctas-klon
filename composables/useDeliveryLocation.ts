export interface DeliveryLocation {
  city: string
  district: string
  neighborhood: string
}

const NAME = 'konum'

/** Üst menüdeki "Konum Seç" penceresinin seçimi; 30 gün tarayıcıda saklanır */
export function useDeliveryLocation() {
  const location = useCookie<DeliveryLocation | null>(NAME, { default: () => null, maxAge: 60 * 60 * 24 * 30, sameSite: 'lax' })

  function save(choice: DeliveryLocation) {
    location.value = choice
  }

  return { location, save }
}
