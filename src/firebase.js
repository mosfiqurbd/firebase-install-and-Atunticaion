import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB6fTqdcsKuKATDP5SnW4bFt_Aw9Wqpqf8",
  authDomain: "firbase-atuntication.firebaseapp.com",
  projectId: "firbase-atuntication",
  storageBucket: "firbase-atuntication.appspot.com",
  messagingSenderId: "553204993008",
  appId: "1:553204993008:web:677352015660616bc6eb35",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
