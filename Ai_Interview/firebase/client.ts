// Import the functions you need from the SDKs you need
import { initializeApp, getApp ,getApps} from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
   apiKey: "AIzaSyBEpqzlw-UQcMSGvzvO_APQFRqdY0sSbBY",
  authDomain: "skillgps-e575f.firebaseapp.com",
  projectId: "skillgps-e575f",
  storageBucket: "skillgps-e575f.firebasestorage.app",
  messagingSenderId: "1025520176202",
  appId: "1:1025520176202:web:ab6c1dc949e20d976ceab3",
  measurementId: "G-0TL2HFXNS7"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);