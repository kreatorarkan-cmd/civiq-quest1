
import {
  signInWithPopup,
  onAuthStateChanged,
  signOut,
  type User,
} from "firebase/auth";

import { auth, googleProvider } from "./firebase";

// Login menggunakan Google
export const signInWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
};

// Memantau status login
export const subscribeToAuth = (
  callback: (user: User | null) => void
) => {
  return onAuthStateChanged(auth, callback);
};

// Logout
export const logout = async () => {
  await signOut(auth);
};
