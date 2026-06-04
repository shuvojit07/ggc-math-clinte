import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCp9SfbjncjFWWN1Fkhu6DXnwfaDLmNg2w",
  authDomain: "math-007-gbc.firebaseapp.com",
  projectId: "math-007-gbc",
  storageBucket: "math-007-gbc.firebasestorage.app",
  messagingSenderId: "929385423563",
  appId: "1:929385423563:web:554b370c196bc6805d714e",
};

const app = initializeApp(firebaseConfig);

export default app;