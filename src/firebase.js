import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// These values come from your Firebase Project Settings -> General -> Your Apps
const firebaseConfig = {
  apiKey: "AIzaSyAsnh1FtQU0OQ_t1EudDd0NX-r9Qaaxhf8",
  authDomain: "skillswap-8c625.firebaseapp.com",
  projectId: "skillswap-8c625",
  storageBucket: "skillswap-8c625.firebasestorage.app",
  messagingSenderId: "323637240346",
  appId: "1:323637240346:web:d75d2f9eda384a7f9ca7a3",
  measurementId: "G-XTCPN8SYCZ"
};

// Initialize the app
const app = initializeApp(firebaseConfig);

// Initialize Authentication and export it
export const auth = getAuth(app);