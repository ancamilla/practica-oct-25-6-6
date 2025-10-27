// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: 'creatimatchdev.firebaseapp.com',
  projectId: 'creatimatchdev',
  storageBucket: 'creatimatchdev.firebasestorage.app',
  messagingSenderId: '781932828290',
  appId: '1:781932828290:web:11b66f39a438664ae8869b',
  measurementId: 'G-QSDWJPZXGG'
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
