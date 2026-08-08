// =========================
// FIREBASE CONFIGURATION
// =========================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";


// =========================
// FIREBASE CONFIG
// =========================

const firebaseConfig = {

    apiKey: "AIzaSyCpn_SONXUpXnYoGJvWQrPpL2eyyNBy3Io",

    authDomain: "trend-store-93bf2.firebaseapp.com",

    projectId: "trend-store-93bf2",

    storageBucket: "trend-store-93bf2.firebasestorage.app",

    messagingSenderId: "791846070030",

    appId: "1:791846070030:web:b934eca584005f5ba5995f"

};


// =========================
// INITIALIZE FIREBASE
// =========================

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);


// =========================
// EXPORT
// =========================

export {
    db,
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc
};