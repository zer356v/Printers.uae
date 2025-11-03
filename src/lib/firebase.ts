import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Replace with your Firebase configuration
// Get these values from Firebase Console > Project Settings > General
const firebaseConfig = {
  apiKey: "AIzaSyDH-9qT7yiW1lqO-TjEzKSNHs0ccqR3pj0",
  authDomain: "viunixprinterecommerce.firebaseapp.com",
  projectId: "viunixprinterecommerce",
  storageBucket: "viunixprinterecommerce.firebasestorage.app",
  messagingSenderId: "818261795171",
  appId: "1:818261795171:web:449607155ef7dd2a7e7356",
  measurementId: "G-F89XV26KP1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
