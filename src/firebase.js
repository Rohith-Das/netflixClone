

import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword ,signOut} from "firebase/auth";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAnth0dtye-lZ4fTYk5YSJiRHol2XMFo0k",
  authDomain: "netflix-clone-5894e.firebaseapp.com",
  projectId: "netflix-clone-5894e",
  storageBucket: "netflix-clone-5894e.appspot.com",
  messagingSenderId: "497957939200",
  appId: "1:497957939200:web:16dd82cbd8d03f6c9890e5",
  measurementId: "G-2J36Z1XBDH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Enhanced signup function
const signup = async (name, email, password) => {
  try {
    // Input validation
    if (!email || !password) throw new Error("Email and password are required");
    if (password.length < 6) throw new Error("Password must be at least 6 characters");

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Add user to Firestore
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      email,
      createdAt: new Date()
    });
    
    return user;
  } catch (error) {
    console.error("Signup error:", error);
    throw error; 
  }
};

// Enhanced login function
const login = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

const logout= async()=>{
   try {
    signOut(auth);
   } catch (error) {
    console.log(error)
   }
}

export { auth, db, signup, login,logout };