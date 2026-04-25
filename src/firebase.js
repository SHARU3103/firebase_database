import{initializeApp } from "firebase/app";

// Your web app's Firebase configuration
 const firebaseConfig = {
   apiKey: "AIzaSyAgDce7a-SLmjd19PzjzPkp8skKIQ6y998",
   authDomain: "fir-cbcfe.firebaseapp.com",
   projectId: "fir-cbcfe",
   storageBucket: "fir-cbcfe.firebasestorage.app",
   messagingSenderId: "527484237191",
   appId: "1:527484237191:web:fccca29abb1b65fbdb8f22",
   measurementId: "G-3T9JS1SY8P",
   databaseURL: "https://fir-cbcfe-default-rtdb.firebaseio.com"
 };
 // Initialize Firebase
 export const app = initializeApp(firebaseConfig);