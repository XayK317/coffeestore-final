import { initializeApp } from 'firebase/app';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyDGKNikfH4CQJ9NG3mOUU5kI_vGScTm1v4',
  authDomain: 'class9-21.firebaseapp.com',
  projectId: 'class9-21',
  appId: '1:898691853922:web:4ca3bd92707b345c7feb3b',
};

const auth = getAuth(initializeApp(firebaseConfig));

export const authentication = {
  observe: (callback) => onAuthStateChanged(auth, callback),
  signIn: (email, password) => signInWithEmailAndPassword(auth, email, password),
  createAccount: (email, password) => createUserWithEmailAndPassword(auth, email, password),
  signOut: () => signOut(auth),
};