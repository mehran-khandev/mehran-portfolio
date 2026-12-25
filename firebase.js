import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
const firebaseConfig = {
  apiKey: "AIzaSyBs0fuZ-Sp9jwQWn9_aEcNenP2SJqLWiDQ",
  authDomain: "mehran-protfolio.firebaseapp.com",
  projectId: "mehran-protfolio",
  storageBucket: "mehran-protfolio.firebasestorage.app",
  messagingSenderId: "19031839782",
  appId: "1:19031839782:web:c195c5c729b15d6c1c82e7"
};
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
