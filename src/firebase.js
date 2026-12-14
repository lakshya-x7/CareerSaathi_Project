import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAjOk5oPCl0R_WpAcvo9XS1BryHARqz4wI",
  authDomain: "careersaathi-web.firebaseapp.com",
  projectId: "careersaathi-web",
  storageBucket: "careersaathi-web.firebasestorage.app",
  messagingSenderId: "188274178230",
  appId: "1:188274178230:web:2dafb516f76bd7e8b54e17",
  measurementId: "G-724Q4P53PL",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);