
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCvSY4MfR3vlH0T_ZM6nqsAxnkDMlkwh30",
  authDomain: "civic-quest-e84f6.firebaseapp.com",
  projectId: "civic-quest-e84f6",
  storageBucket: "civic-quest-e84f6.firebasestorage.app",
  messagingSenderId: "167475154907",
  appId: "1:167475154907:web:879034d95a27cb7ab4e1fe",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
