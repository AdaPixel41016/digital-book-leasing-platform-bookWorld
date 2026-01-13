// src/firebase.js (frontend)
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCLcSiyW7kCiRjHckaL1NiJ1jOpi4okiLk",
    authDomain: "digital-book-leasing.firebaseapp.com",
    projectId: "digital-book-leasing",
    storageBucket: "digital-book-leasing.firebasestorage.app",
    messagingSenderId: "151314129349",
    appId: "1:151314129349:web:cec2da512dbfce4de32bac"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);      // Firestore for frontend
export const auth = getAuth(app);         // Firebase Auth
export const provider = new GoogleAuthProvider(); // Google Login
