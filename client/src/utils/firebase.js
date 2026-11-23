
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_APIKEY, 
    authDomain: "aiinterview-fcb94.firebaseapp.com",
    projectId: "aiinterview-fcb94",
    storageBucket: "aiinterview-fcb94.firebasestorage.app",
    messagingSenderId: "727833203311",
    appId: "1:727833203311:web:bf24b3316388c79ec5739a"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };