
// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getFunctions } from "firebase/functions";


const firebaseConfig = {
  apiKey: "AIzaSyBkvOOejbGQx8q-qwE0Z7oqHi7a7HRdY0w",
  authDomain: "quantsage-9a271.firebaseapp.com",
  projectId: "quantsage-9a271",
  storageBucket: "quantsage-9a271.appspot.com",
  messagingSenderId: "1040211381340",
  appId: "1:1040211381340:web:ad32254f600431c55eaa99"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
}

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const functions = getFunctions(app);

const googleAuthProvider = new GoogleAuthProvider();


export { app, auth, db, storage, functions, googleAuthProvider };
