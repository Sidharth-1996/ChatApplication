import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB6XPGqEUAXbo2rYAl2Vfy8aMkkCViW8Eg",
  authDomain: "chat-app-d71f8.firebaseapp.com",
  projectId: "chat-app-d71f8",
  storageBucket: "chat-app-d71f8.appspot.com",
  messagingSenderId: "554296934568",
  appId: "1:554296934568:web:fc9b574f3c28b19115029d"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const storage = getStorage();
export const db = getFirestore()
