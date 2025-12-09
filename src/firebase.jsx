
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";       
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyD8TH6bubU0YltBNR6jS7tsP3k-BZBt9jY",
  authDomain: "vincent-van-gogh-a9277.firebaseapp.com",
  projectId: "vincent-van-gogh-a9277",
  storageBucket: "vincent-van-gogh-a9277.firebasestorage.app",
  messagingSenderId: "294458451740",
  appId: "1:294458451740:web:fe877f9157aee6576e7cd9",
  measurementId: "G-TPP005TJVR"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
