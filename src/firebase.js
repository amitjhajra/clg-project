import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGFYd8P5CyrAZcDHiwon47g5TV1r2yg-A",
  authDomain: "snippet-manager-8479d.firebaseapp.com",
  projectId: "snippet-manager-8479d",
  storageBucket: "snippet-manager-8479d.firebasestorage.app",
  messagingSenderId: "1040359680010",
  appId: "1:1040359680010:web:ab79d3c36a7850a4de57f3"
};

const app = initializeApp(firebaseConfig);

// ✅ THESE WERE MISSING
export const auth = getAuth(app);
export const db = getFirestore(app);