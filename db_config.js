// db_config.js

// Importante: Estamos usando las librerías antiguas (v8) de Firebase 
// que se cargan directamente con <script> tags en el HTML (no con módulos/npm).

const firebaseConfig = {
    apiKey: "AIzaSyDutcKXVb4VkcpAbT3ubaBUZllO9uvuuzhg",
    authDomain: "base-de-datos--imade.firebaseapp.com",
    databaseURL: "https://base-de-datos--imade.firebaseio.com",
    projectId: "base-de-datos--imade",
    storageBucket: "base-de-datos--imade.appspot.com",
    messagingSenderId: "917430366448",
    appId: "1:917430366448:web:fdc52957767e27e54ec65",
    measurementId: "G-M2RQYVZH2P"
};

// Inicializa Firebase
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    
    // Inicializa los servicios de Autenticación y Base de Datos
    const auth = firebase.auth();
    const db = firebase.database();
    
    // Referencia al nodo 'tickets'
    const ticketsRef = db.ref('tickets'); 
    
    // Hacemos las referencias globales para usarlas en otros archivos HTML
    window.auth = auth;
    window.ticketsRef = ticketsRef;
    
    console.log("Firebase inicializado y conectado.");
    
} else {
    console.error("Firebase SDK no detectado. Asegúrate de que los scripts de Firebase estén cargados.");
}