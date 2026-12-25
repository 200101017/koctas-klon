/**
 * Deneme kullanıcısını, bir adresi ve örnek siparişi oluşturur: npm run seed
 * Normal bir üyenin yetkileriyle çalışır, yani firestore.rules kurallarına uyar.
 */
import { readFileSync } from 'node:fs'
import { FirebaseError, initializeApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { collection, connectFirestoreEmulator, doc, getDocs, getFirestore, query, setDoc, where } from 'firebase/firestore'
import type { CartItem } from '../types/cart'
import type { ProductDetail } from '../types/catalog'
import type { Address, Order } from '../types/order'
import type { UserProfile } from '../types/user'

const { env } = process
const email = env.SEED_EMAIL
const password = env.SEED_PASSWORD
if (!env.NUXT_PUBLIC_FIREBASE_API_KEY || !email || !password) {
  console.error('Önce .env dosyasındaki Firebase bilgilerini, SEED_EMAIL ve SEED_PASSWORD değerlerini doldurun.')
  process.exit(1)
}

const app = initializeApp({
  apiKey: env.NUXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.NUXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: env.NUXT_PUBLIC_FIREBASE_APP_ID,
})
const auth = getAuth(app)
const db = getFirestore(app)
if (env.NUXT_PUBLIC_FIREBASE_EMULATOR === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}

async function getUserId(email: string, password: string) {
  try {
    return (await createUserWithEmailAndPassword(auth, email, password)).user.uid
  } catch (error) {
    if (!(error instanceof FirebaseError) || error.code !== 'auth/email-already-in-use') throw error
    return (await signInWithEmailAndPassword(auth, email, password)).user.uid
  }
}

const userId = await getUserId(email, password)
const profile: UserProfile = { firstName: 'Deneme', lastName: 'Kullanıcı', email, phone: '05551112233', acceptsMarketing: false }
await setDoc(doc(db, 'users', userId), profile)

const address: Address = {
  id: `${userId}-ev`,
  title: 'Ev',
  fullName: 'Deneme Kullanıcı',
  phone: '05551112233',
  city: 'İstanbul',
  district: 'Kadıköy',
  line: 'Örnek Mahallesi, Deneme Sokak No: 1 Daire: 2',
}
await setDoc(doc(db, 'addresses', address.id), { ...address, userId })

const existing = await getDocs(query(collection(db, 'orders'), where('userId', '==', userId)))
if (existing.empty) {
  const products = JSON.parse(readFileSync(new URL('../server-api/data/products.json', import.meta.url), 'utf8')) as ProductDetail[]
  const items = products.slice(0, 2).map(({ id, brand, name, price, image, stock, freeShipping }): CartItem => ({
    key: id, productId: id, brand, name, price, image, options: {}, quantity: 1, delivery: 'cargo', stock, freeShipping,
  }))
  const subtotal = items.reduce((sum, item) => sum + item.price, 0)
  const order: Order = {
    id: `KC${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: 'preparing',
    items,
    address,
    shippingMethod: 'standard',
    summary: { subtotal, discount: 0, shipping: 0, total: subtotal },
    cardLastDigits: '4242',
    installments: 1,
  }
  await setDoc(doc(db, 'orders', order.id), { ...order, userId })
}

console.log(`Hazır: ${email}`)
process.exit(0)
