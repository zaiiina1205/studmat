import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAlkwV1H9Svk9aCFBYF6irtElqQu23QZJA",
  authDomain: "studentmaterial-79c79.firebaseapp.com",
  projectId: "studentmaterial-79c79",
  storageBucket: "studentmaterial-79c79.firebasestorage.app",
  messagingSenderId: "779469557121",
  appId: "1:779469557121:web:6815c86131b93219786c80",
  measurementId: "G-3JFYX5VERC"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
