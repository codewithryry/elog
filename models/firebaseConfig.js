// models/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDFgXQoMGg3qGfpvtJpoP_dNceZxy9RyfE",
  authDomain: "floodmonitoringsystem123.firebaseapp.com",
  projectId: "floodmonitoringsystem123",
  storageBucket: "floodmonitoringsystem123.firebasestorage.app",
  messagingSenderId: "38855245145",
  appId: "1:38855245145:web:e75a5fe505b7f1a8202048",
  measurementId: "G-FRK8368YYN",
  databaseURL: "https://floodmonitoringsystem123-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };