import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDitis3X3W2_Ou0ao-UlW8tBZZQRWckTSA",
  authDomain: "kidslot-3a6fd.firebaseapp.com",
  projectId: "kidslot-3a6fd",
  storageBucket: "kidslot-3a6fd.firebasestorage.app",
  messagingSenderId: "884105838231",
  appId: "1:884105838231:web:7a90312755bccadef933d2"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
