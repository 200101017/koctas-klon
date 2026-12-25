import {
  EmailAuthProvider,
  GoogleAuthProvider,
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reauthenticateWithCredential,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updatePassword,
  updateProfile,
} from 'firebase/auth'
import { auth } from './firebase'

/** Önceki ziyaretten kalan oturum okunana kadar bekler */
export async function getSignedInAccount() {
  await auth.authStateReady()
  return auth.currentUser
}

/** Başka sekmede çıkış yapılınca da çalışır */
export const onSignedOut = (callback: () => void) =>
  onAuthStateChanged(auth, (account) => {
    if (!account) callback()
  })

export async function signIn(email: string, password: string, remember: boolean) {
  await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence)
  return (await signInWithEmailAndPassword(auth, email, password)).user
}

export const signInWithGoogle = async () => (await signInWithPopup(auth, new GoogleAuthProvider())).user

export async function signUp(email: string, password: string, displayName: string) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(user, { displayName })
  return user
}

export const signOut = () => firebaseSignOut(auth)

export const sendResetEmail = (email: string) => sendPasswordResetEmail(auth, email)

/** Google ile giriş yapanların şifresi yoktur */
export const hasPassword = () => Boolean(auth.currentUser?.providerData.some((item) => item.providerId === 'password'))

export async function changePassword(current: string, next: string) {
  const account = auth.currentUser
  if (!account?.email) return
  await reauthenticateWithCredential(account, EmailAuthProvider.credential(account.email, current))
  await updatePassword(account, next)
}
