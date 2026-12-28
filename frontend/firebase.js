// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "vingo-c1635.firebaseapp.com",
  projectId: "vingo-c1635",
  storageBucket: "vingo-c1635.firebasestorage.app",
  messagingSenderId: "636076377188",
  appId: "1:636076377188:web:f91d5d75394f39e710cb71"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
export {app,auth}