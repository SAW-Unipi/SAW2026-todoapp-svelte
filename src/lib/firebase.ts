// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4T7eBGY-tK336g2u2J4b7b2BNoDPX3Lg",
  authDomain: "saw2026-887a6.firebaseapp.com",
  projectId: "saw2026-887a6",
  storageBucket: "saw2026-887a6.firebasestorage.app",
  messagingSenderId: "740803871168",
  appId: "1:740803871168:web:327db32fb38a7be745c825"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);