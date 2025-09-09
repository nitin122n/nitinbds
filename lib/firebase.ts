import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration - needs your actual API key
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE", // Replace with your actual API key from Firebase Console
  authDomain: "bdspro-41480.firebaseapp.com",
  projectId: "bdspro-41480",
  storageBucket: "bdspro-41480.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID_HERE", // Replace with your actual sender ID
  appId: "YOUR_APP_ID_HERE" // Replace with your actual app ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Note: Using demo Firebase configuration for development
console.log('🔥 Firebase initialized with demo configuration');

export default app;
