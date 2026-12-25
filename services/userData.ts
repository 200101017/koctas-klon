import { collection, deleteDoc, doc, getDoc, getDocsFromServer, query, setDoc, updateDoc, where } from 'firebase/firestore'
import type { CartItem } from '~/types/cart'
import type { UserProfile, UserReview } from '~/types/user'
import { db } from './firebase'

// Kimin neyi okuyup yazabileceği firestore.rules dosyasında tanımlıdır.

// Listeler getDocsFromServer ile okunur: getDocs, internet yokken hata vermek yerine boş liste döndürür.

/** Firestore, internet yokken yazma isteğini süresiz bekletir. Kullanıcı beklemesin diye baştan hata verilir */
function requireConnection() {
  if (!navigator.onLine) throw new Error('İnternet bağlantısı yok.')
}

/** Her kaydında sahibinin id'si (userId) bulunan koleksiyonlar */
type OwnedCollection = 'addresses' | 'orders' | 'reviews'

export async function getProfile(userId: string) {
  const snapshot = await getDoc(doc(db, 'users', userId))
  return snapshot.data() as UserProfile | undefined
}

export async function saveProfile(userId: string, profile: UserProfile) {
  requireConnection()
  await setDoc(doc(db, 'users', userId), profile)
}

export async function getCart(userId: string) {
  const snapshot = await getDoc(doc(db, 'carts', userId))
  return (snapshot.data()?.items ?? []) as CartItem[]
}

export const saveCart = (userId: string, items: CartItem[]) => setDoc(doc(db, 'carts', userId), { items })

export async function getFavorites(userId: string) {
  const snapshot = await getDoc(doc(db, 'favorites', userId))
  return (snapshot.data()?.productIds ?? []) as string[]
}

export const saveFavorites = (userId: string, productIds: string[]) =>
  setDoc(doc(db, 'favorites', userId), { productIds })

export async function getOwned<T>(name: OwnedCollection, userId: string) {
  const snapshot = await getDocsFromServer(query(collection(db, name), where('userId', '==', userId)))
  return snapshot.docs.map((item) => item.data() as T)
}

export async function saveOwned(name: OwnedCollection, userId: string, record: { id: string }) {
  requireConnection()
  await setDoc(doc(db, name, record.id), { ...record, userId })
}

export async function removeOwned(name: OwnedCollection, id: string) {
  requireConnection()
  await deleteDoc(doc(db, name, id))
}

export async function cancelOrder(id: string) {
  requireConnection()
  await updateDoc(doc(db, 'orders', id), { status: 'cancelled' })
}

export async function getProductReviews(productId: string) {
  const snapshot = await getDocsFromServer(query(collection(db, 'reviews'), where('productId', '==', productId)))
  return snapshot.docs.map((item) => item.data() as UserReview)
}
