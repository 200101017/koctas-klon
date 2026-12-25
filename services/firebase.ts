import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, initializeFirestore } from 'firebase/firestore'

// Bu dosya yalnızca tarayıcıda ve dinamik import ile yüklenir; ana sayfa Firebase'i beklemez.
const { emulator, ...config } = useRuntimeConfig().public.firebase
const app = initializeApp(config)

export const auth = getAuth(app)
// Şifre yenileme e-postası Türkçe gelir
auth.languageCode = 'tr'
export const db = initializeFirestore(app, { ignoreUndefinedProperties: true })

// Kurallar gerçek projeye dokunmadan yerel emülatörde denenebilir
if (emulator) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}
