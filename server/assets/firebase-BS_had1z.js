import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBB5XJo9YlG_gvCedCKrsnl_cn3BzA8XPI",
  authDomain: "gurumitraa.firebaseapp.com",
  projectId: "gurumitraa",
  storageBucket: "gurumitraa.firebasestorage.app",
  messagingSenderId: "79702563015",
  appId: "1:79702563015:web:6e15188f7780f112ad46e2",
  databaseURL: "https://gurumitraa-default-rtdb.firebaseio.com"
};
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
getAuth(app);
export {
  db as d
};
