// Importa os módulos necessários do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

// Configuração do seu projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCvyGMT3uJzS0cJuFW9mySJ3KKYuYbfKtY",
  authDomain: "delicias-da-mamis.firebaseapp.com",
  projectId: "delicias-da-mamis",
  storageBucket: "delicias-da-mamis.firebasestorage.app",
  messagingSenderId: "725794107781",
  appId: "1:725794107781:web:dfc52eb7f02bb7de2354ec",
  measurementId: "G-F0RR4XTBHS"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Inicializa o Firestore
const db = getFirestore(app);

// Torna o db acessível para outros arquivos que importarem
export { db };
