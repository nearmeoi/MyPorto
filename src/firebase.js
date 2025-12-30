// Firebase configuration and initialization
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBBCM0Zwf9GVYMAm0kVf80QjZCOcsapOyo",
    authDomain: "portofolio-210303.firebaseapp.com",
    projectId: "portofolio-210303",
    storageBucket: "portofolio-210303.firebasestorage.app",
    messagingSenderId: "793764021296",
    appId: "1:793764021296:web:3109b43cc1be6a6d7a59f5",
    measurementId: "G-78SDYX56ZR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
// Force account selection prompt to always appear
googleProvider.setCustomParameters({
    prompt: 'select_account'
});
export const db = getFirestore(app);
