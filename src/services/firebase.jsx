import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCnttPGkH1NMi6LHS5YyjRJwEKLNvinb8g",
  authDomain: "avsm2-d3c66.firebaseapp.com",
  projectId: "avsm2-d3c66",
  storageBucket: "avsm2-d3c66.firebasestorage.app",
  messagingSenderId: "316355085806",
  appId: "1:316355085806:web:bcb9f4b08ea3603fd0baff"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);