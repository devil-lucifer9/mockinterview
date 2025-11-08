import { getApps, initializeApp, getApp } from "firebase/app"
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBZfh7ROL_R8ltrFtfT0j1hKdyrwy0GDpo",
  authDomain: "ai-mockinterview-e4b98.firebaseapp.com",
  projectId: "ai-mockinterview-e4b98",
  storageBucket: "ai-mockinterview-e4b98.firebasestorage.app",
  messagingSenderId: "109618511389",
  appId: "1:109618511389:web:cf5c206e396ad26a6f50f4",
  measurementId: "G-4Y1GLD3G5Y"
};

// Initialize Firebase
const app = !getApps.length ?  initializeApp(firebaseConfig):getApp();

export const auth = getAuth(app)
export const db=getFirestore(app)