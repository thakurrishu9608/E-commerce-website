// Import the functions you need from the SDKs you need
import { getAuth,GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginwardrobex-dbedf.firebaseapp.com",
  projectId: "loginwardrobex-dbedf",
  storageBucket: "loginwardrobex-dbedf.firebasestorage.app",
  messagingSenderId: "79737469688",
  appId: "1:79737469688:web:cbd7490ce32ad83b44590d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export {auth , provider};
