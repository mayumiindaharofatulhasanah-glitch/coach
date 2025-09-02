// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "field-commander-7t7cu",
  appId: "1:1009188481785:web:c01899fdc63f4af2d25028",
  storageBucket: "field-commander-7t7cu.firebasestorage.app",
  apiKey: "AIzaSyBYJnhrVUFnGEq9lZFIuHYEMNECC3RH2fU",
  authDomain: "field-commander-7t7cu.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "1009188481785"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
