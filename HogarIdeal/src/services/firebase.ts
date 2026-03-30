import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Configuración
const firebaseConfig = {
  apiKey: "AIzaSyCtN8zVqpGE2oiG2NgcjaVEkB0sMdyUUp0",
  authDomain: "bienes-raices-88aec.firebaseapp.com",
  projectId: "bienes-raices-88aec",
  storageBucket: "bienes-raices-88aec.firebasestorage.app",
  messagingSenderId: "934556563124",
  appId: "1:934556563124:web:5c1de440589f26a6e249e1",
  measurementId: "G-2HEVQLPLKW"
};

// Inicializar
const app = initializeApp(firebaseConfig);

// (Opcional) Analytics
const analytics = getAnalytics(app);

// Exportar app para usar en otros lados
export { app };