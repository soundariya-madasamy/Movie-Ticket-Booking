// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCC8Yfg0coln-XoK7iapxQ2h5kD0iKQWqc",
  authDomain: "movieticketbooking-cd70f.firebaseapp.com",
  projectId: "movieticketbooking-cd70f",
  storageBucket: "movieticketbooking-cd70f.firebasestorage.app",
  messagingSenderId: "499547651148",
  appId: "1:499547651148:web:5d87d5f5d9b8b0c60348e9",
  measurementId: "G-KBG0H6JBP5"
};

const Firebase = initializeApp(firebaseConfig);
export const auth = getAuth(Firebase);
export const db = getFirestore(Firebase);
export const googleProvider = new GoogleAuthProvider();


export default Firebase;
