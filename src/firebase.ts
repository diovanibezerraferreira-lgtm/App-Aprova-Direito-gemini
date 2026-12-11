import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCOV5-209276ZjQAtHdfCTQRs1pcTG2HCc",
  authDomain: "aprova-direito-oficial-gemi.firebaseapp.com",
  projectId: "aprova-direito-oficial-gemi",
  storageBucket: "aprova-direito-oficial-gemi.firebasestorage.app",
  messagingSenderId: "870461048834",
  appId: "1:870461048834:web:77065f3a2ae69f69a9ff1b",
  measurementId: "G-7VCFYFM60B"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
